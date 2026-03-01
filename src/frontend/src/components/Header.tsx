import { Button } from "@/components/ui/button";
import { Flame, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-dark-base/95 backdrop-blur-md border-b border-border shadow-fire-sm"
            : "bg-transparent"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => handleNav("#home")}
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange rounded"
            >
              <img
                src="/assets/generated/logo-transparent.dim_400x120.png"
                alt="Quick Fire Industry"
                className="h-10 lg:h-12 w-auto"
              />
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-fire-orange transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange font-sans tracking-wide"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Button
                type="button"
                onClick={() => handleNav("#contact")}
                className="hidden sm:flex items-center gap-2 bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold tracking-wide uppercase text-sm px-5 py-2 transition-all duration-200 hover:shadow-fire-sm"
              >
                <Flame className="w-4 h-4" />
                Get a Quote
              </Button>

              <button
                type="button"
                className="lg:hidden p-2 rounded text-foreground/80 hover:text-fire-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop dismissal */}
            <div
              role="presentation"
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeMenu}
            />
            <motion.div
              className="absolute top-16 left-0 right-0 bg-dark-base border-b border-border shadow-fire-md"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="flex flex-col px-4 py-4 gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    type="button"
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className="text-left px-4 py-3 text-base font-medium text-foreground/90 hover:text-fire-orange hover:bg-dark-surface rounded transition-colors font-sans"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {link.label}
                  </motion.button>
                ))}
                <div className="pt-2 mt-2 border-t border-border">
                  <Button
                    type="button"
                    onClick={() => handleNav("#contact")}
                    className="w-full bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold tracking-wide uppercase"
                  >
                    <Flame className="w-4 h-4 mr-2" />
                    Get a Quote
                  </Button>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
