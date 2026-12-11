import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-medium leading-none whitespace-nowrap transition-colors duration-300 ease-gentle disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary: "bg-forest text-cream hover:bg-forest-deep",
  outline: "border border-ink/25 text-ink hover:border-ink/55 hover:bg-ink/[0.035]",
  light: "bg-cream text-forest hover:bg-white",
  outlineLight: "border border-cream/40 text-cream hover:border-cream/80 hover:bg-cream/10",
} as const;

const sizes = {
  sm: "h-11 px-5 text-[0.9rem]",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonClasses(options: { variant?: Variant; size?: Size; className?: string } = {}) {
  const { variant = "primary", size = "md", className } = options;
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
