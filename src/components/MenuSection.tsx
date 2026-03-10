import Image from "next/image";
import pancakes from "@/assets/pancakes.jpg";
import burger from "@/assets/burger.jpg";
import breakfast from "@/assets/breakfast.jpg";
import milkshake from "@/assets/milkshake.jpg";

import { FullMenu } from "./FullMenu";

const categories = [
  {
    title: "Breakfast",
    image: pancakes,
    items: ["Pancakes", "Eggs & Bacon", "Omelets", "Breakfast Platters"],
  },
  {
    title: "Lunch & Dinner",
    image: burger,
    items: ["Cheeseburgers", "Sandwiches", "Classic Diner Fries", "Meatloaf", "Grilled Chicken"],
  },
  {
    title: "Sides & Extras",
    image: breakfast,
    items: ["Hash Browns", "Toast", "Coffee", "Milkshakes"],
  },
];

const MenuSection = () => (
  <section id="menu" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 relative">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground inline-block relative">
          Popular <span className="text-primary">Menu Items</span>
        </h2>
        <div className="absolute w-24 h-1 bg-primary/20 bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full"></div>
        <p className="font-body text-muted-foreground mt-8 text-lg max-w-2xl mx-auto leading-relaxed">
          Classic American diner favorites made fresh daily
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <div key={cat.title} className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-primary/30 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <Image
                src={cat.image}
                alt={cat.title}
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                placeholder="blur"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
              <h3 className="absolute bottom-4 left-6 font-display text-2xl font-bold text-white drop-shadow-md">{cat.title}</h3>
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between">
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li key={item} className="font-body text-foreground/80 flex items-center gap-3 group/item">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors inline-block" />
                    <span className="group-hover/item:text-foreground transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex justify-center">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-background z-10">
            <Image src={milkshake} alt="Classic milkshake" placeholder="blur" fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="128px" />
          </div>
        </div>
      </div>

      <FullMenu />
    </div>
  </section>
);

export default MenuSection;
