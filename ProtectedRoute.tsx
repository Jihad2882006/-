"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LoadingSpinner } from "./LoadingSpinner";
import type { UserRole } from "@/lib/types";

export function ProtectedRoute({
  children, allow,
}: { children: React.ReactNode; allow: UserRole[] }) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user || !profile) {
      router.replace("/login");
      return;
    }
    if (!allow.includes(profile.role)) {
      router.replace("/");
    }
  }, [loading, user, profile, allow, router]);

  if (loading || !profile || !allow.includes(profile.role)) {
    return <LoadingSpinner label="جارٍ التحقق من الصلاحيات..." />;
  }

  return <>{children}</>;
}
