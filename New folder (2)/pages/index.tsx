import React from "react";

const AMAZON_STORE_URL = "https://www.amazon.com/s?me=A3DF2GVLBN6XRZ";
const BUSINESS_NAME = "Nightly LLC";
const ADDRESS = "563 N Maple Ave, Fontana, CA 92336";
const EMAIL = "mr3686673@gmail.com";
const PHONE = "(909) 843-1191";

export default function IndexPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 antialiased">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <a href="#home" className="group inline-flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-indigo-400 to-fuchsia-500 grid place-content-center shadow-lg shadow-fuchsia-500/20">
              {/* moon + star mark */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M21 12.5A8.5 8.5 0 1 1 10.5 2a7 7 0 1 0 10.5 10.5Z" className="fill-white/90"/>
                <circle cx="17.5" cy="6.5" r="1.2" className="fill-fuchsia-300"/>
              </svg>
            </div>
            <div>
              <p className="text-sm tracking-widest text-slate-300 uppercase">Welcome to</p>
              <h1 className="text-xl font-bold leading-none">{BUSINESS_NAME}</h1>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-white/90 text-slate-300">Services</a>
            <a href="#wholesale" className="hover:text-white/90 text-slate-300">Wholesale</a>
            <a href="#contact" className="hover:text-white/90 text-slate-300">Contact</a>
            <a href={AMAZON_STORE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-xl px-4 py-2 bg-white text-slate-900 font-semibold hover:shadow-lg hover:-translate-y-0.5 transition">Shop on Amazon</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-500 blur-3xl" />
          <div className="absolute top-40 -right-16 h-72 w-72 rounded-full bg-indigo-500 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight md:leading-[1.1] tracking-tight flex items-center gap-2 flex-wrap">
              {/* Logo */}
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
                <path d="M21 12.5A8.5 8.5 0 1 1 10.5 2a7 7 0 1 0 10.5 10.5Z" className="fill-white/90"/>
                <circle cx="17.5" cy="6.5" r="1.2" className="fill-fuchsia-300"/>
              </svg>
              <span className="inline">Consumer goods, <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 to-indigo-300">sourced smart</span> and delivered fast.</span>
            </h2>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              We specialize in confectionery, snacks, pantry staples, beauty & household items—curated from authorized distributors and brand partners, optimized for retail and e-commerce.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={AMAZON_STORE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-2xl px-5 py-3 bg-white text-slate-900 font-semibold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition">
                Visit Amazon Store
              </a>
              <a href="#wholesale" className="inline-flex items-center rounded-2xl px-5 py-3 ring-1 ring-white/20 hover:ring-white/40 text-white font-semibold">
                Request Wholesale Pricing
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2"><ShieldIcon/> Authorized sourcing</div>
              <div className="flex items-center gap-2"><TruckIcon/> Prep & fast fulfillment</div>
              <div className="flex items-center gap-2"><BadgeIcon/> Resale-ready invoices</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <h3 className="text-2xl md:text-3xl font-bold">What we do</h3>
        <p className="mt-2 text-slate-300">Wholesale sourcing • Retail e-commerce • Prep & logistics • MAP-aware compliance</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card title="Authorized Wholesale" desc="We work with vetted distributors and brands to ensure authenticity, supply continuity, and clean invoices for resale qualification."/>
          <Card title="Retail & Marketplaces" desc="Optimized listings, compliant bundles, and demand-driven assortments across marketplaces and direct-to-consumer.">
            <ul className="list-disc ml-5 mt-3 text-sm text-slate-300 space-y-1">
              <li>Seasonal promotions & velocity planning</li>
              <li>Buy-box-safe pricing strategy</li>
              <li>Analytics-informed replenishment</li>
            </ul>
          </Card>
          <Card title="Prep & Fulfillment" desc="Barcoding, kitting, cartonization and fast hand-offs to FBA/3PL carriers. West-coast friendly lead times."/>
        </div>
      </section>

      {/* WHOLESALE CTA */}
      <section id="wholesale" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600/20 to-fuchsia-600/20 ring-1 ring-white/10 p-8 md:p-12">
          <div className="md:flex items-center justify-between gap-10">
            <div className="md:max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold">Wholesale & B2B</h3>
              <p className="mt-3 text-slate-200">
                Need a quote, case-pack details, or MAP confirmation? Send your target SKUs, volumes, and destination (FBA/3PL or warehouse) — we’ll reply with pricing and lead times.
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}?subject=Wholesale%20Inquiry%20-%20${encodeURIComponent(BUSINESS_NAME)}`} className="inline-flex items-center rounded-2xl px-5 py-3 bg-white text-slate-900 font-semibold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition">Email wholesale</a>
              <a href={`tel:${PHONE.replace(/[^\d]/g, "")}`} className="inline-flex items-center rounded-2xl px-5 py-3 ring-1 ring-white/20 hover:ring-white/40">Call sales</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
        <h3 className="text-2xl md:text-3xl font-bold">Contact</h3>
        <p className="mt-2 text-slate-300">We’re responsive during standard Pacific business hours.</p>
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-slate-800/50 ring-1 ring-white/10 p-6">
            <h4 className="font-semibold">Get in touch</h4>
            <div className="mt-4 space-y-2 text-slate-300 text-sm">
              <div className="flex items-center gap-3"><MailIcon/>{EMAIL}</div>
              <div className="flex items-center gap-3"><PhoneIcon/>{PHONE}</div>
              <div className="flex items-center gap-3"><MapPinIcon/>{ADDRESS}</div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center rounded-xl px-4 py-2 bg-white text-slate-900 font-semibold">Email us</a>
              <a href={AMAZON_STORE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-xl px-4 py-2 ring-1 ring-white/20 hover:ring-white/40">Amazon storefront</a>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 ring-1 ring-white/10 p-6">
            <h4 className="font-semibold">Quick inquiry</h4>
            <form onSubmit={(e)=>{e.preventDefault(); alert("Thanks! We’ll respond shortly.");}} className="mt-4 grid gap-3">
              <input className="rounded-xl bg-slate-900/60 ring-1 ring-white/10 px-4 py-3 outline-none focus:ring-white/30" placeholder="Your name" required />
              <input type="email" className="rounded-xl bg-slate-900/60 ring-1 ring-white/10 px-4 py-3 outline-none focus:ring-white/30" placeholder="Email" required />
              <textarea className="rounded-xl bg-slate-900/60 ring-1 ring-white/10 px-4 py-3 outline-none focus:ring-white/30 min-h-[120px]" placeholder="What are you looking to source? (SKUs, cases, timeline)"/>
              <button className="rounded-xl px-5 py-3 bg-white text-slate-900 font-semibold hover:-translate-y-0.5 transition" type="submit">Send</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-400">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2"><ShieldIcon/> Authorized sourcing</span>
              <span className="inline-flex items-center gap-2"><BadgeIcon/> Reseller ready</span>
              <span className="inline-flex items-center gap-2"><TruckIcon/> Fast fulfillment</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Card({ title, desc, children }: { title: string; desc: string; children?: React.ReactNode }){
  return (
    <div className="rounded-2xl bg-slate-800/50 ring-1 ring-white/10 p-6 hover:-translate-y-0.5 transition">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-slate-300 text-sm">{desc}</p>
      {children}
    </div>
  );
}

function ShieldIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3Z" className="fill-white/80"/>
      <path d="M9.5 12.5l1.8 1.8 3.5-3.8" stroke="currentColor" strokeWidth="1.6" className="text-fuchsia-300"/>
    </svg>
  );
}
function TruckIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 6h11v9H3V6Zm11 3h3l4 4v2h-7V9Z" className="fill-white/80"/>
      <circle cx="7" cy="18" r="2" className="fill-white"/>
      <circle cx="17" cy="18" r="2" className="fill-white"/>
    </svg>
  );
}
function BadgeIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2l2.6 4.8L20 8l-4 3.8.9 5.5L12 15.8 7.1 17.3 8 11.8 4 8l5.4-1.2L12 2Z" className="fill-white/80"/>
    </svg>
  );
}
function MailIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 6h18v12H3V6Zm0 0l9 6 9-6" stroke="currentColor" strokeWidth="1.4" className="text-slate-300"/>
    </svg>
  );
}
function PhoneIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 2h4l1 4-2 1a12 12 0 0 0 6 6l1-2 4 1v4c0 1-1 2-2 2A16 16 0 0 1 4 6c0-1 1-2 2-2Z" className="fill-white/80"/>
    </svg>
  );
}
function MapPinIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Z" className="fill-white/80"/>
      <circle cx="12" cy="10" r="2.5" className="fill-white"/>
    </svg>
  );
}
