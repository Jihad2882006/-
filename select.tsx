import { SelectHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "w-full h-11 px-4 rounded-xl border border-navy-200 bg-white text-navy-900",
        "focus:outline-none focus:ring-2 focus:ring-gold-400 transition",
        "dark:bg-navy-800 dark:border-navy-600 dark:text-white",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";
