import Image from "next/image";
import dinerExterior from "@/assets/diner-exterior.jpg";

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
          About <span className="text-primary">The Shore Diner</span>
        </h2>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          The Shore Diner has become a staple in the Jersey Shore community. Known for generous portions, affordable prices, and classic diner recipes, it offers a welcoming place for locals and visitors alike. Guests come for the comforting meals and stay for the friendly small-town diner experience.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed">
          Whether you&apos;re craving pancakes in the morning, a juicy burger for lunch, or a homestyle dinner, The Shore Diner delivers quality food at great prices.
        </p>
      </div>
      <div className="rounded-2xl overflow-hidden shadow-xl">
        <Image
          src={dinerExterior}
          alt="The Shore Diner exterior"
          className="w-full h-80 object-cover"
          placeholder="blur"
        />
      </div>
    </div>
  </section>
);

export default AboutSection;
