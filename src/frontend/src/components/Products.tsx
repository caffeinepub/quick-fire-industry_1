import { Activity, Cloud, Package, Scissors, Shirt, Wind } from "lucide-react";
import { type Variants, motion } from "motion/react";
import SectionEyebrow from "./SectionEyebrow";

const PRODUCTS_KEY = "qfi_products";

interface StoredProduct {
  id: number;
  name: string;
  description: string;
  tag: string | null;
}

const DEFAULT_PRODUCTS: StoredProduct[] = [
  {
    id: 0,
    name: "Performance Jerseys",
    description:
      "Moisture-wicking, breathable jerseys engineered for peak athletic performance. Available in custom team colors and branding.",
    tag: "Bestseller",
  },
  {
    id: 1,
    name: "Shorts & Bottoms",
    description:
      "Lightweight training shorts, compression shorts, and athletic pants built for unrestricted movement and durability.",
    tag: "High Demand",
  },
  {
    id: 2,
    name: "Tracksuits & Joggers",
    description:
      "Premium-quality full tracksuits and joggers combining comfort, style, and performance for training and lifestyle wear.",
    tag: null,
  },
  {
    id: 3,
    name: "Compression Wear",
    description:
      "Medical-grade compression technology woven into elite athletic gear — supporting muscles and accelerating recovery.",
    tag: "Premium",
  },
  {
    id: 4,
    name: "Outerwear & Jackets",
    description:
      "Wind-resistant, water-repellent athletic jackets and softshells designed for all-weather training and competition.",
    tag: null,
  },
  {
    id: 5,
    name: "Accessories & Gear",
    description:
      "Complete the kit with performance headbands, wristbands, socks, bags, and sport accessories — all custom-brandable.",
    tag: null,
  },
];

const PRODUCT_ICONS = [Shirt, Scissors, Wind, Activity, Cloud, Package];

function getProducts(): StoredProduct[] {
  try {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) return JSON.parse(stored) as StoredProduct[];
  } catch {
    /* ignore */
  }
  return DEFAULT_PRODUCTS;
}

const products = getProducts().map((p, i) => ({
  icon: PRODUCT_ICONS[i % PRODUCT_ICONS.length],
  name: p.name,
  desc: p.description,
  tag: p.tag,
}));

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0, 0, 1] },
  },
};

export default function Products() {
  return (
    <section id="products" className="relative py-24 lg:py-36 overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-base via-dark-surface to-dark-base" />
      <div className="absolute inset-0 industrial-stripes" />

      {/* Fire glow top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top center, oklch(0.65 0.22 40 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionEyebrow number="02" label="Product Categories" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
            Everything Your Team Needs,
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
              Built to Last
            </span>
          </h2>
          <p className="mt-4 text-foreground/60 max-w-2xl mx-auto font-sans text-lg">
            Six categories. Endless customization. One manufacturer you can rely
            on for every uniform and kit requirement.
          </p>
        </motion.div>

        {/* Product grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {products.map((product) => (
            <motion.div
              key={product.name}
              variants={cardVariants}
              className="group relative p-7 bg-dark-surface border border-border hover:border-fire-orange/50 rounded-sm card-elevated transition-all duration-300 overflow-hidden"
              whileHover={{ y: -4 }}
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(225deg, oklch(0.65 0.22 40 / 0.15), transparent 70%)",
                }}
              />

              {/* Tag */}
              {product.tag && (
                <span
                  className="absolute top-4 right-4 text-[10px] font-display font-bold tracking-[0.1em] uppercase px-2 py-0.5 rounded-sm"
                  style={{
                    background: "oklch(0.65 0.22 40 / 0.15)",
                    color: "oklch(0.78 0.17 65)",
                    border: "1px solid oklch(0.65 0.22 40 / 0.3)",
                  }}
                >
                  {product.tag}
                </span>
              )}

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center bg-fire-orange/10 border border-fire-orange/20 rounded-sm mb-5 group-hover:bg-fire-orange/20 group-hover:border-fire-orange/40 transition-all duration-300">
                <product.icon className="w-5 h-5 text-fire-orange" />
              </div>

              {/* Content */}
              <h3 className="font-display text-lg font-bold text-foreground mb-3 tracking-tight">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                {product.desc}
              </p>

              {/* Bottom line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA below grid */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-foreground/50 text-sm font-sans mb-4">
            All products available for custom branding, OEM, and ODM orders
          </p>
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 text-fire-orange hover:text-fire-gold font-display font-bold text-sm tracking-wide uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange rounded px-2 py-1"
          >
            Request Custom Catalog →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
