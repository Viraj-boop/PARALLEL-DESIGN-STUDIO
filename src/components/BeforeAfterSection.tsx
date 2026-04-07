import { useState, useRef, useCallback } from "react";
import { useReveal } from "@/hooks/useReveal";
import beforeImg from "@/assets/before.jpg";
import afterImg from "@/assets/after.jpg";

const BeforeAfterSection = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useReveal();

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, x)));
  }, []);

  return (
    <section className="section-padding bg-card" ref={sectionRef}>
      <div className="mb-16 md:mb-24 max-w-2xl">
        <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
          Transformation
        </p>
        <h2 className="reveal reveal-delay-1 luxury-heading">
          The Power of <em className="italic">Vision</em>
        </h2>
        <p className="reveal reveal-delay-2 body-text mt-6">
          Drag to reveal the transformation. Every project begins with a vision — and ends with an experience.
        </p>
      </div>

      <div
        ref={containerRef}
        className="reveal reveal-delay-3 relative aspect-video max-w-5xl cursor-col-resize overflow-hidden select-none"
        onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        <img src={afterImg} alt="After renovation" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
          <img src={beforeImg} alt="Before renovation" className="absolute inset-0 w-full h-full object-cover" style={{ minWidth: containerRef.current?.offsetWidth }} loading="lazy" />
        </div>
        <div className="absolute top-0 bottom-0" style={{ left: `${position}%` }}>
          <div className="absolute top-0 bottom-0 w-px bg-ivory -translate-x-1/2" />
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-ivory flex items-center justify-center shadow-lg">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M5 3L2 8L5 13M11 3L14 8L11 13" stroke="hsl(var(--charcoal))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="absolute top-4 left-4 font-sans text-xs tracking-widest uppercase bg-charcoal/70 text-ivory px-3 py-1.5">Before</div>
        <div className="absolute top-4 right-4 font-sans text-xs tracking-widest uppercase bg-charcoal/70 text-ivory px-3 py-1.5">After</div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
