import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// In-memory store for development — replace with a real integration below.
const signups = new Set<string>();

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }

  if (signups.has(email)) {
    return NextResponse.json({ error: "This email is already on the list." }, { status: 409 });
  }

  // ─────────────────────────────────────────────────────────────────────────
  //  CHOOSE YOUR INTEGRATION — uncomment one of the blocks below.
  //  Set the corresponding environment variable in your .env.local file.
  // ─────────────────────────────────────────────────────────────────────────

  // ── Option A: Resend Audience (recommended) ───────────────────────────────
  // Install: npm install resend
  // Env vars: RESEND_API_KEY, RESEND_AUDIENCE_ID
  //
  // import { Resend } from "resend";
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.contacts.create({
  //   email,
  //   audienceId: process.env.RESEND_AUDIENCE_ID!,
  //   unsubscribed: false,
  // });

  // ── Option B: Loops.so ────────────────────────────────────────────────────
  // Env vars: LOOPS_API_KEY
  //
  // await fetch("https://app.loops.so/api/v1/contacts/create", {
  //   method: "POST",
  //   headers: {
  //     Authorization: `Bearer ${process.env.LOOPS_API_KEY}`,
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({ email, source: "waitlist" }),
  // });

  // ── Option C: ConvertKit / Kit ────────────────────────────────────────────
  // Env vars: CONVERTKIT_API_KEY, CONVERTKIT_FORM_ID
  //
  // await fetch(`https://api.convertkit.com/v3/forms/${process.env.CONVERTKIT_FORM_ID}/subscribe`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ api_key: process.env.CONVERTKIT_API_KEY, email }),
  // });

  // ─────────────────────────────────────────────────────────────────────────
  //  Default: in-memory (works immediately, resets on server restart)
  // ─────────────────────────────────────────────────────────────────────────
  signups.add(email);
  console.log(`[Waitlist] +1 signup: ${email} — total: ${signups.size}`);

  return NextResponse.json({ success: true });
}
