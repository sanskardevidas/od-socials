"use client";
import Image from "next/image";
import { useEffect } from "react";

const brands = [
  "/brands/hokkaido.png",
  "/brands/adnova.png",
  "/brands/university.png",
  "/brands/citypage.png",
  "/brands/cozyseven.png",
  "/brands/therafyx.png",
  "/brands/sakshamnation.png",
  "/brands/digiwork.png",
  "/brands/hekatedigital.png",
  "/brands/smartlady.png",
  "/brands/tingiggs.png",
];

export default function Brands() {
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
    <section id="brands" className="relative py-24 md:py-32">
      {/* background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[rgba(78,155,233,0.07)] to-[rgba(91,105,225,0.09)]" />

      <div className="container max-w-7xl">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold text-[var(--navy)] reveal">
          Brands We’ve Collab With
        </h2>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-14 items-center">
          {brands.map((src) => (
            <div key={src} className="flex items-center justify-center reveal">
              <div className="relative w-[325px] h-[225px] md:w-[326px] md:h-[226px]">
                <Image
                  src={src}
                  alt="brand"
                  fill
                  className="object-contain opacity-85 grayscale hover:grayscale-0 hover:opacity-100 transition duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
