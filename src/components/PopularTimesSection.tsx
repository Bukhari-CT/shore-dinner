import { Clock } from "lucide-react";

const PopularTimesSection = () => (
  <section className="py-24 bg-background border-t border-border/30">
    <div className="max-w-4xl mx-auto text-center px-4">
      <div className="inline-flex items-center justify-center gap-3 mb-6 bg-primary/5 px-6 py-2 rounded-full border border-primary/20">
        <Clock className="text-primary" size={24} />
        <span className="font-display text-xl md:text-2xl font-bold text-foreground tracking-wide">
          Best Times to Visit
        </span>
      </div>
      <p className="font-body text-muted-foreground leading-relaxed max-w-2xl mx-auto text-lg md:text-xl">
        The Shore Diner is typically busiest during <strong className="text-foreground font-semibold">breakfast</strong> and <strong className="text-foreground font-semibold">early dinner hours</strong>. For a quieter experience, mid-morning or mid-afternoon visits are recommended.
      </p>
    </div>
  </section>
);

export default PopularTimesSection;
