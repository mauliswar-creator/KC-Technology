import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";
import { MailNotConfiguredError, sendEnquiryEmail } from "@/lib/mailer";

export const runtime = "nodejs";

// Simple per-IP rate limit (per server instance). For multi-instance
// deployments, swap for a shared store such as Upstash Redis.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data;
  // Spam checks: honeypot filled, or submitted implausibly fast (< 3s).
  if (data.website || Date.now() - data.startedAt < 3000) {
    return NextResponse.json({ ok: false, error: "Submission rejected." }, { status: 400 });
  }

  try {
    await sendEnquiryEmail(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof MailNotConfiguredError) {
      console.error("[enquiry] Email delivery is not configured. See README / .env.example.");
      return NextResponse.json(
        { ok: false, error: "Online enquiries are temporarily unavailable. Please call or email us directly." },
        { status: 503 },
      );
    }
    console.error("[enquiry] Failed to send email", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your enquiry. Please try again or contact us directly." },
      { status: 502 },
    );
  }
}
