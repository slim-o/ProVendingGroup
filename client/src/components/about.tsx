import { OptimizedImage } from "./optimized-image";

export default function About() {
  const scrollToWaitlist = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('waitlist');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-950" data-testid="text-about-title">
            About Us
          </h2>
          <p className="mt-4 text-blue-900/80 leading-relaxed text-sm md:text-base" data-testid="text-about-description">
            Pro Vending Group designs, installs, and operates modern automated retail experiences, bringing premium, 
            state-of-the-art vending machines, smart fridges and micro markets to your locations, stocked with 
            data-backed products your people love.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={scrollToWaitlist}
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl text-white font-semibold shadow hover:opacity-90 transition"
              style={{ backgroundColor: "#F05A25" }}
              data-testid="button-about-waitlist"
            >
              Join the Priority Waitlist
            </button>
            <button
              onClick={scrollToServices}
              className="px-5 py-3 rounded-2xl bg-blue-50 text-blue-900 border border-blue-100 font-semibold hover:bg-blue-100/60 transition"
              data-testid="button-about-services"
            >
              Explore Services
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-video rounded-3xl overflow-hidden border border-blue-100 shadow-lg relative">
            <OptimizedImage
              loading="lazy"
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Modern office break room with smart vending solutions"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 40%' }}
              width={800}
              height={450}
              quality={80}
              data-testid="img-about-showcase"
            />
          </div>
        </div>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4" data-testid="card-feature-installation">
            <div className="text-blue-950 font-semibold text-sm">Fast installation</div>
            <div className="mt-1 text-blue-900/80 text-sm">Site-ready with no disruption</div>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4" data-testid="card-feature-reliability">
            <div className="text-blue-950 font-semibold text-sm">Reliability</div>
            <div className="mt-1 text-blue-900/80 text-sm">24/7 proactive monitoring</div>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4" data-testid="card-feature-payments">
            <div className="text-blue-950 font-semibold text-sm">Payments</div>
            <div className="mt-1 text-blue-900/80 text-sm">Contactless + app payments</div>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4" data-testid="card-feature-coverage">
            <div className="text-blue-950 font-semibold text-sm">Coverage</div>
            <div className="mt-1 text-blue-900/80 text-sm">London + surrounding areas</div>
          </div>
        </div>
      </div>
    </section>
  );
}
