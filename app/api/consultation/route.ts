import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
// @ts-ignore plain JS shared with tests
import { validateConsultation } from "@/lib/validation.mjs";

// Storage seam: local JSON for development/demo. Production: replace appendRecord
// with DB insert + email notification. Notification destination confirmed by Abdul:
// evolvemyco@gmail.com — configure via CONSULTATION_NOTIFY_EMAIL env var (defaults to
// that address below); mail provider credentials come from env only, never code.
// Admin view reads same store.
const NOTIFY_EMAIL = process.env.CONSULTATION_NOTIFY_EMAIL || "evolvemyco@gmail.com";
async function notifyNewConsultation(record: { id: string }) {
  // Seam: wire to mail provider (SMTP/API key from env) sending to NOTIFY_EMAIL.
  // Intentionally no-op until provider env vars are set; record is already stored.
  if (!process.env.MAIL_PROVIDER_API_KEY) return;
  void record; void NOTIFY_EMAIL;
}
const hits = new Map<string, number[]>();
async function appendRecord(rec: unknown) {
  const dir = process.env.CONSULTATION_DATA_DIR || path.join(process.cwd(), "data");
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(path.join(dir, "consultations.jsonl"), JSON.stringify(rec) + "\n");
}
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "bad_json" }, { status: 400 }); }
  if (body.honeypot) return NextResponse.json({ ok: true }); // bot trap: silent accept, store nothing
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 3000) return NextResponse.json({ error: "too_fast" }, { status: 400 });
  const { ok, errors, data } = validateConsultation(body);
  if (!ok) return NextResponse.json({ error: "validation", errors }, { status: 422 });
  recent.push(now); hits.set(ip, recent);
  const record = { id: `c_${now.toString(36)}`, receivedAt: new Date(now).toISOString(), ...data };
  try { await appendRecord(record); await notifyNewConsultation(record); } catch { return NextResponse.json({ error: "storage" }, { status: 500 }); }
  return NextResponse.json({ ok: true, id: record.id });
}
