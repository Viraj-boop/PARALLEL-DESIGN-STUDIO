import { useReveal } from "@/hooks/useReveal";
import kitchenImg from "@/assets/portfolio-kitchen.jpg";
import bedroomImg from "@/assets/portfolio-bedroom.jpg";
import bathroomImg from "@/assets/portfolio-bathroom.jpg";

const projects = [
  {
    title: "The Abdoun Residence",
    category: "Full Remodel",
    image: kitchenImg,
    year: "2024",
  },
  {
    title: "Deir Ghbar Penthouse",
    category: "Interior Design",
    image: bedroomImg,
    year: "2023",
  },
  {
    title: "The Dabouq Villa",
    category: "New Build Design",
    image: bathroomImg,
    year: "2024",
  },
];

const PortfolioSection = () => {
  const ref = useReveal();

  return (
    <section id="portfolio" className="section-padding bg-background" ref={ref}>
      <div className="mb-16 md:mb-24">
        <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
          Selected Work
        </p>
        <h2 className="reveal reveal-delay-1 luxury-heading max-w-2xl">
          Spaces That <em className="italic">Inspire</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className={`reveal reveal-delay-${i + 1} group cursor-pointer ${
              i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : "md:col-span-12"
            }`}
          >
            <div className={`overflow-hidden ${i === 2 ? "aspect-[21/9]" : "aspect-[4/5] md:aspect-[3/4]"}`}>
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-foreground">{project.title}</h3>
                <p className="font-sans text-sm text-muted-foreground mt-1">{project.category}</p>
              </div>
              <span className="font-sans text-sm text-muted-foreground">{project.year}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;
