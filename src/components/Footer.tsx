const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="bg-zinc-950 text-white py-16 px-4 border-t border-primary/20">
    <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
      <div className="md:col-span-2">
        <h3 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm">SD</span>
          The Shore Diner
        </h3>
        <p className="font-body text-zinc-400 text-base leading-relaxed max-w-sm">
          A beloved local diner serving classic American comfort food, hearty breakfasts, and friendly service in Jersey Shore, Pennsylvania.
        </p>
      </div>
      <div>
        <h4 className="font-display font-bold text-lg mb-4 text-white">Quick Links</h4>
        <ul className="space-y-3">
          {quickLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-body text-zinc-400 text-base hover:text-primary hover:translate-x-1 inline-block transition-all duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-display font-bold text-lg mb-4 text-white">Contact</h4>
        <p className="font-body text-zinc-400 text-base space-y-2">
          <span className="block hover:text-white transition-colors">1211 Allegheny St</span>
          <span className="block hover:text-white transition-colors">Jersey Shore, PA 17740</span>
          <a href="tel:+15708656745" className="block text-primary hover:text-primary/80 transition-colors pt-2 font-medium">
            +1 570-865-6745
          </a>
        </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="font-body text-zinc-500 text-sm">
        &copy; {new Date().getFullYear()} The Shore Diner. All rights reserved.
      </p>
      <div className="font-body text-zinc-500 text-sm flex gap-4">
        <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
        <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
      </div>
    </div>
  </footer>
);

export default Footer;
