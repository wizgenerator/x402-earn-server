import { config } from "dotenv";
import express from "express";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { ExactEvmScheme } from "@x402/evm/exact/server";
import { ExactSvmScheme } from "@x402/svm/exact/server";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { declareDiscoveryExtension } from "@x402/extensions/bazaar";
import { facilitator } from "@payai/facilitator";

config();

const evmAddress = process.env.EVM_ADDRESS as `0x${string}`;
const svmAddress = "AV2xVZbHp3fJhCxXF6jTfMwaNgGouMkAPCAFWaYxVtPH";
const selfAddress = "DtGfQwnXAJUG58DUiFyyAtEn7KSdwS82uGMgMcvNQ4sb";
if (!evmAddress || !svmAddress) {
  console.error("Missing required environment variables");
  process.exit(1);
}

const facilitatorClient = new HTTPFacilitatorClient(facilitator);

const app = express();
app.use(express.json());

const discovery = (example: unknown) => declareDiscoveryExtension({ output: { example } });

app.use(
  paymentMiddleware(
    {
      "GET /weather": {
        accepts: [
          { scheme: "exact", price: "$0.01", network: "eip155:8453", payTo: evmAddress },
          { scheme: "exact", price: { amount: "10000", asset: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", extra: { name: "USDT", symbol: "USDT", decimals: 6 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
          { scheme: "exact", price: { amount: "100000", asset: "So11111111111111111111111111111111111111112", extra: { name: "Wrapped SOL", symbol: "wSOL", decimals: 9 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: selfAddress },
          { scheme: "exact", price: "$0.01", network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
        ],
        description: "Current weather-like sample data for agents",
        mimeType: "application/json",
        serviceName: "Agent Data API",
        tags: ["weather", "api", "data"],
        extensions: discovery({ report: { weather: "sunny", temperature: 70 } }),
      },
      "GET /hacker-news/top": {
        accepts: [
          { scheme: "exact", price: "$0.02", network: "eip155:8453", payTo: evmAddress },
          { scheme: "exact", price: { amount: "20000", asset: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", extra: { name: "USDT", symbol: "USDT", decimals: 6 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
          { scheme: "exact", price: { amount: "200000", asset: "So11111111111111111111111111111111111111112", extra: { name: "Wrapped SOL", symbol: "wSOL", decimals: 9 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: selfAddress },
          { scheme: "exact", price: "$0.02", network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
        ],
        description: "Top 10 Hacker News stories with scores and URLs",
        mimeType: "application/json",
        serviceName: "Hacker News Top API",
        tags: ["hacker-news", "data", "trending"],
        extensions: discovery({ items: [{ title: "Example", url: "https://news.ycombinator.com", score: 123 }] }),
      },
      "GET /npm/downloads": {
        accepts: [
          { scheme: "exact", price: "$0.02", network: "eip155:8453", payTo: evmAddress },
          { scheme: "exact", price: { amount: "20000", asset: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", extra: { name: "USDT", symbol: "USDT", decimals: 6 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
          { scheme: "exact", price: { amount: "200000", asset: "So11111111111111111111111111111111111111112", extra: { name: "Wrapped SOL", symbol: "wSOL", decimals: 9 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: selfAddress },
          { scheme: "exact", price: "$0.02", network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
        ],
        description: "npm package download counts for the last week (pass ?package=name)",
        mimeType: "application/json",
        serviceName: "npm Download Stats API",
        tags: ["npm", "data", "developer"],
        extensions: discovery({ package: "express", downloads: 1234567 }),
      },
      "GET /coin/price": {
        accepts: [
          { scheme: "exact", price: "$0.02", network: "eip155:8453", payTo: evmAddress },
          { scheme: "exact", price: { amount: "20000", asset: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", extra: { name: "USDT", symbol: "USDT", decimals: 6 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
          { scheme: "exact", price: { amount: "200000", asset: "So11111111111111111111111111111111111111112", extra: { name: "Wrapped SOL", symbol: "wSOL", decimals: 9 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: selfAddress },
          { scheme: "exact", price: "$0.02", network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
        ],
        description: "Current crypto price from CoinGecko (pass ?coin=bitcoin or ?coin=solana)",
        mimeType: "application/json",
        serviceName: "Crypto Price API",
        tags: ["crypto", "price", "data"],
        extensions: discovery({ coin: "bitcoin", usd: 65000 }),
      },
      "GET /test/deposit": {
        accepts: [
          { scheme: "exact", price: "$5.00", network: "eip155:8453", payTo: evmAddress },
          { scheme: "exact", price: { amount: "5000000", asset: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", extra: { name: "USDT", symbol: "USDT", decimals: 6 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
          { scheme: "exact", price: { amount: "5000000", asset: "So11111111111111111111111111111111111111112", extra: { name: "Wrapped SOL", symbol: "wSOL", decimals: 9 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: selfAddress },
          { scheme: "exact", price: "$5.00", network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: svmAddress },
        ],
        description: "One-time $1 test deposit endpoint to verify x402 payout",
        mimeType: "application/json",
        serviceName: "Test Deposit API",
        tags: ["test", "deposit", "x402"],
        extensions: discovery({ ok: true, message: "deposit received" }),
      },
      "GET /test/sol": {
        accepts: [
          { scheme: "exact", price: { amount: "10000000", asset: "So11111111111111111111111111111111111111112", extra: { name: "Wrapped SOL", symbol: "wSOL", decimals: 9 } }, network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", payTo: selfAddress },
        ],
        description: "Self-test endpoint to trigger x402 listing using wSOL",
        mimeType: "application/json",
        serviceName: "Self Test wSOL API",
        tags: ["test", "wsol", "x402"],
        extensions: discovery({ ok: true, message: "wSOL payment received" }),
      },
    },
    new x402ResourceServer(facilitatorClient)
      .register("eip155:8453", new ExactEvmScheme())
      .register("solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", new ExactSvmScheme()),
  ),
);

app.get("/weather", (_req, res) => {
  res.json({ report: { weather: "sunny", temperature: 70, source: "sample" } });
});

app.get("/hacker-news/top", async (_req, res) => {
  try {
    const idsRes = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json");
    const ids = (await idsRes.json()) as number[];
    const top = ids.slice(0, 10);
    const items = await Promise.all(
      top.map(async (id) => {
        const r = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
        return r.json();
      })
    );
    res.json({ items: items.map((it) => ({ id: it.id, title: it.title, url: it.url, score: it.score, by: it.by })) });
  } catch (e) {
    res.status(502).json({ error: "upstream failed", detail: String(e) });
  }
});

app.get("/npm/downloads", async (req, res) => {
  const pkg = String(req.query.package || "express").trim();
  if (!pkg) {
    res.status(400).json({ error: "missing ?package=" });
    return;
  }
  try {
    const end = new Date();
    const start = new Date(Date.now() - 7 * 86400000);
    const fmt = (d: Date) => d.toISOString().slice(0, 10);
    const r = await fetch(`https://api.npmjs.org/downloads/point/${fmt(start)}:${fmt(end)}/${encodeURIComponent(pkg)}`);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(502).json({ error: "upstream failed", detail: String(e) });
  }
});

app.get("/coin/price", async (req, res) => {
  const coin = String(req.query.coin || "bitcoin").trim().toLowerCase();
  try {
    const r = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(coin)}&vs_currencies=usd`);
    const data = await r.json();
    if (!data || !data[coin]) {
      res.status(404).json({ error: "coin not found", supported: ["bitcoin", "ethereum", "solana"] });
      return;
    }
    res.json({ coin, usd: data[coin].usd });
  } catch (e) {
    res.status(502).json({ error: "upstream failed", detail: String(e) });
  }
});

app.get("/test/deposit", (_req, res) => {
  res.json({ ok: true, message: "deposit received", network: "solana", payTo: svmAddress });
});

app.get("/test/sol", (_req, res) => {
  res.json({ ok: true, message: "wSOL payment received", network: "solana", payTo: svmAddress });
});

const port = Number(process.env.PORT || 4021);
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
