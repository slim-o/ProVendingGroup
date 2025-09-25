import React, { useEffect, useMemo, useState } from "react";

// Clean build to avoid parser issues. ASCII-only strings, no emojis or special bullets.
// Default export is App. Uses Tailwind classes that avoid bracket syntax.

export default function App() {
  const ORANGE = "#F05A25"; // CTA color

  // Slideshow videos (replace with your real assets)
  const videos = useMemo(
    () => [
      { key: "digital-vending", title: "Fully Digital Vending", subtitle: "Modern UI and fast payments", src: "/videos/digital-vending.mp4", poster: "/posters/digital-vending.jpg", caption: "Customers use our cashless vending in a clean, upbeat space." },
      { key: "micro-market", title: "Micro Markets", subtitle: "Always-on convenience for teams", src: "/videos/micro-market.mp4", poster: "/posters/micro-market.jpg", caption: "Shoppers use a seamless, self-serve micro market." },
      { key: "smart-fridge", title: "Smart Fridges", subtitle: "Chilled meals and drinks on the go", src: "/videos/smart-fridge.mp4", poster: "/posters/smart-fridge.jpg", caption: "A customer takes a refrigerated meal from a connected smart fridge." },
      { key: "mobile-app", title: "Pre-Order From Anywhere", subtitle: "PVG app integrates with our machines", src: "/videos/pvg-app-preorder.mp4", poster: "/posters/pvg-app-preorder.jpg", caption: "A rider pre-orders snacks and drinks via the PVG app at a train station." },
    ],
    []
  );

  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((n) => (n + 1) % videos.length), 6000);
    return () => clearInterval(t);
  }, [videos.length]);

  // Services background slideshow
  const serviceImages = useMemo(() => [
    "https://cdn.discordapp.com/attachments/1385614363389464596/1420767210447573042/image.jpg?ex=68d69813&is=68d54693&hm=fda678f59af8341513fb8dbeb197603ff55bc4c157e0887c3c16f242efe31784&",
    "https://cdn.discordapp.com/attachments/1385614363389464596/1420767210447573042/image.jpg?ex=68d69813&is=68d54693&hm=fda678f59af8341513fb8dbeb197603ff55bc4c157e0887c3c16f242efe31784&",
    "https://cdn.discordapp.com/attachments/1385614363389464596/1420767210447573042/image.jpg?ex=68d69813&is=68d54693&hm=fda678f59af8341513fb8dbeb197603ff55bc4c157e0887c3c16f242efe31784&",
    "https://cdn.discordapp.com/attachments/1385614363389464596/1420767210447573042/image.jpg?ex=68d69813&is=68d54693&hm=fda678f59af8341513fb8dbeb197603ff55bc4c157e0887c3c16f242efe31784&"
  ], []);
  const [serviceBgIdx, setServiceBgIdx] = useState(0);
  const [isServiceHover, setIsServiceHover] = useState(false);
  useEffect(() => {
    if (isServiceHover) return;
    const t2 = setInterval(() => setServiceBgIdx((n) => (n + 1) % serviceImages.length), 5000);
    return () => clearInterval(t2);
  }, [serviceImages.length, isServiceHover]);

  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", location: "", message: "", callback: false });
  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState('home');
  const [referralCode, setReferralCode] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    console.log("PVG Lead ->", form);
    const makeReferralCode = (seed) => {
      try {
        const base = (Date.now().toString(36) + Math.random().toString(36).slice(2,8)).toUpperCase();
        const prefix = (seed || '').split('@')[0].replace(/[^A-Za-z0-9]/g,'').slice(0,6).toUpperCase() || 'PVG';
        return `${prefix}-${base}`;
      } catch { return `PVG-${Date.now().toString(36).toUpperCase()}`; }
    };
    const existing = typeof window !== 'undefined' ? localStorage.getItem('pvgReferralCode') : '';
    const code = existing || makeReferralCode(form.email || form.name || String(Date.now()));
    try { localStorage.setItem('pvgReferralCode', code); } catch {}
    setReferralCode(code);
    setSubmitted(true);
    setPage('thanks');
    if (typeof window !== 'undefined') {
      window.location.hash = '#thank-you';
    }
  }

  function scrollToWaitlist(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const target = document.getElementById('waitlist-signup');
    if (target && target.scrollIntoView) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const el = document.getElementById('waitlist-name');
        if (el && el.focus) el.focus();
      }, 450);
    }
  }
  function scrollToContact(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const target = document.getElementById('contact');
    if (target && target.scrollIntoView) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const el = document.getElementById('contact-name');
        if (el && el.focus) el.focus();
      }, 450);
    }
  }

  function scrollToServices(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const target = document.getElementById('services');
    if (target && target.scrollIntoView) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function scrollToAnchor(id, ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const perform = () => {
      if (id === 'home') {
        if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(id);
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    if (page !== 'home') {
      setPage('home');
      setTimeout(perform, 60);
    } else {
      perform();
    }
  }

  function goHome(ev){
    if (ev && ev.preventDefault) ev.preventDefault();
    setPage('home');
    if (typeof window !== 'undefined') {
      window.location.hash = '#home';
    }
  }

  const getReferralLink = () => {
    const code = referralCode || (typeof window !== 'undefined' ? localStorage.getItem('pvgReferralCode') : '') || 'YOUR-CODE';
    return `https://provendinggroup.example/waitlist?ref=${encodeURIComponent(code)}`;
  };

  function copyRef(ev){
    if (ev && ev.preventDefault) ev.preventDefault();
    const link = getReferralLink();
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link);
    }
  }

  function shareRef(ev){
    if (ev && ev.preventDefault) ev.preventDefault();
    const link = getReferralLink();
    if (navigator && navigator.share) {
      navigator.share({ title: 'PVG Waitlist', text: 'Join me on the PVG waitlist', url: link }).catch(()=>{});
    } else {
      copyRef();
    }
  }

  useEffect(() => {
    const applyHash = () => setPage(window.location.hash === '#thank-you' ? 'thanks' : 'home');
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const CTAButton = ({ children, className = "", href = "#waitlist-signup" }) => (
    <a href={href} onClick={scrollToWaitlist} className={`inline-flex items-center justify-center px-5 py-3 rounded-2xl text-white font-semibold text-sm sm:text-base shadow hover:opacity-90 transition ${className}`} style={{ backgroundColor: ORANGE }}>{children}</a>
  );

  return (
    <div className="min-h-screen bg-white text-blue-950 scroll-smooth text-[15px] sm:text-[16px]">
      <style>{'@keyframes kenburns { 0% { transform: scale(1); } 100% { transform: scale(1.08); } } @media (prefers-reduced-motion: reduce) { .kenburns { animation: none !important; } } @media (max-width: 767px) { .kenburns { animation: none !important; } }'}</style>
      {/* HEADER */}
      <header className="sticky top-0 z-40 w-full backdrop-blur bg-white/80 border-b border-blue-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between flex-nowrap">
          <a href="#home" onClick={(e)=>scrollToAnchor('home', e)} className="flex items-center gap-3 flex-none shrink-0 whitespace-nowrap">
            <div className="h-8 w-8 rounded-xl bg-blue-600 grid place-items-center text-white font-bold">PVG</div>
            <span className="font-semibold text-sm tracking-tight">Pro Vending Group</span>
          </a>
          <nav aria-label="Primary" className="hidden md:block flex-1">
            <ul className="flex items-center justify-center gap-6 whitespace-nowrap text-sm m-0 p-0">
              <li><a href="#home" onClick={(e)=>scrollToAnchor('home', e)} className="hover:text-blue-700">Home</a></li>
              <li><a href="#about" onClick={(e)=>scrollToAnchor('about', e)} className="hover:text-blue-700">About Us</a></li>
              <li><a href="#services" onClick={(e)=>scrollToAnchor('services', e)} className="hover:text-blue-700">Services</a></li>
              <li><a href="#partner" onClick={(e)=>scrollToAnchor('partner', e)} className="hover:text-blue-700">Become a Partner</a></li>
              <li><a href="#contact" onClick={(e)=>scrollToAnchor('contact', e)} className="hover:text-blue-700">Contact Us</a></li>
            </ul>
          </nav>
          <div className="hidden md:block flex-none shrink-0"><CTAButton className="!px-4 !py-2 !text-sm sm:!text-sm">Join the Priority Waitlist</CTAButton></div>
          <div className="md:hidden">
            <details className="relative">
              <summary aria-label="Open menu" className="list-none cursor-pointer select-none px-3 py-2 rounded-xl border border-blue-200 text-blue-700">Menu</summary>
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-blue-100 bg-white shadow-xl p-2 flex flex-col">
                <a href="#home" onClick={(e)=>scrollToAnchor('home', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50">Home</a>
                <a href="#about" onClick={(e)=>scrollToAnchor('about', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50">About Us</a>
                <a href="#services" onClick={(e)=>scrollToAnchor('services', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50">Services</a>
                <a href="#partner" onClick={(e)=>scrollToAnchor('partner', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50">Become a Partner</a>
                <a href="#contact" onClick={(e)=>scrollToAnchor('contact', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50">Contact Us</a>
                <CTAButton className="mt-2 w-full text-center">Join the Priority Waitlist</CTAButton>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main className={page==='thanks' ? 'hidden' : ''}>

      {/* HERO */}
      <section id="home" className="relative">
        <div className="relative w-full h-[60vh] sm:h-[68vh] md:h-[80vh] overflow-hidden bg-blue-950">
          {videos.map((v, i) => (
            <div key={v.key} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}>
              <video className="w-full h-full object-cover" preload="metadata" src={v.src} poster={v.poster} autoPlay muted loop playsInline />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-900/30 to-blue-900/10" />
            </div>
          ))}
          <div className="absolute inset-x-0 bottom-0 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
              <div className="max-w-3xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{videos[idx].title}</h1>
                <p className="mt-3 text-blue-100 text-lg md:text-xl">{videos[idx].subtitle}</p>
                <div className="mt-6 flex flex-wrap gap-3 items-center">
                  <CTAButton href="#waitlist-signup">Join the Priority Waitlist</CTAButton>
                  <a href="#contact" onClick={scrollToContact} className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white text-blue-900 font-semibold border border-blue-200 shadow hover:bg-blue-50">Request a Callback</a>
                </div>
                <p className="mt-4 text-blue-100/80 text-sm">{videos[idx].caption}</p>
              </div>
              <div className="mt-6 flex items-center gap-2">
                {videos.map((_, i) => (
                  <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-white" : "w-5 bg-white/50 hover:bg-white/70"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">About Us</h2>
            <p className="mt-4 text-blue-900/80 leading-relaxed text-sm md:text-base">Pro Vending Group designs, installs, and operates modern automated retail experiences, bringing premium, state-of-the-art vending machines, smart fridges and micro markets to your locations, stocked with data-backed products your people love.</p>
            <div className="mt-6 flex items-center gap-3">
              <CTAButton href="#waitlist-signup">Join the Priority Waitlist</CTAButton>
              <a href="#services" onClick={scrollToServices} className="px-5 py-3 rounded-2xl bg-blue-50 text-blue-900 border border-blue-100 font-semibold hover:bg-blue-100/60">Explore Services</a>
            </div>
              </div>
          <div className="relative">
            <div className="aspect-video rounded-3xl overflow-hidden border border-blue-100 shadow-lg relative">
              {/* Primary: user-provided image (falls back if unavailable) */}
              <img
                loading="lazy"
                src="sandbox:/mnt/data/Screenshot 2025-09-04 093624.png"
                onError={(e)=>{(e.currentTarget as HTMLImageElement).src = 'https://cdn.discordapp.com/attachments/1385614363389464596/1420767211165057094/image.jpg?ex=68d69813&is=68d54693&hm=364d5d66e8355aaf4aca815da5cd6d9863bd1c30ca0668b78c68490dfe92bea6&auto=format&fit=crop&w=1920&q=60';}}
                alt="Modern PVG install with smart fridges and kiosk"
                className="w-full h-full object-cover"
                style={{ objectPosition: 'center 40%' }}
              />
              {/* Mask the small 'Boost bar' label at bottom-left of the left unit */}
              <div className="absolute left-4 bottom-[14%] h-6 w-24 bg-black/90 rounded-sm"></div>
            </div>
          </div>
        </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4"><div className="text-blue-950 font-semibold text-sm">Fast installation</div><div className="mt-1 text-blue-900/80 text-sm">Site-ready with no disruption</div></div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4"><div className="text-blue-950 font-semibold text-sm">Reliability</div><div className="mt-1 text-blue-900/80 text-sm">24/7 proactive monitoring</div></div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4"><div className="text-blue-950 font-semibold text-sm">Payments</div><div className="mt-1 text-blue-900/80 text-sm">Contactless + app payments</div></div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4"><div className="text-blue-950 font-semibold text-sm">Coverage</div><div className="mt-1 text-blue-900/80 text-sm">London + surrounding areas</div></div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative py-16 md:py-24 bg-blue-50 scroll-mt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {serviceImages.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" className={"absolute inset-0 w-full h-full object-cover transition-opacity duration-700 " + (i === serviceBgIdx ? "opacity-25 kenburns" : "opacity-0")} />
          ))}
          <div className="absolute inset-0 bg-white/75 md:bg-white/60" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Services</h2>
            <p className="mt-3 text-blue-900/80">From compact lobby units to micro markets, we tailor the right mix for your site.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-4 gap-4 md:gap-5">
            <ServiceCard title="Digital Vending" bullets={["Modern user interface your team will love.", "Fast, secure contactless and app payments."]} onHover={() => { setIsServiceHover(true); setServiceBgIdx(0); }} onLeave={() => setIsServiceHover(false)} />
            <ServiceCard title="Smart Fridges" bullets={["Chilled meals and drinks, simply scan-and-go.", "Ideal for offices, co-working spaces, hospitals, 24/7 sites."]} onHover={() => { setIsServiceHover(true); setServiceBgIdx(1); }} onLeave={() => setIsServiceHover(false)} />
            <ServiceCard title="Micro Markets" bullets={["Open-shelf choice with self-checkout.", "Fresh, healthy options for your teams and co-workers."]} onHover={() => { setIsServiceHover(true); setServiceBgIdx(2); }} onLeave={() => setIsServiceHover(false)} />
            <ServiceCard title="PVG Mobile App" bullets={["Pre-order, collect and earn rewards.", "Seamless integration with PVG machines."]} onHover={() => { setIsServiceHover(true); setServiceBgIdx(3); }} onLeave={() => setIsServiceHover(false)} />
          </div>
        </div>
      </section>

      {/* PARTNER */}
      <section id="partner" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-950">Become a Partner</h2>
            <p className="mt-4 text-blue-900/80 leading-relaxed text-sm md:text-base">Unlock an additional revenue stream while elevating daily experiences for co-workers and customers. We install, stock and maintain all machines, while you enjoy transparent revenue share and happier people on-site.</p>
                        <ul className="mt-6 space-y-2 text-blue-900/90 text-sm list-disc list-inside">
              <li>Exclusive availability for select locations. Priority goes to the waitlist.</li>
              <li>Zero upfront costs and zero hassle. PVG handles procurement, install, stocking, and servicing.</li>
              <li>Proven impact on employee satisfaction and customer convenience.</li>
              <li>Tailored SKUs and data-driven restocking tuned to your audience.</li>
            </ul>
            <div className="mt-8 flex gap-3">
              <CTAButton href="#waitlist-signup">Join the Priority Waitlist</CTAButton>
              <a href="#contact" onClick={scrollToContact} className="px-5 py-3 rounded-2xl bg-blue-50 text-blue-900 border border-blue-100 font-semibold hover:bg-blue-100/60">Request a Callback</a>
            </div>
          </div>
          <div>
            <div className="aspect-video rounded-3xl overflow-hidden border border-blue-100 shadow-lg">
              <img loading="lazy" src="https://images.unsplash.com/photo-1551292831-0231888c2990?auto=format&fit=crop&w=1920&q=60" alt="Teams enjoying PVG refreshments in a bright, modern space" className="w-full h-full object-cover" />
            </div>
            <p className="mt-3 text-blue-900/70 text-sm">Elevate your space with seamless, cashless refreshments for offices, co-working spaces, gyms, residential sites, hospitals, university campuses and high footfall locations.</p>
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" className="py-16 md:py-24 bg-blue-50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-sm text-blue-900/70">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-white"><span className="h-2 w-2 rounded-full" style={{backgroundColor:"#16a34a"}}></span> Waitlist now open</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-white"><span className="h-2 w-2 rounded-full" style={{backgroundColor: ORANGE}}></span> Limited availability</span>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Join the Priority Waitlist</h2>
              <p className="mt-4 text-blue-900/80">Due to high demand, our next round of complimentary installations is available by waitlist only. Be among the select few to receive a free machine at your location. Spots are limited and invitations are issued in waitlist order.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-blue-900/80">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200">Join 50+ companies already on the list</div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200"><span className="h-2 w-2 rounded-full" style={{backgroundColor:"#16a34a"}}></span> Next release: invites go out monthly</div>
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-blue-100 bg-white p-4">
                  <div className="text-sm text-blue-900/70">Typical competitor</div>
                  <ul className="mt-1 list-disc list-inside text-xs text-blue-900/80">
                    <li>Monthly rental fees.</li>
                    <li>Maintenance add-ons.</li>
                    <li>Locked-in contracts.</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-white p-4">
                  <div className="text-sm text-blue-900/70">PVG advantage</div>
                  <ul className="mt-1 list-disc list-inside text-xs text-blue-900/80">
                    <li>No upfront costs.</li>
                    <li>Service included.</li>
                    <li>Modern cashless experience.</li>
                    <li>Interactive, energy-efficient retail units.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div id="waitlist-signup" className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm scroll-mt-24">
              <h3 className="text-xl font-semibold text-blue-950">Fast sign-up</h3>
              <form onSubmit={onSubmit} className="mt-4 grid grid-cols-1 gap-4">
                <input id="waitlist-name" required type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input required type="email" placeholder="Work email" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input type="text" placeholder="Company / Site name" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                <input type="text" placeholder="Location / City" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                <textarea rows={3} placeholder="Tell us about your footfall and opening hours (optional)" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <div className="flex items-center gap-3">
                  <button type="submit" className="px-6 py-3 rounded-2xl text-white font-semibold shadow hover:opacity-90" style={{ backgroundColor: ORANGE }}>Join the waitlist</button>
                  {submitted && <span className="text-sm text-blue-800">Thanks! You are on the list.</span>}
                </div>
                <p className="text-xs text-blue-900/60">We prioritise based on waitlist order and site suitability.</p>
              </form>
              
                </div>
            </div>
          </div>
        </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-6">Testimonials</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch not-prose">
            <Testimonial quote="PVG providing nutritious healthy meals means less offsite breaks and higher productivity for my business." author="Operations Lead," org="Tech Start Up" />
            <Testimonial quote="From enquiry, to installation, its been a efficient and enjoyable process working with PVG." author="Facilities Manager," org="Co-Working Space" />
            <Testimonial quote="Night staff no longer rely on takeaways. Our 24/7 smart fridge keeps nutritious options on-site, and break times are shorter." author="Clinical Operations Manager, City Hospital" />
            <Testimonial quote="Install took a single morning and replenishment is proactive. Members always find their favourites." author="Club Manager," org="Apex Fitness" />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Contact Us</h2>
            <p className="mt-4 text-blue-900/80">Prefer email or phone? We're here.</p>
            <div className="mt-6 space-y-2 text-blue-900/90">
              <p><b>Email:</b> contact@provendinggroup.com</p>
              <p><b>Phone:</b> 02071676483</p>
            </div>
          </div>
          <div className="md:col-span-2 rounded-3xl border border-blue-100 bg-blue-50 p-6">
            <h3 className="text-xl font-semibold text-blue-950">Request a Callback</h3>
            <form onSubmit={onSubmit} className="mt-4 grid sm:grid-cols-2 gap-4">
              <input id="contact-name" required type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="tel" placeholder="Phone" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input type="email" placeholder="Email (optional)" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 sm:col-span-2" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <textarea rows={3} placeholder="Briefly describe your site (office, gym, etc.)" className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 sm:col-span-2" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              <div className="sm:col-span-2 flex items-center gap-3">
                <button type="submit" className="px-6 py-3 rounded-2xl text-white font-semibold shadow hover:opacity-90" style={{ backgroundColor: ORANGE }}>Request a Callback</button>
                {submitted && <span className="text-sm text-blue-800">Thanks! We will call you soon.</span>}
              </div>
              <p className="sm:col-span-2 text-xs text-blue-900/60">By submitting, you agree we may contact you about your enquiry.</p>
            </form>
          </div>
        </div>
      </section>
      </main>

      {/* THANK YOU */}
      <section id="thank-you" className={page==='thanks' ? 'py-16 md:py-24 bg-blue-50 scroll-mt-20' : 'hidden'}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Confirmation card */}
          <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-950">Thank you - you're on the list!</h1>
            <p className="mt-3 text-blue-900/80">We've received your priority waitlist request{form.email ? ` for ${form.email}` : ''}. We'll review your site and email your invite soon.</p>

            {/* Hero image */}
            <div className="mt-6 mx-auto max-w-xl aspect-[16/9] rounded-3xl overflow-hidden border border-blue-100 shadow-sm">
              <img loading="lazy" src="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=1920&q=60" alt="Vending machine being delivered into a bright, modern indoor space by two cheerful delivery drivers" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Referral upsell */}
          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-left">
            <div className="font-semibold text-blue-950">Move up the list</div>
            <p className="text-sm text-blue-900/80 mt-1">Share your unique referral link. Each successful referral moves you up the waitlist and speeds up your installation date.</p>
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <input readOnly value={getReferralLink()} className="flex-1 px-3 py-2 rounded-xl border border-blue-200 bg-white text-sm" />
              <button onClick={copyRef} className="px-4 py-2 rounded-xl text-white font-medium" style={{ backgroundColor: ORANGE }}>Copy link</button>
              <button onClick={shareRef} className="px-4 py-2 rounded-xl border border-blue-200 bg-white font-medium">Share</button>
            </div>
            <p className="text-xs text-blue-900/60 mt-2">Referral guarantee: each verified install from your link moves your place up according to our priority rules.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-blue-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-blue-900/80 text-sm">© {new Date().getFullYear()} Pro Vending Group Limited. All rights reserved.</div>
          <div className="flex items-center gap-4 text-sm text-blue-900/80">
            <a href="#waitlist-signup" onClick={scrollToWaitlist} className="hover:text-blue-700">Join the Priority Waitlist</a>
            <span className="text-blue-200">|</span>
            <a href="#partner" onClick={(e)=>scrollToAnchor('partner', e)} className="hover:text-blue-700">Become a Partner</a>
            <span className="text-blue-200">|</span>
            <a href="#contact" onClick={(e)=>scrollToAnchor('contact', e)} className="hover:text-blue-700">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ title, bullets = [], onHover, onLeave }) {
  return (
    <div onMouseEnter={onHover} onMouseLeave={onLeave} className="h-full rounded-3xl border border-blue-100 bg-white p-4 shadow-sm hover:shadow-md transition">
      <h3 className="text-base font-semibold text-blue-950">{title}</h3>
      <ul className="mt-2 text-blue-900/80 text-xs leading-relaxed list-disc list-inside space-y-1">
        {bullets.slice(0,2).map((b, i) => (<li key={i}>{b}</li>))}
      </ul>
    </div>
  );
}

function AboutFact({ title, bullets = [] }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
      <div className="text-blue-950 font-semibold text-sm">{title}</div>
      <ul className="mt-1 text-blue-900/80 text-sm list-disc list-inside space-y-0.5">
        {bullets.slice(0,2).map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function Testimonial({ quote, author, org }) {
  return (
    <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm h-full flex flex-col">
      <p className="text-blue-900/90 italic text-sm leading-relaxed flex-1">"{quote}"</p>
      <div className="mt-4 text-xs text-blue-900/70">- {author}{org ? (<><br/><span>{org}</span></>) : null}</div>
    </div>
  );
}

function AboutStat({ label, value }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
      <div className="text-blue-900/70 text-sm">{label}</div>
      <div className="text-blue-950 font-semibold text-lg">{value}</div>
    </div>
  );
}
