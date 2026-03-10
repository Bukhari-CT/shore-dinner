import { Star } from "lucide-react";

const reviews = [
  {
    stars: 5,
    text: "Always a great meal at this place! The food is fresh, the portions are generous, and the service is friendly.",
    author: "Sarah M.",
  },
  {
    stars: 5,
    text: "A classic small-town diner with great breakfast options and affordable prices.",
    author: "James R.",
  },
  {
    stars: 4,
    text: "The burgers and fries are fantastic. Great spot for a casual meal.",
    author: "Emily T.",
  },
  {
    stars: 5,
    text: "One of the best diners in the area. Friendly staff and delicious comfort food.",
    author: "Michael K.",
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={16}
        className={i < count ? "fill-accent text-accent" : "text-border"}
      />
    ))}
  </div>
);

const ReviewsSection = () => (
  <section id="reviews" className="section-padding bg-gradient-to-b from-card to-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 relative">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground inline-block relative">
          Customer <span className="text-primary">Reviews</span>
        </h2>
        <div className="absolute w-24 h-1 bg-primary/20 bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full"></div>
      </div>
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-4 bg-background px-8 py-4 rounded-full shadow-md border border-border/50">
          <span className="font-display text-4xl font-bold text-foreground">4.8</span>
          <div className="flex flex-col items-start gap-1">
            <Stars count={5} />
            <span className="text-muted-foreground font-body text-sm font-medium">Based on 1,200+ customer reviews</span>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((r, i) => (
          <div key={i} className="group bg-background rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-primary/30 flex flex-col justify-between">
            <div>
              <div className="mb-6 bg-primary/5 p-3 rounded-xl inline-block">
                <Stars count={r.stars} />
              </div>
              <p className="font-body text-foreground/90 text-lg leading-relaxed italic mb-8 relative z-10">
                &quot;{r.text}&quot;
              </p>
            </div>
            <div className="flex items-center gap-4 border-t border-border/50 pt-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/80 to-accent flex items-center justify-center text-white font-display font-bold text-lg shadow-inner">
                {r.author.charAt(0)}
              </div>
              <p className="font-display text-foreground font-bold text-lg">{r.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
