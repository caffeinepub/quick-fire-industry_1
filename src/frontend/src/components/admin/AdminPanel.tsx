import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2,
  CheckCircle2,
  Edit3,
  Flame,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  Quote,
  Save,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  useGetAllContactSubmissions,
  useGetCompanyInfo,
  useUpdateCompanyInfo,
} from "../../hooks/useQueries";

const TOKEN_KEY = "qfi_admin_token";
const TOKEN_VALUE = "qfi-admin-authenticated";
const PRODUCTS_KEY = "qfi_products";
const TESTIMONIALS_KEY = "qfi_testimonials";
const READ_KEY = "qfi_read_submissions";

// ── Types ────────────────────────────────────────────────────────────────────

interface Product {
  id: number;
  name: string;
  description: string;
  tag: string | null;
}

interface Testimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  quote: string;
  rating: number;
  initial: string;
}

// ── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT_PRODUCTS: Product[] = [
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

const DEFAULT_TESTIMONIALS: Testimonial[] = [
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

// ── Helpers ───────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2)
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return (parts[0]?.[0] ?? "?").toUpperCase();
}

function getProducts(): Product[] {
  try {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) return JSON.parse(stored) as Product[];
  } catch {
    /* ignore */
  }
  return DEFAULT_PRODUCTS;
}

function saveProducts(products: Product[]) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function getTestimonials(): Testimonial[] {
  try {
    const stored = localStorage.getItem(TESTIMONIALS_KEY);
    if (stored) return JSON.parse(stored) as Testimonial[];
  } catch {
    /* ignore */
  }
  return DEFAULT_TESTIMONIALS;
}

function saveTestimonials(testimonials: Testimonial[]) {
  localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(testimonials));
}

function getReadSet(): Set<string> {
  try {
    const stored = localStorage.getItem(READ_KEY);
    if (stored) return new Set(JSON.parse(stored) as string[]);
  } catch {
    /* ignore */
  }
  return new Set();
}

