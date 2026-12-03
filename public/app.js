/* CryptoLife frontend */
const H = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, el = document) => el.querySelector(sel);
const usd = (n) => "$" + (n || 0).toLocaleString("en-US", { maximumFractionDigits: (n && n < 1) ? 6 : 2 });
const usd2 = (n) => "$" + (n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n) => n == null ? "—" : (n >= 0 ? "+" : "") + n.toFixed(2) + "%";
const cls = (n) => n == null ? "" : n >= 0 ? "up" : "down";

const REL = () => globalThis.__LIGHTVELA_RELEASE_ID__;
async function apiGet(path) {
  const r = await fetch("/api" + path, { headers: { "X-Website-Release": REL(), "Accept": "application/json" }, credentials: "same-origin" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
async function apiSend(path, method, body) {
  const r = await fetch("/api" + path, {
    method,
    headers: { "X-Website-Release": REL(), "Content-Type": "application/json" },
    credentials: "same-origin",
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) { let m = ""; try { m = (await r.json()).error || ""; } catch {} throw new Error(m || "HTTP " + r.status); }
  return r.json();
}

/* ---------- routes ---------- */
const FEATURES = [
  ["/splitpay", "SplitPay", "Patungan & bayar bersama teman — tiap orang bisa bayar dengan token berbeda, kursnya dihitung live."],
  ["/receipt", "CryptoReceipt", "Struk transaksi crypto yang enak dibaca: nominal token, nilai fiatnya, dan waktu — bukan hex."],
  ["/gift", "GiftCrypto", "Kirim crypto sebagai hadiah. Pilih koin, tulis pesan, kartu hadiahnya langsung jadi."],
  ["/translator", "Crypto Translator", "Tempel cerita transaksi blockchain, dapatkan penjelasan bahasa sederhana tanpa jargon."],
  ["/spending", "Where Did My Crypto Go?", "Lihat isi wallet diterjemahkan jadi komposisi: mana yang dominan, mana yang sepele."],
  ["/guardian", "Crypto Guardian", "Pantau pergerakan & risiko aset: perubahan 24 jam–30 hari plus sinyal volatilitas."],
  ["/goals", "Crypto Goals", "Target tabungan berbasis crypto — progres ikut nilai fiat live."],
  ["/travel", "Crypto Travel", "Atur budget perjalanan: berapa token per hari, dan komposisi bekal stabil vs volatil."],
];
const ICON_PATHS = [
  "M12 3v18M8 7h6a3 3 0 0 1 0 6H8h7a3 3 0 0 1 0 6H8",
  "M7 3h10v17l-2.5-1.7L12 20l-2.5-1.7L7 20zM10 8h4M10 12h4",
  "M4 11h16v9H4zM4 11l2-5h5v5M12 11V6h5l2 5M12 11H3M12 11h9",
  "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V15a3 3 0 0 0 4 2.8V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V15a3 3 0 0 1-4 2.8V4z",
  "M4 20v-9M10 20V4M16 20v-7M20 20H2",
  "M12 3l8 3v6c0 4.5-3.2 7.5-8 9-4.8-1.5-8-4.5-8-9V6zM9 12l2 2 4-4",
  "M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 4V1",
  "M3 12l17-7-6.5 17-2.5-7.5z",
];

/* ---------- shared coin data ---------- */
const TRACKED = "bitcoin,ethereum,solana,usd-coin,tether,dogecoin,cardano,chainlink,litecoin,ripple,bonk";
let coinCache = null;
function coins() { return coinCache || (coinCache = apiGet("/coins?ids=" + encodeURIComponent(TRACKED))); }
function priceOf(list, id) { const c = list.find((x) => x.id === id); return c ? c.current_price : null; }
async function fillCoinSelect(sel, extraFirst) {
  const list = await coins();
  sel.innerHTML = (extraFirst || "") + list.map((c) => `<option value="${H(c.id)}" data-name="${H(c.name)}" data-sym="${H(c.symbol.toUpperCase())}">${H(c.name)} (${H(c.symbol.toUpperCase())})</option>`).join("");
  return list;
}

/* ---------- HOME ---------- */
async function Home(el) {
  el.innerHTML = `
  <section class="hero">
    <div>
      <div class="eyebrow">Satu aplikasi · delapan fitur · data live CoinGecko</div>
      <h1 style="margin-top:10px">Turn your crypto into<br>something you can <em style="color:var(--mint);font-style:normal">actually use</em>.</h1>
      <p class="lead" style="margin-top:16px">CryptoLife mengubah angka blockchain jadi hal sehari-hari: patungan, struk, hadiah, tabungan, dan rencana liburan — tanpa jargon, tanpa dashboard 10 tab.</p>
      <div class="cta">
        <a class="btn primary" href="#/splitpay">Coba SplitPay →</a>
        <a class="btn ghost" href="#/translator">Tanya si Translator</a>
      </div>
    </div>
    <div class="strip">
      <div class="strip-head"><span><span class="dot"></span>Harga live</span><span>via CoinGecko</span></div>
      <div id="ticker"><div class="loading">Mengambil harga…</div></div>
    </div>
  </section>
  <section>
    <div class="eyebrow">Fitur</div>
    <h2 style="margin:6px 0 18px">Semua yang kamu butuh, dalam satu tempat</h2>
    <div class="grid g3">
      ${FEATURES.map(([r, n, d], i) => `
      <a class="card hover feat" href="#${r}">
        <span class="ico"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON_PATHS[i]}"/></svg></span>
        <h3>${n}</h3><p>${d}</p>
        <span class="go">Buka →</span>
      </a>`).join("")}
    </div>
  </section>`;
  try {
    const list = await coins();
    $("#ticker", el).innerHTML = list.slice(0, 6).map((c) => `
      <div class="tick">
        ${c.image ? `<img src="${H(c.image)}" alt="">` : ""}
        <span class="nm">${H(c.symbol.toUpperCase())}</span>
        <span class="mini">${H(c.name)}</span>
        <span class="px num">${usd(c.current_price)}</span>
        <span class="ch num ${cls(c.price_change_percentage_24h)}">${pct(c.price_change_percentage_24h)}</span>
      </div>`).join("");
  } catch (e) {
    $("#ticker", el).innerHTML = `<div class="err" style="margin:12px 16px">Gagal memuat harga: ${H(e.message)}</div>`;
  }
}

/* ---------- SPLITPAY ---------- */
async function SplitPay(el) {
  el.innerHTML = `
  <div class="eyebrow">SplitPay</div><h2>Patungan, tiap orang beda token</h2>
  <p class="lead" style="margin-bottom:22px">Masukkan total tagihan dan peserta. Tiap orang pilih token yang dia pegang — kita hitung berapa token yang harus dia kirim, pakai harga live.</p>
  <div class="split-2">
    <div class="panel">
      <div class="row">
        <div class="field"><label>Total tagihan (USD)</label><input id="sp-amount" type="number" min="0" step="0.01" value="42.50"></div>
        <div class="field"><label>Jumlah orang</label><input id="splitn" type="number" min="1" max="8" value="3"></div>
      </div>
      <div id="ppl"></div>
      <button class="btn primary" id="calc">Hitung pembagian</button>
      <div class="hint" style="margin-top:10px;font-size:12px">
        💠 Pilih token <b>USDC</b> atau <b>SOL</b> per peserta untuk eksekusi transaksi nyata di Solana Devnet.
        Butuh test dana? <a href="https://faucet.solana.com" target="_blank" style="color:var(--mint,#43e6a0)">faucet.solana.com</a> (SOL) ·
        <a href="https://faucet.circle.com" target="_blank" style="color:var(--mint,#43e6a0)">faucet.circle.com</a> (USDC devnet).
      </div>
    </div>
    <div><div class="panel out" id="spout"><div class="empty">Isi form lalu klik “Hitung pembagian”.</div></div></div>
  </div>`;
  const names = ["Kamu", "Rani", "Bimo", "Sari", "Deni", "Fira", "Gita", "Hana"];
  const ppl = $("#ppl");
  const renderPpl = async () => {
    const n = Math.min(8, Math.max(1, +$("#splitn").value || 1));
    ppl.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const d = document.createElement("div");
      d.style.marginBottom = "10px";
      d.innerHTML = `<div class="row">
        <div class="field"><label>Orang ${i + 1}</label><input class="sp-name" value="${H(names[i])}"></div>
        <div class="field"><label>Token yang dipakai</label><select class="sp-coin"></select></div>
        <div class="field"><label>Alamat Solana (opsional)</label><input class="sp-sol" placeholder="Alamat wallet Solana penerima"></div>
      </div>`;
      ppl.appendChild(d);
      fillCoinSelect($(".sp-coin", d));
      if (i === 0 && solAddr()) $(".sp-sol", d).value = solAddr();
    }
  };
  await renderPpl();
  $("#splitn").addEventListener("change", renderPpl);
  document.addEventListener("soladdr", () => { const f = $("#ppl .sp-sol"); if (f && solAddr()) f.value = solAddr(); });
  $("#calc").addEventListener("click", async () => {
    const list = await coins();
    const amount = +$("#sp-amount").value;
    if (!(amount > 0)) { $("#spout").innerHTML = `<div class="err">Total tagihan harus lebih dari 0.</div>`; return; }
    const n = Math.min(8, Math.max(1, +$("#splitn").value || 1));
    const share = amount / n;
    let rows = "", miss = [];
    const payJobs = [];
    const SPL_MINTS = { "usd-coin": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "tether": "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB" };
    [...$("#ppl").children].forEach((child, i) => {
      const nm = $(".sp-name", child).value || "Orang " + (i + 1);
      const opt = $(".sp-coin", child).selectedOptions[0];
      const addr = ($(".sp-sol", child).value || "").trim();
      const price = priceOf(list, opt.value);
      if (price == null) miss.push(opt.value);
      const qty = price != null ? share / price : null;
      let pay = "";
      if (addr && qty != null) {
        if (/^SOL$/i.test(opt.dataset.sym)) {
          pay = `solana:${addr}?amount=${qty.toPrecision(6)}&label=${encodeURIComponent(nm)}`;
        } else if (SPL_MINTS[opt.value]) {
          pay = `solana:${addr}?spl-token=${SPL_MINTS[opt.value]}&amount=${qty.toPrecision(6)}&label=${encodeURIComponent(nm)}`;
        } else {
          pay = `solana:${addr}?label=${encodeURIComponent(nm)}`;
        }
      }
      const canPay = addr && qty != null && (opt.dataset.sym === "SOL" || opt.value === "usd-coin");
      if (canPay) {
        const mint = opt.value === "usd-coin" ? window.CL.DEVNET_USDC : null;
        payJobs.push({ i, nm, qty: qty.toPrecision(6), sym: opt.dataset.sym, mint, recipient: addr });
        rows += `<div class="kv"><span class="mini">Bayar onchain (Devnet)</span><button class="btn" style="padding:6px 12px;font-size:12px" data-pay="${i}">Kirim ${H(opt.dataset.sym)} via Phantom →</button><div id="pay-status-${i}" class="mini" style="margin-top:6px"></div></div>`;
      }
      rows += `<div class="kv"><span>${H(nm)} · ${H(opt.dataset.name)}</span><span class="num">${qty != null ? qty.toPrecision(5) + " " + H(opt.dataset.sym) : "?"} <span class="mini">(${usd2(share)})</span></span></div>`
        + (pay ? `<div class="kv"><span class="mini">Solana Pay · ${H(nm)}</span><a href="${H(pay)}" style="color:var(--mint);font-size:12px;word-break:break-all">${H(pay.slice(0, 60))}…</a></div>` : "");
    });
    $("#spout").innerHTML = `
      <div class="kv"><span>Total</span><span class="num">${usd2(amount)}</span></div>
      <div class="kv"><span>Per orang</span><span class="num">${usd2(share)}</span></div>
      ${rows}
      ${miss.length ? `<div class="err" style="margin-top:12px">Harga ${H(miss.join(", "))} tidak tersedia.</div>`
        : `<p class="hint" style="margin-top:12px">Klik <b>Kirim via Phantom</b> untuk eksekusi transaksi nyata di Solana <b>Devnet</b> (nominal di-quote dari harga CoinGecko saat itu). Link Solana Pay tetap tersedia untuk pembayaran manual.</p>`}`;

    const symPrice = (sym) => priceOf(list, sym === "SOL" ? "solana" : "usd-coin");
    $("#spout").querySelectorAll("[data-pay]").forEach((b) => b.addEventListener("click", async () => {
      const job = payJobs[+b.dataset.pay];
      const st = $("#pay-status-" + job.i);
      if (!solAddr()) { st.innerHTML = `<span class="bad">Connect wallet dulu.</span>`; return; }
      b.disabled = true;
      st.innerHTML = `<span class="mini">Menunggu konfirmasi Phantom…</span>`;
      try {
        const res = await window.CL.pay({ payerPk: solAddr(), recipient: job.recipient, qtyUi: job.qty, sym: job.sym, mint: job.mint, onStep: (s) => { st.innerHTML = `<span class="mini">${H(s)}</span>`; } });
        st.innerHTML = `<span class="ok">✓ ${H(res.kind)} terkirim!</span> <a href="${H(res.explorer)}" target="_blank" style="color:var(--mint);font-size:12px">Lihat di Explorer →</a>`;
        b.textContent = "✓ Terbayar";
        try {
          const p = symPrice(job.sym);
          await apiSend("/receipts", "POST", { title: "SplitPay — " + job.nm, coin: job.sym === "SOL" ? "solana" : "usd-coin", coin_name: job.sym, amount: +job.qty, fiat_value: p != null ? (+job.qty) * p : 0, vs_currency: "usd" });
        } catch {}
      } catch (e) {
        st.innerHTML = `<span class="bad">Gagal: ${H(e.message || e)}</span>`;
        b.disabled = false;
      }
    }));
  });
}


/* ---------- RECEIPT ---------- */
async function Receipt(el) {
  el.innerHTML = `<div class="eyebrow">CryptoReceipt</div><h2>Struk transaksi yang bisa dipahami manusia</h2>
  <p class="lead" style="margin-bottom:20px">Bikin struk dari transaksi crypto-mu: nominal token, nilai fiat saat ini, ID struk, dan catatan. Struk tersimpan di server.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Judul transaksi</label><input id="r-title" placeholder="Beli kopi — Kopi Kenangan"></div>
      <div class="row">
        <div class="field"><label>Coin</label><select id="r-coin"></select></div>
        <div class="field"><label>Jumlah token</label><input id="r-amt" type="number" step="0.00001" min="0" value="0.001"></div>
      </div>
      <button class="btn primary" id="r-save">Buat & simpan struk</button>
      <div id="r-err" style="margin-top:10px"></div>
    </div>
    <div>
      <div class="receipt" id="r-card" style="display:none"></div>
      <h3 style="margin:22px 0 10px">Riwayat struk</h3><div id="r-list" class="loading">Memuat…</div>
    </div>
  </div>`;
  const list = await fillCoinSelect($("#r-coin"));
  $("#r-save").addEventListener("click", async () => {
    const cid = $("#r-coin").value, amt = +$("#r-amt").value;
    const title = $("#r-title").value.trim() || "Transaksi crypto";
    if (!(amt > 0)) { $("#r-err").innerHTML = `<div class="err">Jumlah token harus lebih dari 0.</div>`; return; }
    const opt = $("#r-coin").selectedOptions[0];
    const price = priceOf(list, cid);
    const fiat = price != null ? amt * price : 0;
    try {
      await apiSend("/receipts", "POST", { title, coin: cid, coin_name: opt.dataset.name, amount: amt, fiat_value: fiat });
      $("#r-err").innerHTML = "";
      $("#r-card").style.display = "block";
      $("#r-card").innerHTML = `
        <h4>CryptoLife · Struk</h4>
        <div class="r-line"><span>Keterangan</span><span>${H(title)}</span></div>
        <div class="r-line"><span>Metode</span><span>${amt} ${H(opt.dataset.sym)}</span></div>
        <div class="r-line"><span>Kurs saat struk</span><span>1 ${H(opt.dataset.sym)} = ${usd(price)}</span></div>
        <div class="r-line"><span>Waktu</span><span>${new Date().toLocaleString("id-ID")}</span></div>
        <div class="r-total"><span>Nilai</span><span>${price != null ? usd2(fiat) : "?"}</span></div>
        <div class="r-tag">Catatan pembelian — bukan bukti pembayaran onchain</div>`;
      loadList();
    } catch (e) { $("#r-err").innerHTML = `<div class="err">Gagal menyimpan struk: ${H(e.message)}</div>`; }
  });
  async function loadList() {
    try {
      const d = await apiGet("/receipts");
      $("#r-list").innerHTML = d.items.length
        ? `<table><tr><th>Judul</th><th>Jumlah</th><th>Nilai</th><th>Waktu</th></tr>` +
          d.items.map((x) => `<tr><td>${H(x.title)}</td><td class="num">${x.amount} ${H((x.coin || "").toUpperCase())}</td><td class="num">${usd2(x.fiat_value)}</td><td class="mini">${H((x.created_at || "").slice(0, 16))}</td></tr>`).join("") + `</table>`
        : `<div class="empty">Belum ada struk tersimpan.</div>`;
    } catch (e) { $("#r-list").innerHTML = `<div class="err">Gagal memuat struk: ${H(e.message)}</div>`; }
  }
  loadList();
}

/* ---------- GIFT ---------- */
async function Gift(el) {
  el.innerHTML = `<div class="eyebrow">GiftCrypto</div><h2>Hadiah yang tidak pernah kehabisan stok</h2>
  <p class="lead" style="margin-bottom:22px">Pilih koin, nominal, tulis pesan. Nilai hadiah dihitung live dari harga pasar, kartunya langsung jadi, dan tersimpan.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Untuk siapa</label><input id="g-rcp" placeholder="Nama / @username" maxlength="60"></div>
      <div class="row">
        <div class="field"><label>Coin</label><select id="g-coin"></select></div>
        <div class="field"><label>Jumlah</label><input id="g-amt" type="number" step="0.0001" min="0" value="0.05"></div>
      </div>
      <div class="field"><label>Pesan</label><input id="g-msg" placeholder="Selamat wisuda!" maxlength="120"></div>
      <button class="btn primary" id="g-btn">Buat kartu hadiah</button>
      <div id="g-note" style="margin-top:10px"></div>
    </div>
    <div>
      <div class="out" id="gcard" style="border:1px solid rgba(142,240,182,.25);background:linear-gradient(150deg,#123324,#0d1f18);min-height:250px;display:grid;place-items:center">
        <span class="mini">Kartu hadiahnya muncul di sini</span>
      </div>
      <h3 style="margin:18px 0 10px">Hadiah terakhir</h3><div id="g-list" class="loading">Memuat…</div>
    </div>
  </div>`;
  const list = await fillCoinSelect($("#g-coin"));
  $("#g-btn").addEventListener("click", async () => {
    const cid = $("#g-coin").value, amt = +$("#g-amt").value;
    if (!(amt > 0)) { $("#g-note").innerHTML = `<span class="bad mini">Jumlah harus lebih dari 0.</span>`; return; }
    const opt = $("#g-coin").selectedOptions[0];
    const c = list.find((x) => x.id === cid);
    const val = c && c.current_price != null ? c.current_price * amt : null;
    $("#gcard").innerHTML = `<div style="text-align:center;padding:26px">
      <div class="eyebrow">GiftCrypto · CryptoLife</div>
      <div class="num" style="font-size:38px;margin:14px 0 4px">${amt} <span style="font-size:18px;color:var(--muted)">${H(opt.dataset.sym)}</span></div>
      <div class="big" style="font-size:22px;color:var(--mint)">${val != null ? usd2(val) : "harga tidak tersedia"}</div>
      <p class="mini" style="margin-top:14px">Untuk: <b style="color:var(--text)">${H($("#g-rcp").value.trim() || "Kamu")}</b></p>
      <p style="margin-top:8px;font-size:14px;color:var(--sand)">“${H($("#g-msg").value.trim())}”</p>
    </div>`;
    try {
      await apiSend("/gifts", "POST", { recipient: $("#g-rcp").value.trim() || "Teman", coin: cid, coin_name: opt.dataset.name, amount: amt, message: $("#g-msg").value.trim() });
      $("#g-note").innerHTML = `<span class="ok mini">✓ Tersimpan di server</span>`;
      loadList();
    } catch (e) { $("#g-note").innerHTML = `<span class="bad mini">Gagal menyimpan: ${H(e.message)}</span>`; }
  });
  async function loadList() {
    try {
      const d = await apiGet("/gifts");
      $("#g-list").innerHTML = d.items.length
        ? d.items.map((g) => `<div class="kv"><span>${H(g.recipient)} · ${H(g.coin_name || g.coin)}</span><span class="num">${g.amount} ${H((g.coin || "").toUpperCase())} · ${H((g.created_at || "").slice(0, 10))}</span></div>`).join("")
        : `<div class="empty">Belum ada hadiah.</div>`;
    } catch (e) { $("#g-list").innerHTML = `<div class="err">Gagal memuat: ${H(e.message)}</div>`; }
  }
  loadList();
}

/* ---------- TRANSLATOR ---------- */
async function Translator(el) {
  el.innerHTML = `<div class="eyebrow">Crypto Translator</div><h2>Terjemahkan blockchain ke bahasa manusia</h2>
  <p class="lead" style="margin-bottom:22px">Tempel cerita transaksi (swap, transfer, fee, approve) — kami jelaskan artinya untuk dompetmu, pakai harga live sebagai acuan.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Cerita transaksi</label><textarea id="t-in" placeholder="Contoh: swap 0.5 SOL jadi USDC, fee network 0.000005 SOL"></textarea></div>
      <div class="row" style="margin-bottom:12px">
        <button class="btn" data-ex="swap">Contoh: swap</button>
        <button class="btn" data-ex="fee">Contoh: fee hangus</button>
        <button class="btn" data-ex="gift">Contoh: kirim</button>
      </div>
      <button class="btn primary" id="t-go">Terjemahkan</button>
    </div>
    <div class="panel out" id="t-out"><span class="mini">Hasil terjemahan muncul di sini.</span></div>
  </div>`;
  const list = await coins();
  const px = (id) => priceOf(list, id);
  el.querySelectorAll("[data-ex]").forEach((b) => b.addEventListener("click", () => {
    $("#t-in").value = {
      swap: "Saya swap 0.5 SOL ke USDC di Jupiter, fee network 0.000005 SOL",
      fee: "Transaksi gagal, gas fee 0.00012 SOL hangus, saldo berkurang",
      gift: "Kirim 25 USDC ke teman sebagai hadiah ulang tahun",
    }[b.dataset.ex];
  }));
  $("#t-go").addEventListener("click", () => {
    const t = ($("#t-in").value || "").toLowerCase();
    const lines = [];
    const money = (id, q) => { const p = px(id); return p ? `${q} ${id.toUpperCase()} ≈ ${usd2(q * p)}` : `${q} ${id.toUpperCase()}`; };
    const grab = (re) => { const x = t.match(re); return x ? parseFloat(x[1].replace(",", ".")) : null; };
    const qSol = grab(/([\d.,]+)\s*sol\b/), qEth = grab(/([\d.,]+)\s*(?:eth|ether)\b/), qUsdc = grab(/([\d.,]+)\s*usdc\b/);
    if (/swap|tukar|exchange/.test(t)) {
      const coin = qSol ? "solana" : qEth ? "ethereum" : "usd-coin";
      const q = qSol || qEth || qUsdc;
      lines.push(["🔁", "Kamu menukar " + (q ? money(coin, q) : "sejumlah token") + " ke token lain.", "Dana langsung pindah begitu transaksi masuk blok. Kalau harga bergerak cepat, jumlah yang diterima bisa sedikit beda dari kutipan awal — itu namanya slippage."]);
    }
    if (/fee|gas|biaya/.test(t)) {
      lines.push(["⛽", "Ada biaya jaringan yang terpotong.", "Ini biaya wajib tiap transaksi ke validator — anggap 'ongkos kirim' blockchain. Kalau transaksinya gagal, fee biasanya tetap hangus."]);
    }
    if (/kirim|send|transfer|hadiah|gift/.test(t)) {
      const q = qUsdc || qSol;
      lines.push(["🎁", q ? "Kamu mengirim " + money(qUsdc ? "usd-coin" : "solana", q) + " ke orang lain." : "Kamu mengirim crypto ke orang lain.", "Begitu masuk blok, tidak bisa dibatalkan. Periksa alamat penerima dua kali sebelum kirim."]);
    }
    if (/approve|izin|allowance/.test(t)) lines.push(["🔓", "Kamu mengizinkan sebuah aplikasi memakai token-mu.", "Izin ini berlaku berulang sampai dicabut. Untuk aplikasi yang tidak kamu kenal, cabut izinnya setelah selesai dipakai."]);
    if (/stake/.test(t)) lines.push(["🔒", "Kamu mengunci token untuk menghasilkan imbal hasil.", "Token tetap milikmu tapi terkunci sementara; hasilnya menumpuk sebagai reward."]);
    if (!lines.length) lines.push(["🤔", "Pola transaksinya belum saya kenali.", "Coba sebutkan aksinya: swap, kirim, fee, approve, atau stake — plus jumlahnya, misal “swap 0.5 SOL ke USDC”."]);
    $("#t-out").innerHTML = lines.map(([e, a, b2]) =>
      `<div style="margin-bottom:14px"><div style="font-size:15px;margin-bottom:4px">${e} ${H(a)}</div><p class="mini">${H(b2)}</p></div>`).join("")
      + `<div class="kv" style="border-top:1px solid var(--line);margin-top:6px"><span>Harga acuan live</span><span class="num">SOL ${usd(px("solana"))} · ETH ${usd(px("ethereum"))} · USDC ${usd(px("usd-coin"))}</span></div>`;
  });
}

/* ---------- SPENDING ---------- */
async function Spending(el) {
  el.innerHTML = `<div class="eyebrow">Where Did My Crypto Go?</div><h2>Ke mana crypto-ku pergi?</h2>
  <p class="lead" style="margin-bottom:22px">Tempel isi wallet-mu (satu baris = satu aset, format “simbol jumlah”). Kami hitung nilai live dan tunjukkan komposisinya.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Holdings</label><textarea id="s-in">sol 12.5
eth 0.8
btc 0.05
usdc 340
bonk 25000000</textarea></div>
      <button class="btn primary" id="s-go">Analisis</button>
    </div>
    <div class="panel" id="s-out"><div class="empty">Klik “Analisis” untuk melihat breakdown.</div></div>
  </div>`;
  $("#s-go").addEventListener("click", async () => {
    const list = await coins();
    const rows = $("#s-in").value.split("\n").map((l) => l.trim().split(/[\s=:]+/)).filter((p) => p[0] && p[1] && !isNaN(parseFloat(p[1])))
      .map((p) => ({ sym: p[0].toLowerCase(), qty: parseFloat(p[1]), coin: list.find((c) => c.symbol.toLowerCase() === p[0].toLowerCase()) }));
    if (!rows.length) { $("#s-out").innerHTML = `<div class="err">Tidak ada baris yang bisa dibaca. Format: “sol 12.5”.</div>`; return; }
    const known = rows.filter((r) => r.coin).map((r) => ({ ...r, val: r.coin.current_price * r.qty, name: r.coin.name }));
    const unknown = rows.filter((r) => !r.coin);
    const total = known.reduce((a, r) => a + r.val, 0);
    const colors = ["#8ef0b6", "#4fbf85", "#e8d9b5", "#f2c76b", "#7cc7e8", "#c79ff2", "#ff8b6f", "#9fb3a9"];
    const sorted = [...known].sort((a, b) => b.val - a.val);
    $("#s-out").innerHTML = `
      <div class="big num" style="margin-bottom:2px">${usd2(total)}</div>
      <div class="mini" style="margin-bottom:16px">total nilai live dari ${known.length} aset</div>
      ${sorted.map((r, i) => `<div style="margin-bottom:12px">
        <div class="li" style="display:flex;align-items:center;gap:9px;font-size:13px"><span class="sw" style="background:${colors[i % colors.length]}"></span>${H(r.name)}<span class="mini">· ${r.qty.toLocaleString("id-ID")}</span><span style="margin-left:auto" class="num">${usd2(r.val)} (${total ? Math.round(r.val / total * 100) : 0}%)</span></div>
        <div class="bar" style="margin-top:5px"><i style="width:${total ? Math.max(1.5, r.val / total * 100) : 0}%;background:${colors[i % colors.length]}"></i></div>
      </div>`).join("")}
      ${unknown.length ? `<div class="err" style="margin-top:14px">Simbol tidak dikenal: ${H(unknown.map((u) => u.sym).join(", "))} — di luar daftar aset yang dipantau situs ini.</div>` : ""}
      ${sorted[0] ? `<p class="hint" style="margin-top:14px">Porsi terbesarmu: <b>${H(sorted[0].name)}</b> (${total ? Math.round(sorted[0].val / total * 100) : 0}%). ${sorted[0].val / total > 0.6 ? "Cukup terkonsentrasi di satu aset — pertimbangkan diversifikasi ringan." : "Sebaran portofoliomu cukup sehat."}</p>` : ""}`;
  });
}

/* ---------- GUARDIAN ---------- */
async function Guardian(el) {
  el.innerHTML = `<div class="eyebrow">Crypto Guardian</div><h2>Waspadai pergerakan & risiko asetmu</h2>
  <p class="lead" style="margin-bottom:22px">Pilih aset untuk dipantau. Guardian memberi sinyal berbahasa manusia — tenang, waspada, atau hati-hati — berdasarkan pergerakan 24 jam sampai 30 hari.</p>
  <div class="panel" style="margin-bottom:18px"><div class="row" style="align-items:end">
    <div class="field" style="margin:0"><label>Tambah aset ke radar</label><select id="gd-coin"></select></div>
    <button class="btn primary" id="gd-add" style="flex:0 0 auto">Tambah</button>
    <div id="gd-chips" style="flex:2;display:flex;gap:6px;flex-wrap:wrap;align-items:center"></div>
  </div></div>
  <div class="panel" style="margin-bottom:18px">
    <div class="row" style="align-items:end">
      <div class="field" style="flex:3;margin:0"><label>Analisa Contract Address (CA) — Solana, Ethereum, Base, dst</label>
        <input id="gd-ca" type="text" placeholder="Tempel mint / contract address, mis. EPjFWdd5…Dt1v atau 0xA0b86991…"></div>
      <button class="btn primary" id="gd-ca-go" style="flex:0 0 auto">Analisa CA</button>
    </div>
    <div id="gd-ca-out" style="margin-top:12px"></div>
  </div>
  <div id="gd-body" class="loading">Memuat data pasar…</div>`;
  const list = await coins();
  $("#gd-coin").innerHTML = list.map((c) => `<option value="${H(c.id)}">${H(c.name)}</option>`).join("");
  const state = new Set(["bitcoin", "ethereum", "solana", "dogecoin"]);
  const chips = () => { $("#gd-chips").innerHTML = [...state].map((s) => `<span class="chip on">${H(s)} <b style="cursor:pointer" data-rm="${H(s)}">✕</b></span>`).join("") || `<span class="mini">Radar kosong</span>`; };
  $("#gd-add").addEventListener("click", () => { state.size >= 8 ? state.delete(state.values().next().value) : null; state.add($("#gd-coin").value); render(); });

  /* --- Analisa CA (onchain token) --- */
  const CA_NETS = ["solana", "eth", "base", "arbitrum", "optimism", "avax", "polygon_pos", "bsc"];
  const caRow = (l, v, c) => `<tr><td>${l}</td><td class="num ${c || ""}">${v}</td></tr>`;
  async function analyzeCA() {
    const out = $("#gd-ca-out");
    const ca = $("#gd-ca").value.trim();
    if (!ca) { out.innerHTML = `<div class="mini">Masukkan address dulu.</div>`; return; }
    if (ca.length < 26) { out.innerHTML = `<div class="mini">Address terlihat terlalu pendek — cek lagi.</div>`; return; }
    out.innerHTML = `<div class="loading">Mencari token di 8 jaringan (Solana, Ethereum, Base, …)…</div>`;
    let hit = null, net = null;
    for (const n of CA_NETS) {
      try {
        const r = await cgFetch("/onchain/networks/" + n + "/tokens/" + encodeURIComponent(ca));
        if (r && r.data && r.data.attributes && r.data.attributes.price_usd !== null && r.data.attributes.price_usd !== undefined) { hit = r.data; net = n; break; }
      } catch {}
    }
    if (!hit) {
      out.innerHTML = `<div class="card"><b>Token tidak terindeks di CoinGecko onchain.</b>
        <div class="mini" style="margin-top:8px;line-height:1.8">Address tidak ditemukan di jaringan yang didukung (solana, eth, base, arbitrum, optimism, avax, polygon, bsc), atau token terlalu baru/tak likuid.
        <b style="color:var(--hot,#ff6b6b)">Sinyal Guardian: ekstra hati-hati</b> — token tak terindeks sering berarti likuiditas nyaris nol, risiko honeypot/rugpull tinggi, dan tidak ada data historis untuk diverifikasi.</div></div>`;
      return;
    }
    const a = hit.attributes;
    const img = a.image_url ? `<img src="${H(a.image_url)}" style="width:28px;height:28px;border-radius:50%;vertical-align:middle;margin-right:8px">` : "";
    const liq = Number(a.total_reserve_in_usd) || 0, vol = Number(a.volume_usd) || 0, fdv = Number(a.fdv_usd) || 0;
    const usdF = (v) => v >= 1e9 ? "$" + (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? "$" + (v / 1e6).toFixed(2) + "M" : v >= 1e3 ? "$" + (v / 1e3).toFixed(1) + "K" : "$" + v.toFixed(2);
    const flags = [];
    if (liq < 50000) flags.push("Likuiditas sangat tipis (<$50K) — harga mudah dimanipulasi & sulit keluar posisi");
    else if (liq < 250000) flags.push("Likuiditas tipis (<$250K) — slippage besar untuk posisi kecil pun");
    if (vol > 0 && liq > 0 && vol / liq > 10) flags.push("Volume/likuiditas tinggi tidak normal — indikasi wash trading");
    if (fdv > 0 && liq > 0 && fdv / liq > 500) flags.push("FDV jauh melebihi likuiditas — supply besar terkunci, risiko emisi/dump");
    if (!a.coingecko_coin_id) flags.push("Tidak ada data historis CoinGecko — token baru atau tak diverifikasi");
    const level = flags.length >= 2 ? "hot" : flags.length === 1 ? "mid" : "safe";
    const msg = level === "hot" ? "HATI-HATI: " + flags[0] + (flags[1] ? ". " + flags[1] : "") : level === "mid" ? flags[0] : "Struktur pasar token ini terlihat sehat: likuiditas memadai, tidak ada sinyal manipulasi.";
    let hist = "";
    if (a.coingecko_coin_id) {
      try {
        const c = (await apiGet("/coins?ids=" + encodeURIComponent(a.coingecko_coin_id)))[0];
        if (c) {
          const c24 = c.price_change_percentage_24h ?? 0, c7 = c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d ?? 0, c30 = c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d ?? 0;
          hist = caRow("24 jam", pct(c24), cls(c24)) + caRow("7 hari", pct(c7), cls(c7)) + caRow("30 hari", pct(c30), cls(c30));
        }
      } catch {}
    }
    out.innerHTML = `<div class="card" style="overflow:auto">
      <div style="margin-bottom:10px">${img}<b style="font-size:15px">${H(a.name || "Token")}</b> <span class="mini">${H((a.symbol || "?").toUpperCase())} · ${H(net)} · ${H(hit.id)}</span></div>
      <table>
        ${caRow("Harga live", usd(parseFloat(a.price_usd)))}
        ${hist}
        ${caRow("Likuiditas (reserve)", usdF(liq), liq < 50000 ? "bad" : "")}
        ${caRow("Volume 24 jam", usdF(vol))}
        ${fdv ? caRow("FDV", usdF(fdv)) : ""}
        ${a.market_cap_usd ? caRow("Market cap", usdF(parseFloat(a.market_cap_usd))) : ""}
        ${caRow("Sinyal Guardian", `<span class="tag ${level}">${level === "hot" ? "Hati-hati" : level === "mid" ? "Waspada" : "Aman"}</span><div class="mini" style="margin-top:5px;max-width:44ch">${H(msg)}</div>`)}
      </table>
      ${flags.length > 1 ? `<div class="mini" style="margin-top:8px;line-height:1.8">Semua sinyal: ${flags.map((f) => "• " + H(f)).join("<br>")}</div>` : ""}
    </div>`;
  }
  $("#gd-ca-go").addEventListener("click", analyzeCA);
  $("#gd-ca").addEventListener("keydown", (e) => { if (e.key === "Enter") analyzeCA(); });
  $("#gd-chips").addEventListener("click", (e) => { const r = e.target.dataset.rm; if (r) { state.delete(r); render(); } });
  async function render() {
    chips();
    const body = $("#gd-body");
    body.innerHTML = `<div class="loading">Menghitung sinyal…</div>`;
    if (!state.size) { body.innerHTML = `<div class="empty">Tambahkan minimal satu aset.</div>`; return; }
    try {
      const data = await apiGet("/coins?ids=" + encodeURIComponent([...state].join(",")));
      body.innerHTML = `<div class="card" style="overflow:auto"><table>
        <tr><th>Aset</th><th>Harga</th><th>24 jam</th><th>7 hari</th><th>30 hari</th><th>Sinyal Guardian</th></tr>` +
        data.map((c) => {
      const c24 = (c.price_change_percentage_24h ?? c.price_change_percentage_24h_in_currency) || 0, c7 = (c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d) || 0, c30 = (c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d) || 0;
          const vol = Math.abs(c30) > 25 || Math.abs(c7) > 12;
          const level = c24 < -8 ? "hot" : vol ? "mid" : "safe";
          const msg = level === "hot" ? "Anjlok tajam hari ini — periksa kabar pasar sebelum menambah posisi."
            : level === "mid" ? "Volatilitas tinggi belakangan ini. Alokasikan hanya dana yang siap berayun."
            : "Gerakannya masih dalam kisaran wajar. Tidak ada alarm.";
          return `<tr><td><b>${H(c.name)}</b> <span class="mini">${H(c.symbol.toUpperCase())}</span></td>
            <td class="num">${usd(c.current_price)}</td>
            <td class="num ${cls(c24)}">${pct(c24)}</td><td class="num ${cls(c7)}">${pct(c7)}</td><td class="num ${cls(c30)}">${pct(c30)}</td>
            <td><span class="tag ${level}">${level === "hot" ? "Hati-hati" : level === "mid" ? "Waspada" : "Aman"}</span><div class="mini" style="margin-top:5px;max-width:36ch">${H(msg)}</div></td></tr>`;
        }).join("") + `</table></div>`;
    } catch (e) { body.innerHTML = `<div class="err">Gagal memuat: ${H(e.message)}</div>`; }
  }
  render();
}


/* ---------- GOALS ---------- */
async function Goals(el) {
  el.innerHTML = `<div class="eyebrow">Crypto Goals</div><h2>Target tabungan crypto</h2>
  <p class="lead" style="margin-bottom:22px">Tetapkan target dalam jumlah token — progresnya dihitung ke nilai fiat live, dan tersimpan (lihat mode situs di banner atas).</p>
  <div class="split-2">
    <div class="panel">
      <div class="row">
        <div class="field"><label>Coin</label><select id="go-coin"></select></div>
        <div class="field"><label>Target (token)</label><input id="go-target" type="number" step="0.0001" min="0" value="1"></div>
      </div>
      <div class="field"><label>Catatan (opsional)</label><input id="go-note" placeholder="Dana liburan 2027" maxlength="120"></div>
      <button class="btn primary" id="go-create">Buat target</button>
      <div id="go-err" style="margin-top:10px"></div>
    </div>
    <div id="go-list"><div class="loading">Memuat…</div></div>
  </div>`;
  const list = await fillCoinSelect($("#go-coin"));
  $("#go-create").addEventListener("click", async () => {
    const b = $("#go-create");
    b.disabled = true;
    try {
      const target = +$("#go-target").value;
      if (!(target > 0)) throw new Error("Target harus lebih dari 0");
      await apiSend("/goals", "POST", { coin: $("#go-coin").value, coin_name: $("#go-coin").selectedOptions[0].dataset.name, target_amount: target, note: $("#go-note").value.trim() });
      $("#go-err").innerHTML = "";
      load();
    } catch (e) { $("#go-err").innerHTML = `<div class="err">Gagal membuat target: ${H(e.message)}</div>`; }
    b.disabled = false;
  });
  async function load() {
    const box = $("#go-list");
    box.innerHTML = `<div class="loading">Memuat…</div>`;
    try {
      const d = await apiGet("/goals");
      if (!d.items.length) { box.innerHTML = `<div class="empty">Belum ada target. Buat yang pertama di samping →</div>`; return; }
      box.innerHTML = d.items.map((g) => {
        const done = Math.min(100, (g.saved_amount / g.target_amount) * 100 || 0);
        const p = priceOf(list, g.coin);
        const fiat = p != null ? g.saved_amount * p : null, tfiat = p != null ? g.target_amount * p : null;
        return `<div class="card" style="margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px"><h3 style="flex:1">${H(g.coin_name || g.coin)}${g.note ? ` <span class="mini">· ${H(g.note)}</span>` : ""}</h3>
          <button class="iconbtn" data-del="${g.id}">Hapus</button></div>
          <div class="num" style="display:flex;justify-content:space-between;margin:10px 0 6px"><span>${g.saved_amount} / ${g.target_amount} ${H((g.coin || "").toUpperCase())}</span><span class="mini">${fiat != null ? "≈ " + usd2(fiat) + " / " + usd2(tfiat) : ""}</span></div>
          <div class="bar"><i style="width:${done}%"></i></div>
          <div style="display:flex;gap:8px;margin-top:12px;align-items:center">
            <input type="number" step="0.0001" min="0" value="${g.saved_amount}" data-save="${g.id}" style="max-width:150px">
            <button class="btn" data-upd="${g.id}">Update tabungan</button>
            <span class="mini">${Math.round(done)}% tercapai</span>
          </div>
        </div>`;
      }).join("");
      box.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", async () => {
        b.disabled = true;
        try { await apiSend("/goals/" + b.dataset.del, "DELETE"); } catch {}
        load();
      }));
      box.querySelectorAll("[data-upd]").forEach((b) => b.addEventListener("click", async () => {
        const id = b.dataset.upd, inp = box.querySelector(`[data-save="${id}"]`);
        b.disabled = true;
        try { await apiSend("/goals/" + id, "PATCH", { saved_amount: +inp.value || 0 }); } catch (e) { alert("Gagal update: " + e.message); }
        load();
      }));
    } catch (e) { box.innerHTML = `<div class="err">Gagal memuat target: ${H(e.message)}</div>`; }
  }
  load();
}

