"use client";
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs, defaultTab,
}: { tabs: { id: string; label: string; content: ReactNode }[]; defaultTab?: string }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);
  return (
    <div>
      <div className="flex gap-2 border-b border-navy-100 dark:border-navy-700 mb-5 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={cn(
              "px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition",
              active === t.id
                ? "border-gold-500 text-navy-900 dark:text-white"
                : "border-transparent text-navy-400 hover:text-navy-700 dark:hover:text-navy-200"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.find((t) => t.id === active)?.content}
    </div>
  );
}
