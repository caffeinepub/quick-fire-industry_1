import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import SectionEyebrow from "./SectionEyebrow";

const capabilities = [
  {
    title: "State-of-the-Art Machinery",
    desc: "Our facilities run the latest industrial sewing, cutting, and embroidery machines capable of precision at any scale.",
  },
  {
    title: "Bulk Order Capacity",
    desc: "We handle everything from minimum runs of 50 units to enterprise orders exceeding 500,000 units — on time, every time.",
  },
  {
    title: "Custom Branding & Embroidery",
    desc: "Full OEM/ODM services including embroidery, sublimation printing, heat transfer, woven labels, and custom packaging.",
  },
  {
    title: "Fast Turnaround Times",
    desc: "Streamlined production lines and agile scheduling mean samples in 7 days and bulk delivery in as little as 3 weeks.",
  },
  {
    title: "ISO-Certified Quality Control",
    desc: "Every garment undergoes multi-stage quality inspection under ISO 9001-certified processes before leaving our facility.",
  },
  {
    title: "Eco-Friendly Fabric Options",
    desc: "We offer recycled polyester, organic cotton, and other sustainable textile options to meet your green sourcing requirements.",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative py-24 lg:py-36 bg-dark-base overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-0 w-2/3 h-2/3 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, oklch(0.55 0.24 25 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-sm overflow-hidden shadow-fire-md card-elevated">
              <img
                src="/assets/generated/products-showcase.dim_800x600.jpg"
                alt="Quick Fire Industry Manufacturing Facility"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-dark-base/60 via-transparent to-transparent" />

              {/* Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-3 bg-dark-base/90 border border-fire-orange/30 px-4 py-3 rounded-sm backdrop-blur-sm">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: "oklch(0.65 0.22 40)" }}
                  />
                  <span className="font-display font-bold text-sm text-fire-orange uppercase tracking-wide">
                    Production Facility — Live Operations
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative corner frame */}
            <div
              className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 rounded-tl-sm"
              style={{ borderColor: "oklch(0.65 0.22 40)" }}
            />
            <div
              className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 rounded-br-sm"
              style={{ borderColor: "oklch(0.65 0.22 40)" }}
            />
          </motion.div>

          {/* Right — Capabilities list */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionEyebrow number="03" label="Manufacturing Capabilities" />
              <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-foreground leading-tight mb-4">
                Industrial Power.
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
                  Precision Output.
                </span>
              </h2>
              <p className="text-foreground/60 mb-8 font-sans">
                Our facilities are built for the demands of serious sportswear
                manufacturing — where quality, scale, and speed are
                non-negotiable.
              </p>
            </motion.div>

            <div className="space-y-5">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  className="flex items-start gap-4 group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <CheckCircle2
                    className="w-5 h-5 text-fire-orange flex-shrink-0 mt-0.5"
                    strokeWidth={2.5}
                  />
                  <div>
                    <h3 className="font-display font-bold text-foreground text-sm tracking-wide mb-0.5">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
