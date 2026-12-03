# CryptoLife — Your Everyday Crypto Companion

> **Turn your crypto into something you can actually use.**

CryptoLife is a consumer web app built for the **Superteam Earn — Long Tail track** (CoinGecko API × Superteam hackathon). It turns raw market numbers into eight everyday utilities — no jargon, no ten-tab dashboards.

🔗 **Live demo:** https://ws-7e2d3b44b6285e02.lightvela.site/
🎬 **Demo video:** [`assets/cryptolife-demo.mp4`](assets/cryptolife-demo.mp4)

---

## ✨ Features

| Feature | What it does |
|---|---|
| 💳 **SplitPay** | Split a bill with friends — each person pays with a *different token*, converted at live spot rates |
| 🧾 **CryptoReceipt** | Human-readable receipts for crypto payments: token amount, fiat value, timestamp, receipt ID |
| 🎁 **GiftCrypto** | Send crypto as a gift — pick a coin, write a message, get a gift card with live fiat value |
| 🧠 **Crypto Translator** | Paste any transaction story (swap / fee / send / approve / stake) and get a plain-language explanation |
| 📊 **Where Did My Crypto Go?** | Paste your holdings, see a live composition breakdown and concentration hints |
| 🚨 **Crypto Guardian** | Watchlist with human-language risk signals (calm / cautious / careful) from 24h–30d moves |
| 🎯 **Crypto Goals** | Crypto-denominated savings targets with progress bars and live fiat value |
| 🧳 **Crypto Travel** | Trip budgets in tokens per day, plus a stablecoin-vs-volatile allocation suggestion |

All prices, changes and volatility data are **live** from the CoinGecko API.

## ☀️ Solana integration

- **Solana Pay in SplitPay** — every participant can drop in a Solana wallet address; the app generates standard **Solana Pay transfer links** (`solana:<address>?amount=…&spl-token=…`) for native SOL and SPL tokens (USDC, USDT), payable straight from Phantom/Solflare or any Solana Pay wallet
- **Solana-native UX** — payments settle on Solana rails; token amounts are quoted from live CoinGecko prices so friends can settle an $85 dinner in USDC or SOL with one tap
- **Solana-ready data model** — receipts, gifts and goals all store Solana-compatible amounts & mint references, ready to be wired to on-chain settlement

## 🛠 Tech & architecture

- **Frontend:** vanilla HTML/CSS/JS single-page app (hash routing), custom dark "mint" design — no frameworks, no build step
- **Backend:** a single ES module (`backend/app.mjs`) implementing the `fetch(Request, env, ctx) → Response` contract, deployed on the Vela hosting platform
- **Persistence:** per-site SQL storage (goals, gifts, receipts) via `env.RIVET_STORAGE.sql.exec`, schema created lazily on first write, all queries parameterized
- **Data:** CoinGecko API (Pro root URL with `x-cg-pro-api-key`)

### CoinGecko endpoints used

| Endpoint | Purpose |
|---|---|
| `/coins/markets` | live prices, 24h/7d/30d changes (SplitPay, Guardian, Travel, ticker) |
| `/coins/{id}` | per-coin detail for deep dives |
| `/coins/{id}/history` | historical price snapshots (receipts at past dates) |
| `/search`, `/search/trending` | coin discovery |

## 🚀 Run it locally / deploy

The backend is a single file — no build step, no dependencies.

```bash
git clone https://github.com/ghinaeyewear/cryptolife.git
cd cryptolife

# 1. Serve the frontend
python3 -m http.server 8080 -d public

# 2. Run the backend anywhere that supports the fetch handler contract
#    (Cloudflare Workers / Vela fullstack hosting / any isolates runtime)
export CG_KEY=your-coingecko-api-key   # from .env.example
```

The backend proxies all market data under `/api/*` so **your CoinGecko key never reaches the browser**. Endpoints:

```
GET /api/coins?ids=...            # markets + % changes
GET /api/coin?id=...              # coin detail
GET /api/history?id=...&date=...  # historical snapshot
GET /api/search?q=...  /api/trending
GET/POST /api/goals  · PATCH/DELETE /api/goals/{id}
GET/POST /api/gifts  · GET/POST /api/receipts
```

> **Note:** the current live demo runs the *static fallback* build (market data fetched client-side) while the host platform's backend runtime is under maintenance. The full backend in this repo is production-ready and verified with the exact same code.

## 🎯 Why this fits the Long Tail track

- **Usefulness** — real problems for real people: splitting a bill, sending a gift, planning a trip budget
- **CoinGecko data at work** — every feature is driven by live market data, not decoration
- **Plain language** — a crypto newbie can use every screen without help: no hex, no jargon
- **Clear answers** — one screen per task, results in tokens *and* fiat

## 📄 License

MIT
