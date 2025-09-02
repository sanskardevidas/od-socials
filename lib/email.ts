import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs"; // ensure Node runtime (not Edge) so env works

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    // 1) verify env present
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      return NextResponse.json(
        { error: "Missing RESEND_API_KEY (set it in .env and restart dev server)" },
        { status: 500 }
      );
    }

    const { name, email, phone, company, message } = parsed.data;

    // 2) call Resend via REST (no SDK)
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "OD Socials <onboarding@resend.dev>", // use test sender in dev
        to: "contact@odsocials.com",                 // can be your email too
        reply_to: email,
        subject: `New inquiry from ${name}`,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;color:#0E224D">
            <h2>New Website Inquiry</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            ${phone ? `<p><b>Phone:</b> ${phone}</p>` : ""}
            ${company ? `<p><b>Company:</b> ${company}</p>` : ""}
            <p><b>Message:</b></p>
            <pre style="white-space:pre-wrap">${message}</pre>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      // 3) bubble up the **real** error so we know what to fix
      const text = await res.text();
      console.error("Resend error:", res.status, text);
      return NextResponse.json(
        { error: `Resend ${res.status}: ${text}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("Route error:", e);
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}
