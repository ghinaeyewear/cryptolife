/* CryptoLife frontend */
const H = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, el = document) => el.querySelector(sel);
const usd = (n) => "$" + (n || 0).toLocaleString("en-US", { maximumFractionDigits: (n && n < 1) ? 6 : 2 });
const usd2 = (n) => "$" + (n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n) => n == null ? "—" : (n >= 0 ? "+" : "") + n.toFixed(2) + "%";
const cls = (n) => n == null ? "" : n >= 0 ? "up" : "down";

/* ---------- i18n ---------- */
const LANG = () => localStorage.getItem("cl_lang") || "en";
const t = (s) => LANG() === "en" ? (T_EN[s] || s) : s;
const T_EN = {
  /* nav */
  "Dashboard": "Dashboard", "AI Assistant": "AI Assistant", "SplitPay": "SplitPay", "Receipt": "Receipts",
  "Gift": "Gifts", "Translator": "Translator", "Spending": "Spending", "Guardian": "Guardian", "Goals": "Goals", "Travel": "Travel",
  /* features */
  "Patungan & bayar bersama teman — tiap orang bisa bayar dengan token berbeda, kursnya dihitung live.": "Split bills with friends — each person pays in a different token, converted at live rates.",
  "Struk transaksi crypto yang enak dibaca: nominal token, nilai fiatnya, dan waktu — bukan hex.": "Human-readable crypto receipts: token amount, fiat value and time — not hex.",
  "Kirim crypto sebagai hadiah. Pilih koin, tulis pesan, kartu hadiahnya langsung jadi.": "Send crypto as a gift. Pick a coin, write a message, the card is ready instantly.",
  "Tempel cerita transaksi blockchain, dapatkan penjelasan bahasa sederhana tanpa jargon.": "Paste a blockchain transaction story, get a plain-language explanation with zero jargon.",
  "Lihat isi wallet diterjemahkan jadi komposisi: mana yang dominan, mana yang sepele.": "See your wallet translated into composition: what dominates, what is negligible.",
  "Pantau pergerakan & risiko aset: perubahan 24 jam–30 hari plus sinyal volatilitas.": "Monitor price movement & asset risk: 24h–30d changes plus volatility signals.",
  "Target tabungan berbasis crypto — progres ikut nilai fiat live.": "Crypto-based savings goals — progress tracked against live fiat value.",
  "Atur budget perjalanan: berapa token per hari, dan komposisi bekal stabil vs volatil.": "Plan travel budgets: tokens per day, and a stable-vs-volatile split.",
  /* chrome */
  "Memuat…": "Loading…",
  /* hero + dashboard */
  "Data pasar live CoinGecko · Solana Devnet payments · 8 tools": "Live CoinGecko market data · Solana Devnet payments · 8 tools",
  "Pantau aset, analisis pasar, dan temukan peluang crypto dalam satu tempat — lengkap dengan asisten data, pembayaran Devnet nyata, dan alat sehari-hari.": "Monitor assets, analyze markets, and find opportunities in one place — with a data assistant, real Devnet payments, and everyday tools.",
  "Tanya AI Assistant →": "Ask the AI Assistant →",
  "Coba SplitPay (Devnet)": "Try SplitPay (Devnet)",
  "Kondisi pasar hari ini": "Today's market conditions",
  "Market Overview": "Market Overview", "Movers": "Movers", "Portfolio Wallet": "Wallet Portfolio", "Prices": "Prices", "Fitur": "Features",
  "Semua yang kamu butuh, dalam satu tempat": "Everything you need, in one place",
  "Total Market Cap": "Total Market Cap", "Volume 24 jam": "24h Volume", "BTC Dominance": "BTC Dominance", "Aktif": "Active",
  "semua pasar": "all markets", "🔥 Trending:": "🔥 Trending:",
  "Top Gainers & Top Losers (24 jam)": "Top Gainers & Top Losers (24h)",
  "🚀 Top Gainers": "🚀 Top Gainers", "📉 Top Losers": "📉 Top Losers",
  "Top 100 by market cap": "Top 100 by market cap",
  "klik ☆ untuk watchlist": "click ☆ to add to watchlist",
  "Solana wallet kamu": "Your Solana wallet",
  "Belum connect wallet — klik <b>Connect Wallet</b> di atas untuk lihat saldo SOL, daftar token, dan estimasi nilai portfolio dalam USD.": "No wallet connected — click <b>Connect Wallet</b> above to see your SOL balance, token list and a USD portfolio estimate.",
  "Estimasi nilai portfolio (USD, harga CoinGecko)": "Portfolio value estimate (USD, CoinGecko prices)",
  "Token": "Token", "Jumlah": "Amount", "Nilai": "Value", "Harga": "Price", "24 jam": "24h", "Market Cap": "Market Cap", "Volume 24j": "24h Volume", "Coin": "Coin",
  "Read-only — CryptoLife hanya membaca data publik wallet, tidak pernah memegang kunci.": "Read-only — CryptoLife only reads public wallet data, never holds keys.",
  "Coin tidak ditemukan.": "Coin not found.", "Data grafik tidak tersedia.": "Chart data unavailable.",
  "Tanya AI Assistant soal": "Ask the AI Assistant about",
  "koin paling banyak dicari": "",
  /* guardian */
  "Waspadai pergerakan & risiko asetmu": "Watch your assets' movement & risk",
  "Pilih aset untuk dipantau. Guardian memberi sinyal berbahasa manusia — tenang, waspada, atau hati-hati — berdasarkan pergerakan 24 jam sampai 30 hari.": "Pick assets to monitor. Guardian gives human-language signals — calm, cautious, or careful — based on 24h to 30d price movement.",
  "Tambah aset ke radar": "Add asset to radar", "Tambah": "Add", "Analisa CA": "Analyze CA",
  "Analisa Contract Address (CA) — Solana, Ethereum, Base, dst": "Analyze a Contract Address (CA) — Solana, Ethereum, Base, etc",
  "Tempel mint / contract address, mis. EPjFWdd5…Dt1v atau 0xA0b86991…": "Paste a mint / contract address, e.g. EPjFWdd5…Dt1v or 0xA0b86991…",
  "Masukkan address dulu.": "Enter an address first.",
  "Address terlihat terlalu pendek — cek lagi.": "That address looks too short — double-check it.",
  "Mencari token di 8 jaringan (Solana, Ethereum, Base, …)…": "Searching 8 networks (Solana, Ethereum, Base, …)…",
  "Token tidak terindeks di CoinGecko onchain.": "Token not indexed on CoinGecko onchain.",
  "Address tidak ditemukan di jaringan yang didukung (solana, eth, base, arbitrum, optimism, avax, polygon, bsc), atau token terlalu baru/tak likuid.": "Address not found on supported networks (solana, eth, base, arbitrum, optimism, avax, polygon, bsc), or the token is too new/illiquid.",
  "Sinyal Guardian: ekstra hati-hati": "Guardian signal: extra caution",
  " — token tak terindeks sering berarti likuiditas nyaris nol, risiko honeypot/rugpull tinggi, dan tidak ada data historis untuk diverifikasi.": " — unindexed tokens usually mean near-zero liquidity, high honeypot/rugpull risk, and no history to verify.",
  "Harga live": "Live price", "Likuiditas (reserve)": "Liquidity (reserve)", "Volume 24 jam": "24h volume", "Sinyal Guardian": "Guardian signal",
  "Hati-hati": "Careful", "Waspada": "Cautious", "Aman": "Safe",
  "Struktur pasar token ini terlihat sehat: likuiditas memadai, tidak ada sinyal manipulasi.": "This token's market structure looks healthy: adequate liquidity, no manipulation signals.",
  "Likuiditas sangat tipis (<$50K) — harga mudah dimanipulasi & sulit keluar posisi": "Very thin liquidity (<$50K) — price is easy to manipulate and exits are hard",
  "Likuiditas tipis (<$250K) — slippage besar untuk posisi kecil pun": "Thin liquidity (<$250K) — heavy slippage even for small positions",
  "Volume/likuiditas tinggi tidak normal — indikasi wash trading": "Unusually high volume/liquidity ratio — possible wash trading",
  "FDV jauh melebihi likuiditas — supply besar terkunci, risiko emisi/dump": "FDV far exceeds liquidity — large locked supply, emission/dump risk",
  "Tidak ada data historis CoinGecko — token baru atau tak diverifikasi": "No CoinGecko history — new or unverified token",
  "Semua sinyal:": "All signals:",
  "Memuat data pasar…": "Loading market data…", "Menghitung sinyal…": "Computing signals…", "Tambahkan minimal satu aset.": "Add at least one asset.",
  "Radar kosong": "Radar empty",
  /* splipay */
  "SplitPay": "SplitPay",
  "Patungan, tiap orang beda token": "Split bills, everyone pays in their own token",
  "Masukkan total tagihan dan peserta. Tiap orang pilih token yang dia pegang — kita hitung berapa token yang harus dia kirim, pakai harga live.": "Enter the bill total and participants. Each picks the token they hold — we compute exactly how many tokens they send, at live prices.",
  "Total tagihan (USD)": "Bill total (USD)", "Jumlah orang": "Participants",
  "Hitung pembagian": "Split it", "Orang": "Person", "Token yang dipakai": "Token to pay in",
  "Alamat Solana (opsional)": "Solana address (optional)", "Alamat wallet Solana penerima": "Recipient's Solana wallet address",
  "💠 Pilih token <b>USDC</b> atau <b>SOL</b> per peserta untuk eksekusi transaksi nyata di Solana Devnet.": "💠 Pick <b>USDC</b> or <b>SOL</b> per participant to execute real transactions on Solana Devnet.",
  "Butuh test dana?": "Need test funds?",
  "Isi form lalu klik “Hitung pembagian”.": "Fill the form and click \"Split it\".",
  "Bayar onchain (Devnet)": "Pay onchain (Devnet)",
  "Kirim via Phantom →": "Send via Phantom →",
  "Klik Kirim via Phantom": "Click Send via Phantom",
  " untuk eksekusi transaksi nyata di Solana <b>Devnet</b> (nominal di-quote dari harga CoinGecko saat itu). Link Solana Pay tetap tersedia untuk pembayaran manual.": " to execute a real transaction on Solana <b>Devnet</b> (amount quoted from the live CoinGecko price). A Solana Pay link is still available for manual payment.",
  "Solana Pay ·": "Solana Pay ·",
  "Kamu": "You",
  "Menunggu konfirmasi Phantom…": "Waiting for Phantom confirmation…",
  "Membuat transaksi…": "Building transaction…", "Tanda tangani di wallet…": "Sign in your wallet…", "Mengonfirmasi di Devnet…": "Confirming on Devnet…",
  "terkirim!": "sent!", "Lihat di Explorer →": "View on Explorer →",
  "Connect wallet dulu.": "Connect a wallet first.",
  "Total": "Total", "Per orang": "Per person",
  /* assistant */
  "Tanya pasar, jawaban dari data live": "Ask the market, answers from live data",
  "Asisten ini menghitung jawaban langsung dari <b>CoinGecko API</b> — harga, movers, trending, risiko, dan perbandingan token. Tempel CA token untuk analisa risiko instan.": "This assistant computes answers directly from the <b>CoinGecko API</b> — prices, movers, trending, risk and token comparisons. Paste a token CA for instant risk analysis.",
  "Kirim": "Send", "mis. bandingkan sol dan eth": "e.g. compare SOL and ETH",
  "Contoh pertanyaan:": "Example questions:",
  "pasar hari ini — ringkasan global + movers": "market today — global summary + movers",
  "trending — koin paling dicari": "trending — most searched coins",
  "bandingkan sol dan eth — tabel perbandingan": "compare SOL and ETH — comparison table",
  "risiko dogecoin — sinyal Guardian": "dogecoin risk — Guardian signal",
  "tempel CA — analisa onchain token": "paste a CA — onchain token analysis",
  "⚠️ Bukan saran keuangan. Semua angka live dari CoinGecko.": "⚠️ Not financial advice. All figures live from CoinGecko.",
  "pasar hari ini": "market today", "trending": "trending", "harga bitcoin": "bitcoin price", "bandingkan sol dan eth": "compare SOL and ETH", "risiko dogecoin": "dogecoin risk",
  /* translator */
  "Terjemahkan blockchain ke bahasa manusia": "Translate blockchain into human language",
  "Tempel cerita transaksi (swap, transfer, fee, approve) — kami jelaskan artinya untuk dompetmu, pakai harga live sebagai acuan.": "Paste a transaction story (swap, transfer, fee, approve) — we explain what it means for your wallet, using live prices as reference.",
  "Terjemahkan": "Translate", "Contoh: swap": "Example: swap", "Contoh: fee hangus": "Example: burned fee", "Contoh: kirim": "Example: sent",
  /* spending */
  "Ke mana crypto-ku pergi?": "Where did my crypto go?",
  "Tempel isi wallet-mu (satu baris = satu aset, format “simbol jumlah”). Kami hitung nilai live dan tunjukkan komposisinya.": "Paste your wallet contents (one line = one asset, \"symbol amount\" format). We compute live value and show composition.",
  "Analisis": "Analyze", "Klik “Analisis” untuk melihat breakdown.": "Click \"Analyze\" to see the breakdown.",
  /* travel */
  "Anggarkan liburan pakai crypto": "Plan a vacation budget in crypto",
  "Total budget, berapa hari, dan token bekalnya. Kami hitung budget harian dalam token plus saran komposisi stabil vs volatil dari pergerakan 30 hari.": "Total budget, days, and provision tokens. We compute a daily budget in tokens plus a stable-vs-volatile split from 30-day volatility.",
  "Susun rencana": "Build plan", "Isi form lalu klik “Susun rencana”.": "Fill the form and click \"Build plan\".",
  /* receipt */
  "Struk transaksi yang bisa dipahami manusia": "Transaction receipts humans can read",
  "Bikin struk dari transaksi crypto-mu: nominal token, nilai fiat saat ini, ID struk, dan catatan. Struk tersimpan di server.": "Create a receipt from your crypto transaction: token amount, current fiat value, receipt ID and notes.",
  "Buat & simpan struk": "Create & save receipt", "Belum ada struk tersimpan.": "No receipts saved yet.",
  /* gift */
  "Hadiah yang tidak pernah kehabisan stok": "A gift that never goes out of stock",
  "Pilih koin, nominal, tulis pesan. Nilai hadiah dihitung live dari harga pasar, kartunya langsung jadi, dan tersimpan.": "Pick a coin, amount and message. The gift value is priced live, the card is generated instantly and saved.",
  "Buat kartu hadiah": "Create gift card", "Belum ada hadiah.": "No gifts yet.",
  /* goals */
  "Target tabungan crypto": "Crypto savings goals",
  "Tetapkan target dalam jumlah token — progresnya dihitung ke nilai fiat live, dan tersimpan (lihat mode situs di banner atas).": "Set a target in token amount — progress is computed against live fiat value, and saved (see the site-mode banner above).",
  "Buat target": "Create goal", "Belum ada target. Buat yang pertama di samping →": "No goals yet. Create the first one →",
  "Update tabungan": "Add savings", "Hapus": "Delete",
  /* footer/trust */
  "diperbarui": "updated",
  "Privasi": "Privacy", "Terms of Service": "Terms of Service", "Keamanan & Izin Wallet": "Wallet Security & Permissions",
  "Bukan saran keuangan. ⚠️ Risiko crypto tinggi.": "Not financial advice. ⚠️ Crypto is high risk.",
  "Tidak pernah meminta seed phrase / private key 🔒": "Never asks for seed phrase / private key 🔒",
  "baru saja": "just now",
  "Tutup": "Close",
  "Aku asisten CryptoLife — semua jawaban dihitung dari <b>data live CoinGecko</b>. Coba tanya:<br>• <b>harga bitcoin</b> / \"solana naik ya?\"<br>• <b>bandingkan sol dan eth</b><br>• <b>pasar hari ini</b> / <b>trending</b><br>• <b>risiko dogecoin</b> atau <b>risiko &lt;tempel CA&gt;</b><br>• <b>gainers / losers</b>": "I\'m the CryptoLife assistant — every answer is computed from <b>live CoinGecko data</b>. Try:<br>• <b>bitcoin price</b> / \"solana up eh?\"<br>• <b>compare SOL and ETH</b><br>• <b>market today</b> / <b>trending</b><br>• <b>dogecoin risk</b> or <b>risk &lt;paste CA&gt;</b><br>• <b>gainers / losers</b>",
  "<b>Ringkasan pasar:</b>": "<b>Market summary:</b>",
  "Total MC": "Total MC",
  "Gainers": "Gainers", "Losers": "Losers",
  "<b>🔥 Trending sekarang:</b>": "<b>🔥 Trending now:</b>",
  "Trending = koin yang paling banyak dicari di CoinGecko, bukan rekomendasi beli.": "Trending = coins most searched on CoinGecko, not a buy recommendation.",
  "<b>🚀 Gainers 24j:</b>": "<b>🚀 Gainers 24h:</b>",
  "<b>📉 Losers 24j:</b>": "<b>📉 Losers 24h:</b>",
  "lebih kuat hari ini. Ini bukan rekomendasi beli/jual — selalu DYOR.": "looks stronger today. Not a buy/sell recommendation — always DYOR.",
  "Hmm, aku belum paham yang itu. Aku bisa: <b>harga &lt;koin&gt;</b>, <b>bandingkan X dan Y</b>, <b>pasar hari ini</b>, <b>trending</b>, <b>gainers</b>, <b>risiko &lt;koin/CA&gt;</b>. Semua dari data live CoinGecko.": "Hmm, I didn\'t get that. I can answer: <b>price &lt;coin&gt;</b>, <b>compare X and Y</b>, <b>market today</b>, <b>trending</b>, <b>gainers</b>, <b>risk &lt;coin/CA&gt;</b>. All from live CoinGecko data.",
  "risiko dogecoin": "dogecoin risk", "harga bitcoin": "bitcoin price", "pasar hari ini": "market today", "bandingkan sol dan eth": "compare SOL and ETH",

};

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

