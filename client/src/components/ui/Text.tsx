import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TextVariant =
  | "pageTitle"
  | "subtitle"
  | "sectionTitle"
  | "successTitle"
  | "lead"
  | "body"
  | "bodyMuted"
  | "error"
  | "label"
  | "labelStrong"
  | "cardTitle"
  | "cardHeading"
  | "cardDescription"
  | "placeholderMuted"
  | "caption"
  | "meta"
  | "tableHead"
  | "statLabel"
  | "statValue"
  | "statDetail"
  | "alertBanner"
  | "link"
  | "action"
  | "actionDanger";

const variantClass: Record<TextVariant, string> = {
  pageTitle: "text-2xl font-bold tracking-tight text-gray-900",
  subtitle: "mt-1 text-sm text-gray-500",
  sectionTitle: "text-lg font-semibold text-gray-900",
  successTitle: "text-xl font-bold tracking-tight text-gray-900",
  lead: "mt-2 text-base text-gray-600",
  body: "text-sm text-gray-900",
  bodyMuted: "text-sm text-gray-500",
  error: "text-sm text-red-600",
  label: "text-sm font-medium text-gray-700",
  labelStrong: "text-sm font-semibold text-gray-800",
  cardTitle: "text-sm font-semibold text-gray-900",
  cardHeading: "text-base font-semibold leading-snug text-gray-900",
  cardDescription: "mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500",
  placeholderMuted: "mt-2 text-sm italic text-gray-400",
  caption: "text-xs text-gray-500",
  meta: "mt-1 text-xs font-medium uppercase tracking-wide text-gray-400",
  tableHead: "text-sm font-semibold text-gray-500",
  statLabel: "text-sm font-medium text-gray-500",
  statValue: "mt-2 text-3xl font-bold tabular-nums text-gray-900",
  statDetail: "mt-2 text-sm font-semibold text-gray-900",
  alertBanner: "text-sm text-red-800",
  link: "text-sm font-medium text-indigo-600 hover:text-indigo-700",
  action:
    "text-sm font-medium text-gray-600 group-hover:text-gray-900",
  actionDanger:
    "text-sm font-medium text-red-400 group-hover:text-red-600",
};

const defaultAs: Record<TextVariant, ElementType> = {
  pageTitle: "h1",
  subtitle: "p",
  sectionTitle: "h2",
  successTitle: "h2",
  lead: "p",
  body: "p",
  bodyMuted: "p",
  error: "p",
  label: "span",
  labelStrong: "span",
  cardTitle: "p",
  cardHeading: "p",
  cardDescription: "p",
  placeholderMuted: "p",
  caption: "p",
  meta: "p",
  tableHead: "span",
  statLabel: "p",
  statValue: "p",
  statDetail: "p",
  alertBanner: "p",
  link: "span",
  action: "span",
  actionDanger: "span",
};

type TextProps<T extends ElementType = ElementType> = {
  variant: TextVariant;
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "className">;

export function Text<T extends ElementType = "p">({
  variant,
  as,
  className,
  children,
  ...rest
}: TextProps<T>) {
  const Comp = (as ?? defaultAs[variant]) as ElementType;
  return (
    <Comp className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </Comp>
  );
}

export function PageTitle({
  children,
  className,
  ...rest
}: HTMLAttributes<HTMLHeadingElement> & { children: ReactNode }) {
  return (
    <Text variant="pageTitle" className={className} {...rest}>
      {children}
    </Text>
  );
}

export function Subtitle({
  children,
  className,
  ...rest
}: HTMLAttributes<HTMLParagraphElement> & { children: ReactNode }) {
  return (
    <Text variant="subtitle" className={className} {...rest}>
      {children}
    </Text>
  );
}

export function Label({
  children,
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { children: ReactNode }) {
  return (
    <Text variant="labelStrong" className={className} {...rest}>
      {children}
    </Text>
  );
}

export function Caption({
  children,
  className,
  ...rest
}: HTMLAttributes<HTMLParagraphElement> & { children: ReactNode }) {
  return (
    <Text variant="caption" className={className} {...rest}>
      {children}
    </Text>
  );
}
