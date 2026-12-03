// CryptoLife backend — CoinGecko Pro proxy + persistent data (goals, gifts, receipts)
const CG_BASE = "https://pro-api.coingecko.com/api/v3";
const CG_KEY = process.env.CG_KEY || "";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function cg(path, params) {
  const url = new URL(CG_BASE + path);
  if (params) for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const r = await fetch(url, {
    headers: { "x-cg-demo-api-key": CG_KEY, "Accept": "application/json" },
  });
  if (!r.ok) {
    const text = await r.text().catch(() => "");
    throw new Error(`CoinGecko ${r.status}: ${text.slice(0, 200)}`);
  }
  return r.json();
}

let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.RIVET_STORAGE.sql.exec(`
    CREATE TABLE IF NOT EXISTS goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      coin TEXT NOT NULL,
      coin_name TEXT,
      target_amount REAL NOT NULL,
      saved_amount REAL NOT NULL DEFAULT 0,
      note TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    )`);
  await env.RIVET_STORAGE.sql.exec(`
    CREATE TABLE IF NOT EXISTS gifts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recipient TEXT NOT NULL,
      coin TEXT NOT NULL,
      coin_name TEXT,
      amount REAL NOT NULL,
      message TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    )`);
  await env.RIVET_STORAGE.sql.exec(`
    CREATE TABLE IF NOT EXISTS receipts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      coin TEXT NOT NULL,
      coin_name TEXT,
      amount REAL NOT NULL,
      fiat_value REAL,
      vs_currency TEXT DEFAULT 'usd',
      created_at TEXT DEFAULT (datetime('now'))
    )`);
  schemaReady = true;
}