/* ---------- HOME = MARKET DASHBOARD ---------- */
const M100_KEY = "cl_m100";
async function M100() {
  let d = null;
  try { d = JSON.parse(sessionStorage.getItem(M100_KEY) || "null"); } catch {}
  if (d && Date.now() - d.t < 120000) return d.v;
  const v = await cgFetch("/coins/markets", { vs_currency: "usd", order: "market_cap_desc", per_page: 100, page: 1, price_change_percentage: "24h,7d,30d", sparkline: true });
  try { sessionStorage.setItem(M100_KEY, JSON.stringify({ t: Date.now(), v })); } catch {}
  return v;
}
function star(id) { const w = JSON.parse(localStorage.getItem("cl_watch") || "[]"); return w.includes(id); }
function toggleStar(id) {
  let w = JSON.parse(localStorage.getItem("cl_watch") || "[]");
  w.includes(id) ? w = w.filter((x) => x !== id) : w.push(id);
  localStorage.setItem("cl_watch", JSON.stringify(w));
}
function starBtn(id) { return `<span class="star" data-star="${H(id)}" title="Watchlist">${star(id) ? "★" : "☆"}</span>`; }
function sparkSVG(points, w, h, color) {
  if (!points || points.length < 2) return "";
  const min = Math.min(...points), max = Math.max(...points), rng = max - min || 1;
  const pts = points.map((p, i) => ((i / (points.length - 1)) * w).toFixed(1) + "," + (h - 2 - ((p - min) / rng) * (h - 6)).toFixed(1)).join(" ");
  return `<svg width="${w}" height="${h}" style="display:block"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.6"/></svg>`;
}
async function chartSVG(coinId, days) {
  const w = 640, h = 220;
  const data = await cgFetch("/coins/" + encodeURIComponent(coinId) + "/market_chart", { vs_currency: "usd", days });
  const prices = data.prices.map((p) => p[1]);
  if (prices.length < 2) return `<div class="empty">${t("Data grafik tidak tersedia.")}</div>`;
  const min = Math.min(...prices), max = Math.max(...prices), rng = max - min || 1;
  const pts = prices.map((p, i) => ((i / (prices.length - 1)) * w).toFixed(1) + "," + (h - 16 - ((p - min) / rng) * (h - 40)).toFixed(1)).join(" ");
  const up = prices[prices.length - 1] >= prices[0];
  const col = up ? "#43e6a0" : "#ff6b6b";
  return `<svg id="mchart" width="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="display:block">
    <polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.2" vector-effect="non-scaling-stroke"/>
    <text x="6" y="14" fill="#888" font-size="11">${usd(min)} — ${usd(max)}</text>
    <text x="${w - 6}" y="${h - 4}" text-anchor="end" fill="#888" font-size="11">${days} hari</text>
  </svg>`;
}
function coinRowHTML(c, i) {
  const c24 = c.price_change_percentage_24h;
  return `<tr><td>${i + 1}</td><td>${starBtn(c.id)}<img src="${H(c.image)}" style="width:18px;height:18px;border-radius:50%;vertical-align:middle;margin-right:6px"><b>${H(c.name)}</b> <span class="mini">${H(c.symbol.toUpperCase())}</span></td>
    <td class="num">${usd(c.current_price)}</td><td class="num ${cls(c24)}">${pct(c24)}</td>
    <td class="num">$${(c.market_cap / 1e9).toFixed(2)}B</td>
    <td class="num">$${((c.total_volume || 0) / 1e9).toFixed(2)}B</td></tr>`;
}
async function Home(el) {
  el.innerHTML = `
  <section class="hero">
    <div>
      <div class="eyebrow">${t("Data pasar live CoinGecko · Solana Devnet payments · 8 tools")}</div>
      <h1 style="margin-top:10px">Your Crypto Portfolio.<br>One <em style="color:var(--mint);font-style:normal">Intelligent</em> Dashboard.</h1>
      <p class="lead" style="margin-top:16px">${t("Pantau aset, analisis pasar, dan temukan peluang crypto dalam satu tempat — lengkap dengan asisten data, pembayaran Devnet nyata, dan alat sehari-hari.")}</p>
      <div class="cta">
        <a class="btn primary" href="#/assistant">${t("Tanya AI Assistant →")}</a>
        <a class="btn ghost" href="#/splitpay">${t("Coba SplitPay (Devnet)")}</a>
      </div>
    </div>
    <div class="strip">
      <div class="strip-head"><span><span class="dot"></span>Harga live</span><span>via CoinGecko</span></div>
      <div id="ticker"><div class="loading">Mengambil harga…</div></div>
    </div>
  </section>

  <section>
    <div class="eyebrow">${t("Market Overview")}</div>
    <h2 style="margin:6px 0 14px">${t("Kondisi pasar hari ini")}</h2>
    <div class="grid g3" id="dash-global"><div class="card loading">Memuat data global…</div></div>
    <div id="dash-trend" style="margin-top:14px"></div>
  </section>

  <section>
    <div class="eyebrow">${t("Movers")}</div>
    <h2 style="margin:6px 0 14px">${t("Top Gainers & Top Losers (24 jam)")}</h2>
    <div class="split-2" id="dash-movers"><div class="card loading">Menghitung…</div></div>
  </section>

  <section>
    <div class="eyebrow">${t("Portfolio Wallet")}</div>
    <h2 style="margin:6px 0 14px">${t("Solana wallet kamu")}</h2>
    <div id="dash-wallet"><div class="card empty">${t("Belum connect wallet — klik <b>Connect Wallet</b> di atas untuk lihat saldo SOL, daftar token, dan estimasi nilai portfolio dalam USD.")}</div></div>
  </section>

  <section>
    <div class="eyebrow">${t("Prices")}</div>
    <h2 style="margin:6px 0 14px">${t("Top 100 by market cap")} <span class="mini" style="font-weight:400">— ${t("klik ☆ untuk watchlist")}</span></h2>
    <div class="card" style="overflow:auto"><table id="dash-table"><tr><th>#</th><th>${t("Coin")}</th><th>${t("Harga")}</th><th>${t("24 jam")}</th><th>${t("Market Cap")}</th><th>${t("Volume 24j")}</th></tr></table></div>
    <div id="dash-detail" style="margin-top:16px"></div>
  </section>

  <section>
    <div class="eyebrow">${t("Fitur")}</div>
    <h2 style="margin:6px 0 18px">${t("Semua yang kamu butuh, dalam satu tempat")}</h2>
    <div class="grid g3">
      ${FEATURES.map(([r, n, d], i) => `
      <a class="card hover feat" href="#${r}">
        <span class="ico"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON_PATHS[i]}"/></svg></span>
        <h3>${t(n)}</h3><p>${t(d)}</p>
        <span class="go">Buka →</span>
      </a>`).join("")}
    </div>
  </section>`;

  /* ticker */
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

  /* global + trending */
  (async () => {
    try {
      const g = (await cgFetch("/global")).data;
      const items = [
        [t("Total Market Cap"), "$" + (g.total_market_cap.usd / 1e12).toFixed(3) + "T", "24j " + pct(g.market_cap_change_percentage_24h_usd), cls(g.market_cap_change_percentage_24h_usd)],
        [t("Volume 24 jam"), "$" + (g.total_volume.usd / 1e9).toFixed(2) + "B", t("semua pasar"), ""],
        [t("BTC Dominance"), (g.market_cap_percentage.btc).toFixed(1) + "%", "ETH " + g.market_cap_percentage.eth.toFixed(1) + "%", ""],
        [t("Aktif"), g.active_cryptocurrencies.toLocaleString("en-US") + " coins", g.markets + " markets", ""],
      ];
      $("#dash-global", el).innerHTML = items.map(([t, v, sub, c]) => `<div class="card"><div class="mini">${t}</div><div class="num" style="font-size:22px;font-weight:700;margin:4px 0">${v}</div><div class="num mini ${c}">${sub}</div></div>`).join("");
    } catch (e) { $("#dash-global", el).innerHTML = `<div class="err">Gagal memuat global: ${H(e.message)}</div>`; }
    try {
      const tr = (await cgFetch("/search/trending")).coins.slice(0, 6);
      $("#dash-trend", el).innerHTML = `<div class="card" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="mini">🔥 Trending:</span>` +
        tr.map((x) => `<a class="chip on" href="#/assistant" data-tr="${H(x.item.id)}">${H(x.item.name)} <span class="mini">${x.item.market_cap_rank ? "#" + x.item.market_cap_rank : ""}</span></a>`).join("") + `</div>`;
    } catch { $("#dash-trend", el).innerHTML = ""; }
  })();

  /* movers + table */
  (async () => {
    try {
      const m = await M100();
      const srt = [...m].sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
      const box = (title, arr, up) => `<div class="card"><div style="font-weight:700;margin-bottom:8px">${title}</div><table>` +
        arr.map((c, i) => `<tr><td>${i + 1}</td><td><img src="${H(c.image)}" style="width:16px;height:16px;border-radius:50%;vertical-align:middle;margin-right:6px">${H(c.name)}</td><td class="num">${usd(c.current_price)}</td><td class="num ${cls(c.price_change_percentage_24h)}">${pct(c.price_change_percentage_24h)}</td></tr>`).join("") + `</table></div>`;
      $("#dash-movers", el).innerHTML = box(t("🚀 Top Gainers"), srt.slice(0, 5), true) + box(t("📉 Top Losers"), srt.slice(-5).reverse(), false);
      $("#dash-table", el).innerHTML = `<tr><th>#</th><th>${t("Coin")}</th><th>${t("Harga")}</th><th>${t("24 jam")}</th><th>${t("Market Cap")}</th><th>${t("Volume 24j")}</th></tr>` +
        m.slice(0, 40).map((c, i) => coinRowHTML(c, i)).join("");
    } catch (e) {
      $("#dash-movers", el).innerHTML = `<div class="err">Gagal memuat movers: ${H(e.message)}</div>`;
    }
    /* star clicks (delegated) */
    el.addEventListener("click", (e) => {
      const s = e.target.closest("[data-star]");
      if (s) { toggleStar(s.dataset.star); s.textContent = star(s.dataset.star) ? "★" : "☆"; }
      const r = e.target.closest("tr");
      if (r && !e.target.closest("[data-star]")) {
        const starEl = r.querySelector("[data-star]");
        if (starEl) showDetail(starEl.dataset.star);
      }
    });
    const showDetail = async (id) => {
      const det = $("#dash-detail", el);
      det.innerHTML = `<div class="card loading">Memuat grafik ${H(id)}…</div>`;
      try {
        const m = await M100();
        const c = m.find((x) => x.id === id);
        if (!c) { det.innerHTML = `<div class="empty">${t("Coin tidak ditemukan.")}</div>`; return; }
        const sp = c.sparkline_in_7d ? c.sparkline_in_7d.price : null;
        const mini = sp ? sparkSVG(sp, 640, 220, sp[sp.length - 1] >= sp[0] ? "#43e6a0" : "#ff6b6b") : "";
        det.innerHTML = `<div class="card"><div style="display:flex;gap:10px;align-items:center;margin-bottom:10px"><img src="${H(c.image)}" style="width:26px;height:26px;border-radius:50%"><b style="font-size:16px">${H(c.name)}</b> <span class="num ${cls(c.price_change_percentage_24h)}">${pct(c.price_change_percentage_24h)}</span></div><div id="chart-box">${mini}</div>
          <div style="display:flex;gap:6px;margin-top:10px">${[1, 7, 30, 90].map((d) => `<button class="btn ghost" data-days="${d}" style="padding:5px 10px;font-size:11px">${d}d</button>`).join("")}</div>
          <div class="mini" style="margin-top:8px">MC $${(c.market_cap / 1e9).toFixed(2)}B · Vol $${((c.total_volume || 0) / 1e9).toFixed(2)}B · 7d ${pct(c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d)} · 30d ${pct(c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d)} · <a href="#/assistant" style="color:var(--mint)">${t("Tanya AI Assistant soal")} ${H(c.symbol.toUpperCase())} →</a></div></div>`;
        det.querySelectorAll("[data-days]").forEach((b) => b.addEventListener("click", async () => {
          $("#chart-box", det).innerHTML = `<div class="loading">Memuat grafik ${b.dataset.days} hari…</div>`;
          $("#chart-box", det).innerHTML = await chartSVG(id, b.dataset.days);
        }));
      } catch (e) { det.innerHTML = `<div class="err">${H(e.message)}</div>`; }
    };
  })();

  /* wallet portfolio */
  if (window.CL && solAddr() && window.CL.portfolio) {
    const box = $("#dash-wallet", el);
    box.innerHTML = `<div class="card loading">Memuat portfolio ${H(solAddr().slice(0, 6))}…</div>`;
    try {
      const pf = await window.CL.portfolio(solAddr());
      const rows = pf.tokens.map((t) => `<tr><td>${H(t.name)} <span class="mini">${H(t.symbol || "")}</span></td><td class="num">${t.ui}</td><td class="num">${t.price != null ? usd(t.price) : "—"}</td><td class="num">${t.value != null ? usd(t.value) : "—"}</td></tr>`).join("");
      box.innerHTML = `<div class="card" style="overflow:auto">
        <div style="font-size:13px;margin-bottom:6px">${H(solAddr().slice(0, 6))}…${H(solAddr().slice(-4))} <span class="tag safe">Devnet</span></div>
        <div style="font-size:24px;font-weight:700">${usd2(pf.total)}</div><div class="mini" style="margin-bottom:10px">${t("Estimasi nilai portfolio (USD, harga CoinGecko)")}</div>
        <table><tr><th>${t("Token")}</th><th>${t("Jumlah")}</th><th>${t("Harga")}</th><th>${t("Nilai")}</th></tr>
        <tr><td><b>Solana</b> <span class="mini">SOL</span></td><td class="num">${pf.sol.toFixed(4)}</td><td class="num">${pf.solPrice != null ? usd(pf.solPrice) : "—"}</td><td class="num">${usd2(pf.solValue)}</td></tr>
        ${rows}</table>
        <div class="mini" style="margin-top:8px">${t("Read-only — CryptoLife hanya membaca data publik wallet, tidak pernah memegang kunci.")}</div></div>`;
    } catch (e) { box.innerHTML = `<div class="err">Gagal memuat portfolio: ${H(e.message)}</div>`; }
  }
}

