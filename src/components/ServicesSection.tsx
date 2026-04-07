import { useReveal } from "@/hooks/useReveal";

const services = [
  { title: "Interior Design", desc: "Complete residential interiors from concept to completion, tailored to your lifestyle." },
  { title: "New Build Design", desc: "Architectural design for ground-up construction — form, function, and beauty in harmony." },
  { title: "Full Remodel", desc: "Transformative renovations that reimagine your space while honoring its character." },
  { title: "Furniture & Styling", desc: "Curated selections from the world's finest makers, placed with precision." },
  { title: "Landscape Design", desc: "Outdoor spaces that extend your living experience into nature." },
  { title: "Commercial Design", desc: "Hospitality, retail, and office spaces designed to elevate brands." },
  { title: "Project Execution", desc: "End-to-end supervision ensuring every detail is realized flawlessly." },
];

const ServicesSection = () => {
  const ref = useReveal();

  return (
    <section id="services" className="section-padding bg-background" ref={ref}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
            What We Do
          </p>
          <h2 className="reveal reveal-delay-1 luxury-heading">
            Full-Service <em className="italic">Luxury</em>
          </h2>
          <p className="reveal reveal-delay-2 body-text mt-6">
            From first sketch to final reveal, we handle everything — so you can simply enjoy the transformation.
          </p>
        </div>

        <div className="lg:col-span-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} group py-8 border-t border-border last:border-b cursor-default`}
            >
              <div className="flex items-start justify-between gap-8">
                <div>
                  <span className="font-sans text-xs text-muted-foreground tracking-widest">0{i + 1}</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-foreground mt-2 group-hover:text-accent transition-colors duration-300">
                    {s.title}
                  </h3>
                </div>
                <p className="font-sans text-sm text-muted-foreground max-w-xs hidden md:block mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {s.desc}
                </p>
                <svg className="mt-4 w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>
              <p className="font-sans text-sm text-muted-foreground mt-2 md:hidden">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
