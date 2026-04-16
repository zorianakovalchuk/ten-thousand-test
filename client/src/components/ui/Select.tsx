import type { SelectHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const selectClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
};

export function Select({ label, className, id, children, ...rest }: Props) {
  const sid = id ?? rest.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={sid}
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}
      <select id={sid} className={cn(selectClass, className)} {...rest}>
        {children}
      </select>
    </div>
  );
}