/* ---------- TRUST / SECURITY ---------- */
(function trustInit() {
  const content = {
    privacy: `<h3>Kebijakan Privasi</h3><p class="mini" style="line-height:1.9">CryptoLife tidak memiliki akun, tidak meminta email, dan tidak menjual data. Semua data pengguna (radar aset, goals, hadiah, struk, watchlist) disimpan <b>lokal di browser kamu</b> (localStorage). Data yang keluar dari browser hanya: (1) permintaan harga & data pasar ke CoinGecko API, (2) alamat publik Solana untuk membaca saldo token (read-only). Kami tidak pernah mengirim private key, seed phrase, atau transaksi ke server kami.</p>`,
    tos: `<h3>Terms of Service</h3><p class="mini" style="line-height:1.9">CryptoLife adalah alat edukasi & produktivitas berbasis data pasar publik. Layanan disediakan "sebagaimana adanya" tanpa jaminan. Angka, konversi token, dan estimasi nilai bisa meleset dari harga eksekusi nyata. Kamu bertanggung jawab penuh atas transaksi yang kamu tanda tangani di wallet sendiri. Demo transaksi berjalan di <b>Solana Devnet</b> dengan token test, bukan aset bernilai.</p>`,
    security: `<h3>Keamanan & Izin Wallet</h3><p class="mini" style="line-height:1.9">Saat kamu connect wallet (Phantom / Solflare / Backpack), CryptoLife hanya meminta izin <b>membaca alamat publik & saldo</b> (read-only). Transaksi pembayaran hanya dibuat dan ditandatangani <b>oleh wallet kamu sendiri</b> — kami tidak pernah melihat, menyimpan, atau meminta <b>seed phrase / private key</b>. Selalu periksa nominal sebelum menandatangani. Koneksi ke jaringan: Solana <b>Devnet</b> (token test).</p>`,
  };
  let m = null;
  const open = (k) => {
    if (!m) {
      m = document.createElement("div");
      m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;z-index:9999";
      m.innerHTML = '<div id="trust-body" style="background:var(--card,#111);color:var(--foreground,#eee);border:1px solid var(--border,#333);border-radius:16px;padding:24px;max-width:480px;width:90%;font-size:13px"></div>';
      m.addEventListener("click", (e) => { if (e.target === m) m.style.display = "none"; });
      document.body.appendChild(m);
    }
    $("#trust-body", m).innerHTML = content[k] + '<div style="text-align:right;margin-top:14px"><button class="btn" style="padding:6px 14px;font-size:12px" onclick="this.closest(\'div[style*=fixed]\').style.display=\'none\'">Tutup</button></div>';
    m.style.display = "flex";
  };
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-trust]"); if (t) open(t.dataset.trust); });
})();

