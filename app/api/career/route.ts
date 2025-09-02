import { NextResponse } from "next/server";
import { z } from "zod";

const careerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.string().min(2),
  portfolio: z.string().optional(),
  message: z.string().min(5),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = careerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }
    const { name, email, role, portfolio, message } = parsed.data;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "OD Socials Careers <onboarding@resend.dev>",
        to: ["contact@odsocials.com"],
        reply_to: email,
        subject: `Career application — ${role} — ${name}`,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;color:#0E224D">
            <h2>New Career Application</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Role:</b> ${role}</p>
            ${portfolio ? `<p><b>Portfolio:</b> ${portfolio}</p>` : ""}
            <p><b>Message:</b></p>
            <pre style="white-space:pre-wrap">${message}</pre>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return NextResponse.json({ error: "Email send failed" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
