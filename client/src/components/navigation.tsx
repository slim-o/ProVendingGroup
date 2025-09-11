import { useState } from "react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToWaitlist = (e: React.MouseEvent) => {
    scrollToSection('waitlist', e);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur bg-white/80 border-b border-blue-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between flex-nowrap">
        <a 
          href="#home" 
          onClick={(e) => scrollToSection('home', e)} 
          className="flex items-center gap-3 flex-none shrink-0 whitespace-nowrap"
          data-testid="link-logo"
        >
          <div className="h-8 w-8 rounded-xl bg-blue-600 grid place-items-center text-white font-bold">PVG</div>
          <span className="font-semibold text-sm tracking-tight">Pro Vending Group</span>
        </a>
        
        <nav aria-label="Primary" className="hidden md:block flex-1">
          <ul className="flex items-center justify-center gap-6 whitespace-nowrap text-sm m-0 p-0">
            <li><a href="#home" onClick={(e) => scrollToSection('home', e)} className="hover:text-blue-700" data-testid="nav-link-home">Home</a></li>
            <li><a href="#about" onClick={(e) => scrollToSection('about', e)} className="hover:text-blue-700" data-testid="nav-link-about">About Us</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection('services', e)} className="hover:text-blue-700" data-testid="nav-link-services">Services</a></li>
            <li><a href="#waitlist" onClick={(e) => scrollToSection('waitlist', e)} className="hover:text-blue-700" data-testid="nav-link-waitlist">Join Waitlist</a></li>
            <li><a href="#contact" onClick={(e) => scrollToSection('contact', e)} className="hover:text-blue-700" data-testid="nav-link-contact">Contact Us</a></li>
          </ul>
        </nav>
        
        <div className="hidden md:block flex-none shrink-0">
          <button
            onClick={scrollToWaitlist}
            className="inline-flex items-center justify-center px-4 py-2 rounded-2xl text-white font-semibold text-sm shadow hover:opacity-90 transition"
            style={{ backgroundColor: "#F05A25" }}
            data-testid="button-cta-nav"
          >
            Join the Priority Waitlist
          </button>
        </div>
        
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="px-3 py-2 rounded-xl border border-blue-200 text-blue-700"
            data-testid="button-mobile-menu"
          >
            Menu
          </button>
          
          {isMobileMenuOpen && (
            <div className="absolute right-4 top-16 w-56 rounded-2xl border border-blue-100 bg-white shadow-xl p-2 flex flex-col">
              <a href="#home" onClick={(e) => scrollToSection('home', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50" data-testid="mobile-nav-home">Home</a>
              <a href="#about" onClick={(e) => scrollToSection('about', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50" data-testid="mobile-nav-about">About Us</a>
              <a href="#services" onClick={(e) => scrollToSection('services', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50" data-testid="mobile-nav-services">Services</a>
              <a href="#waitlist" onClick={(e) => scrollToSection('waitlist', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50" data-testid="mobile-nav-waitlist">Join Waitlist</a>
              <a href="#contact" onClick={(e) => scrollToSection('contact', e)} className="px-3 py-2 rounded-xl hover:bg-blue-50" data-testid="mobile-nav-contact">Contact Us</a>
              <button
                onClick={scrollToWaitlist}
                className="mt-2 w-full text-center px-4 py-2 rounded-2xl text-white font-semibold shadow hover:opacity-90 transition"
                style={{ backgroundColor: "#F05A25" }}
                data-testid="button-cta-mobile"
              >
                Join the Priority Waitlist
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
