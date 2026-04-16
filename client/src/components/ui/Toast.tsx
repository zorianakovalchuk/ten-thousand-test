import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Check } from "lucide-react";
import { cn } from "../../lib/cn";

type Variant = "error" | "success";

type Props = {
  open: boolean;
  message: string;
  onClose?: () => void;
  duration?: number;
  className?: string;
  variant?: Variant;
};

export function Toast({
  open,
  message,
  onClose,
  duration = 5200,
  className,
  variant = "error",
}: Props) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open || !duration) return;
    const t = window.setTimeout(() => onCloseRef.current?.(), duration);
    return () => window.clearTimeout(t);
  }, [open, duration, message]);

  if (typeof document === "undefined" || !open || !message.trim()) {
    return null;
  }

  return createPortal(
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-[4.75rem]"
      role="alert"
      aria-live={variant === "error" ? "assertive" : "polite"}
    >
      <div
        className={cn(
          "pointer-events-auto flex w-full max-w-md items-center gap-2.5 rounded-lg border bg-white px-4 py-3 shadow-lg",
          variant === "error" && "border-gray-200",
          variant === "success" && "border-emerald-100",
          className
        )}
      >
        {variant === "error" ? (
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-800 text-xs font-bold leading-none text-white"
            aria-hidden
          >
            !
          </span>
        ) : (
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
            aria-hidden
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
        )}
        <p className="text-sm font-medium text-gray-800">{message}</p>
      </div>
    </div>,
    document.body
  );
}
