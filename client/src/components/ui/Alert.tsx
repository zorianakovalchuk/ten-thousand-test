import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/cn";

type Tone = "error" | "success" | "info";

const toneClass: Record<Tone, string> = {
  error: "border-gray-200 bg-white text-gray-800 shadow-sm",
  success: "border-emerald-100 bg-emerald-50 text-emerald-900",
  info: "border-gray-200 bg-white text-gray-800 shadow-sm",
};

type Props = {
  tone?: Tone;
  title?: string;
  children: ReactNode;
  className?: string;
};

export function Alert({ tone = "info", title, children, className }: Props) {
  const Icon = tone === "success" ? CheckCircle2 : AlertCircle;
  const iconWrap =
    tone === "success"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-gray-800 text-white";

  return (
    <div
      className={cn(
        "flex gap-3 rounded-xl border p-4",
        toneClass[tone],
        className
      )}
      role="alert"
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
          iconWrap
        )}
      >
        <Icon className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        {title && (
          <p className="font-semibold text-gray-900">{title}</p>
        )}
        <div className={cn("text-sm text-gray-700", title && "mt-1")}>
          {children}
        </div>
      </div>
    </div>
  );
}
