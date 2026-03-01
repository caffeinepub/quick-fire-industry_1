import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Flame,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContactForm } from "../hooks/useQueries";
import SectionEyebrow from "./SectionEyebrow";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Sialkot, Pakistan",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "03285929622",
  },
  {
    icon: Mail,
    label: "Email",
    value: "Quickfireindustry@gmail.com",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const { mutate: submitForm, isPending } = useSubmitContactForm();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    submitForm(form, {
      onSuccess: () => {
        setSubmitted(true);
        toast.success("Your inquiry has been sent! We'll be in touch shortly.");
      },
      onError: () => {
        toast.error("Something went wrong. Please try again.");
      },
    });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-base via-dark-surface to-dark-base" />
      <div className="absolute inset-0 industrial-stripes opacity-40" />

      {/* Fire glow bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom center, oklch(0.65 0.22 40 / 0.08) 0%, transparent 70%)",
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
            <SectionEyebrow number="06" label="Get In Touch" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
            Ready to Build Your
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
              Winning Kit?
            </span>
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto font-sans">
            Send us your specifications and we'll respond within 24 hours with a
            detailed quote, production timeline, and sample options.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-7 bg-dark-surface border border-border rounded-sm card-elevated space-y-6">
              <h3 className="font-display font-bold text-lg text-foreground">
                Quick Fire Industry
              </h3>

              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 flex items-center justify-center bg-fire-orange/10 border border-fire-orange/20 rounded-sm flex-shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4 text-fire-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-display font-bold text-fire-orange uppercase tracking-widest mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground/80 font-sans">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

              {/* Divider */}
              <div
                className="h-px w-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.22 40 / 0.4), transparent)",
                }}
              />

              <div>
                <p className="text-xs font-display font-bold text-foreground/50 uppercase tracking-widest mb-3">
                  Business Hours
                </p>
                <p className="text-sm text-foreground/70 font-sans">
                  Monday – Friday: 8:00 AM – 6:00 PM
                </p>
                <p className="text-sm text-foreground/70 font-sans">
                  Saturday: 9:00 AM – 2:00 PM
                </p>
                <p className="text-sm text-foreground/50 font-sans">
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* Quote promise */}
            <div className="flex items-start gap-3 p-4 border border-fire-orange/20 bg-fire-orange/5 rounded-sm">
              <Flame className="w-5 h-5 text-fire-orange flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-display font-bold text-fire-orange">
                  Quote in 24 Hours
                </p>
                <p className="text-xs text-foreground/60 font-sans mt-1">
                  Our sales team responds to every inquiry with a personalized
                  quote, sample availability, and production schedule.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                className="flex flex-col items-center justify-center text-center p-16 bg-dark-surface border border-fire-orange/30 rounded-sm"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <CheckCircle2 className="w-16 h-16 text-fire-orange mb-4" />
                <h3 className="font-display text-2xl font-extrabold text-foreground mb-2">
                  Inquiry Received!
                </h3>
                <p className="text-foreground/60 font-sans max-w-sm">
                  Thank you for contacting Quick Fire Industry. Our sales team
                  will respond within 24 hours with your personalized quote.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="mt-8 border-fire-orange/40 text-fire-orange hover:bg-fire-orange hover:text-primary-foreground"
                >
                  Send Another Inquiry
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-7 bg-dark-surface border border-border rounded-sm card-elevated space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70"
                    >
                      Full Name <span className="text-fire-orange">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="bg-dark-elevated border-border focus:border-fire-orange/60 focus:ring-fire-orange/20 text-foreground placeholder:text-muted-foreground rounded-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="email"
                      className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70"
                    >
                      Email Address <span className="text-fire-orange">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="bg-dark-elevated border-border focus:border-fire-orange/60 focus:ring-fire-orange/20 text-foreground placeholder:text-muted-foreground rounded-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="company"
                    className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70"
                  >
                    Company / Team Name
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Your Company Ltd."
                    value={form.company}
                    onChange={handleChange}
                    className="bg-dark-elevated border-border focus:border-fire-orange/60 focus:ring-fire-orange/20 text-foreground placeholder:text-muted-foreground rounded-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="message"
                    className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70"
                  >
                    Your Inquiry <span className="text-fire-orange">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project — product type, estimated quantity, custom requirements, target delivery date..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-dark-elevated border-border focus:border-fire-orange/60 focus:ring-fire-orange/20 text-foreground placeholder:text-muted-foreground rounded-sm resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold tracking-wide uppercase py-6 text-sm transition-all duration-300 hover:shadow-fire-sm disabled:opacity-60"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Flame className="w-4 h-4 mr-2" />
                      Send Inquiry & Request Quote
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground font-sans">
                  By submitting, you agree to be contacted by Quick Fire
                  Industry regarding your inquiry.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
