// Firestore data-access helpers. Centralizing queries here keeps components clean
// and makes the security model easier to reason about (see /firestore.rules).
import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, setDoc, serverTimestamp, Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type {
  Lesson, LessonMaterial, Quiz, QuizAttempt, StudentProfile, TeacherProfile, GradeId,
} from "./types";

// ---------- Users ----------
export async function createUserProfile(
  uid: string,
  data: Omit<StudentProfile, "uid" | "createdAt"> | Omit<TeacherProfile, "uid" | "createdAt">
) {
  await setDoc(doc(db, "users", uid), { ...data, uid, createdAt: Date.now() });
}

export async function getUserProfile(uid: string) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? (snap.data() as StudentProfile | TeacherProfile) : null;
}

export async function getAllStudents() {
  const q = query(collection(db, "users"), where("role", "==", "student"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as StudentProfile);
}

export async function getAllTeachers() {
  const q = query(collection(db, "users"), where("role", "==", "teacher"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as TeacherProfile);
}

// ---------- Lessons ----------
export async function createLesson(lesson: Omit<Lesson, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "lessons"), { ...lesson, createdAt: Date.now() });
  return ref.id;
}

export async function getLessonsByGrade(grade: GradeId) {
  const q = query(collection(db, "lessons"), where("grade", "==", grade), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Lesson[];
}

export async function getAllLessons() {
  const snap = await getDocs(query(collection(db, "lessons"), orderBy("createdAt", "desc")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Lesson[];
}

export async function getLesson(id: string) {
  const snap = await getDoc(doc(db, "lessons", id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Lesson) : null;
}

export async function updateLesson(id: string, data: Partial<Lesson>) {
  await updateDoc(doc(db, "lessons", id), data);
}

export async function deleteLesson(id: string) {
  await deleteDoc(doc(db, "lessons", id));
}

// ---------- Materials ----------
export async function addMaterial(material: Omit<LessonMaterial, "id" | "uploadedAt">) {
  const ref = await addDoc(collection(db, "materials"), { ...material, uploadedAt: Date.now() });
  return ref.id;
}

export async function getMaterialsByLesson(lessonId: string) {
  const q = query(collection(db, "materials"), where("lessonId", "==", lessonId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as LessonMaterial[];
}

export async function deleteMaterial(id: string) {
  await deleteDoc(doc(db, "materials", id));
}

// ---------- Quizzes ----------
export async function createQuiz(quiz: Omit<Quiz, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "quizzes"), { ...quiz, createdAt: Date.now() });
  return ref.id;
}

export async function getQuizzesByGrade(grade: GradeId) {
  const q = query(collection(db, "quizzes"), where("grade", "==", grade));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Quiz[];
}

export async function getAllQuizzes() {
  const snap = await getDocs(collection(db, "quizzes"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Quiz[];
}

export async function getQuiz(id: string) {
  const snap = await getDoc(doc(db, "quizzes", id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Quiz) : null;
}

export async function deleteQuiz(id: string) {
  await deleteDoc(doc(db, "quizzes", id));
}

// ---------- Quiz Attempts ----------
export async function submitQuizAttempt(attempt: Omit<QuizAttempt, "id" | "submittedAt">) {
  const ref = await addDoc(collection(db, "attempts"), { ...attempt, submittedAt: Date.now() });
  return ref.id;
}

export async function getAttemptsByStudent(studentId: string) {
  const q = query(collection(db, "attempts"), where("studentId", "==", studentId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as QuizAttempt[];
}

export async function getAttemptsByQuiz(quizId: string) {
  const q = query(collection(db, "attempts"), where("quizId", "==", quizId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as QuizAttempt[];
}
