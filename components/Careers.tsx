"use client";
import { useEffect, useState } from "react";

export default function Career(){
  const [status,setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [msg,setMsg] = useState("");

  useEffect(()=>{
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=> e.isIntersecting && e.target.classList.add("is-visible"));
    },{ threshold: .15 });
    document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[]);

  async function onSubmit(formData: FormData) {
    setStatus("loading"); setMsg("");
    try{
      const res = await fetch("/api/career",{ method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(Object.fromEntries(formData.entries())) });
      const data = await res.json();
      if(!res.ok) throw new Error(data?.error || "Failed");
      setStatus("success"); setMsg("Thanks! We’ll review and get back soon.");
    }catch(e:any){
      setStatus("error"); setMsg(e.message || "Something went wrong.");
    }
  }

  return (
    <section id="career" className="py-16 md:py-24">
      <div className="container max-w-5xl">
        <div className="card p-8 reveal">
          <h2 className="text-3xl font-extrabold">Careers</h2>
          <p className="mt-2 text-[var(--navy)]/70">
            If you love capturing videos, photos, or managing social media, join our team.
          </p>

          <form action={onSubmit} className="mt-6 grid md:grid-cols-2 gap-4">
            <input required name="name" placeholder="Your name" className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"/>
            <input required type="email" name="email" placeholder="Email" className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"/>
            <input required name="role" placeholder="Role of interest (e.g., Videographer)" className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"/>
            <input name="portfolio" placeholder="Portfolio link (optional)" className="rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"/>
            <textarea required name="message" placeholder="Tell us about your experience" className="md:col-span-2 rounded-2xl border border-[rgba(195,206,229,.6)] bg-white/70 px-3 py-3 h-32 outline-none focus:ring-2 focus:ring-[rgba(78,155,233,.3)]"/>
            <button disabled={status==="loading"} className="md:col-span-2 btn-primary">{status==="loading"?"Sending...":"Submit Application"}</button>
          </form>
          {status!=="idle" && <div className={`mt-3 text-sm ${status==="success"?"text-green-700":status==="error"?"text-red-700":"text-[var(--navy)]"}`}>{msg}</div>}
        </div>
      </div>
    </section>
  );
}

