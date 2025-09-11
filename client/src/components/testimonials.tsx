function Testimonial({ quote, author, org }: { quote: string; author: string; org?: string }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-left" data-testid={`testimonial-${author.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
      <p className="text-blue-900/90 text-sm leading-relaxed mb-3">"{quote}"</p>
      <div className="text-xs text-blue-900/70">
        <div className="font-medium">{author}</div>
        {org && <div>{org}</div>}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-6" data-testid="text-testimonials-title">
          Testimonials
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
          <Testimonial 
            quote="PVG providing nutritious healthy meals means less offsite breaks and higher productivity for my business." 
            author="Operations Lead" 
            org="Tech Start Up" 
          />
          <Testimonial 
            quote="From enquiry, to installation, its been a efficient and enjoyable process working with PVG." 
            author="Facilities Manager" 
            org="Co-Working Space" 
          />
          <Testimonial 
            quote="Night staff no longer rely on takeaways. Our 24/7 smart fridge keeps nutritious options on-site, and break times are shorter." 
            author="Clinical Operations Manager, City Hospital"
          />
          <Testimonial 
            quote="Install took a single morning and replenishment is proactive. Members always find their favourites." 
            author="Club Manager" 
            org="Apex Fitness" 
          />
        </div>
      </div>
    </section>
  );
}
