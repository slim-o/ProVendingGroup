import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import WaitlistForm from "@/components/waitlist-form";
import Testimonials from "@/components/testimonials";
import ContactForm from "@/components/contact-form";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-blue-950 scroll-smooth text-[15px] sm:text-[16px]">
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Services />
        <WaitlistForm />
        <Testimonials />
        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="border-t border-blue-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-blue-900/80 text-sm">© {new Date().getFullYear()} Pro Vending Group Limited. All rights reserved.</div>
          <div className="flex items-center gap-4 text-sm text-blue-900/80">
            <a href="#waitlist" className="hover:text-blue-700" data-testid="link-waitlist-footer">Join the Priority Waitlist</a>
            <span className="text-blue-200">|</span>
            <a href="#about" className="hover:text-blue-700" data-testid="link-about-footer">About Us</a>
            <span className="text-blue-200">|</span>
            <a href="#contact" className="hover:text-blue-700" data-testid="link-contact-footer">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
