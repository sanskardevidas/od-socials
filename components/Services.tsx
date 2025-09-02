"use client";
import { useEffect } from "react";
import Image from "next/image";

// map your service images
const services = [
  {
    key: "manage",
    img: "/services/manage.png",
    title: "Social Media Management",
    desc: "Strategy, calendars, captions, posting & analytics.",
  },
  {
    key: "video",
    img: "/services/video.png",
    title: "Videography",
    desc: "Professional reels, promos & branded videos.",
  },
  {
    key: "photo",
    img: "/services/photo.png",
    title: "Photography",
    desc: "Product, lifestyle & brand shoots.",
  },
  {
    key: "ads",
    img: "/services/ads.png",
    title: "Ads & Campaigns",
    desc: "Meta, TikTok & YouTube ads with ROAS tracking.",
  },
];

export default function Services() {
  // reveal-on-scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible"));
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" className="relative py-20 md:py-28 overflow-hidden">
      {/* section background: soft brand gradient + subtle pattern */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[rgba(78,155,233,0.08)] via-[rgba(250,246,240,0.7)] to-[rgba(91,105,225,0.08)]" />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(195,206,229,0.55) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="container max-w-6xl text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--navy)] reveal">
          Our Services
        </h2>
        {/* swapped the subline per your request */}
        <p className="mt-2 text-[var(--navy)]/70 reveal">
          Smart strategies, stunning visuals & ROI-driven campaigns — all in one place.
        </p>

        {/* cards */}
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {services.map(({ key, img, title, desc }) => (
            <div
              key={key}
              className="card p-6 flex flex-col items-center text-center reveal"
              style={{ minHeight: 300 }}
            >
              {/* top logo (your PNG), in a branded ring */}
              <div className="relative mb-4">
                <div className="absolute inset-0 rounded-full blur-[10px]"
                     style={{ background: "linear-gradient(135deg,#4E9BE9, #5B69E1)", opacity: 0.35 }} />
                <div className="relative w-16 h-16 md:w-18 md:h-18 rounded-full border border-[rgba(195,206,229,.7)] bg-white/80 flex items-center justify-center">
                  <div className="relative w-20 h-20">
                    <Image src={img} alt={title} fill className="object-contain" />
                  </div>
                </div>
              </div>

              {/* title + description */}
              <div className="px-2 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-[var(--navy)]">{title}</h3>
                <p className="mt-2 text-sm text-[var(--navy)]/70">{desc}</p>
                {/* spacer flex-1 keeps the button pinned to bottom across all cards */}
                <div className="flex-1" />
              </div>

              {/* button aligned at the same level for every card */}
              <a href="#contact" className="btn-primary mt-6 w-full">
                Enquiry Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
