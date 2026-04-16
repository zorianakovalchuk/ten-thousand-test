export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "soft";

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm transition-colors focus-visible:outline focus-visible:ring-2 focus-visible:ring-offset-2 bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm border border-gray-200 bg-white text-gray-800 hover:bg-gray-50 focus-visible:ring-gray-400",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-400",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900",
  danger:
    "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium border border-red-200 bg-white text-red-600 hover:bg-red-50",
  soft:
    "inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-indigo-50 px-4 py-3.5 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2",
};
