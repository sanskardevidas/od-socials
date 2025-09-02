import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10),
});

async function sendEmail(payload: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return { ok: false, status: 500, text: "Missing RESEND_API_KEY in .env" };
  }

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0E224D">
      <h2>New Website Inquiry</h2>
      <p><b>Name:</b> ${payload.name}</p>
      <p><b>Email:</b> ${payload.email}</p>
      ${payload.phone ? `<p><b>Phone:</b> ${payload.phone}</p>` : ""}
      ${payload.company ? `<p><b>Company:</b> ${payload.company}</p>` : ""}
      <p><b>Message:</b></p>
      <pre style="white-space:pre-wrap">${payload.message}</pre>
    </div>
  `;

  // format “from”
  const fromRaw = process.env.CONTACT_FROM || "onboarding@resend.dev";
  const from = fromRaw.includes("<") ? fromRaw : `OD Socials <${fromRaw}>`;
  const to = process.env.CONTACT_TO || "contact@odsocials.com";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: payload.email,
      subject: `New inquiry from ${payload.name}`,
      html,
    }),
  });

  const text = await res.text();
  return { ok: res.ok, status: res.status, text };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }
    const result = await sendEmail(parsed.data);
    if (!result.ok) {
      console.error("Resend error:", result.status, result.text);
      return NextResponse.json(
        { error: `Resend ${result.status}: ${result.text}` },
        { status: 500 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Route error:", err);
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}
