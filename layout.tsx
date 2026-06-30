"use client";
import { LayoutDashboard, ClipboardCheck } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ProtectedRoute } from "@/components/shared/ProtectedRoute";

const items = [
  { href: "/dashboard/student", label: "دروسي", icon: LayoutDashboard },
  { href: "/dashboard/student/results", label: "نتائجي", icon: ClipboardCheck },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allow={["student"]}>
      <div className="flex">
        <Sidebar items={items} title="لوحة الطالب" subtitle="النبيل للرياضيات" />
        <div className="flex-1 min-w-0">
          <DashboardHeader items={items} sidebarTitle="لوحة الطالب" pageTitle="دروسي" />
          <main className="p-5 lg:p-8 max-w-7xl mx-auto">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
