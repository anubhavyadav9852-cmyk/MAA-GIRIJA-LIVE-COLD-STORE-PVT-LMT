import { NextResponse } from "next/server";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: real visitors never see or fill this field.
  if (clean(data.company, 100)) return NextResponse.json({ ok: true });

  const name = clean(data.name, 100);
  const phone = clean(data.phone, 30);
  const email = clean(data.email, 150);
  const product = clean(data.product, 100);
  const message = clean(data.message, 3000);
  if (!name || !phone || !message || (email && !/^\S+@\S+\.\S+$/.test(email))) {
    return NextResponse.json({ error: "Add your name, phone and message, and check the email address." }, { status: 422 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    return NextResponse.json({ error: "Online sending is not set up yet. Please use WhatsApp or phone." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
      to: CONTACT_TO_EMAIL,
      reply_to: email || undefined,
      subject: `New enquiry from ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "-"}\nProduct: ${product || "-"}\n\n${message}`,
    }),
  }).catch(() => null);

  if (!res?.ok) return NextResponse.json({ error: "Your message was not sent. Please try WhatsApp or phone." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
