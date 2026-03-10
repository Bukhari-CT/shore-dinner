import { MapPin, Phone, Clock } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="section-padding bg-background">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16 relative">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground inline-block relative">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <div className="absolute w-24 h-1 bg-primary/20 bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full"></div>
      </div>
      <div className="grid sm:grid-cols-3 gap-6 mb-12">
        <div className="bg-card rounded-2xl p-8 border border-border/50 text-center shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary ring-1 ring-primary/20">
            <MapPin size={32} />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-3">Address</h3>
          <p className="font-body text-muted-foreground text-base leading-relaxed">1211 Allegheny St<br />Jersey Shore, PA 17740</p>
        </div>
        <div className="bg-card rounded-2xl p-8 border border-border/50 text-center shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6 text-secondary ring-1 ring-secondary/20">
            <Phone size={32} />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-3">Phone</h3>
          <p className="font-body text-muted-foreground text-base leading-relaxed">+1 570-865-6745</p>
        </div>
        <div className="bg-card rounded-2xl p-8 border border-border/50 text-center shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 text-accent ring-1 ring-accent/20">
            <Clock size={32} />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-3">Hours</h3>
          <p className="font-body text-muted-foreground text-base leading-relaxed">Open Daily<br />Closes at 8 PM</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-5 justify-center">
        <a
          href="tel:+15708656745"
          className="group inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Phone size={22} className="group-hover:rotate-12 transition-transform duration-300" /> Call Now
        </a>
        <a
          href="https://maps.app.goo.gl/MNYtoprG1cUmvo8H8"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-secondary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <MapPin size={22} className="group-hover:-translate-y-1 transition-transform duration-300" /> Get Directions
        </a>
      </div>
    </div>
  </section>
);

export default ContactSection;
