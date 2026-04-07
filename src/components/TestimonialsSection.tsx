import { useReveal } from "@/hooks/useReveal";

const testimonials = [
  {
    quote: "Parallel Interiors didn't just design our home — they understood how we wanted to feel in it. The result is beyond anything we imagined.",
    author: "Rania & Ahmad K.",
    location: "Abdoun, Amman",
  },
  {
    quote: "Hisham's attention to detail is extraordinary. Every material, every angle, every light source was considered. Our space feels like a sanctuary.",
    author: "Dr. Samer T.",
    location: "Deir Ghbar, Amman",
  },
];

const TestimonialsSection = () => {
  const ref = useReveal();

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="mb-16 md:mb-24">
        <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
          Client Voices
        </p>
        <h2 className="reveal reveal-delay-1 luxury-heading max-w-xl">
          Words That <em className="italic">Matter</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 max-w-5xl">
        {testimonials.map((t, i) => (
          <div key={i} className={`reveal reveal-delay-${i + 1}`}>
            <blockquote className="font-serif text-xl md:text-2xl leading-relaxed text-foreground italic">
              "{t.quote}"
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-px w-8 bg-accent" />
              <div>
                <p className="font-sans text-sm font-medium text-foreground">{t.author}</p>
                <p className="font-sans text-xs text-muted-foreground mt-0.5">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
