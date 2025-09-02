"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-14">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/hero/hero-banner.png"
          alt="OD Socials creative workspace"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="container max-w-6xl">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Empty left column (optional, keeps spacing balanced) */}
          <div></div>

          {/* Right: text with background box */}
          <div className="reveal flex justify-end">
            <div className="inline-block p-6 rounded-xl bg-white/75 backdrop-blur-sm shadow-lg">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[var(--navy)]">
                Your Brand. <br /> Our Creativity
              </h1>
              <p className="mt-4 text-[var(--navy)]/80 text-lg">
                Optimised by design
              </p>

              <div className="mt-8 flex gap-3">
                <a href="#contact" className="btn-primary">Start a Project</a>
                <a href="#services" className="btn-ghost">Explore Services</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
