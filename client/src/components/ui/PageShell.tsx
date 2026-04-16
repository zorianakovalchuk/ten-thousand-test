import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
};

export function PageShell({ children, className, narrow }: Props) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-4xl px-4 py-8 sm:px-6",
        narrow && "max-w-3xl",
        className
      )}
    >
      {children}
    </div>
  );
}
