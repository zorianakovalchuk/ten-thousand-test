import type { ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { cn } from "../../lib/cn";
import { buttonVariantClasses, type ButtonVariant } from "./buttonStyles";

type Props = Omit<LinkProps, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...rest
}: Props) {
  return (
    <Link className={cn(buttonVariantClasses[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
