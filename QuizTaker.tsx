"use client";
import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { submitQuizAttempt } from "@/lib/firestore";
import type { Quiz } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export function QuizTaker({ quiz }: { quiz: Quiz }) {
  const { user } = useAuth();
  const [answers, setAnswers] = useState<number[]>(Array(quiz.questions.length).fill(-1));
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    if (answers.includes(-1)) {
      toast.error("أجب عن جميع الأسئلة أولاً");
      return;
    }
    const correct = quiz.questions.reduce((acc, q, i) => acc + (q.correctIndex === answers[i] ? 1 : 0), 0);
    setScore(correct);
    setSubmitted(true);
    setSaving(true);
    try {
      if (user) {
        await submitQuizAttempt({
          quizId: quiz.id,
          studentId: user.uid,
          score: correct,
          total: quiz.questions.length,
          answers,
        });
      }
    } finally {
      setSaving(false);
    }
  }

  if (submitted) {
    const pct = Math.round((score / quiz.questions.length) * 100);
    return (
      <Card className="text-center p-10">
        <div className="w-20 h-20 rounded-full bg-gold-gradient mx-auto flex items-center justify-center text-3xl font-extrabold text-navy-900 mb-4">
          {pct}%
        </div>
        <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-1">
          نتيجتك: {score} من {quiz.questions.length}
        </h3>
        <p className="text-navy-400">{pct >= 60 ? "أحسنت! نتيجة جيدة 👏" : "حاول مرة أخرى لتحسين نتيجتك"}</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {quiz.questions.map((q, qi) => (
        <Card key={q.id}>
          <CardContent className="space-y-3">
            <p className="font-bold text-navy-900 dark:text-white">{qi + 1}. {q.question}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {q.options.map((opt, oi) => (
                <label
                  key={oi}
                  className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition ${
                    answers[qi] === oi ? "border-gold-400 bg-gold-50 dark:bg-gold-900/10" : "border-navy-200 dark:border-navy-600"
                  }`}
                >
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    checked={answers[qi] === oi}
                    onChange={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                  />
                  <span className="text-sm text-navy-700 dark:text-navy-100">{opt}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      <Button onClick={handleSubmit} disabled={saving} size="lg" className="w-full">
        {saving ? "جارٍ التسليم..." : "تسليم الاختبار"}
      </Button>
    </div>
  );
}
