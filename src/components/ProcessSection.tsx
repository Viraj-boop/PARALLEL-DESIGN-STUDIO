import { useReveal } from "@/hooks/useReveal";

const steps = [
  { num: "01", title: "Discovery", desc: "We begin with a complimentary consultation to understand your vision, lifestyle, and aspirations." },
  { num: "02", title: "Concept", desc: "Mood boards, spatial planning, and 3D visualizations bring your vision to life before a single wall is touched." },
  { num: "03", title: "Design", desc: "Detailed drawings, material selections, and custom furniture specifications — every element considered." },
  { num: "04", title: "Execution", desc: "Our team supervises every phase of construction, ensuring precision from foundation to finish." },
  { num: "05", title: "Reveal", desc: "The moment you step into a space that is unmistakably, authentically yours." },
];

const ProcessSection = () => {
  const ref = useReveal();

  return (
    <section id="process" className="section-padding bg-foreground" ref={ref}>
      <div className="mb-16 md:mb-24">
        <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
          Our Process
        </p>
        <h2 className="reveal reveal-delay-1 font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.1] tracking-tight text-primary-foreground max-w-2xl">
          From Vision <em className="italic">to Reality</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-primary-foreground/10">
        {steps.map((step, i) => (
          <div
            key={step.num}
            className={`reveal reveal-delay-${Math.min(i + 1, 4)} bg-foreground p-8 md:p-6 lg:p-10 group`}
          >
            <span className="font-sans text-xs tracking-widest text-accent">{step.num}</span>
            <h3 className="font-serif text-2xl text-primary-foreground mt-4 mb-3">{step.title}</h3>
            <p className="font-sans text-sm font-light text-primary-foreground/60 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
