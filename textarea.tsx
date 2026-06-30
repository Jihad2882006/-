import { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full min-h-[100px] px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 placeholder:text-navy-300",
        "focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition",
        "dark:bg-navy-800 dark:border-navy-600 dark:text-white",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
