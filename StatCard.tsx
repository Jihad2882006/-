import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export function StatCard({
  icon: Icon, label, value, accent,
}: { icon: LucideIcon; label: string; value: number | string; accent?: string }) {
  return (
    <Card className="p-5 flex items-center gap-4 animate-fade-up">
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
        style={{ background: accent || "linear-gradient(135deg,#f0c14d,#dd9818)" }}
      >
        <Icon className="w-6 h-6 text-navy-900" />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-navy-900 dark:text-white leading-tight">{value}</p>
        <p className="text-xs text-navy-400 mt-0.5">{label}</p>
      </div>
    </Card>
  );
}
