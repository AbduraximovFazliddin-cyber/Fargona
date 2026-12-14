import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { HOTELS } from "./src/data/hotels.ts";
import {
  buildAllBookingOffers,
  DEFAULT_RATE_DATE,
  DEFAULT_USD_UZS_RATE,
  getDefaultBookingDates,
  normalizeDateRange,
} from "./src/utils/bookingSync.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

interface CachedRate {
  rate: number;
  date: string;
  source: "cbu-live" | "fallback";
  fetchedAt: number;
}

let cachedCbuRate: CachedRate | null = null;
const CACHE_TTL_MS = 15 * 60 * 1000;

async function fetchLiveCbuUsdRate(): Promise<CachedRate> {
  const now = Date.now();
  if (
    cachedCbuRate &&
    cachedCbuRate.source === "cbu-live" &&
    now - cachedCbuRate.fetchedAt < CACHE_TTL_MS
  ) {
    return cachedCbuRate;
  }

  try {
    const response = await fetch(
      "https://cbu.uz/oz/arkhiv-kursov-valyut/json/USD/",
      {
        signal: AbortSignal.timeout(4000),
        headers: { Accept: "application/json" },
      }
    );
    if (!response.ok) {
      throw new Error(`CBU HTTP ${response.status}`);
    }
    const data = (await response.json()) as Array<{
      Rate?: string;
      Date?: string;
    }>;
    const parsedRate = Number(data?.[0]?.Rate);
    if (Number.isFinite(parsedRate) && parsedRate > 1000) {
      cachedCbuRate = {
        rate: parsedRate,
        date: data[0].Date || DEFAULT_RATE_DATE,
        source: "cbu-live",
        fetchedAt: now,
      };
      return cachedCbuRate;
    }
  } catch {
    // Fallback gracefully to latest known CBU rate if external API is unreachable
  }

  return {
    rate: DEFAULT_USD_UZS_RATE,
    date: DEFAULT_RATE_DATE,
    source: "fallback",
    fetchedAt: now,
  };
}

async function startServer() {
  const app = express();

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.get("/api/booking-sync", async (req, res) => {
    const defaults = getDefaultBookingDates();
    const rawIn =
      typeof req.query.checkin === "string"
        ? req.query.checkin
        : defaults.checkin;
    const rawOut =
      typeof req.query.checkout === "string"
        ? req.query.checkout
        : defaults.checkout;
    const rawGuests = Number(req.query.guests ?? 2);
    const guests = Number.isFinite(rawGuests)
      ? Math.min(Math.max(Math.round(rawGuests), 1), 4)
      : 2;

    const range = normalizeDateRange(rawIn, rawOut);
    const cbu = await fetchLiveCbuUsdRate();

    const payload = buildAllBookingOffers(HOTELS, {
      checkin: range.checkin,
      checkout: range.checkout,
      guests,
      usdToUzsRate: cbu.rate,
      rateDate: cbu.date,
      rateSource: cbu.source,
    });

    res.json(payload);
  });

  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
