// Larchwood's shop: a product list from Postgres, cached in Redis.
const http = require("node:http");
const { Client } = require("pg");
const { createClient } = require("redis");
const { price } = require("./price");

const VERSION = process.env.SHOP_VERSION || "1.0";
const PORT = Number(process.env.PORT || 3000);
const { DATABASE_URL, REDIS_URL } = process.env;

const log = (line) => console.log(line);

if (!DATABASE_URL) {
  console.error("fatal: DATABASE_URL is not set");
  process.exit(1);
}

async function products() {
  let cache;
  if (REDIS_URL) {
    cache = createClient({ url: REDIS_URL, socket: { reconnectStrategy: false } });
    cache.on("error", () => {});
    await cache.connect();
    const hit = await cache.get("products");
    if (hit) return JSON.parse(hit);
  }
  const db = new Client({ connectionString: DATABASE_URL });
  await db.connect();
  const { rows } = await db.query("SELECT name, pence FROM products ORDER BY id");
  await db.end();
  if (cache) await cache.set("products", JSON.stringify(rows), { EX: 30 });
  return rows;
}

async function ready() {
  const db = new Client({ connectionString: DATABASE_URL });
  await db.connect();
  await db.end();
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/healthz") {
      await ready();
      res.end("ok\n");
    } else if (req.url === "/version") {
      res.end(`${VERSION}\n`);
    } else if (req.url === "/") {
      const list = await products();
      res.setHeader("content-type", "text/html");
      res.end(`<h1>Larchwood</h1>\n<ul>\n${list.map((p) => `<li>${p.name} ${price(p.pence)}</li>\n`).join("")}</ul>\n`);
    } else {
      res.statusCode = 404;
      res.end("not found\n");
    }
  } catch (e) {
    res.statusCode = 500;
    res.end("something went wrong\n");
    console.error(`error: ${e.message}`);
  }
  log(`${req.method} ${req.url} ${res.statusCode}`);
});

server.listen(PORT, () => log(`shop ${VERSION} listening on port ${PORT}`));

process.on("SIGTERM", () => {
  log("SIGTERM: finishing requests, then stopping");
  server.close(() => process.exit(0));
});
