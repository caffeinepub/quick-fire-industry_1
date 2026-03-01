import { Quote } from "lucide-react";
import { motion } from "motion/react";
import SectionEyebrow from "./SectionEyebrow";

const TESTIMONIALS_KEY = "qfi_testimonials";

interface StoredTestimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  quote: string;
  rating: number;
  initial: string;
}

const DEFAULT_TESTIMONIALS: StoredTestimonial[] = [
  {
    id: 0,
    name: "Marcus Delgado",
    title: "Head of Procurement",
    company: "Apex Athletics USA",
    quote:
      "Quick Fire Industry has been our go-to manufacturer for three years. Their quality consistency across large orders is unmatched. We placed an order of 80,000 jerseys and every single unit met our spec. That kind of reliability is rare in this industry.",
    rating: 5,
    initial: "MD",
  },
  {
    id: 1,
    name: "Sarah Kim",
    title: "Founder & CEO",
    company: "Stride Sportswear Co.",
    quote:
      "We were a startup ordering 200 units to test the market. Quick Fire treated us like a major client. The custom embroidery work was exceptional and turnaround was 18 days — faster than any other supplier we contacted. We've since scaled to 15,000 units per season.",
    rating: 5,
    initial: "SK",
  },
  {
    id: 2,
    name: "James Okafor",
    title: "Director of Operations",
    company: "ProLeague Gear Ltd.",
    quote:
      "We source team uniforms for 140+ professional clubs across Europe. Quick Fire's ability to handle multi-SKU orders with custom branding per club, all with ISO-certified quality, is genuinely impressive. They are a true manufacturing partner.",
    rating: 5,
    initial: "JO",
  },
];

function getTestimonials(): StoredTestimonial[] {
  try {
    const stored = localStorage.getItem(TESTIMONIALS_KEY);
    if (stored) return JSON.parse(stored) as StoredTestimonial[];
  } catch {
    /* ignore */
  }
  return DEFAULT_TESTIMONIALS;
}

const testimonials = getTestimonials();

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 lg:py-36 bg-dark-base overflow-hidden"
    >
      {/* Accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, oklch(0.65 0.22 40 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionEyebrow number="05" label="Client Testimonials" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
            Trusted by Brands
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
              Around the World
            </span>
          </h2>
        </motion.div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="group relative flex flex-col p-7 bg-dark-surface border border-border hover:border-fire-orange/40 rounded-sm card-elevated transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
            >
              {/* Quote icon */}
              <div className="flex items-center justify-between mb-5">
                <Quote
                  className="w-8 h-8 opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                  style={{ color: "oklch(0.65 0.22 40)" }}
                />
                {/* Stars */}
                <div
                  className="flex gap-1"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  <span className="text-fire-orange text-sm tracking-wider">
                    {"★".repeat(t.rating)}
                  </span>
                </div>
              </div>

              {/* Quote */}
              <p className="text-foreground/75 text-sm leading-relaxed font-sans flex-1 mb-6">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-border">
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center text-sm font-display font-extrabold text-primary-foreground flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="font-display font-bold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground font-sans">
                    {t.title} · {t.company}
                  </p>
                </div>
              </div>

              {/* Bottom fire line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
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
