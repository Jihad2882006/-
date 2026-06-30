"use client";
import { LogOut } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { MobileNav } from "./MobileNav";
import type { SidebarItem } from "./Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { initials } from "@/lib/utils";

export function DashboardHeader({
  items, sidebarTitle, pageTitle,
}: { items: SidebarItem[]; sidebarTitle: string; pageTitle: string }) {
  const { profile, signOut } = useAuth();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.push("/");
  }

  return (
    <header className="flex items-center justify-between gap-4 px-5 lg:px-8 h-20 border-b border-navy-100 dark:border-navy-700 bg-white/80 dark:bg-navy-900/80 backdrop-blur sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <MobileNav items={items} title={sidebarTitle} />
        <h1 className="text-lg lg:text-xl font-extrabold text-navy-900 dark:text-white">{pageTitle}</h1>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        {profile && (
          <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-navy-100 dark:border-navy-700">
            <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center text-navy-900 font-bold text-sm">
              {initials(profile.fullName)}
            </div>
            <div className="text-sm">
              <p className="font-semibold text-navy-900 dark:text-white leading-tight">{profile.fullName}</p>
              <p className="text-navy-400 text-xs leading-tight">{profile.role === "teacher" ? "أستاذ" : profile.role === "admin" ? "مدير" : "طالب"}</p>
            </div>
          </div>
        )}
        <button onClick={handleSignOut} className="p-2.5 rounded-xl border border-navy-200 dark:border-navy-600 hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
