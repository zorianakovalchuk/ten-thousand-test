import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const areaClass =
  "w-full min-h-[100px] rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
};

export function Textarea({ label, hint, className, id, ...rest }: Props) {
  const tid = id ?? rest.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={tid}
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}
      <textarea id={tid} className={cn(areaClass, className)} {...rest} />
      {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
    </div>
  );
}
