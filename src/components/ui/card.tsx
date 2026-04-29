import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-4xl border border-white/70 bg-white/75 shadow-panel backdrop-blur-sm",
        className,
      )}
      {...props}
    />
  );
}