/* ---------- TRAVEL ---------- */
async function Travel(el) {
  el.innerHTML = `<div class="eyebrow">Crypto Travel</div><h2>Anggarkan liburan pakai crypto</h2>
  <p class="lead" style="margin-bottom:22px">Total budget, berapa hari, dan token bekalnya. Kami hitung budget harian dalam token plus saran komposisi stabil vs volatil dari pergerakan 30 hari.</p>
  <div class="split-2">
    <div class="panel">
      <div class="row">
        <div class="field"><label>Total budget (USD)</label><input id="tv-budget" type="number" min="0" value="1500"></div>
        <div class="field"><label>Jumlah hari</label><input id="tv-days" type="number" min="1" value="7"></div>
      </div>
      <div class="field"><label>Token bekal</label><select id="tv-coin"></select></div>
      <button class="btn primary" id="tv-go">Susun rencana</button>
    </div>
    <div class="panel out" id="tv-out"><div class="empty">Isi form lalu klik “Susun rencana”.</div></div>
  </div>`;
  const list = await fillCoinSelect($("#tv-coin"), `<option value="usd-coin" data-name="USD Coin" data-sym="USDC">USD Coin (stabil)</option>`);
  $("#tv-go").addEventListener("click", () => {
    const total = +$("#tv-budget").value, days = Math.max(1, +$("#tv-days").value || 1);
    const opt = $("#tv-coin").selectedOptions[0];
    const c = list.find((x) => x.id === opt.value);
    if (!c || !(total > 0)) { $("#tv-out").innerHTML = `<div class="err">Isi budget dan pilih token.</div>`; return; }
    const perDay = total / days;
    const qty = c.current_price != null ? perDay / c.current_price : null;
    const vol30 = Math.abs(c.price_change_percentage_30d || 0);
    const stableShare = Math.min(60, Math.round(vol30 * 1.4 + 10));
    $("#tv-out").innerHTML = `
      <div class="kv"><span>Budget harian</span><span class="num">${usd2(perDay)}</span></div>
      <div class="kv"><span>Dalam ${H(c.name)}</span><span class="num">${qty != null ? qty.toPrecision(5) + " " + H(c.symbol.toUpperCase()) : "?"}</span></div>
      <div class="kv"><span>Total trip</span><span class="num">${usd2(total)}${c.current_price ? " ≈ " + (total / c.current_price).toPrecision(6) + " " + H(c.symbol.toUpperCase()) : ""}</span></div>
      <div style="margin-top:14px">
        <div class="eyebrow" style="margin-bottom:8px">Saran komposisi bekal</div>
        <div style="display:flex;flex-direction:column;gap:9px">
          <div style="display:flex;align-items:center;gap:9px;font-size:13px"><span class="sw" style="background:#7ef0ad"></span>Stablecoin (USDC) ${stableShare}% — biaya pasti: hotel, transport<span style="margin-left:auto" class="num">${usd2(total * stableShare / 100)}</span></div>
          <div style="display:flex;align-items:center;gap:9px;font-size:13px"><span class="sw" style="background:#4fbf85"></span>${H(c.name)} ${100 - stableShare}% — bekal fleksibel<span style="margin-left:auto" class="num">${usd2(total * (100 - stableShare) / 100)}</span></div>
        </div>
        <p class="hint" style="margin-top:12px">${vol30 > 20 ? `${H(c.name)} bergerak ±${vol30.toFixed(0)}% dalam 30 hari — sisihkan porsi stabil lebih besar agar budget tidak menyusut saat harga turun.` : `Pergerakan ${H(c.name)} 30 hari terakhir relatif moderat (${vol30.toFixed(1)}%).`}</p>
      </div>
      <div class="kv" style="margin-top:10px;border-top:1px solid var(--line)"><span>Harga live ${H(c.symbol.toUpperCase())}</span><span class="num">${usd(c.current_price)}</span></div>`;
  });
}

