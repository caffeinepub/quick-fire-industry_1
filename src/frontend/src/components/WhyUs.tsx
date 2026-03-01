import { BarChart3, Palette, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import SectionEyebrow from "./SectionEyebrow";

const features = [
  {
    icon: Zap,
    title: "Speed",
    subtitle: "Fast Delivery",
    desc: "Samples delivered in 7 days. Bulk production shipped in 3–4 weeks. Our streamlined processes eliminate delays without cutting corners.",
    stat: "7",
    statUnit: "day samples",
  },
  {
    icon: Shield,
    title: "Quality",
    subtitle: "Premium Materials",
    desc: "We source the highest-performance technical fabrics — from 4-way stretch polyester to anti-odor moisture management textiles — all tested to international standards.",
    stat: "ISO",
    statUnit: "Certified",
  },
  {
    icon: Palette,
    title: "Customization",
    subtitle: "Full OEM/ODM",
    desc: "Your brand, your design, our expertise. We handle everything from custom cut-and-sew patterns to full private label production — no minimums on design iterations.",
    stat: "100%",
    statUnit: "custom",
  },
  {
    icon: BarChart3,
    title: "Scale",
    subtitle: "Bulk Orders",
    desc: "Starting from just 50 units, scaling to hundreds of thousands. One consistent partner for your entire supply chain, from startup kits to global brand orders.",
    stat: "50",
    statUnit: "unit minimum",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-surface to-dark-base" />
      <div className="absolute inset-0 industrial-stripes opacity-30" />

      {/* Central fire glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.65 0.22 40 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionEyebrow number="04" label="Why Choose Us" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
            Four Reasons Brands
            <span
              className="block mt-2"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.17 65), oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Choose Quick Fire
            </span>
          </h2>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="group relative p-7 bg-dark-surface border border-border hover:border-fire-orange/50 rounded-sm card-elevated overflow-hidden transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                y: -6,
                boxShadow:
                  "0 12px 40px rgba(0,0,0,0.5), 0 0 24px oklch(0.65 0.22 40 / 0.2)",
              }}
            >
              {/* Background glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(ellipse at top left, oklch(0.65 0.22 40 / 0.08) 0%, transparent 70%)",
                }}
              />

              {/* Stat in background */}
              <div
                className="absolute top-4 right-4 font-display text-5xl font-extrabold opacity-5 group-hover:opacity-10 transition-opacity duration-300 select-none leading-none"
                style={{ color: "oklch(0.65 0.22 40)" }}
              >
                {feature.stat}
              </div>

              {/* Icon */}
              <div className="relative w-12 h-12 flex items-center justify-center bg-fire-orange/10 border border-fire-orange/20 rounded-sm mb-5 group-hover:bg-fire-orange/20 group-hover:border-fire-orange/50 transition-all duration-300">
                <feature.icon className="w-5 h-5 text-fire-orange" />
              </div>

              {/* Content */}
              <div className="relative">
                <div className="flex items-baseline gap-2 mb-1">
                  <span
                    className="font-display text-2xl font-extrabold"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.78 0.17 65), oklch(0.65 0.22 40))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {feature.stat}
                  </span>
                  <span className="text-xs text-fire-orange font-display font-bold uppercase tracking-wide">
                    {feature.statUnit}
                  </span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-foreground tracking-tight mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-fire-orange font-display font-bold uppercase tracking-widest mb-3">
                  {feature.subtitle}
                </p>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {feature.desc}
                </p>
              </div>

              {/* Bottom fire line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
