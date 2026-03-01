interface SectionEyebrowProps {
  number: string;
  label: string;
}

/**
 * Numbered section eyebrow with a fire-orange counter badge.
 * Replaces the generic "— Section Name" treatment with a
 * more editorial, numbered structure that creates visual rhythm.
 */
export default function SectionEyebrow({ number, label }: SectionEyebrowProps) {
  return (
    <div className="inline-flex items-center gap-3 mb-5">
      <span
        className="flex-shrink-0 w-7 h-7 flex items-center justify-center text-[11px] font-display font-extrabold text-primary-foreground rounded-sm"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.65 0.22 40), oklch(0.55 0.24 25))",
        }}
      >
        {number}
      </span>
      <span className="text-fire-orange text-xs font-display font-bold tracking-[0.22em] uppercase">
        {label}
      </span>
      <span
        className="flex-1 h-px min-w-[24px] max-w-[48px]"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.65 0.22 40 / 0.5), transparent)",
        }}
      />
    </div>
  );
}