async function handleApi(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api/, "") || "/";
  const method = request.method;

  // --- CoinGecko proxies (GET only) ---
  if (method === "GET") {
    if (path === "/coins") {
      const ids = url.searchParams.get("ids") || "bitcoin,ethereum,solana";
      const vs = url.searchParams.get("vs") || "usd";
      const data = await cg("/coins/markets", {
        vs_currency: vs,
        ids,
        order: "market_cap_desc",
        per_page: 100,
        page: 1,
        price_change_percentage: "24h,7d,30d",
      });
      return json(data);
    }
    if (path === "/search") {
      const q = url.searchParams.get("q") || "";
      const data = await cg("/search", { query: q });
      const coins = (data.coins || []).slice(0, 12);
      return json(coins);
    }
    if (path === "/trending") {
      const data = await cg("/search/trending");
      const coins = (data.coins || []).map((c) => ({
        id: c.item.id, name: c.item.name, symbol: c.item.symbol,
        thumb: c.item.thumb, rank: c.item.market_cap_rank,
      }));
      return json(coins);
    }
    if (path === "/coin") {
      const id = url.searchParams.get("id");
      if (!id) return json({ error: "id required" }, 400);
      const data = await cg(`/coins/${encodeURIComponent(id)}`, {
        localization: "false", tickers: "false", market_data: "true",
        community_data: "false", developer_data: "false", sparkline: "false",
      });
      const md = data.market_data || {};
      return json({
        id: data.id, name: data.name, symbol: data.symbol,
        image: data.image && data.image.small,
        price: md.current_price && md.current_price.usd,
        change24h: md.price_change_percentage_24h,
        change7d: md.price_change_percentage_7d,
        change30d: md.price_change_percentage_30d,
        high24h: md.high_24h && md.high_24h.usd,
        low24h: md.low_24h && md.low_24h.usd,
        marketCap: md.market_cap && md.market_cap.usd,
        volume: md.total_volume && md.total_volume.usd,
        ath: md.ath && md.ath.usd,
        athChange: md.ath_change_percentage && md.ath_change_percentage.usd,
        description: (data.description && (data.description.en || "").split(". ")[0]) || "",
      });
    }
    if (path === "/history") {
      const id = url.searchParams.get("id");
      const date = url.searchParams.get("date"); // dd-mm-yyyy
      if (!id || !date) return json({ error: "id and date required" }, 400);
      const data = await cg(`/coins/${encodeURIComponent(id)}/history`, { date });
      const p = data.market_data && data.market_data.current_price;
      return json({ price: p && p.usd });
    }
  }





  // --- Persistent data ---
  await ensureSchema(env);

  if (path === "/goals" && method === "GET") {
    const res = await env.RIVET_STORAGE.sql.exec("SELECT * FROM goals ORDER BY created_at DESC");
    return json({ items: res.rows });
  }
  if (path === "/goals" && method === "POST") {
    const b = await request.json().catch(() => null);
    if (!b || !b.coin || !(b.target_amount > 0)) return json({ error: "coin dan target_amount (>0) wajib" }, 400);
    const res = await env.RIVET_STORAGE.sql.exec(
      "INSERT INTO goals (coin, coin_name, target_amount, saved_amount, note) VALUES (?, ?, ?, ?, ?) RETURNING id",
      [String(b.coin).slice(0, 100), String(b.coin_name || "").slice(0, 100),
       Number(b.target_amount), Number(b.saved_amount || 0), String(b.note || "").slice(0, 300)]
    );
    return json({ id: res.rows[0] && res.rows[0].id }, 201);
  }
  if (path.startsWith("/goals/") && method === "PATCH") {
    const id = Number(path.split("/")[2]);
    const b = await request.json().catch(() => null);
    if (!id || !b || !(b.saved_amount >= 0)) return json({ error: "saved_amount wajib" }, 400);
    await env.RIVET_STORAGE.sql.exec("UPDATE goals SET saved_amount = ? WHERE id = ?", [Number(b.saved_amount), id]);
    return json({ ok: true });
  }
  if (path.startsWith("/goals/") && method === "DELETE") {
    const id = Number(path.split("/")[2]);
    if (!id) return json({ error: "id required" }, 400);
    await env.RIVET_STORAGE.sql.exec("DELETE FROM goals WHERE id = ?", [id]);
    return json({ ok: true });
  }

  if (path === "/gifts" && method === "GET") {
    const res = await env.RIVET_STORAGE.sql.exec("SELECT * FROM gifts ORDER BY created_at DESC LIMIT 50");
    return json({ items: res.rows });
  }
  if (path === "/gifts" && method === "POST") {
    const b = await request.json().catch(() => null);
    if (!b || !b.recipient || !b.coin || !(b.amount > 0)) return json({ error: "recipient, coin, amount (>0) wajib" }, 400);
    const res = await env.RIVET_STORAGE.sql.exec(
      "INSERT INTO gifts (recipient, coin, coin_name, amount, message) VALUES (?, ?, ?, ?, ?) RETURNING id",
      [String(b.recipient).slice(0, 100), String(b.coin).slice(0, 100),
       String(b.coin_name || "").slice(0, 100), Number(b.amount), String(b.message || "").slice(0, 300)]
    );
    return json({ id: res.rows[0] && res.rows[0].id }, 201);
  }

  if (path === "/receipts" && method === "GET") {
    const res = await env.RIVET_STORAGE.sql.exec("SELECT * FROM receipts ORDER BY created_at DESC LIMIT 50");
    return json({ items: res.rows });
  }
  if (path === "/receipts" && method === "POST") {
    const b = await request.json().catch(() => null);
    if (!b || !b.title || !b.coin || !(b.amount > 0)) return json({ error: "title, coin, amount (>0) wajib" }, 400);
    const res = await env.RIVET_STORAGE.sql.exec(
      "INSERT INTO receipts (title, coin, coin_name, amount, fiat_value, vs_currency) VALUES (?, ?, ?, ?, ?, ?) RETURNING id",
      [String(b.title).slice(0, 120), String(b.coin).slice(0, 100),
       String(b.coin_name || "").slice(0, 100), Number(b.amount),
       Number(b.fiat_value || 0), String(b.vs_currency || "usd").slice(0, 10)]
    );
    return json({ id: res.rows[0] && res.rows[0].id }, 201);
  }

  return json({ error: "not found" }, 404);
}

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
        return await handleApi(request, env);
      }
      return new Response("Not found", { status: 404 });
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 502);
    }
  },
};
