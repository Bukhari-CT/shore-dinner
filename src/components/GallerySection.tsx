import Image from "next/image";
import heroImg from "@/assets/hero-diner.jpg";
import pancakes from "@/assets/pancakes.jpg";
import burger from "@/assets/burger.jpg";
import breakfast from "@/assets/breakfast.jpg";
import milkshake from "@/assets/milkshake.jpg";
import exterior from "@/assets/diner-exterior.jpg";

const images = [
  { src: pancakes, alt: "Fluffy pancakes with syrup" },
  { src: burger, alt: "Cheeseburger and fries" },
  { src: breakfast, alt: "Classic breakfast platter" },
  { src: heroImg, alt: "Diner interior seating" },
  { src: milkshake, alt: "Classic milkshake" },
  { src: exterior, alt: "Diner exterior" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-gradient-to-b from-card to-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 relative">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground inline-block relative">
          Photo <span className="text-primary">Gallery</span>
        </h2>
        <div className="absolute w-24 h-1 bg-primary/20 bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full"></div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, i) => (
          <div key={i} className="relative rounded-2xl overflow-hidden shadow-sm group h-56 md:h-72 border border-border/50">
            <Image
              src={img.src}
              alt={img.alt}
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              placeholder="blur"
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
              <span className="font-display text-white font-bold text-lg md:text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 drop-shadow-md px-4 text-center">
                {img.alt}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
