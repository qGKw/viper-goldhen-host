import { getStore } from "@netlify/blobs";

const FIRMWARES = new Set([
  "10.01", "11.00", "11.50", "11.52", "12.00", "12.02", "12.50", "12.52",
  "13.00", "13.02", "13.04", "13.50", "13.52", "14.00", "14.02", "14.04",
]);
const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });

export default async (request) => {
  if (request.method !== "GET") return reply(410, { error: "launch_reporting_disabled" });
  try {
    const store = getStore("viper-activation-events");
    const { blobs } = await store.list({ prefix: "events/" });
    const byFirmware = {};
    for (const blob of blobs) {
      const match = /^events\/(\d{2}\.\d{2})\/goldhen\/[a-z0-9]{8,40}$/i.exec(blob.key);
      if (match && FIRMWARES.has(match[1])) byFirmware[match[1]] = (byFirmware[match[1]] || 0) + 1;
    }
    const total = Object.values(byFirmware).reduce((sum, count) => sum + count, 0);
    return reply(200, { total, byFirmware });
  } catch {
    return reply(503, { error: "counter_unavailable" });
  }
};
