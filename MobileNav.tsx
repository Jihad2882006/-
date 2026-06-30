"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { SidebarItem } from "./Sidebar";

export function MobileNav({ items, title }: { items: SidebarItem[]; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(true)} className="p-2 rounded-lg border border-navy-200 dark:border-navy-600">
        <Menu className="w-5 h-5" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-navy-950/60" onClick={() => setOpen(false)} />
          <div className="relative z-10 w-72 bg-navy-gradient text-white p-6 h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-extrabold text-gradient-gold">{title}</h2>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex flex-col gap-1.5">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-navy-200 hover:bg-white/10"
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