function trustStamp() {
  const f = document.querySelector("footer");
  if (!f || f.dataset.stamped) return;
  f.dataset.stamped = "1";
  f.innerHTML = `<span>CryptoLife — ${t("data pasar live")} <a href="https://www.coingecko.com" target="_blank" style="color:var(--mint)">CoinGecko API</a> · ${t("diperbarui")} <span id="trust-upd">${t("baru saja")}</span></span>
  <span style="display:flex;gap:12px;flex-wrap:wrap">
    <a href="javascript:void(0)" data-trust="privacy">${t("Privasi")}</a>
    <a href="javascript:void(0)" data-trust="tos">${t("Terms of Service")}</a>
    <a href="javascript:void(0)" data-trust="security">${t("Keamanan & Izin Wallet")}</a>
    <span>${t("Bukan saran keuangan. ⚠️ Risiko crypto tinggi.")}</span>
    <span>${t("Tidak pernah meminta seed phrase / private key 🔒")}</span>
  </span>`;
}
trustStamp();
setInterval(() => { const u = document.getElementById("trust-upd"); if (u) u.textContent = new Date().toLocaleTimeString("id-ID"); }, 60000);

/* ---------- AI ASSISTANT (data-driven, CoinGecko) ---------- */
async function AIanswer(q) {
  const s = q.toLowerCase().trim();
  const m = await M100();
  const find = (name) => m.find((c) => c.id === name || c.symbol.toLowerCase() === name.toLowerCase() || c.name.toLowerCase().includes(name.toLowerCase()));
  const CA_RE = /(1[A-HJ-NP-Za-km-z1-9]{32,}|0x[a-fA-F0-9]{40})/;
  const caMatch = s.match(CA_RE);
  const table = (c) => `<table><tr><th></th><th>Harga</th><th>24j</th><th>7d</th><th>30d</th><th>MC</th></tr><tr><td><b>${H(c.name)}</b></td><td class="num">${usd(c.current_price)}</td><td class="num ${cls(c.price_change_percentage_24h)}">${pct(c.price_change_percentage_24h)}</td><td class="num ${cls(c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d)}">${pct(c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d)}</td><td class="num ${cls(c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d)}">${pct(c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d)}</td><td class="num">$${(c.market_cap / 1e9).toFixed(2)}B</td></tr></table>`;
  const riskOf = (c) => {
    const c24 = c.price_change_percentage_24h || 0, c7 = c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d ?? 0, c30 = c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d ?? 0;
    const vol30 = Math.abs(c30) > 25, vol7 = Math.abs(c7) > 12, drop = c24 < -8;
    const level = drop && vol30 ? "hot" : drop || vol30 || vol7 ? "mid" : "safe";
    const msg = level === "hot" ? `Risiko tinggi: ${H(c.symbol.toUpperCase())} anjlok ${pct(c24)} hari ini dengan volatilitas 30 hari ${pct(c30)}. Jangan FOMO menambah posisi; periksa berita dulu.`
      : level === "mid" ? `Waspada: pergerakan 24 jam ${pct(c24)}, 7 hari ${pct(c7)}, 30 hari ${pct(c30)} — volatilitas di atas normal. Ukur posisi dengan dana yang siap berayun.`
      : `Risiko tergolong wajar: pergerakan 24 jam ${pct(c24)}, 7 hari ${pct(c7)}. Tidak ada sinyal abnormal.`;
    return `<span class="tag ${level}">${t(level === "hot" ? "Hati-hati" : level === "mid" ? "Waspada" : "Aman")}</span><div class="mini" style="margin-top:6px;max-width:46ch">${msg}</div>`;
  };
  if (caMatch) {
    const ca = caMatch[0];
    let hit = null, net = null;
    for (const n of ["solana", "eth", "base", "arbitrum", "optimism", "avax", "polygon_pos", "bsc"]) {
      try { const r = await cgFetch("/onchain/networks/" + n + "/tokens/" + encodeURIComponent(ca)); if (r && r.data && r.data.attributes && r.data.attributes.price_usd != null) { hit = r.data; net = n; break; } } catch {}
    }
    if (!hit) return `<b>Token tidak terindeks CoinGecko.</b><div class="mini" style="margin-top:6px;line-height:1.8">CA tidak ditemukan di jaringan yang didukung, atau terlalu baru/tak likuid. <b>Sinyal: ekstra hati-hati</b> — tak terindeks sering berarti likuiditas nyaris nol & risiko rugpull tinggi. Coba juga halaman <a href="#/guardian" style="color:var(--mint)">Guardian</a>.</div>`;
    const a = hit.attributes, liq = Number(a.total_reserve_in_usd) || 0, vol = Number(a.volume_usd) || 0, fdv = Number(a.fdv_usd) || 0;
    const f = (v) => v >= 1e9 ? "$" + (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? "$" + (v / 1e6).toFixed(2) + "M" : "$" + v.toFixed(0);
    const flags = [];
    if (liq < 50000) flags.push("likuiditas sangat tipis (<$50K)");
    else if (liq < 250000) flags.push("likuiditas tipis (<$250K)");
    if (vol > 0 && liq > 0 && vol / liq > 10) flags.push("volume/likuiditas tidak normal (indikasi wash trading)");
    if (fdv > 0 && liq > 0 && fdv / liq > 500) flags.push("FDV >> likuiditas (risiko emisi/dump)");
    if (!a.coingecko_coin_id) flags.push("tanpa data historis CoinGecko");
    return `<b>${H(a.name || "Token")}</b> <span class="mini">(${H((a.symbol || "?").toUpperCase())} · ${H(net)})</span>
      <div class="mini" style="margin:6px 0">Harga ${usd(Number(a.price_usd))} · Likuiditas ${f(liq)} · Vol 24j ${f(vol)} · FDV ${f(fdv)}</div>
      ${flags.length ? `<span class="tag ${flags.length > 1 ? "hot" : "mid"}">${flags.length > 1 ? "Hati-hati" : "Waspada"}</span><div class="mini" style="margin-top:6px">Sinyal: ${H(flags.join("; "))}.</div>` : `<span class="tag safe">Aman</span><div class="mini" style="margin-top:6px">Struktur pasar terlihat sehat.</div>`}`;
  }
  if (/^(hai|halo|hi|hello|menu|bantuan|help|apa yang bisa)/.test(s)) {
    return `${t("Aku asisten CryptoLife — semua jawaban dihitung dari <b>data live CoinGecko</b>. Coba tanya:<br>• <b>harga bitcoin</b> / \"solana naik ya?\"<br>• <b>bandingkan sol dan eth</b><br>• <b>pasar hari ini</b> / <b>trending</b><br>• <b>risiko dogecoin</b> atau <b>risiko &lt;tempel CA&gt;</b><br>• <b>gainers / losers</b>")}`;
  }
  if (/pasar|market|global|kapitalisasi|dominance|dominansi|overview/.test(s)) {
    const g = (await cgFetch("/global")).data;
    const srt = [...m].sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
    return `${t("<b>Ringkasan pasar:</b>")}<div class="mini" style="margin:6px 0;line-height:1.8">${t("Total MC")} <b>$${(g.total_market_cap.usd / 1e12).toFixed(3)}T</b> (${pct(g.market_cap_change_percentage_24h_usd)} 24j) · Volume 24j <b>$${(g.total_volume.usd / 1e9).toFixed(2)}B</b> · BTC dominance ${(g.market_cap_percentage.btc).toFixed(1)}%</div>
      🚀 ${t("Gainers")}: ${srt.slice(0, 3).map((c) => `${H(c.symbol.toUpperCase())} ${pct(c.price_change_percentage_24h)}`).join(", ")}<br>
      📉 ${t("Losers")}: ${srt.slice(-3).reverse().map((c) => `${H(c.symbol.toUpperCase())} ${pct(c.price_change_percentage_24h)}`).join(", ")}`;
  }
  if (/trending|hot|viral/.test(s)) {
    const tr = (await cgFetch("/search/trending")).coins.slice(0, 7);
    return `${t("<b>🔥 Trending sekarang:</b>")}<br>` + tr.map((x) => `• ${H(x.item.name)} (${H(x.item.symbol)}) ${x.item.market_cap_rank ? "· rank #" + x.item.market_cap_rank : ""} ${x.item.data && x.item.data.price_change_percentage_24h ? "· " + x.item.data.price_change_percentage_24h.usd + "% 24j" : ""}`).join("<br>") + `<div class="mini" style="margin-top:6px">${t("Trending = koin yang paling banyak dicari di CoinGecko, bukan rekomendasi beli.")}</div>`;
  }
  if (/gainer|naik paling|losers?|anjlok paling|turun paling/.test(s)) {
    const srt = [...m].sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
    return `${t("<b>🚀 Gainers 24j:</b>")} ${srt.slice(0, 3).map((c) => `${H(c.name)} ${pct(c.price_change_percentage_24h)}`).join(", ")}<br>${t("<b>📉 Losers 24j:</b>")} ${srt.slice(-3).reverse().map((c) => `${H(c.name)} ${pct(c.price_change_percentage_24h)}`).join(", ")}`;
  }
  const cmp = s.match(/(?:bandingkan|compare)\s+([a-z0-9 ]+?)\s+(?:dan|dengan|vs|and)\s+([a-z0-9 ]+)/);
  if (cmp) {
    const a = find(cmp[1].trim().replace(/^sol$/i, "solana")), b = find(cmp[2].trim().replace(/^eth$/i, "ethereum"));
    if (a && b) {
      const score = (c) => (c.market_cap || 0) + (c.total_volume || 0) * 3 + (c.price_change_percentage_24h > 0 ? 1e9 : 0);
      const best = score(a) >= score(b) ? a : b;
      return `<b>${H(a.symbol.toUpperCase())}</b> vs <b>${H(b.symbol.toUpperCase())}</b><table><tr><th></th><th>${H(a.symbol.toUpperCase())}</th><th>${H(b.symbol.toUpperCase())}</th></tr>
        <tr><td>Harga</td><td class="num">${usd(a.current_price)}</td><td class="num">${usd(b.current_price)}</td></tr>
        <tr><td>24 jam</td><td class="num ${cls(a.price_change_percentage_24h)}">${pct(a.price_change_percentage_24h)}</td><td class="num ${cls(b.price_change_percentage_24h)}">${pct(b.price_change_percentage_24h)}</td></tr>
        <tr><td>7 hari</td><td class="num ${cls(a.price_change_percentage_7d_in_currency ?? a.price_change_percentage_7d)}">${pct(a.price_change_percentage_7d_in_currency ?? a.price_change_percentage_7d)}</td><td class="num ${cls(b.price_change_percentage_7d_in_currency ?? b.price_change_percentage_7d)}">${pct(b.price_change_percentage_7d_in_currency ?? b.price_change_percentage_7d)}</td></tr>
        <tr><td>Market cap</td><td class="num">$${(a.market_cap / 1e9).toFixed(2)}B</td><td class="num">$${(b.market_cap / 1e9).toFixed(2)}B</td></tr></table>
        <div class="mini" style="margin-top:8px">Skor momentum + likuiditas menempatkan <b>${H(best.symbol.toUpperCase())}</b> ${t("lebih kuat hari ini. Ini bukan rekomendasi beli/jual — selalu DYOR.")}</div>`;
    }
    return `Aku tidak mengenali salah satu koinnya. Coba "bandingkan solana dan ethereum".`;
  }
  const rk = s.match(/risiko|risk|dangerous|bahaya|aman kah|amanakah/);
  if (rk) {
    const nm = s.replace(/risiko|risk|bahaya|aman kah|amanakah|dari|untuk|koin|coin|token|\?/g, "").trim();
    const c = find(nm || "bitcoin");
    if (c) return `<b>Analisa risiko ${H(c.name)}</b>${table(c)}<div style="margin-top:8px">${riskOf(c)}</div>`;
    return `Sebutkan koinnya, mis. "risiko dogecoin", atau tempel CA token.`;
  }
  const why = s.match(/kenapa|why|kok|gimana/) ;
  if (why) {
    const c = find(s.replace(/kenapa|why|kok|gimana|naik|turun|dong|ya|hari ini|\?/g, "").trim());
    if (c) {
      const c24 = c.price_change_percentage_24h || 0, volR = c.total_volume / c.market_cap;
      return `<b>${H(c.name)}</b> hari ini ${c24 >= 0 ? "naik" : "turun"} ${pct(Math.abs(c24))} → ${usd(c.current_price)}.<div class="mini" style="margin-top:6px;line-height:1.8">Konteks objektif: volume 24j $${((c.total_volume || 0) / 1e9).toFixed(2)}B (${(volR * 100).toFixed(1)}% dari MC), 7 hari ${pct(c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d)}, 30 hari ${pct(c.price_change_percentage_30d_in_currency ?? c.price_change_percentage_30d)}. Pergerakan besar biasanya dipicu berita/updated listing — cek berita sebelum bereaksi. Aku menghitung dari data CoinGecko live, bukan prediksi.</div>`;
    }
  }
  const c = find(s.replace(/harga|price|berapa|berapa sih|kurs|sekarang|hari ini|\?/g, "").trim());
  if (c) return `<b>${H(c.name)} (${H(c.symbol.toUpperCase())})</b>${table(c)}<div style="margin-top:8px">${riskOf(c)}</div>`;
  return `${t("Hmm, aku belum paham yang itu. Aku bisa: <b>harga &lt;koin&gt;</b>, <b>bandingkan X dan Y</b>, <b>pasar hari ini</b>, <b>trending</b>, <b>gainers</b>, <b>risiko &lt;koin/CA&gt;</b>. Semua dari data live CoinGecko.")}`;
}
async function Assistant(el) {
  el.innerHTML = `<div class="eyebrow">${t("AI Assistant")}</div><h2>${t("Tanya pasar, jawaban dari data live")}</h2>
  <p class="lead" style="margin-bottom:18px">${t("Asisten ini menghitung jawaban langsung dari <b>CoinGecko API</b> — harga, movers, trending, risiko, dan perbandingan token. Tempel CA token untuk analisa risiko instan.")}</p>
  <div class="split-2"><div class="panel" style="min-height:340px;display:flex;flex-direction:column">
    <div id="ai-log" style="flex:1;overflow:auto;font-size:13px;line-height:1.8"></div>
    <div class="row" style="margin-top:12px">
      <input id="ai-in" type="text" placeholder="${t("mis. bandingkan sol dan eth")}" style="flex:1;background:transparent;border:1px solid var(--border,#333);color:inherit;border-radius:10px;padding:10px 12px;font:inherit">
      <button class="btn primary" id="ai-go">${t("Kirim")}</button>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
      ${[[LANG() === "en" ? "market today" : "pasar hari ini", LANG() === "en" ? "trending" : "trending", LANG() === "en" ? "bitcoin price" : "harga bitcoin", LANG() === "en" ? "compare SOL and ETH" : "bandingkan sol dan eth", LANG() === "en" ? "dogecoin risk" : "risiko dogecoin"]].map((x) => [x]).flat().map((x) => `<button class="btn ghost" data-ai="${H(x)}" style="padding:5px 10px;font-size:11px">${H(x)}</button>`).join("")}
    </div>
  </div>
  <div class="panel out"><div class="mini" style="line-height:2">
    <b>${t("Contoh pertanyaan:")}</b><br>
    • ${t("pasar hari ini — ringkasan global + movers")}<br>
    • ${t("trending — koin paling dicari")}<br>
    • ${t("bandingkan sol dan eth — tabel perbandingan")}<br>
    • ${t("risiko dogecoin — sinyal Guardian")}<br>
    • ${t("tempel CA — analisa onchain token")}<br>
    <br>${t("⚠️ Bukan saran keuangan. Semua angka live dari CoinGecko.")}
  </div></div></div>`;
  const log = $("#ai-log", el);
  const add = (who, html) => { const d = document.createElement("div"); d.style.cssText = "margin-bottom:12px;padding:10px 12px;border-radius:10px;background:var(--bg2,rgba(255,255,255,.04))"; d.innerHTML = `<div class="mini" style="margin-bottom:4px">${who}</div>${html}`; log.appendChild(d); log.scrollTop = log.scrollHeight; };
  add("🤖 Assistant", await AIanswer(LANG() === "en" ? "hello" : "hai"));
  const ask = async (q) => {
    if (!q.trim()) return;
    add(LANG() === "en" ? "🧑 You" : "🧑 Kamu", H(q));
    add("🤖 Assistant", `<div class="loading">Menghitung dari data CoinGecko…</div>`);
    const html = await AIanswer(q);
    log.lastChild.innerHTML = `<div class="mini" style="margin-bottom:4px">🤖 Assistant</div>${html}`;
    log.scrollTop = log.scrollHeight;
  };
  $("#ai-go", el).addEventListener("click", () => { ask($("#ai-in", el).value); $("#ai-in", el).value = ""; });
  $("#ai-in", el).addEventListener("keydown", (e) => { if (e.key === "Enter") { ask($("#ai-in", el).value); $("#ai-in", el).value = ""; } });
  el.querySelectorAll("[data-ai]").forEach((b) => b.addEventListener("click", () => ask(b.dataset.ai)));
}

/* ---------- SPLITPAY ---------- */
async function SplitPay(el) {
  el.innerHTML = `
  <div class="eyebrow">${t("SplitPay")}</div><h2>${t("Patungan, tiap orang beda token")}</h2>
  <p class="lead" style="margin-bottom:22px">${t("Masukkan total tagihan dan peserta. Tiap orang pilih token yang dia pegang — kita hitung berapa token yang harus dia kirim, pakai harga live.")}</p>
  <div class="split-2">
    <div class="panel">
      <div class="row">
        <div class="field"><label>${t("Total tagihan (USD)")}</label><input id="sp-amount" type="number" min="0" step="0.01" value="42.50"></div>
        <div class="field"><label>${t("Jumlah orang")}</label><input id="splitn" type="number" min="1" max="8" value="3"></div>
      </div>
      <div id="ppl"></div>
      <button class="btn primary" id="calc">${t("Hitung pembagian")}</button>
      <div class="hint" style="margin-top:10px;font-size:12px">
        💠 Pilih token <b>USDC</b> atau <b>SOL</b> per peserta untuk eksekusi transaksi nyata di Solana Devnet.
        Butuh test dana? <a href="https://faucet.solana.com" target="_blank" style="color:var(--mint,#43e6a0)">faucet.solana.com</a> (SOL) ·
        <a href="https://faucet.circle.com" target="_blank" style="color:var(--mint,#43e6a0)">faucet.circle.com</a> (USDC devnet).
      </div>
    </div>
    <div><div class="panel out" id="spout"><div class="empty">${t("Isi form lalu klik “Hitung pembagian”.")}</div></div></div>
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
        <div class="field"><label>${t("Orang")} ${i + 1}</label><input class="sp-name" value="${H(names[i])}"></div>
        <div class="field"><label>${t("Token yang dipakai")}</label><select class="sp-coin"></select></div>
        <div class="field"><label>${t("Alamat Solana (opsional)")}</label><input class="sp-sol" placeholder="${t("Alamat wallet Solana penerima")}"></div>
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
        rows += `<div class="kv"><span class="mini">${t("Bayar onchain (Devnet)")}</span><button class="btn" style="padding:6px 12px;font-size:12px" data-pay="${i}">${t("Kirim")} ${H(opt.dataset.sym)} ${t("via Phantom →")}</button><div id="pay-status-${i}" class="mini" style="margin-top:6px"></div></div>`;
      }
      rows += `<div class="kv"><span>${H(nm)} · ${H(opt.dataset.name)}</span><span class="num">${qty != null ? qty.toPrecision(5) + " " + H(opt.dataset.sym) : "?"} <span class="mini">(${usd2(share)})</span></span></div>`
        + (pay ? `<div class="kv"><span class="mini">${t("Solana Pay ·")} ${H(nm)}</span><a href="${H(pay)}" style="color:var(--mint);font-size:12px;word-break:break-all">${H(pay.slice(0, 60))}…</a></div>` : "");
    });
    $("#spout").innerHTML = `
      <div class="kv"><span>Total</span><span class="num">${usd2(amount)}</span></div>
      <div class="kv"><span>Per orang</span><span class="num">${usd2(share)}</span></div>
      ${rows}
      ${miss.length ? `<div class="err" style="margin-top:12px">Harga ${H(miss.join(", "))} tidak tersedia.</div>`
        : `<p class="hint" style="margin-top:12px">${t("Klik")} <b>${t("Kirim via Phantom")}</b> ${t(" untuk eksekusi transaksi nyata di Solana <b>Devnet</b> (nominal di-quote dari harga CoinGecko saat itu). Link Solana Pay tetap tersedia untuk pembayaran manual.")}</p>`}`;

    const symPrice = (sym) => priceOf(list, sym === "SOL" ? "solana" : "usd-coin");
    $("#spout").querySelectorAll("[data-pay]").forEach((b) => b.addEventListener("click", async () => {
      const job = payJobs[+b.dataset.pay];
      const st = $("#pay-status-" + job.i);
      if (!solAddr()) { st.innerHTML = `<span class="bad">Connect wallet dulu.</span>`; return; }
      b.disabled = true;
      st.innerHTML = `<span class="mini">Menunggu konfirmasi Phantom…</span>`;
      try {
        const res = await window.CL.pay({ payerPk: solAddr(), recipient: job.recipient, qtyUi: job.qty, sym: job.sym, mint: job.mint, onStep: (s) => { st.innerHTML = `<span class="mini">${H(s)}</span>`; } });
        st.innerHTML = `<span class="ok">✓ ${H(res.kind)} ${t("terkirim!")}</span> <a href="${H(res.explorer)}" target="_blank" style="color:var(--mint);font-size:12px">Lihat di Explorer →</a>`;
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
  el.innerHTML = `<div class="eyebrow">${t("Receipt")}</div><h2>${t("Struk transaksi yang bisa dipahami manusia")}</h2>
  <p class="lead" style="margin-bottom:20px">Bikin struk dari transaksi crypto-mu: nominal token, nilai fiat saat ini, ID struk, dan catatan. Struk tersimpan di server.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Judul transaksi</label><input id="r-title" placeholder="Beli kopi — Kopi Kenangan"></div>
      <div class="row">
        <div class="field"><label>Coin</label><select id="r-coin"></select></div>
        <div class="field"><label>Jumlah token</label><input id="r-amt" type="number" step="0.00001" min="0" value="0.001"></div>
      </div>
      <button class="btn primary" id="r-save">${t("Buat & simpan struk")}</button>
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
  el.innerHTML = `<div class="eyebrow">GiftCrypto</div><h2>${t("Hadiah yang tidak pernah kehabisan stok")}</h2>
  <p class="lead" style="margin-bottom:22px">Pilih koin, nominal, tulis pesan. Nilai hadiah dihitung live dari harga pasar, kartunya langsung jadi, dan tersimpan.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Untuk siapa</label><input id="g-rcp" placeholder="Nama / @username" maxlength="60"></div>
      <div class="row">
        <div class="field"><label>Coin</label><select id="g-coin"></select></div>
        <div class="field"><label>Jumlah</label><input id="g-amt" type="number" step="0.0001" min="0" value="0.05"></div>
      </div>
      <div class="field"><label>Pesan</label><input id="g-msg" placeholder="Selamat wisuda!" maxlength="120"></div>
      <button class="btn primary" id="g-btn">${t("Buat kartu hadiah")}</button>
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
  el.innerHTML = `<div class="eyebrow">Crypto Translator</div><h2>${t("Terjemahkan blockchain ke bahasa manusia")}</h2>
  <p class="lead" style="margin-bottom:22px">Tempel cerita transaksi (swap, transfer, fee, approve) — kami jelaskan artinya untuk dompetmu, pakai harga live sebagai acuan.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Cerita transaksi</label><textarea id="t-in" placeholder="Contoh: swap 0.5 SOL jadi USDC, fee network 0.000005 SOL"></textarea></div>
      <div class="row" style="margin-bottom:12px">
        <button class="btn" data-ex="swap">${t("Contoh: swap")}</button>
        <button class="btn" data-ex="fee">${t("Contoh: fee hangus")}</button>
        <button class="btn" data-ex="gift">${t("Contoh: kirim")}</button>
      </div>
      <button class="btn primary" id="t-go">${t("Terjemahkan")}</button>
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
  el.innerHTML = `<div class="eyebrow">Where Did My Crypto Go?</div><h2>${t("Ke mana crypto-ku pergi?")}</h2>
  <p class="lead" style="margin-bottom:22px">Tempel isi wallet-mu (satu baris = satu aset, format “simbol jumlah”). Kami hitung nilai live dan tunjukkan komposisinya.</p>
  <div class="split-2">
    <div class="panel">
      <div class="field"><label>Holdings</label><textarea id="s-in">sol 12.5
eth 0.8
btc 0.05
usdc 340
bonk 25000000</textarea></div>
      <button class="btn primary" id="s-go">${t("Analisis")}</button>
    </div>
    <div class="panel" id="s-out"><div class="empty">${t("Klik “Analisis” untuk melihat breakdown.")}</div></div>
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
  el.innerHTML = `<div class="eyebrow">${t("Guardian")}</div><h2>${t("Waspadai pergerakan & risiko asetmu")}</h2>
  <p class="lead" style="margin-bottom:22px">${t("Pilih aset untuk dipantau. Guardian memberi sinyal berbahasa manusia — tenang, waspada, atau hati-hati — berdasarkan pergerakan 24 jam sampai 30 hari.")}</p>
  <div class="panel" style="margin-bottom:18px"><div class="row" style="align-items:end">
    <div class="field" style="margin:0"><label>${t("Tambah aset ke radar")}</label><select id="gd-coin"></select></div>
    <button class="btn primary" id="gd-add" style="flex:0 0 auto">${t("Tambah")}</button>
    <div id="gd-chips" style="flex:2;display:flex;gap:6px;flex-wrap:wrap;align-items:center"></div>
  </div></div>
  <div class="panel" style="margin-bottom:18px">
    <div class="row" style="align-items:end">
      <div class="field" style="flex:3;margin:0"><label>${t("Analisa Contract Address (CA) — Solana, Ethereum, Base, dst")}</label>
        <input id="gd-ca" type="text" placeholder="${t("Tempel mint / contract address, mis. EPjFWdd5…Dt1v atau 0xA0b86991…")}"></div>
      <button class="btn primary" id="gd-ca-go" style="flex:0 0 auto">${t("Analisa CA")}</button>
    </div>
    <div id="gd-ca-out" style="margin-top:12px"></div>
  </div>
  <div id="gd-body" class="loading">Memuat data pasar…</div>`;
  const list = await coins();
  $("#gd-coin").innerHTML = list.map((c) => `<option value="${H(c.id)}">${H(c.name)}</option>`).join("");
  const state = new Set(["bitcoin", "ethereum", "solana", "dogecoin"]);
  const chips = () => { $("#gd-chips").innerHTML = [...state].map((s) => `<span class="chip on">${H(s)} <b style="cursor:pointer" data-rm="${H(s)}">✕</b></span>`).join("") || `<span class="mini">${t("Radar kosong")}</span>`; };
  $("#gd-add").addEventListener("click", () => { state.size >= 8 ? state.delete(state.values().next().value) : null; state.add($("#gd-coin").value); render(); });

  /* --- Analisa CA (onchain token) --- */
  const CA_NETS = ["solana", "eth", "base", "arbitrum", "optimism", "avax", "polygon_pos", "bsc"];
  const caRow = (l, v, c) => `<tr><td>${l}</td><td class="num ${c || ""}">${v}</td></tr>`;
  async function analyzeCA() {
    const out = $("#gd-ca-out");
    const ca = $("#gd-ca").value.trim();
    if (!ca) { out.innerHTML = `<div class="mini">${t("Masukkan address dulu.")}</div>`; return; }
    if (ca.length < 26) { out.innerHTML = `<div class="mini">${t("Address terlihat terlalu pendek — cek lagi.")}</div>`; return; }
    out.innerHTML = `<div class="loading">${t("Mencari token di 8 jaringan (Solana, Ethereum, Base, …)…")}</div>`;
    let hit = null, net = null;
    for (const n of CA_NETS) {
      try {
        const r = await cgFetch("/onchain/networks/" + n + "/tokens/" + encodeURIComponent(ca));
        if (r && r.data && r.data.attributes && r.data.attributes.price_usd !== null && r.data.attributes.price_usd !== undefined) { hit = r.data; net = n; break; }
      } catch {}
    }
    if (!hit) {
      out.innerHTML = `<div class="card"><b>${t("Token tidak terindeks di CoinGecko onchain.")}</b>
        <div class="mini" style="margin-top:8px;line-height:1.8">Address tidak ditemukan di jaringan yang didukung (solana, eth, base, arbitrum, optimism, avax, polygon, bsc), atau token terlalu baru/tak likuid.
        <b style="color:var(--hot,#ff6b6b)">${t("Sinyal Guardian: ekstra hati-hati")}</b> — ${t("token tak terindeks sering berarti likuiditas nyaris nol, risiko honeypot/rugpull tinggi, dan tidak ada data historis untuk diverifikasi.")}</div></div>`;
      return;
    }
    const a = hit.attributes;
    const img = a.image_url ? `<img src="${H(a.image_url)}" style="width:28px;height:28px;border-radius:50%;vertical-align:middle;margin-right:8px">` : "";
    const liq = Number(a.total_reserve_in_usd) || 0, vol = Number(a.volume_usd) || 0, fdv = Number(a.fdv_usd) || 0;
    const usdF = (v) => v >= 1e9 ? "$" + (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? "$" + (v / 1e6).toFixed(2) + "M" : v >= 1e3 ? "$" + (v / 1e3).toFixed(1) + "K" : "$" + v.toFixed(2);
    const flags = [];
    if (liq < 50000) flags.push(t("Likuiditas sangat tipis (<$50K) — harga mudah dimanipulasi & sulit keluar posisi"));
    else if (liq < 250000) flags.push(t("Likuiditas tipis (<$250K) — slippage besar untuk posisi kecil pun"));
    if (vol > 0 && liq > 0 && vol / liq > 10) flags.push(t("Volume/likuiditas tinggi tidak normal — indikasi wash trading"));
    if (fdv > 0 && liq > 0 && fdv / liq > 500) flags.push(t("FDV jauh melebihi likuiditas — supply besar terkunci, risiko emisi/dump"));
    if (!a.coingecko_coin_id) flags.push(t("Tidak ada data historis CoinGecko — token baru atau tak diverifikasi"));
    const level = flags.length >= 2 ? "hot" : flags.length === 1 ? "mid" : "safe";
    const msg = level === "hot" ? t("HATI-HATI: ") + flags[0] + (flags[1] ? ". " + flags[1] : "") : level === "mid" ? flags[0] : t("Struktur pasar token ini terlihat sehat: likuiditas memadai, tidak ada sinyal manipulasi.");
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
        ${caRow(t("Harga live"), usd(parseFloat(a.price_usd)))}
        ${hist}
        ${caRow(t("Likuiditas (reserve)"), usdF(liq), liq < 50000 ? "bad" : "")}
        ${caRow(t("Volume 24 jam"), usdF(vol))}
        ${fdv ? caRow(t("FDV"), usdF(fdv)) : ""}
        ${a.market_cap_usd ? caRow(t("Market cap"), usdF(parseFloat(a.market_cap_usd))) : ""}
        ${caRow(t("Sinyal Guardian"), `<span class="tag ${level}">${t(level === "hot" ? "Hati-hati" : level === "mid" ? "Waspada" : "Aman")}</span><div class="mini" style="margin-top:5px;max-width:44ch">${H(msg)}</div>`)}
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
    if (!state.size) { body.innerHTML = `<div class="empty">${t("Tambahkan minimal satu aset.")}</div>`; return; }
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
            <td><span class="tag ${level}">${t(level === "hot" ? "Hati-hati" : level === "mid" ? "Waspada" : "Aman")}</span><div class="mini" style="margin-top:5px;max-width:36ch">${H(msg)}</div></td></tr>`;
        }).join("") + `</table></div>`;
    } catch (e) { body.innerHTML = `<div class="err">Gagal memuat: ${H(e.message)}</div>`; }
  }
  render();
}


