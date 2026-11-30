import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { PawPrint } from "lucide-react";
import { cn } from "@/utils/cn";
import type { AnimalId } from "@/data/animals";
import { IMAGES } from "@/data/images";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "border border-transparent bg-moss text-paper-2 shadow-[0_10px_24px_-12px_rgba(47,71,48,0.8)] hover:bg-moss-2",
  secondary: "border border-line bg-paper-2 text-ink shadow-card hover:border-ink-3 hover:bg-white",
  ghost: "border border-transparent bg-transparent text-ink-2 hover:bg-ink/5 hover:text-ink",
  light: "border border-transparent bg-paper-2 text-forest shadow-card hover:bg-white",
};

const SIZES: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "group inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200",
        "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        "disabled:pointer-events-none disabled:opacity-50",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
      {iconRight && (
        <span className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">{iconRight}</span>
      )}
    </button>
  );
}

export function Eyebrow({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      style={style}
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-moss",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function AnimalImage({
  id,
  alt,
  className,
  imgClassName,
  priority = false,
}: {
  id: AnimalId;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden bg-paper-3", className)}>
      <img
        src={IMAGES[id]}
        alt={alt}
        className={cn("h-full w-full object-cover", imgClassName)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

export function Brand({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid h-9 w-9 place-items-center rounded-full",
          light ? "bg-amber text-forest" : "bg-moss text-paper-2",
        )}
      >
        <PawPrint size={18} />
      </span>
      <span className={cn("font-display text-lg font-semibold tracking-tight", light ? "text-cream" : "text-ink")}>
        Wild Compass
      </span>
    </div>
  );
}

/** "#rrggbb" + alpha → "rgba(r, g, b, a)" */
export function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
