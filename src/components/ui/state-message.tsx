import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface StateMessageProps {
  title: string;
  description: string;
  icon: ReactNode;
  action?: ReactNode;
}

export function StateMessage({
  title,
  description,
  icon,
  action,
}: StateMessageProps) {
  return (
    <Card className="p-8 text-center">
      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-cream-100 text-sage-700">
        {icon}
      </div>
      <div className="mt-5 space-y-2">
        <h3 className="font-display text-2xl text-ink-900">{title}</h3>
        <p className="mx-auto max-w-xl text-sm leading-7 text-ink-700">
          {description}
        </p>
      </div>
      {action ? <div className="mt-6">{action}</div> : null}
    </Card>
  );
}
