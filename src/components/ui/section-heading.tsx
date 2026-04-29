import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-2">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-600">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-display text-3xl text-ink-900 md:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="text-sm leading-7 text-ink-700 md:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
