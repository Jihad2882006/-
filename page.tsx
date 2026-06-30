"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { GRADES, type GradeId } from "@/lib/types";
import toast from "react-hot-toast";

function RegisterForm() {
  const { registerStudent } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const presetGrade = (params.get("grade") as GradeId) || GRADES[0].id;

  const [form, setForm] = useState({
    fullName: "", email: "", password: "", phone: "", parentPhone: "", grade: presetGrade,
  });
  const [loading, setLoading] = useState(false);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }
    setLoading(true);
    try {
      await registerStudent(form as any);
      toast.success("تم إنشاء الحساب بنجاح");
      router.push("/dashboard/student");
    } catch {
      toast.error("تعذر إنشاء الحساب، تحقق من البيانات");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-gradient p-5 py-10">
      <Card className="w-full max-w-lg p-2">
        <CardContent>
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-gold-gradient mx-auto flex items-center justify-center mb-3">
              <UserPlus className="w-6 h-6 text-navy-900" />
            </div>
            <h1 className="text-xl font-extrabold text-navy-900 dark:text-white">تسجيل حساب طالب</h1>
            <p className="text-sm text-navy-400 mt-1">انضم لمنصة النبيل للرياضيات</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>الاسم الكامل</Label>
              <Input required value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>رقم هاتفك</Label>
                <Input required value={form.phone} onChange={(e) => set("phone", e.target.value)} dir="ltr" />
              </div>
              <div>
                <Label>رقم هاتف ولي الأمر</Label>
                <Input required value={form.parentPhone} onChange={(e) => set("parentPhone", e.target.value)} dir="ltr" />
              </div>
            </div>
            <div>
              <Label>البريد الإلكتروني</Label>
              <Input type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} dir="ltr" />
            </div>
            <div>
              <Label>كلمة المرور</Label>
              <Input type="password" required value={form.password} onChange={(e) => set("password", e.target.value)} dir="ltr" />
            </div>
            <div>
              <Label>الصف الدراسي</Label>
              <Select value={form.grade} onChange={(e) => set("grade", e.target.value as GradeId)}>
                {GRADES.map((g) => (
                  <option key={g.id} value={g.id}>{g.label} ({g.level})</option>
                ))}
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "جارٍ الإنشاء..." : "إنشاء الحساب"}
            </Button>
          </form>
          <p className="text-center text-sm text-navy-400 mt-5">
            لديك حساب بالفعل؟ <Link href="/student-login" className="text-gold-600 font-semibold">سجّل الدخول</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}
