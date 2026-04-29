import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-3xl border border-paper-300 bg-white/90 px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-500/80 focus:border-sage-300 focus:ring-4 focus:ring-sage-100",
        className,
      )}
      {...props}
    />
  ),
);

Input.displayName = "Input";
