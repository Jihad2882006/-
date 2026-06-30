"use client";
import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Dialog({
  open, onClose, title, children, className,
}: { open: boolean; onClose: () => void; title?: string; children: ReactNode; className?: string }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm animate-fade-up" onClick={onClose} />
      <div className={cn("relative z-10 w-full max-w-lg rounded-xl2 bg-white dark:bg-navy-850 shadow-card p-6 animate-fade-up", className)}>
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="text-lg font-bold text-navy-900 dark:text-white">{title}</h3>}
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-navy-100 dark:hover:bg-navy-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