function saveReadSet(set: Set<string>) {
  localStorage.setItem(READ_KEY, JSON.stringify([...set]));
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SubmissionsTab() {
  const { data: submissions, isLoading } = useGetAllContactSubmissions();
  const [readSet, setReadSet] = useState<Set<string>>(getReadSet);

  const markRead = (ts: string) => {
    setReadSet((prev) => {
      const next = new Set(prev);
      next.add(ts);
      saveReadSet(next);
      return next;
    });
  };

  const sorted = [...(submissions ?? [])].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp),
  );
  const unreadCount = sorted.filter(
    (s) => !readSet.has(String(s.timestamp)),
  ).length;

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton
            key={i}
            className="h-28 w-full rounded-sm bg-dark-elevated"
          />
        ))}
      </div>
    );
  }

  if (!sorted.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <MessageSquare className="w-12 h-12 text-muted-foreground/30 mb-3" />
        <p className="font-display font-bold text-foreground/50">
          No submissions yet
        </p>
        <p className="text-sm text-muted-foreground font-sans mt-1">
          Contact form submissions will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {unreadCount > 0 && (
        <p className="text-xs text-muted-foreground font-sans px-1">
          <span className="text-fire-orange font-bold">
            {unreadCount} unread
          </span>{" "}
          of {sorted.length} total submissions
        </p>
      )}
      {sorted.map((s) => {
        const tsKey = String(s.timestamp);
        const isRead = readSet.has(tsKey);
        return (
          <div
            key={tsKey}
            className={`relative p-5 bg-dark-surface border rounded-sm transition-colors ${
              isRead
                ? "border-border opacity-70"
                : "border-fire-orange/30 card-elevated"
            }`}
          >
            {!isRead && (
              <span
                className="absolute top-4 left-4 w-2 h-2 rounded-full bg-fire-orange"
                aria-label="Unread"
              />
            )}
            <div
              className={`flex items-start justify-between gap-4 ${!isRead ? "pl-5" : ""}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                  <span className="font-display font-bold text-sm text-foreground">
                    {s.name}
                  </span>
                  <span className="text-xs text-muted-foreground font-sans">
                    ·
                  </span>
                  <span className="text-xs text-fire-orange font-sans">
                    {s.email}
                  </span>
                  {s.company && (
                    <>
                      <span className="text-xs text-muted-foreground font-sans">
                        ·
                      </span>
                      <span className="text-xs text-muted-foreground font-sans">
                        {s.company}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-foreground/75 font-sans leading-relaxed line-clamp-3">
                  {s.message}
                </p>
                <p className="text-xs text-muted-foreground font-sans mt-2">
                  {formatDate(s.timestamp)}
                </p>
              </div>
              {!isRead && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => markRead(tsKey)}
                  className="flex-shrink-0 border-fire-orange/30 text-fire-orange hover:bg-fire-orange/10 text-xs font-display font-bold rounded-sm"
                >
                  <CheckCircle2 className="w-3 h-3 mr-1.5" />
                  Mark Read
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProductsTab() {
  const [products, setProducts] = useState<Product[]>(getProducts);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<{
    name: string;
    description: string;
    tag: string;
  }>({ name: "", description: "", tag: "" });

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setEditForm({ name: p.name, description: p.description, tag: p.tag ?? "" });
  };

  const cancelEdit = () => setEditingId(null);

  const saveEdit = () => {
    const updated = products.map((p) =>
      p.id === editingId
        ? {
            ...p,
            name: editForm.name.trim(),
            description: editForm.description.trim(),
            tag: editForm.tag.trim() || null,
          }
        : p,
    );
    setProducts(updated);
    saveProducts(updated);
    setEditingId(null);
    toast.success("Product updated successfully.");
  };

  return (
    <div className="space-y-3">
      {products.map((p) => (
        <div
          key={p.id}
          className="p-5 bg-dark-surface border border-border rounded-sm card-elevated"
        >
          {editingId === p.id ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
                  Product Name
                </Label>
                <Input
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground rounded-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
                  Description
                </Label>
                <Textarea
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, description: e.target.value }))
                  }
                  rows={3}
                  className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground rounded-sm resize-none"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
                  Tag (optional)
                </Label>
                <Input
                  value={editForm.tag}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, tag: e.target.value }))
                  }
                  placeholder="e.g. Bestseller, Premium, High Demand"
                  className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <Button
                  size="sm"
                  onClick={saveEdit}
                  className="bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold text-xs rounded-sm"
                >
                  <Save className="w-3.5 h-3.5 mr-1.5" />
                  Save Changes
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={cancelEdit}
                  className="border-border text-foreground/70 hover:text-foreground rounded-sm font-display font-bold text-xs"
                >
                  <X className="w-3.5 h-3.5 mr-1.5" />
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="font-display font-bold text-sm text-foreground">
                    {p.name}
                  </h3>
                  {p.tag && (
                    <span
                      className="text-[10px] font-display font-bold tracking-[0.1em] uppercase px-2 py-0.5 rounded-sm"
                      style={{
                        background: "oklch(0.65 0.22 40 / 0.15)",
                        color: "oklch(0.78 0.17 65)",
                        border: "1px solid oklch(0.65 0.22 40 / 0.3)",
                      }}
                    >
                      {p.tag}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {p.description}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => startEdit(p)}
                className="flex-shrink-0 border-border text-foreground/70 hover:text-fire-orange hover:border-fire-orange/40 text-xs font-display font-bold rounded-sm"
              >
                <Edit3 className="w-3.5 h-3.5 mr-1.5" />
                Edit
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function CompanyInfoTab() {
  const { data: info, isLoading } = useGetCompanyInfo();
  const { mutate: updateInfo, isPending } = useUpdateCompanyInfo();
  const [form, setForm] = useState({ address: "", phone: "", email: "" });

  useEffect(() => {
    if (info) {
      setForm({ address: info.address, phone: info.phone, email: info.email });
    }
  }, [info]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateInfo(
      {
        address: form.address.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
      },
      {
        onSuccess: () =>
          toast.success("Company information updated successfully."),
        onError: () => toast.error("Failed to update. Please try again."),
      },
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton
            key={i}
            className="h-12 w-full rounded-sm bg-dark-elevated"
          />
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
      <div className="space-y-1.5">
        <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
          Business Address
        </Label>
        <Input
          value={form.address}
          onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
          placeholder="Sialkot, Pakistan"
          className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
          Phone Number
        </Label>
        <Input
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          placeholder="03285929622"
          type="tel"
          className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
          Email Address
        </Label>
        <Input
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="Quickfireindustry@gmail.com"
          type="email"
          className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
        />
      </div>
      <Button
        type="submit"
        disabled={isPending}
        className="bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold tracking-wide uppercase text-sm py-5 transition-all duration-300 hover:shadow-fire-sm disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Save className="w-4 h-4 mr-2 animate-pulse" />
            Saving...
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            Save Company Info
          </>
        )}
      </Button>
    </form>
  );
}

function TestimonialsTab() {
  const [testimonials, setTestimonials] =
    useState<Testimonial[]>(getTestimonials);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editForm, setEditForm] = useState<Omit<Testimonial, "id" | "initial">>(
    {
      name: "",
      title: "",
      company: "",
      quote: "",
      rating: 5,
    },
  );

  const openEdit = (t: Testimonial) => {
    setIsAdding(false);
    setEditingId(t.id);
    setEditForm({
      name: t.name,
      title: t.title,
      company: t.company,
      quote: t.quote,
      rating: t.rating,
    });
  };

  const openAdd = () => {
    setEditingId(null);
    setIsAdding(true);
    setEditForm({ name: "", title: "", company: "", quote: "", rating: 5 });
  };

  const cancelForm = () => {
    setEditingId(null);
    setIsAdding(false);
  };

  const saveForm = () => {
    if (!editForm.name.trim() || !editForm.quote.trim()) {
      toast.error("Name and quote are required.");
      return;
    }
    const initial = getInitials(editForm.name);
    let updated: Testimonial[];
    if (isAdding) {
      const newId = Math.max(0, ...testimonials.map((t) => t.id)) + 1;
      updated = [...testimonials, { id: newId, ...editForm, initial }];
      toast.success("Testimonial added.");
    } else {
      updated = testimonials.map((t) =>
        t.id === editingId ? { ...t, ...editForm, initial } : t,
      );
      toast.success("Testimonial updated.");
    }
    setTestimonials(updated);
    saveTestimonials(updated);
    cancelForm();
  };

  const deleteTestimonial = (id: number) => {
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);
    saveTestimonials(updated);
    toast.success("Testimonial removed.");
  };

  const TestimonialForm = () => (
    <div className="p-5 bg-dark-surface border border-fire-orange/30 rounded-sm card-elevated space-y-4">
      <h3 className="font-display font-bold text-sm text-foreground">
        {isAdding ? "Add New Testimonial" : "Edit Testimonial"}
      </h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
            Name <span className="text-fire-orange">*</span>
          </Label>
          <Input
            value={editForm.name}
            onChange={(e) =>
              setEditForm((f) => ({ ...f, name: e.target.value }))
            }
            placeholder="John Smith"
            className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
            Job Title
          </Label>
          <Input
            value={editForm.title}
            onChange={(e) =>
              setEditForm((f) => ({ ...f, title: e.target.value }))
            }
            placeholder="Head of Procurement"
            className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
            Company
          </Label>
          <Input
            value={editForm.company}
            onChange={(e) =>
              setEditForm((f) => ({ ...f, company: e.target.value }))
            }
            placeholder="Apex Athletics USA"
            className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
            Rating (1–5)
          </Label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setEditForm((f) => ({ ...f, rating: n }))}
                className={`text-xl transition-colors ${n <= editForm.rating ? "text-fire-orange" : "text-muted-foreground/30"}`}
                aria-label={`${n} star`}
              >
                <Star
                  className="w-5 h-5"
                  fill={n <= editForm.rating ? "currentColor" : "none"}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70">
          Quote <span className="text-fire-orange">*</span>
        </Label>
        <Textarea
          value={editForm.quote}
          onChange={(e) =>
            setEditForm((f) => ({ ...f, quote: e.target.value }))
          }
          placeholder="Share your experience with Quick Fire Industry..."
          rows={4}
          className="bg-dark-elevated border-border focus:border-fire-orange/60 text-foreground placeholder:text-muted-foreground rounded-sm resize-none"
        />
      </div>
      <div className="flex gap-2 pt-1">
        <Button
          size="sm"
          onClick={saveForm}
          className="bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold text-xs rounded-sm"
        >
          <Save className="w-3.5 h-3.5 mr-1.5" />
          {isAdding ? "Add Testimonial" : "Save Changes"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={cancelForm}
          className="border-border text-foreground/70 hover:text-foreground rounded-sm font-display font-bold text-xs"
        >
          <X className="w-3.5 h-3.5 mr-1.5" />
          Cancel
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      {/* Add button */}
      {!isAdding && editingId === null && (
        <Button
          onClick={openAdd}
          className="bg-fire-orange/10 hover:bg-fire-orange/20 text-fire-orange border border-fire-orange/30 font-display font-bold text-xs uppercase tracking-wide rounded-sm"
          variant="outline"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" />
          Add Testimonial
        </Button>
      )}

      {/* Add form */}
      {isAdding && <TestimonialForm />}

      {/* List */}
      {testimonials.map((t) => (
        <div key={t.id}>
          {editingId === t.id ? (
            <TestimonialForm />
          ) : (
            <div className="p-5 bg-dark-surface border border-border rounded-sm card-elevated">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {/* Avatar */}
                  <div
                    className="w-9 h-9 rounded-sm flex items-center justify-center text-xs font-display font-extrabold text-primary-foreground flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
                    }}
                  >
                    {t.initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display font-bold text-sm text-foreground">
                        {t.name}
                      </span>
                      <span className="text-xs text-muted-foreground font-sans">
                        {t.title} · {t.company}
                      </span>
                    </div>
                    <div className="flex gap-0.5 mt-1 mb-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="w-3 h-3 text-fire-orange"
                          fill={n <= t.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-foreground/60 font-sans leading-relaxed line-clamp-2 flex items-start gap-1">
                      <Quote
                        className="w-3 h-3 flex-shrink-0 mt-0.5 opacity-50"
                        style={{ color: "oklch(0.65 0.22 40)" }}
                      />
                      {t.quote}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEdit(t)}
                    className="border-border text-foreground/70 hover:text-fire-orange hover:border-fire-orange/40 text-xs font-display font-bold rounded-sm"
                  >
                    <Edit3 className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteTestimonial(t.id)}
                    className="border-border text-foreground/70 hover:text-destructive hover:border-destructive/40 text-xs font-display font-bold rounded-sm"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {testimonials.length === 0 && !isAdding && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Quote className="w-12 h-12 text-muted-foreground/30 mb-3" />
          <p className="font-display font-bold text-foreground/50">
            No testimonials yet
          </p>
          <p className="text-sm text-muted-foreground font-sans mt-1">
            Add your first client testimonial above.
          </p>
        </div>
      )}
    </div>
  );
}

// ── Main AdminPanel ───────────────────────────────────────────────────────────

export default function AdminPanel() {
  const navigate = useNavigate();
  const { data: submissions } = useGetAllContactSubmissions();
  const [readSet] = useState<Set<string>>(getReadSet);

  const unreadCount = (submissions ?? []).filter(
    (s) => !readSet.has(String(s.timestamp)),
  ).length;

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    navigate("/admin/login");
  };

  // Validate token
  useEffect(() => {
    if (localStorage.getItem(TOKEN_KEY) !== TOKEN_VALUE) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-dark-base text-foreground overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 industrial-stripes opacity-20 pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark-base/95 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 flex items-center justify-center bg-fire-orange/10 border border-fire-orange/30 rounded-sm">
                <Flame className="w-4 h-4 text-fire-orange" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-sm text-foreground leading-none">
                  Quick Fire Industry
                </h1>
                <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-widest">
                  Admin Dashboard
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/"
                className="text-xs text-muted-foreground hover:text-foreground font-sans transition-colors hidden sm:block"
              >
                View Site →
              </a>
              <Separator
                orientation="vertical"
                className="h-4 hidden sm:block"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleLogout}
                className="border-border text-foreground/70 hover:text-fire-orange hover:border-fire-orange/40 text-xs font-display font-bold rounded-sm"
              >
                <LogOut className="w-3.5 h-3.5 mr-1.5" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-extrabold text-foreground">
            Control Panel
          </h2>
          <p className="text-sm text-muted-foreground font-sans mt-1">
            Manage your site content, submissions, and company info.
          </p>
        </div>

        <Tabs defaultValue="submissions" className="space-y-6">
          <TabsList className="bg-dark-surface border border-border rounded-sm p-1 h-auto flex flex-wrap gap-1">
            <TabsTrigger
              value="submissions"
              className="data-[state=active]:bg-fire-orange data-[state=active]:text-primary-foreground font-display font-bold text-xs uppercase tracking-wide rounded-sm px-4 py-2 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              Submissions
              {unreadCount > 0 && (
                <Badge className="ml-1.5 bg-fire-orange text-primary-foreground text-[10px] font-bold px-1.5 py-0 h-4 min-w-[16px]">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="products"
              className="data-[state=active]:bg-fire-orange data-[state=active]:text-primary-foreground font-display font-bold text-xs uppercase tracking-wide rounded-sm px-4 py-2 transition-all"
            >
              <Building2 className="w-3.5 h-3.5 mr-1.5" />
              Products
            </TabsTrigger>
            <TabsTrigger
              value="company"
              className="data-[state=active]:bg-fire-orange data-[state=active]:text-primary-foreground font-display font-bold text-xs uppercase tracking-wide rounded-sm px-4 py-2 transition-all"
            >
              <Mail className="w-3.5 h-3.5 mr-1.5" />
              Company Info
            </TabsTrigger>
            <TabsTrigger
              value="testimonials"
              className="data-[state=active]:bg-fire-orange data-[state=active]:text-primary-foreground font-display font-bold text-xs uppercase tracking-wide rounded-sm px-4 py-2 transition-all"
            >
              <Quote className="w-3.5 h-3.5 mr-1.5" />
              Testimonials
            </TabsTrigger>
          </TabsList>

          <TabsContent value="submissions" className="mt-0">
            <SubmissionsTab />
          </TabsContent>

          <TabsContent value="products" className="mt-0">
            <ProductsTab />
          </TabsContent>

          <TabsContent value="company" className="mt-0">
            <CompanyInfoTab />
          </TabsContent>

          <TabsContent value="testimonials" className="mt-0">
            <TestimonialsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
