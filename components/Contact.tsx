"use client";
import { useState, useEffect } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible"));
    }, { threshold: 0.15 });

    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  async function onSubmit(formData: FormData) {
    setStatus("loading"); setMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed");
      setStatus("success"); setMsg("Thanks! We’ll reach out shortly.");
    } catch (e: any) {
      setStatus("error"); setMsg(e.message || "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container max-w-5xl">
        <div className="card p-8 reveal">
          <h2 className="text-3xl font-extrabold">Contact</h2>
          <p className="mt-2 text-[var(--navy)]/70">
            Want to collab or know the pricing? Tell us about your brand.
          </p>

          {/* 🔗 Social Links */}
          <div className="mt-4 flex gap-6 text-sm">
            <a
              href="https://www.instagram.com/od.socials?igsh=MXJiaXp1cjFnbDhoNA=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--navy)] hover:text-[var(--indigo)] transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.5 2A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2h-9zm0 2h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9A3.5 3.5 0 0 1 7.5 4zm10 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM12 7a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>
              </svg>
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/od-socials/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--navy)] hover:text-[var(--indigo)] transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 17v-7H5.67v7h2.67zm-1.33-8c.84 0 1.33-.55 1.33-1.23 0-.7-.52-1.22-1.33-1.22S5.67 7.07 5.67 7.77c0 .68.49 1.23 1.34 1.23zM18 17v-4.14c0-2.05-1.09-3.01-2.55-3.01-1.18 0-1.71.65-2.01 1.11v-0.95H10.8c.03.63 0 6.99 0 6.99h2.64v-3.91c0-.21.02-.42.08-.57.18-.42.6-.85 1.3-.85.92 0 1.29.64 1.29 1.58V17H18z"/>
              </svg>
              LinkedIn
            </a>
          </div>

          {/* 📩 Contact Form */}
          <form action={onSubmit} className="mt-6 grid md:grid-cols-2 gap-4">
            <input
              required
              name="name"
              placeholder="Your name"
              className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Email"
              className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"
            />
            <input
              name="phone"
              placeholder="Phone"
              className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"
            />
            <input
              name="company"
              placeholder="Company"
              className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"
            />
            <textarea
              required
              name="message"
              placeholder="Project details"
              className="md:col-span-2 rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 h-32 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"
            />
            <button
              disabled={status === "loading"}
              className="md:col-span-2 btn-primary"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
          </form>

          {status !== "idle" && (
            <div
              className={`mt-3 text-sm ${
                status === "success"
                  ? "text-green-700"
                  : status === "error"
                  ? "text-red-700"
                  : "text-[var(--navy)]"
              }`}
            >
              {msg}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
