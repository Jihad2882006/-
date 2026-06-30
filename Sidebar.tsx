"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SidebarItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export function Sidebar({
  items, title, subtitle,
}: { items: SidebarItem[]; title: string; subtitle: string }) {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex flex-col w-72 shrink-0 bg-navy-gradient text-white min-h-screen sticky top-0 p-6">
      <div className="mb-10">
        <h2 className="text-xl font-extrabold text-gradient-gold">{title}</h2>
        <p className="text-xs text-navy-300 mt-1">{subtitle}</p>
      </div>
      <nav className="flex flex-col gap-1.5">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition",
                active ? "bg-gold-gradient text-navy-900" : "text-navy-200 hover:bg-white/10"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
