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

- **Real Devnet transactions in SplitPay** — connect your Phantom/Solflare wallet, and each participant gets a **"Kirim via Phantom"** button: the app builds a real Solana transaction (native SOL transfer, or SPL transfer of devnet USDC with automatic associated-token-account creation), signs it in the wallet, sends it to **Solana Devnet**, confirms it, and shows the transaction on Solana Explorer
- **Solana Pay links** — participants without a connected wallet get standard Solana Pay URIs (`solana:<address>?amount=…&spl-token=…`) for manual payment from any Solana wallet
- **Why CoinGecko + Solana together** — the bill is a USD figure; CoinGecko converts it into an exact SOL/USDC amount *at payment time*, and Solana executes it. After the transaction confirms, the payment is automatically saved as a CryptoReceipt with the fiat value derived from the live price — one flow where neither the price oracle nor the chain is optional
- **Polished wallet UX** — a connect modal that detects Phantom/Solflare, an install fallback with links when no wallet is present, a Devnet badge on the connected address, live SOL balance in the tooltip, disconnect support, and progress states (building → signing → confirming → explorer link) during payment
- **Devnet-first for judges** — no real funds needed: get devnet SOL from the [Solana faucet](https://faucet.solana.com/) and devnet USDC from [Circle's faucet](https://faucet.circle.com/) (mint `4zMMC9rZR5CDhfYqiz8wc7Ufre7CAeu8Zhkopx6PLn7A`), switch Phantom to Devnet, and the whole flow runs end-to-end

- **Contract Address analysis in Crypto Guardian** — paste any token CA (Solana mint, EVM contract) and the app auto-detects its network across 8 chains, then reports live price, liquidity reserves, 24h volume, FDV/market cap, plus a risk verdict (thin liquidity, abnormal volume/liquidity ratio, FDV-to-liquidity gap, unverified history). Unindexed addresses get an explicit extra-caution warning

## 📊 Market Dashboard

- **Global overview** — total market cap, 24h volume, BTC/ETH dominance, active coins (live CoinGecko `/global`)
- **Top Gainers & Losers** — top-100 ranked by 24h price change
- **Trending coins** — CoinGecko trending search, refreshed live
- **Top-100 table** — price, 24h change, market cap, 24h volume, with ☆ watchlist (saved locally)
- **Interactive charts** — click any coin for sparkline + 1/7/30/90-day price charts from CoinGecko market_chart
- **Solana wallet portfolio** — after connecting (Phantom/Solflare/Backpack), the dashboard shows SOL balance, SPL token holdings, and a USD estimate priced via CoinGecko onchain API (read-only)

## 🤖 AI Crypto Assistant

A data-driven assistant that answers in plain Indonesian (or any input) using live CoinGecko data — no hallucinated prices: market summary (`pasar hari ini`), trending, top gainers/losers, price lookup, side-by-side token comparison with momentum/liquidity scoring, risk analysis per coin, and contract-address (CA) onchain risk verdicts (liquidity, wash-trading signals, FDV gap).

- **Bilingual UI (ID/EN)** — a 🌐 language switcher in the header toggles the entire interface (dashboard, all tools, assistant answers, trust disclosures) between Indonesian and English; preference is remembered per browser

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
