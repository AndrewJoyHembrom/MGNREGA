import "dotenv/config";
import { connectDB } from "./db/db.ts";
import { fetchMGNREGAData, runIngestion } from "./workers/ingestWorker.ts";

const PORT = process.env.PORT || 3000;

// ✅ Connect to MongoDB
await connectDB(process.env.MONGO_URI!);
console.log("✅ MongoDB connected. Starting server...");

// ✅ Bun HTTP server
Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, db: "connected" });
    }

    return new Response("Bun server running 🚀", { status: 200 });
  },
});

// ✅ Background ingestion worker — run every 6 hours
const SIX_HOURS = 6 * 60 * 60 * 1000;

async function ingestWorker() {
  console.log("⏳ Running MGNREGA ingestion...");
  const records = await fetchMGNREGAData();
  console.log(`Fetched ${records.length} records`);
  await runIngestion(records);
  console.log("✅ Ingestion completed");
}

// Run immediately on startup
ingestWorker();

// Schedule periodic ingestion
setInterval(ingestWorker, SIX_HOURS);

console.log(`🚀 Server running at http://localhost:${PORT} with background worker`);

