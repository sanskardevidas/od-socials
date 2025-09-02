"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#brands",   label: "Brands" },
  { href: "#career",   label: "Career" },
  { href: "#contact",  label: "Contact Us" }
];

export default function Navbar(){
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>8);
    onScroll(); window.addEventListener("scroll",onScroll);
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);

  return (
    <header className="sticky top-4 z-50 px-4">
      <div className={`container max-w-6xl mx-auto rounded-2xl border
        ${scrolled ? "bg-white/80 backdrop-blur-md shadow-[0_10px_40px_-12px_rgba(14,34,77,.25)]" : "bg-white/60 backdrop-blur-md"}
        border-[rgba(195,206,229,.5)]`}>
        <div className="h-16 flex items-center justify-between px-4">
          <Link href="#" className="flex items-center gap-2">
            <Image src="/od-logo.png" alt="OD Socials" width={28} height={28}/>
            <span className="font-semibold text-[var(--navy)]">OD Socials</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {links.map(l => (
              <a key={l.href} href={l.href} className="text-[var(--navy)]/80 hover:text-[var(--navy)] font-medium">{l.label}</a>
            ))}
          </nav>

          <a href="#contact" className="btn-primary">Work With Us</a>
        </div>
      </div>
    </header>
  );
}
