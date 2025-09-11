import { useEffect, useMemo, useState } from "react";
import { OptimizedImage } from "./optimized-image";

function ServiceCard({ title, bullets, onHover, onLeave }: {
  title: string;
  bullets: string[];
  onHover?: () => void;
  onLeave?: () => void;
}) {
  return (
    <div 
      onMouseEnter={onHover} 
      onMouseLeave={onLeave} 
      className="h-full rounded-3xl border border-blue-100 bg-white p-4 shadow-sm hover:shadow-md transition"
      data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <h3 className="text-base font-semibold text-blue-950">{title}</h3>
      <ul className="mt-2 text-blue-900/80 text-xs leading-relaxed list-disc list-inside space-y-1">
        {bullets.slice(0,2).map((b, i) => (<li key={i}>{b}</li>))}
      </ul>
    </div>
  );
}

export default function Services() {
  const serviceImages = useMemo(() => [
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=60",
    "https://images.unsplash.com/photo-1526312426976-593c2b999c83?auto=format&fit=crop&w=1920&q=60",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1920&q=60",
    "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1920&q=60"
  ], []);

  const [serviceBgIdx, setServiceBgIdx] = useState(0);
  const [isServiceHover, setIsServiceHover] = useState(false);
  
  useEffect(() => {
    if (isServiceHover) return;
    const t2 = setInterval(() => setServiceBgIdx((n) => (n + 1) % serviceImages.length), 5000);
    return () => clearInterval(t2);
  }, [serviceImages.length, isServiceHover]);

  return (
    <section id="services" className="relative py-16 md:py-24 bg-blue-50 scroll-mt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {serviceImages.map((src, i) => (
          <OptimizedImage 
            key={i} 
            src={src} 
            alt="" 
            loading="lazy" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 kenburns ${i === serviceBgIdx ? "opacity-25" : "opacity-0"}`}
            width={1920}
            height={1080}
            quality={60}
          />
        ))}
        <div className="absolute inset-0 bg-white/75 md:bg-white/60" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-950" data-testid="text-services-title">
            Services
          </h2>
          <p className="mt-3 text-blue-900/80" data-testid="text-services-subtitle">
            From compact lobby units to micro markets, we tailor the right mix for your site.
          </p>
        </div>
        
        <div className="mt-10 grid md:grid-cols-4 gap-4 md:gap-5">
          <ServiceCard 
            title="Digital Vending" 
            bullets={[
              "Modern user interface your team will love.", 
              "Fast, secure contactless and app payments."
            ]} 
            onHover={() => { 
              setIsServiceHover(true); 
              setServiceBgIdx(0); 
            }} 
            onLeave={() => setIsServiceHover(false)} 
          />
          <ServiceCard 
            title="Smart Fridges" 
            bullets={[
              "Chilled meals and drinks, simply scan-and-go.", 
              "Ideal for offices, co-working spaces, hospitals, 24/7 sites."
            ]} 
            onHover={() => { 
              setIsServiceHover(true); 
              setServiceBgIdx(1); 
            }} 
            onLeave={() => setIsServiceHover(false)} 
          />
          <ServiceCard 
            title="Micro Markets" 
            bullets={[
              "Open-shelf choice with self-checkout.", 
              "Fresh, healthy options for your teams and co-workers."
            ]} 
            onHover={() => { 
              setIsServiceHover(true); 
              setServiceBgIdx(2); 
            }} 
            onLeave={() => setIsServiceHover(false)} 
          />
          <ServiceCard 
            title="PVG Mobile App" 
            bullets={[
              "Pre-order, collect and earn rewards.", 
              "Seamless integration with PVG machines."
            ]} 
            onHover={() => { 
              setIsServiceHover(true); 
              setServiceBgIdx(3); 
            }} 
            onLeave={() => setIsServiceHover(false)} 
          />
        </div>
      </div>
    </section>
  );
}
