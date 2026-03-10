import Image from "next/image";
import heroImg from "@/assets/hero-diner.jpg";
import { MapPin, UtensilsCrossed } from "lucide-react";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <Image
      src={heroImg}
      alt="The Shore Diner interior"
      className="absolute inset-0 w-full h-full object-cover scale-105 animate-in fade-in duration-[2000ms]"
      placeholder="blur"
      fill
      sizes="100vw"
      priority
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
      <div className="animate-in slide-in-from-bottom-6 fade-in duration-1000 delay-150 fill-mode-both">
        <h1 className="font-display text-5xl md:text-8xl font-bold text-white mb-6 drop-shadow-xl tracking-tight">
          The Shore Diner
        </h1>
        <p className="font-display text-2xl md:text-3xl text-white/90 mb-6 italic tracking-wide">
          A Local Favorite for Classic American Comfort Food
        </p>
      </div>

      <p className="animate-in slide-in-from-bottom-6 fade-in duration-1000 delay-300 fill-mode-both font-body text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
        Located in Jersey Shore, Pennsylvania, The Shore Diner is a beloved local diner known for hearty breakfasts, classic American meals, and friendly service. Whether you&apos;re stopping by for a quick breakfast or enjoying dinner with family, you&apos;ll always find delicious comfort food and a welcoming atmosphere.
      </p>

      <div className="animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-500 fill-mode-both flex flex-col sm:flex-row gap-5 justify-center mt-2">
        <a
          href="#menu"
          className="group inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)]"
        >
          <UtensilsCrossed size={22} className="group-hover:rotate-12 transition-transform duration-300" /> View Menu
        </a>
        <a
          href="https://maps.app.goo.gl/MNYtoprG1cUmvo8H8"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-xl"
        >
          <MapPin size={22} className="group-hover:-translate-y-1 transition-transform duration-300" /> Get Directions
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
