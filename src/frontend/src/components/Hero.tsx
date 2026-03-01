import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, Flame } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1600x700.jpg')",
        }}
      />

      {/* Multi-layer overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-base/95 via-dark-base/75 to-dark-base/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-transparent to-dark-base/40" />

      {/* Animated diagonal stripes */}
      <div className="absolute inset-0 industrial-stripes opacity-50" />

      {/* Fire gradient accent — bottom left */}
      <div
        className="absolute bottom-0 left-0 w-2/3 h-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, oklch(0.55 0.24 25 / 0.25) 0%, transparent 70%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 border border-fire-orange/30 bg-dark-base/60 backdrop-blur-sm rounded-sm text-fire-orange text-xs font-display font-bold tracking-[0.15em] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ boxShadow: "inset 0 1px 0 0 oklch(1 0 0 / 0.06)" }}
          >
            <Flame className="w-3.5 h-3.5" />
            Premier Sportswear Manufacturer
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[1.0] tracking-[-0.02em] text-foreground mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span className="block">Engineered</span>
            <span className="block">
              for{" "}
              <span
                className="fire-glow"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.82 0.17 65), oklch(0.67 0.22 40), oklch(0.56 0.24 25))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "-0.03em",
                }}
              >
                Performance.
              </span>
            </span>
            <span className="block text-foreground/60">Built for</span>
            <span className="block">Champions.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg sm:text-xl text-foreground/70 max-w-xl mb-10 leading-relaxed font-sans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Quick Fire Industry manufactures world-class sportswear for teams,
            brands, and retailers worldwide. From concept to delivery — at speed
            and scale.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            <Button
              onClick={() => handleNav("#products")}
              className="group relative bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold tracking-wide uppercase text-sm px-8 py-6 text-base transition-all duration-300 hover:shadow-fire-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="flex items-center gap-2">
                Explore Products
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Button>
            <Button
              onClick={() => handleNav("#contact")}
              variant="outline"
              className="border-fire-orange/50 text-fire-orange hover:bg-fire-orange/10 hover:border-fire-orange hover:text-foreground font-display font-bold tracking-wide uppercase text-sm px-8 py-6 text-base transition-all duration-300 backdrop-blur-sm"
            >
              Request a Quote
            </Button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="flex flex-wrap gap-0 mt-16 pt-10 border-t border-border/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {[
              { value: "10+", label: "Years in Manufacturing" },
              { value: "500+", label: "Global Clients" },
              { value: "1M+", label: "Units Per Year" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col pr-8 mr-8 last:pr-0 last:mr-0"
                style={
                  i < 2
                    ? {
                        borderRight: "1px solid oklch(1 0 0 / 0.1)",
                      }
                    : undefined
                }
              >
                <span
                  className="font-display text-3xl font-extrabold tracking-tight"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.82 0.17 65), oklch(0.67 0.22 40))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-foreground/50 font-sans tracking-wide mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => handleNav("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40 hover:text-fire-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange rounded"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        aria-label="Scroll down"
      >
        <span className="text-xs font-display tracking-widest uppercase">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5" />
      </motion.button>
    </section>
  );
}
