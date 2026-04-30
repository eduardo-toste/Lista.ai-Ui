import {
  forwardRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export const PhoneInput = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(
  ({ className, autoComplete, value, defaultValue, onChange, ...props }, ref) => {
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState(
    typeof defaultValue === "string" ? defaultValue : "",
  );
  const currentValue =
    typeof value === "string"
      ? value
      : internalValue;
  const maskedValue = "\u2022".repeat(currentValue.length);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(event.target.value);
    }

    onChange?.(event);
  };

  return (
    <div className="relative">
      <Input
        ref={ref}
        type="text"
        autoComplete={autoComplete ?? "off"}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        className={cn(
          "pr-12",
          !visible && "text-transparent caret-ink-900 selection:bg-sage-100",
          className,
        )}
        {...props}
      />
      {!visible && maskedValue ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 right-12 flex items-center overflow-hidden whitespace-nowrap text-sm text-ink-900"
        >
          {maskedValue}
        </span>
      ) : null}
      <button
        type="button"
        aria-label={visible ? "Ocultar telefone" : "Mostrar telefone"}
        aria-pressed={visible}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-500 transition hover:text-ink-800"
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
});

PhoneInput.displayName = "PhoneInput";
