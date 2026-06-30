"use client";
import Link from "next/link";
import { ChevronLeft, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Lesson } from "@/lib/types";

export function LessonCard({
  lesson, href, materialsCount,
}: { lesson: Lesson; href: string; materialsCount?: number }) {
  return (
    <Link href={href} className="group block">
      <div className="rounded-xl2 overflow-hidden border border-navy-100 dark:border-navy-700 bg-white dark:bg-navy-850 shadow-card hover:-translate-y-1 transition-all duration-300">
        <div className="h-24 bg-navy-gradient relative flex items-end p-4">
          <Badge className="absolute top-3 left-3">{lesson.order}</Badge>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-navy-900 dark:text-white text-lg">{lesson.title}</h3>
            <ChevronLeft className="w-5 h-5 text-navy-300 group-hover:-translate-x-1 transition" />
          </div>
          <p className="text-sm text-navy-400 line-clamp-2 mb-3">{lesson.description}</p>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 bg-gold-50 w-fit px-3 py-1.5 rounded-lg">
            <FileText className="w-3.5 h-3.5" />
            {materialsCount ?? 0} ملف
          </div>
        </div>
      </div>
    </Link>
  );
}
