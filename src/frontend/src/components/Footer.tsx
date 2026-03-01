import { Flame } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: SiFacebook, label: "Facebook", href: "#" },
  { icon: SiInstagram, label: "Instagram", href: "#" },
  { icon: SiX, label: "X (Twitter)", href: "#" },
  { icon: SiLinkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-dark-base border-t border-border overflow-hidden">
      {/* Top fire accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.65 0.22 40), oklch(0.55 0.24 25), oklch(0.65 0.22 40), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            <button
              type="button"
              onClick={() => handleNav("#home")}
              className="block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange rounded"
            >
              <img
                src="/assets/generated/logo-transparent.dim_400x120.png"
                alt="Quick Fire Industry"
                className="h-10 w-auto"
              />
            </button>
            <p className="text-sm text-foreground/60 font-sans leading-relaxed mb-6 max-w-xs">
              Premier sportswear manufacturer delivering performance apparel to
              teams, brands, and retailers worldwide since 2014.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 flex items-center justify-center bg-dark-surface border border-border hover:border-fire-orange/50 hover:text-fire-orange text-foreground/50 rounded-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange"
                >
                  <social.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-fire-orange mb-5">
              Quick Links
            </h4>
            <nav className="space-y-2.5">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="block text-sm text-foreground/60 hover:text-fire-orange transition-colors duration-200 font-sans focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-fire-orange rounded"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-fire-orange mb-5">
              Our Products
            </h4>
            <ul className="space-y-2.5">
              {[
                "Performance Jerseys",
                "Shorts & Bottoms",
                "Tracksuits & Joggers",
                "Compression Wear",
                "Outerwear & Jackets",
                "Accessories & Gear",
              ].map((p) => (
                <li key={p}>
                  <button
                    type="button"
                    onClick={() => handleNav("#products")}
                    className="text-sm text-foreground/60 hover:text-fire-orange transition-colors duration-200 font-sans text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-fire-orange rounded"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-foreground/40 font-sans">
            © {currentYear} Quick Fire Industry. All rights reserved.
          </p>

          <p className="text-xs text-foreground/40 font-sans flex items-center gap-1.5">
            Built with <Flame className="w-3 h-3 text-fire-orange" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fire-orange hover:text-fire-gold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-fire-orange rounded"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
