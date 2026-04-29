import type { ButtonHTMLAttributes } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "accent";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-sage-700 text-cream-50 shadow-soft hover:bg-sage-800 focus-visible:outline-sage-500",
  secondary:
    "bg-paper-50 text-ink-900 ring-1 ring-sage-200/70 hover:bg-cream-50 focus-visible:outline-sage-300",
  ghost:
    "bg-transparent text-ink-700 hover:bg-white/50 focus-visible:outline-sage-200",
  accent:
    "bg-terracotta-400 text-white shadow-soft hover:bg-terracotta-500 focus-visible:outline-terracotta-300",
};

export function buttonStyles(variant: ButtonVariant = "primary") {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
  );
}

export function Button({
  className,
  children,
  variant = "primary",
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonStyles(variant), className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" /> : null}
      {children}
    </button>
  );
}
