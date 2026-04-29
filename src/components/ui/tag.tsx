import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Tag({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700",
        className,
      )}
      {...props}
    />
  );
}
