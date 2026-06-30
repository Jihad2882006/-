export type UserRole = "admin" | "teacher" | "student";

export interface AppUser {
  uid: string;
  email: string;
  role: UserRole;
  fullName: string;
  createdAt: number;
}

export interface StudentProfile extends AppUser {
  role: "student";
  phone: string;
  parentPhone: string;
  grade: GradeId;
}

export interface TeacherProfile extends AppUser {
  role: "teacher";
}

// Grade / class identifiers used across the platform
export type GradeId =
  | "prep1" | "prep2" | "prep3"   // المتوسط: الأولى/الثانية/الثالثة إعدادي
  | "sec1" | "sec2" | "sec3";     // الثانوي: الأولى/الثانية/الثالثة ثانوي

export const GRADES: { id: GradeId; label: string; level: "متوسط" | "ثانوي" }[] = [
  { id: "prep1", label: "الأولى إعدادي", level: "متوسط" },
  { id: "prep2", label: "الثانية إعدادي", level: "متوسط" },
  { id: "prep3", label: "الثالثة إعدادي", level: "متوسط" },
  { id: "sec1", label: "الأولى ثانوي", level: "ثانوي" },
  { id: "sec2", label: "الثانية ثانوي", level: "ثانوي" },
  { id: "sec3", label: "الثالثة ثانوي", level: "ثانوي" },
];

export interface Lesson {
  id: string;
  title: string;
  description: string;
  grade: GradeId;
  order: number;
  createdBy: string;
  createdAt: number;
}

export type MaterialType = "video" | "pdf" | "doc" | "image";

export interface LessonMaterial {
  id: string;
  lessonId: string;
  type: MaterialType;
  name: string;
  url: string;
  storagePath: string;
  uploadedAt: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  grade: GradeId;
  questions: QuizQuestion[];
  createdAt: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  score: number;
  total: number;
  answers: number[];
  submittedAt: number;
}
