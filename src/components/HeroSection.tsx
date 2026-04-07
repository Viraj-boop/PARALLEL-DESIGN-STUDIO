import heroImg from "@/assets/hero-interior.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury interior by Parallel Interiors"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-charcoal/40" />
      </div>

      <div className="relative z-10 flex flex-col justify-end h-full px-6 md:px-12 lg:px-24 pb-20 md:pb-28">
        <div className="max-w-3xl">
          <div className="h-px w-16 bg-accent mb-8 animate-line-grow" />
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1.05] tracking-tight text-ivory mb-6 animate-fade-up">
            Where Modern Living
            <br />
            <em className="italic">Meets Timeless Elegance</em>
          </h1>
          <p className="font-sans text-base md:text-lg font-light text-ivory/80 max-w-lg mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Crafting extraordinary spaces in Amman, Jordan — where every detail tells your story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <a
              href="#contact"
              className="font-sans text-sm tracking-widest uppercase bg-ivory text-charcoal px-8 py-4 hover:bg-accent hover:text-ivory transition-all duration-300 text-center"
            >
              Start Your Project
            </a>
            <a
              href="#portfolio"
              className="font-sans text-sm tracking-widest uppercase border border-ivory/50 text-ivory px-8 py-4 hover:bg-ivory/10 transition-all duration-300 text-center"
            >
              View Portfolio
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 md:right-12 lg:right-24 flex flex-col items-end gap-2 text-ivory/50 font-sans text-xs tracking-widest uppercase animate-fade-in" style={{ animationDelay: "1s" }}>
          <span>Scroll to explore</span>
          <div className="w-px h-12 bg-ivory/30 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
