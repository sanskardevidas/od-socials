'use client'

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl font-semibold md:text-4xl">
          Services
        </h2>
        <p className="mt-3 text-center text-slate-600">
          Reels, TikTok, Photography, Social Management & Paid Social.
        </p>
      </div>
    </section>
  )
}

export function Careers() {
  return (
    <section id="careers" className="py-20 md:py-28 border-t">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl font-semibold md:text-4xl">
          Careers
        </h2>
        <p className="mt-3 text-center text-slate-600">
          We’re always looking for creators, editors & strategists. Apply below.
        </p>
      </div>
    </section>
  )
}

export function Contact() {
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (res.ok) {
      alert('Thanks! We’ll get back to you shortly.')
      form.reset()
    } else {
      alert('Something went wrong. Please try email instead.')
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 border-t">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl font-semibold md:text-4xl">
          Contact
        </h2>
        <form onSubmit={onSubmit} className="mt-8 space-y-4 max-w-lg mx-auto">
          <input name="name" placeholder="Name" required className="w-full border px-3 py-2 rounded-lg" />
          <input name="email" type="email" placeholder="Email" required className="w-full border px-3 py-2 rounded-lg" />
          <input name="company" placeholder="Company" className="w-full border px-3 py-2 rounded-lg" />
          <textarea name="message" rows={4} placeholder="Message" required className="w-full border px-3 py-2 rounded-lg" />
          <button className="w-full rounded-xl px-5 py-3 font-semibold shadow"
            style={{ background: 'linear-gradient(135deg,#49C2FF,#6C5DF6)', color: '#07101F' }}>
            Send message
          </button>
        </form>
      </div>
    </section>
  )
}