/* ---------- router ---------- */
const ROUTES = { "/": Home, "/splitpay": SplitPay, "/receipt": Receipt, "/gift": Gift, "/translator": Translator, "/spending": Spending, "/guardian": Guardian, "/goals": Goals, "/travel": Travel };
const NAV = [["/", "Home"], ["/splitpay", "SplitPay"], ["/receipt", "Receipt"], ["/gift", "Gift"], ["/translator", "Translator"], ["/spending", "Spending"], ["/guardian", "Guardian"], ["/goals", "Goals"], ["/travel", "Travel"]];
function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  $("#nav").innerHTML = NAV.map(([p, n]) => `<a href="#${p}" class="${p === path ? "on" : ""}">${n}</a>`).join("");
  $("#view").innerHTML = `<div class="loading">Memuat…</div>`;
  (ROUTES[path] || Home)($("#view")).catch((e) => { $("#view").innerHTML = `<div class="err">Terjadi kesalahan: ${H(e.message)}</div>`; });
  window.scrollTo(0, 0);
}

/* ---------- Solana wallet (UI in solana.js) ---------- */
function solAddr() { return localStorage.getItem("cl_sol_addr") || ""; }
window.addEventListener("soladdr", () => { try { route(); } catch {} });
window.addEventListener("load", async () => {
  const a = solAddr();
  if (!a || !window.CL) return;
  try {
    const bal = await window.CL.getBalance(a);
    const b = document.getElementById("sol-btn");
    if (b && b.dataset.connected) b.title = "Balance: " + (bal / 1e9).toFixed(4) + " SOL";
  } catch {}
});

addEventListener("hashchange", route);
route();
