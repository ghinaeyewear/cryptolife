/* CryptoLife — Solana Devnet payment engine */
(function () {
  "use strict";
  const RPC = "https://api.devnet.solana.com";
  const DEVNET_USDC = "4zMMC9rZR5CDhfYqiz8wc7Ufre7CAeu8Zhkopx6PLn7A"; // Circle devnet USDC (faucet: https://faucet.circle.com)
  const DEC = { SOL: 9, USDC: 6 };
  const CLUSTER = "devnet";

  function lib() {
    const w = window.solanaWeb3;
    if (!w) throw new Error("Solana web3 lib belum termuat. Cek koneksi & muat ulang halaman.");
    return w;
  }
  function provider() {
    return (window.phantom && window.phantom.solana) || window.solana || window.solflare || null;
  }
  function explorer(sig) {
    return "https://explorer.solana.com/tx/" + sig + "?cluster=" + CLUSTER;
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
      throw new Error("Pembayaran onchain hanya mendukung SOL, USDC, atau USDT. Pilih salah satu untuk kirim Devnet.");
    }
    const { blockhash } = await conn.getLatestBlockhash();
    tx.recentBlockhash = blockhash;
    tx.feePayer = payer;
    return { tx, conn, kind };
  }

  async function pay({ payerPk, recipient, qtyUi, sym, mint }) {
    const p = provider();
    if (!p) throw new Error("Wallet Solana tidak ditemukan.");
    const { tx, conn, kind } = await buildTx({ payerPk, recipient, qtyUi, sym, mint });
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
    await conn.confirmTransaction(sig, "confirmed");
    return { signature: typeof sig === "string" ? sig : sig.toString(), kind, explorer: explorer(typeof sig === "string" ? sig : sig.toString()) };
  }

  window.CL = { pay, explorer, provider, RPC, DEVNET_USDC, CLUSTER };
})();
