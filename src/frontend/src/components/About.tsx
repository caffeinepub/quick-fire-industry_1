import { Award, Factory, Globe } from "lucide-react";
import { type Variants, motion } from "motion/react";
import SectionEyebrow from "./SectionEyebrow";

const stats = [
  {
    icon: Factory,
    value: "10+",
    label: "Years Experience",
    desc: "Over a decade of precision manufacturing in sportswear.",
  },
  {
    icon: Globe,
    value: "500+",
    label: "Clients Worldwide",
    desc: "Trusted by brands, teams, and retailers across 60+ countries.",
  },
  {
    icon: Award,
    value: "1M+",
    label: "Units Per Year",
    desc: "Industrial-scale output without compromising quality.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0, 0, 1] },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-36 bg-dark-base overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, oklch(0.65 0.22 40 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants}>
              <SectionEyebrow number="01" label="About Us" />
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-display text-4xl lg:text-5xl font-extrabold text-foreground leading-tight mb-6"
            >
              Forging Champions'
              <span
                className="block mt-1"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.17 65), oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Apparel Since 2014
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-foreground/70 text-lg leading-relaxed mb-6 font-sans"
            >
              Quick Fire Industry was founded with a single mission: to
              manufacture sportswear that performs as hard as the athletes who
              wear it. We combine cutting-edge textile technology with
              industrial manufacturing expertise to deliver premium athletic
              apparel at scale.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-foreground/60 leading-relaxed font-sans"
            >
              From compression gear engineered for elite performance to custom
              team jerseys built for durability, every stitch we produce meets
              international standards of quality, comfort, and craftsmanship.
              Our facilities operate with ISO-certified processes, ensuring
              consistency across every order — from 50 units to 50,000.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center gap-4"
            >
              <div
                className="h-1 w-12 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                }}
              />
              <p className="text-fire-orange font-display font-bold text-sm tracking-wide uppercase">
                ISO Certified · OEM/ODM Ready · Bulk Orders Welcome
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Stat cards */}
          <motion.div
            className="grid gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="group relative flex items-start gap-5 p-6 bg-dark-surface border border-border hover:border-fire-orange/40 rounded-sm card-elevated transition-all duration-300"
                whileHover={{ x: 4 }}
              >
                {/* Left fire accent line */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(180deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                  }}
                />

                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-fire-orange/10 border border-fire-orange/20 rounded-sm">
                  <stat.icon className="w-5 h-5 text-fire-orange" />
                </div>

                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span
                      className="font-display text-3xl font-extrabold"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.17 65), oklch(0.65 0.22 40))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.value}
                    </span>
                    <span className="font-display text-sm font-bold text-foreground/80 uppercase tracking-wide">
                      {stat.label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-sans">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
