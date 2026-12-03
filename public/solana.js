/* CryptoLife — Solana Devnet payment engine + wallet UX */
(function () {
  "use strict";
  const RPC = "https://api.devnet.solana.com";
  const DEVNET_USDC = "4zMMC9rZR5CDhfYqiz8wc7Ufre7CAeu8Zhkopx6PLn7A"; // Circle devnet USDC
  const DEC = { SOL: 9, USDC: 6 };
  const CLUSTER = "devnet";

  function lib() {
    const w = window.solanaWeb3;
    if (!w) throw new Error("Solana web3 lib belum termuat. Muat ulang halaman.");
    return w;
  }
  function provider() {
    return (window.phantom && window.phantom.solana) || window.solana || window.solflare || null;
  }
  function listWallets() {
    const out = [];
    const phantom = window.phantom && window.phantom.solana;
    const bp = window.backpack || (window.xnft && window.xnft.solana);
    if (phantom) out.push({ name: "Phantom", icon: "👻", p: phantom });
    if (bp) out.push({ name: "Backpack", icon: "🎒", p: bp });
    if (window.solflare) out.push({ name: "Solflare", icon: "🔥", p: window.solflare });
    if (!phantom && window.solana && window.solana.isPhantom) out.push({ name: "Phantom", icon: "👻", p: window.solana });
    if (!bp && window.solana && window.solana.isBackpack) out.push({ name: "Backpack", icon: "🎒", p: window.solana });
    if (!window.solflare && window.solana && window.solana.isSolflare) out.push({ name: "Solflare", icon: "🔥", p: window.solana });
    return out;
  }
  const MINT_META = { "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v": { name: "USD Coin", symbol: "USDC", dec: 6 }, "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB": { name: "Tether", symbol: "USDT", dec: 6 }, "So11111111111111111111111111111111111111112": { name: "Wrapped SOL", symbol: "wSOL", dec: 9 }, "4zMMC9rZR5CDhfYqiz8wc7Ufre7CAeu8Zhkopx6PLn7A": { name: "USDC (Devnet)", symbol: "USDC", dec: 6 }, "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263": { name: "Bonk", symbol: "BONK", dec: 5 } };
  async function portfolio(addr) {
    const w = lib();
    const conn = new w.Connection(RPC, "confirmed");
    const pk = new w.PublicKey(addr);
    const lamports = await conn.getBalance(pk);
    let solPrice = null;
    try { const cg = await fetch("https://pro-api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&x-cg-pro-api-key=CG-7k9W95FiEuFD59BYi5L9Qq2Z").then((r) => r.json()); solPrice = cg && cg.solana ? cg.solana.usd : null; } catch {}
    const sol = lamports / 1e9;
    const solValue = solPrice != null ? sol * solPrice : 0;
    const tokens = [];
    try {
      const resp = await conn.getParsedTokenAccountsByOwner(pk, { programId: w.TOKEN_PROGRAM_ID });
      const mints = [];
      for (const { account } of resp.value) {
        const d = account.data.parsed.info;
        const raw = Number(d.tokenAmount.amount);
        if (!raw) continue;
        mints.push({ mint: d.mint, raw, ui: d.tokenAmount.uiAmountString, dec: d.tokenAmount.decimals });
      }
      mints.sort((a, b) => (MINT_META[b.mint] ? 1 : 0) - (MINT_META[a.mint] ? 1 : 0)).slice(0, 10).forEach((m0) => {
        const meta = MINT_META[m0.mint] || { name: m0.mint.slice(0, 4) + "…" + m0.mint.slice(-4), symbol: "", dec: m0.dec };
        tokens.push({ mint: m0.mint, name: meta.name, symbol: meta.symbol, ui: m0.ui, price: null, value: null, meta });
      });
      // price via onchain API (parallel, max 10)
      await Promise.all(tokens.map(async (t) => {
        for (const n of ["solana", "eth"]) {
          try {
            const r = await fetch("https://pro-api.coingecko.com/api/v3/onchain/networks/" + n + "/tokens/" + encodeURIComponent(t.mint), { headers: { "x-cg-pro-api-key": "CG-7k9W95FiEuFD59BYi5L9Qq2Z" } });
            if (r.ok) { const j = await r.json(); if (j && j.data && j.data.attributes && j.data.attributes.price_usd != null) { t.price = Number(j.data.attributes.price_usd); t.value = t.price * Number(t.ui); t.name = j.data.attributes.name || t.name; t.symbol = j.data.attributes.symbol || t.symbol; break; } }
          } catch {}
        }
      }));
    } catch {}
    const total = solValue + tokens.reduce((s, t) => s + (t.value || 0), 0);
    return { sol, solPrice, solValue, tokens, total, lamports };
  }
  function explorer(sig) {
    return "https://explorer.solana.com/tx/" + sig + "?cluster=" + CLUSTER;
  }
  async function getBalance(addr) {
    const w = lib();
    const conn = new w.Connection(RPC, "confirmed");
    return await conn.getBalance(new w.PublicKey(addr));
  }

  async function buildTx({ payerPk, recipient, qtyUi, sym, mint }) {
    const w = lib();
    const conn = new w.Connection(RPC, "confirmed");
    const payer = new w.PublicKey(payerPk);
    const dest = new w.PublicKey(recipient);
    const tx = new w.Transaction();
    let kind;
    if (sym === "SOL") {
      const lamports = Math.round(parseFloat(qtyUi) * 1e9);
      if (!Number.isFinite(lamports) || lamports <= 0) throw new Error("Jumlah SOL tidak valid");
      tx.add(w.SystemProgram.transfer({ fromPubkey: payer, toPubkey: dest, lamports }));
      kind = "SOL (native)";
    } else if (sym === "USDC" || sym === "USDT") {
      const mintPk = new w.PublicKey(mint);
      const dec = DEC[sym] || 6;
      const raw = BigInt(Math.round(parseFloat(qtyUi) * Math.pow(10, dec)));
      const src = w.getAssociatedTokenAddressSync(mintPk, payer);
      const dst = w.getAssociatedTokenAddressSync(mintPk, dest);
      const info = await conn.getAccountInfo(dst);
      if (!info) {
        tx.add(w.createAssociatedTokenAccountInstruction(payer, dst, dest, mintPk));
      }
      tx.add(w.createTransferCheckedInstruction(src, mintPk, dst, payer, raw, dec));
      kind = sym + " (SPL)";
    } else {
      throw new Error("Pembayaran onchain hanya mendukung SOL atau USDC. Ganti token peserta ke SOL/USDC untuk kirim Devnet.");
    }
    const { blockhash } = await conn.getLatestBlockhash();
    tx.recentBlockhash = blockhash;
    tx.feePayer = payer;
    return { tx, conn, kind };
  }

  async function pay({ payerPk, recipient, qtyUi, sym, mint, onStep }) {
    const p = provider();
    if (!p) throw new Error("Wallet Solana tidak ditemukan.");
    const step = (s) => { if (onStep) onStep(s); };
    step("Membuat transaksi…");
    const { tx, conn, kind } = await buildTx({ payerPk, recipient, qtyUi, sym, mint });
    step("Tanda tangani di wallet…");
    let sig;
    if (typeof p.signAndSendTransaction === "function") {
      const res = await p.signAndSendTransaction(tx);
      sig = res && res.signature ? res.signature : res;
    } else if (typeof p.signTransaction === "function") {
      const signed = await p.signTransaction(tx);
      sig = await conn.sendRawTransaction(signed.serialize());
    } else {
      throw new Error("Wallet tidak mendukung signAndSendTransaction.");
    }
    step("Mengonfirmasi di Devnet…");
    await conn.confirmTransaction(sig, "confirmed");
    const s = typeof sig === "string" ? sig : sig.toString();
    return { signature: s, kind, explorer: explorer(s) };
  }

  /* Wallet modal UI */
  function ensureModal() {
    if (document.getElementById("cl-wallet-modal")) return;
    const m = document.createElement("div");
    m.id = "cl-wallet-modal";
    m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;z-index:9999";
    m.innerHTML = '<div style="background:var(--card,#111);color:var(--foreground,#eee);border:1px solid var(--border,#333);border-radius:16px;padding:24px;max-width:380px;width:90%">' +
      '<div style="font-weight:700;margin-bottom:6px">Hubungkan Wallet Solana</div>' +
      '<div style="font-size:12px;opacity:.7;margin-bottom:14px">Network: <b>Devnet</b> — pakai test SOL/USDC gratis, bukan uang asli.</div>' +
      '<div id="cl-wallet-list"></div>' +
      '<div id="cl-wallet-none" style="display:none;font-size:13px;line-height:1.7">Tidak ada wallet terdeteksi di browser ini.<br>Install salah satu, lalu muat ulang halaman:<br>• <a href="https://phantom.app/download" target="_blank" style="color:var(--mint,#43e6a0)">Phantom</a> 👻<br>• <a href="https://solflare.com/download" target="_blank" style="color:var(--mint,#43e6a0)">Solflare</a> 🔥<br><span style="font-size:11px;opacity:.6">Di HP: buka situs ini lewat browser di dalam aplikasi Phantom.</span></div>' +
      '<div style="text-align:right;margin-top:16px"><button id="cl-wallet-close" class="btn" style="padding:6px 14px;font-size:12px">Tutup</button></div></div>';
    document.body.appendChild(m);
    m.querySelector("#cl-wallet-close").addEventListener("click", () => { m.style.display = "none"; });
    m.addEventListener("click", (e) => { if (e.target === m) m.style.display = "none"; });
  }

  function openModal() {
    ensureModal();
    const m = document.getElementById("cl-wallet-modal");
    const list = m.querySelector("#cl-wallet-list");
    const none = m.querySelector("#cl-wallet-none");
    list.innerHTML = "";
    const ws = listWallets();
    none.style.display = ws.length ? "none" : "block";
    ws.forEach((wlt) => {
      const b = document.createElement("button");
      b.className = "btn";
      b.style.cssText = "display:flex;align-items:center;gap:10px;width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px";
      b.textContent = wlt.icon + "  " + wlt.name;
      b.addEventListener("click", async () => {
        try {
          const res = await wlt.p.connect();
          const pk = res && res.publicKey ? res.publicKey : (wlt.p.publicKey || res);
          localStorage.setItem("cl_sol_addr", pk && pk.toString ? pk.toString() : String(pk));
          m.style.display = "none";
          updateBtn();
          window.dispatchEvent(new Event("soladdr"));
        } catch (e) {
          b.textContent = (e && e.code === 4001) ? "Dibatalkan" : "Gagal: " + (e.message || e);
        }
      });
      list.appendChild(b);
    });
    m.style.display = "flex";
  }

  function addr() { return localStorage.getItem("cl_sol_addr") || ""; }
  function updateBtn() {
    const b = document.getElementById("sol-btn");
    if (!b) return;
    const a = addr();
    if (a) {
      b.textContent = a.slice(0, 4) + "…" + a.slice(-4) + " (Devnet)";
      b.title = "Klik untuk disconnect";
      b.dataset.connected = "1";
    } else {
      b.textContent = "Connect Wallet";
      delete b.dataset.connected;
    }
  }

  function init() {
    updateBtn();
    const b = document.getElementById("sol-btn");
    if (b && !b.dataset.bound) {
      b.dataset.bound = "1";
      b.addEventListener("click", async () => {
        if (addr()) {
          if (confirm("Disconnect wallet " + addr().slice(0, 8) + "…?")) {
            try { const p = provider(); if (p && p.disconnect) await p.disconnect(); } catch {}
            localStorage.removeItem("cl_sol_addr");
            updateBtn();
            window.dispatchEvent(new Event("soladdr"));
          }
        } else openModal();
      });
    }
    if (addr() && provider() && provider().connect) {
      Promise.resolve(provider().connect({ onlyIfTrusted: true })).then(() => updateBtn()).catch(() => {});
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  window.CL = { pay, explorer, provider, listWallets, getBalance, portfolio, RPC, DEVNET_USDC, CLUSTER };
})();
