import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  compact?: boolean;
}

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lista-gradient" x1="12" y1="10" x2="52" y2="54">
          <stop offset="0%" stopColor="#E59A72" />
          <stop offset="55%" stopColor="#94A27A" />
          <stop offset="100%" stopColor="#506548" />
        </linearGradient>
      </defs>

      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="18"
        fill="url(#lista-gradient)"
      />
      <path
        d="M24 22.5C24 18.9 26.9 16 30.5 16H33.5C37.1 16 40 18.9 40 22.5V24"
        stroke="#FFF9F0"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect
        x="18"
        y="22"
        width="28"
        height="24"
        rx="9"
        fill="#FFF9F0"
        fillOpacity={0.96}
      />
      <path
        d="M24.5 31.5H39.5"
        stroke="#506548"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24.5 37.5H34.5"
        stroke="#506548"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {!compact ? (
        <>
          <circle cx="45.5" cy="18.5" r="7.5" fill="#FFF3C3" />
          <path
            d="M45.5 14.5V22.5"
            stroke="#7C6948"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M41.5 18.5H49.5"
            stroke="#7C6948"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      ) : null}
    </svg>
  );
}
