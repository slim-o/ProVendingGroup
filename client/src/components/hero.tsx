import { useEffect, useMemo, useState } from "react";
import { OptimizedImage } from "./optimized-image";

export default function Hero() {
  const videos = useMemo(
    () => [
      { 
        key: "digital-vending", 
        title: "Fully Digital Vending", 
        subtitle: "Modern UI and fast payments", 
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        caption: "Customers use our cashless vending in a clean, upbeat space." 
      },
      { 
        key: "micro-market", 
        title: "Micro Markets", 
        subtitle: "Always-on convenience for teams", 
        src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        caption: "Shoppers use a seamless, self-serve micro market." 
      },
      { 
        key: "smart-fridge", 
        title: "Smart Fridges", 
        subtitle: "Chilled meals and drinks on the go", 
        src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        caption: "A customer takes a refrigerated meal from a connected smart fridge." 
      },
    ],
    []
  );

  const [idx, setIdx] = useState(0);
  
  useEffect(() => {
    const t = setInterval(() => setIdx((n) => (n + 1) % videos.length), 6000);
    return () => clearInterval(t);
  }, [videos.length]);

  const scrollToWaitlist = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('waitlist');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative">
      <div className="relative w-full h-[60vh] sm:h-[68vh] md:h-[80vh] overflow-hidden bg-blue-950">
        {videos.map((v, i) => (
          <div key={v.key} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}>
            <OptimizedImage 
              className="w-full h-full object-cover kenburns" 
              src={v.src} 
              alt={`${v.title} - ${v.subtitle}`}
              loading={i === 0 ? "eager" : "lazy"}
              width={1920}
              height={1080}
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-900/30 to-blue-900/10" />
          </div>
        ))}
        
        <div className="absolute inset-x-0 bottom-0 pb-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight" data-testid="text-hero-title">
                {videos[idx].title}
              </h1>
              <p className="mt-3 text-blue-100 text-lg md:text-xl" data-testid="text-hero-subtitle">
                {videos[idx].subtitle}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 items-center">
                <button
                  onClick={scrollToWaitlist}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-2xl text-white font-semibold shadow hover:opacity-90 transition"
                  style={{ backgroundColor: "#F05A25" }}
                  data-testid="button-hero-waitlist"
                >
                  Join the Priority Waitlist
                </button>
                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white text-blue-900 font-semibold border border-blue-200 shadow hover:bg-blue-50 transition"
                  data-testid="button-hero-contact"
                >
                  Request a Callback
                </button>
              </div>
              <p className="mt-4 text-blue-100/80 text-sm" data-testid="text-hero-caption">
                {videos[idx].caption}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2">
              {videos.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setIdx(i)} 
                  className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-white" : "w-5 bg-white/50 hover:bg-white/70"}`}
                  data-testid={`button-hero-slide-${i}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
