"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { createQuiz } from "@/lib/firestore";
import { GRADES, type GradeId, type QuizQuestion } from "@/lib/types";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

function emptyQuestion(): QuizQuestion {
  return { id: crypto.randomUUID(), question: "", options: ["", "", "", ""], correctIndex: 0 };
}

export function QuizCreator({ lessonId, lessonGrade }: { lessonId: string; lessonGrade?: GradeId }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [grade, setGrade] = useState<GradeId>(lessonGrade || GRADES[0].id);
  const [questions, setQuestions] = useState<QuizQuestion[]>([emptyQuestion()]);
  const [saving, setSaving] = useState(false);

  function updateQuestion(id: string, patch: Partial<QuizQuestion>) {
    setQuestions((qs) => qs.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  function updateOption(qid: string, idx: number, value: string) {
    setQuestions((qs) =>
      qs.map((q) => (q.id === qid ? { ...q, options: q.options.map((o, i) => (i === idx ? value : o)) } : q))
    );
  }

  async function handleSave() {
    if (!title.trim() || questions.some((q) => !q.question.trim() || q.options.some((o) => !o.trim()))) {
      toast.error("أكمل عنوان الاختبار وكل الأسئلة والخيارات أولاً");
      return;
    }
    setSaving(true);
    try {
      await createQuiz({ lessonId, title, grade, questions });
      toast.success("تم إنشاء الاختبار بنجاح");
      router.push("/dashboard/teacher/quizzes");
    } catch {
      toast.error("حدث خطأ أثناء حفظ الاختبار");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-4">
          <div>
            <Label>عنوان الاختبار</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثال: اختبار الدرس الأول" />
          </div>
          <div>
            <Label>الصف الدراسي</Label>
            <Select value={grade} onChange={(e) => setGrade(e.target.value as GradeId)}>
              {GRADES.map((g) => (
                <option key={g.id} value={g.id}>{g.label} ({g.level})</option>
              ))}
            </Select>
          </div>
        </CardContent>
      </Card>

      {questions.map((q, qi) => (
        <Card key={q.id}>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="!mb-0">السؤال {qi + 1}</Label>
              {questions.length > 1 && (
                <button onClick={() => setQuestions((qs) => qs.filter((x) => x.id !== q.id))} className="text-red-500 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <Input value={q.question} onChange={(e) => updateQuestion(q.id, { question: e.target.value })} placeholder="نص السؤال" />
            <div className="grid sm:grid-cols-2 gap-3">
              {q.options.map((opt, oi) => (
                <label
                  key={oi}
                  className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition ${
                    q.correctIndex === oi
                      ? "border-gold-400 bg-gold-50 dark:bg-gold-900/10"
                      : "border-navy-200 dark:border-navy-600"
                  }`}
                >
                  <input
                    type="radio"
                    name={`correct-${q.id}`}
                    checked={q.correctIndex === oi}
                    onChange={() => updateQuestion(q.id, { correctIndex: oi })}
                  />
                  <Input
                    value={opt}
                    onChange={(e) => updateOption(q.id, oi, e.target.value)}
                    placeholder={`الخيار ${oi + 1}`}
                    className="border-0 h-auto p-0 focus:ring-0"
                  />
                </label>
              ))}
            </div>
            <p className="text-xs text-navy-400">حدد الدائرة بجانب الإجابة الصحيحة</p>
          </CardContent>
        </Card>
      ))}

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => setQuestions((qs) => [...qs, emptyQuestion()])}>
          <Plus className="w-4 h-4" /> إضافة سؤال
        </Button>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "جارٍ الحفظ..." : "حفظ الاختبار"}
        </Button>
      </div>
    </div>
  );
}
