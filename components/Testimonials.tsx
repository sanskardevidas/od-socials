"use client";
import { motion } from "framer-motion";

const t = [
  { name: "Hokkaido", quote: "Our engagement and bookings grew every month. Reliable team." },
  { name: "Therafyx", quote: "Clean content, consistent delivery, and measurable ROI." },
  { name: "Cozy Seven", quote: "Reels went viral locally — footfall improved fast." }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center">Loved by local brands</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {t.map((x) => (
            <motion.div key={x.name} whileHover={{ scale: 1.02 }} className="card p-6">
              <p className="text-navy/80">“{x.quote}”</p>
              <div className="mt-4 font-semibold">{x.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
