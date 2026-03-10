import { Star, MapPin, Phone, Clock, DollarSign, UtensilsCrossed, Package, Truck } from "lucide-react";

const details = [
  {
    icon: <div className="p-3.5 rounded-full bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20 shadow-sm"><Star size={24} /></div>,
    label: "Rating",
    value: "4.6 ⭐ (1,098+ reviews)",
  },
  {
    icon: <div className="p-3.5 rounded-full bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20 shadow-sm"><DollarSign size={24} /></div>,
    label: "Price Range",
    value: "$10–$20 per person",
  },
  {
    icon: <div className="p-3.5 rounded-full bg-primary/10 text-primary ring-1 ring-primary/20 shadow-sm"><MapPin size={24} /></div>,
    label: "Address",
    value: "1211 Allegheny St, Jersey Shore, PA 17740",
  },
  {
    icon: <div className="p-3.5 rounded-full bg-blue-500/10 text-blue-500 ring-1 ring-blue-500/20 shadow-sm"><Phone size={24} /></div>,
    label: "Phone",
    value: "+1 570-865-6745",
  },
  {
    icon: <div className="p-3.5 rounded-full bg-purple-500/10 text-purple-500 ring-1 ring-purple-500/20 shadow-sm"><Clock size={24} /></div>,
    label: "Hours",
    value: "Open daily – closes at 8 PM",
  },
];

const diningOptions = [
  { icon: <UtensilsCrossed size={18} />, label: "Dine-in", available: true },
  { icon: <Package size={18} />, label: "Takeout", available: true },
  { icon: <Truck size={18} />, label: "Delivery", available: false },
];

const DetailsSection = () => (
  <section className="section-padding bg-gradient-to-b from-card to-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 relative">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground inline-block relative">
          Restaurant <span className="text-primary">Details</span>
        </h2>
        <div className="absolute w-24 h-1 bg-primary/20 bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full"></div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {details.map((d) => (
          <div key={d.label} className="group bg-background rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-primary/30">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                {d.icon}
                <span className="font-body font-bold text-foreground text-xl tracking-tight group-hover:text-primary transition-colors">{d.label}</span>
              </div>
              <p className="font-body text-muted-foreground text-lg leading-relaxed">{d.value}</p>
            </div>
          </div>
        ))}
        <div className="group bg-background rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-primary/30 sm:col-span-2 lg:col-span-1">
          <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-full bg-rose-500/10 text-rose-500 ring-1 ring-rose-500/20 shadow-sm"><Package size={24} /></div>
              <span className="font-body font-bold text-foreground text-xl tracking-tight group-hover:text-primary transition-colors">Dining Options</span>
            </div>
            <div className="space-y-4">
              {diningOptions.map((opt) => (
                <div key={opt.label} className="flex items-center justify-between text-base font-body border-b border-border/40 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className={`p-1.5 rounded-md ${opt.available ? "bg-foreground/5" : "bg-muted text-muted-foreground"}`}>
                      {opt.icon}
                    </span>
                    <span className={opt.available ? "text-foreground font-medium" : "text-muted-foreground line-through"}>
                      {opt.label}
                    </span>
                  </div>
                  <span className={opt.available ? "text-emerald-500 font-bold text-sm bg-emerald-500/10 px-2.5 py-1 rounded-full" : "text-muted-foreground text-sm bg-muted px-2.5 py-1 rounded-full"}>
                    {opt.available ? "Available" : "Unavailable"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="text-center mt-12">
        <a
          href="https://maps.app.goo.gl/MNYtoprG1cUmvo8H8"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-secondary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <MapPin size={22} className="group-hover:-translate-y-1 transition-transform duration-300" /> Get Directions on Google Maps
        </a>
      </div>
    </div>
  </section>
);

export default DetailsSection;