/* ---------- GOALS ---------- */
async function Goals(el) {
  el.innerHTML = `<div class="eyebrow">Crypto Goals</div><h2>${t("Target tabungan crypto")}</h2>
  <p class="lead" style="margin-bottom:22px">Tetapkan target dalam jumlah token — progresnya dihitung ke nilai fiat live, dan tersimpan (lihat mode situs di banner atas).</p>
  <div class="split-2">
    <div class="panel">
      <div class="row">
        <div class="field"><label>Coin</label><select id="go-coin"></select></div>
        <div class="field"><label>Target (token)</label><input id="go-target" type="number" step="0.0001" min="0" value="1"></div>
      </div>
      <div class="field"><label>Catatan (opsional)</label><input id="go-note" placeholder="Dana liburan 2027" maxlength="120"></div>
      <button class="btn primary" id="go-create">${t("Buat target")}</button>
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
          <button class="iconbtn" data-del="${g.id}">${t("Hapus")}</button></div>
          <div class="num" style="display:flex;justify-content:space-between;margin:10px 0 6px"><span>${g.saved_amount} / ${g.target_amount} ${H((g.coin || "").toUpperCase())}</span><span class="mini">${fiat != null ? "≈ " + usd2(fiat) + " / " + usd2(tfiat) : ""}</span></div>
          <div class="bar"><i style="width:${done}%"></i></div>
          <div style="display:flex;gap:8px;margin-top:12px;align-items:center">
            <input type="number" step="0.0001" min="0" value="${g.saved_amount}" data-save="${g.id}" style="max-width:150px">
            <button class="btn" data-upd="${g.id}">${t("Update tabungan")}</button>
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
  el.innerHTML = `<div class="eyebrow">Crypto Travel</div><h2>${t("Anggarkan liburan pakai crypto")}</h2>
  <p class="lead" style="margin-bottom:22px">Total budget, berapa hari, dan token bekalnya. Kami hitung budget harian dalam token plus saran komposisi stabil vs volatil dari pergerakan 30 hari.</p>
  <div class="split-2">
    <div class="panel">
      <div class="row">
        <div class="field"><label>Total budget (USD)</label><input id="tv-budget" type="number" min="0" value="1500"></div>
        <div class="field"><label>Jumlah hari</label><input id="tv-days" type="number" min="1" value="7"></div>
      </div>
      <div class="field"><label>Token bekal</label><select id="tv-coin"></select></div>
      <button class="btn primary" id="tv-go">${t("Susun rencana")}</button>
    </div>
    <div class="panel out" id="tv-out"><div class="empty">${t("Isi form lalu klik “Susun rencana”.")}</div></div>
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
const ROUTES = { "/": Home, "/assistant": Assistant, "/splitpay": SplitPay, "/receipt": Receipt, "/gift": Gift, "/translator": Translator, "/spending": Spending, "/guardian": Guardian, "/goals": Goals, "/travel": Travel };
const NAV = [["/", "Dashboard"], ["/assistant", "AI Assistant"], ["/splitpay", "SplitPay"], ["/receipt", "Receipt"], ["/gift", "Gift"], ["/translator", "Translator"], ["/spending", "Spending"], ["/guardian", "Guardian"], ["/goals", "Goals"], ["/travel", "Travel"]];
function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  $("#nav").innerHTML = NAV.map(([p, n]) => `<a href="#${p}" class="${p === path ? "on" : ""}">${t(n)}</a>`).join("");
  $("#view").innerHTML = `<div class="loading">${t("Memuat…")}</div>`;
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


/* ---------- language switcher ---------- */
(function langInit() {
  const mk = () => {
    const b = document.createElement("button");
    b.className = "btn ghost";
    b.id = "lang-btn";
    b.style.cssText = "padding:7px 10px;font-size:11px;flex:none;margin-left:6px";
    b.title = "Ganti bahasa / Switch language";
    return b;
  };
  const upd = () => { const b = document.getElementById("lang-btn"); if (b) b.textContent = (LANG() === "en" ? "🌐 EN" : "🌐 ID"); };
  const bind = () => {
    let b = document.getElementById("lang-btn");
    if (!b) { b = mk(); const sol = document.getElementById("sol-btn"); sol && sol.parentNode.insertBefore(b, sol); }
    if (!b.dataset.bound) { b.dataset.bound = "1"; b.addEventListener("click", () => { localStorage.setItem("cl_lang", LANG() === "en" ? "id" : "en"); route(); }); }
    upd();
  };
  bind();
  const obs = new MutationObserver(() => bind());
  document.body && document.body.addEventListener("DOMSubtreeModified", () => {}, { once: true });
})();

addEventListener("hashchange", route);
route();

/* bilingual trust content */
(function () {
  const EN = {
    privacy: "<h3>Privacy Policy</h3><p class='mini' style='line-height:1.9'>CryptoLife has no accounts, asks for no email, and sells no data. All user data (asset radar, goals, gifts, receipts, watchlist) is stored <b>locally in your browser</b> (localStorage). The only data leaving your browser: (1) market-data requests to the CoinGecko API, (2) your public Solana address to read token balances (read-only). We never receive private keys, seed phrases, or transactions to sign.</p>",
    tos: "<h3>Terms of Service</h3><p class='mini' style='line-height:1.9'>CryptoLife is an educational & productivity tool built on public market data, provided \"as is\" with no warranty. Figures, token conversions and value estimates can differ from actual execution prices. You are fully responsible for transactions you sign in your own wallet. The demo runs on <b>Solana Devnet</b> with test tokens, not real assets.</p>",
    security: "<h3>Security & Wallet Permissions</h3><p class='mini' style='line-height:1.9'>When you connect Phantom, Solflare or Backpack, CryptoLife only requests <b>read access to your public address & balances</b>. Payment transactions are built and signed <b>by your own wallet</b> — we never see, store, or ask for a <b>seed phrase / private key</b>. Always review the amount before signing. Network: Solana <b>Devnet</b> (test tokens).</p>",
  };
  const origOpen = null;
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-trust]");
    if (!el || LANG() !== "en") return;
    const body = document.getElementById("trust-body");
    if (!body) return;
    setTimeout(() => {
      const b = document.getElementById("trust-body");
      if (b) b.innerHTML = EN[el.dataset.trust] + '<div style="text-align:right;margin-top:14px"><button class="btn" style="padding:6px 14px;font-size:12px" onclick="this.closest(\'div[style*=fixed]\').style.display=\'none\'">Close</button></div>';
    }, 30);
  });
})();

