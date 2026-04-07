const FooterSection = () => (
  <footer className="px-6 md:px-12 lg:px-24 py-12 bg-foreground border-t border-primary-foreground/10">
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div>
        <span className="font-serif text-xl text-primary-foreground tracking-wide">
          Parallel<span className="text-accent"> Interiors</span>
        </span>
        <p className="font-sans text-xs text-primary-foreground/40 mt-2">
          Luxury Interior Design · Amman, Jordan
        </p>
      </div>
      <div className="flex items-center gap-8">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="font-sans text-xs tracking-widest uppercase text-primary-foreground/40 hover:text-primary-foreground transition-colors">
          Instagram
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-sans text-xs tracking-widest uppercase text-primary-foreground/40 hover:text-primary-foreground transition-colors">
          LinkedIn
        </a>
      </div>
    </div>
    <div className="mt-8 pt-8 border-t border-primary-foreground/10">
      <p className="font-sans text-xs text-primary-foreground/30">
        © {new Date().getFullYear()} Parallel Interiors. All rights reserved.
      </p>
    </div>
  </footer>
);

export default FooterSection;
