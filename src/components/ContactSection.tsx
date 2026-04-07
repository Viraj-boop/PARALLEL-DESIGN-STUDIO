import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

const ContactSection = () => {
  const ref = useReveal();
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-padding bg-card" ref={ref}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-5">
          <p className="reveal font-sans text-xs tracking-[0.3em] uppercase text-accent mb-4">
            Begin Your Journey
          </p>
          <h2 className="reveal reveal-delay-1 luxury-heading">
            Let's Create Something <em className="italic">Extraordinary</em>
          </h2>
          <div className="reveal reveal-delay-2 h-px w-16 bg-accent my-8" />
          <p className="reveal reveal-delay-2 body-text">
            Every exceptional space begins with a conversation. Book your complimentary 
            one-hour consultation and discover what's possible.
          </p>
          <div className="reveal reveal-delay-3 mt-8 space-y-4">
            <div className="flex items-center gap-3 text-muted-foreground">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span className="font-sans text-sm">Amman, Jordan</span>
            </div>
            <a href="https://wa.me/962790830541" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
              <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              </svg>
              <span className="font-sans text-sm">+962 790 830 541</span>
            </a>
          </div>

          <div className="reveal reveal-delay-4 mt-10 p-5 border border-accent/30 bg-accent/5">
            <p className="font-sans text-xs tracking-widest uppercase text-accent mb-1">Limited Availability</p>
            <p className="font-sans text-sm text-muted-foreground">We accept only 4 new projects per quarter to ensure exceptional attention to detail.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="reveal flex flex-col items-center justify-center h-full text-center py-20">
              <div className="h-px w-16 bg-accent mb-8" />
              <h3 className="font-serif text-3xl text-foreground mb-4">Thank You</h3>
              <p className="body-text">We'll be in touch within 24 hours to schedule your consultation.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="reveal reveal-delay-2 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2 block">First Name</label>
                  <input required type="text" className="w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground focus:border-accent focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Last Name</label>
                  <input required type="text" className="w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground focus:border-accent focus:outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Email</label>
                <input required type="email" className="w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground focus:border-accent focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Phone</label>
                <input type="tel" className="w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground focus:border-accent focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Project Type</label>
                <select required className="w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground focus:border-accent focus:outline-none transition-colors appearance-none">
                  <option value="">Select a service</option>
                  <option>Interior Design</option>
                  <option>New Build Design</option>
                  <option>Full Remodel</option>
                  <option>Furniture & Styling</option>
                  <option>Landscape Design</option>
                  <option>Commercial Design</option>
                </select>
              </div>
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Tell Us About Your Vision</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground focus:border-accent focus:outline-none transition-colors resize-none" />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto font-sans text-sm tracking-widest uppercase bg-foreground text-primary-foreground px-12 py-4 hover:bg-accent transition-colors duration-300"
              >
                Request Consultation
              </button>
              <p className="font-sans text-xs text-muted-foreground">Free 1-hour consultation · No obligations</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
