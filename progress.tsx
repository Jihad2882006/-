import { cn } from "@/lib/utils";

export function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("w-full h-2 rounded-full bg-navy-100 dark:bg-navy-700 overflow-hidden", className)}>
      <div
        className="h-full bg-gold-gradient transition-all duration-300"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
