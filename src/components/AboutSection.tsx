import { useReveal } from "@/hooks/useReveal";
import founderImg from "@/assets/founder-portrait.jpg";

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "120+", label: "Projects Completed" },
  { value: "3", label: "Design Awards" },
];

const AboutSection = () => {
  const ref = useReveal();

  return (
    <section id="about" className="section-padding bg-card" ref={ref}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        <div className="reveal lg:col-span-5">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={founderImg}
              alt="Hisham Assi, Founder of Parallel Interiors"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
            The Founder
          </p>
          <h2 className="reveal reveal-delay-1 luxury-heading max-w-xl">
            Hisham Assi
          </h2>
          <div className="reveal reveal-delay-2 h-px w-16 bg-accent my-8" />
          <p className="reveal reveal-delay-2 body-text max-w-xl">
            With over a decade in architecture and interior design, Hisham founded Parallel Interiors 
            to bridge the gap between technical precision and emotional resonance. Every space he creates 
            is a dialogue between structure and soul — where clean lines meet lived-in warmth.
          </p>
          <p className="reveal reveal-delay-3 body-text max-w-xl mt-4">
            Based in Amman, his work spans luxury residences, boutique hospitality, 
            and commercial environments across the region.
          </p>

          <div className="reveal reveal-delay-4 grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border">
            {stats.map((s) => (
              <div key={s.label}>
                <span className="font-serif text-3xl md:text-4xl text-foreground">{s.value}</span>
                <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
