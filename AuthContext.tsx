"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getUserProfile, createUserProfile } from "@/lib/firestore";
import type { StudentProfile, TeacherProfile, GradeId } from "@/lib/types";

type Profile = StudentProfile | TeacherProfile | null;

interface AuthContextValue {
  user: User | null;
  profile: Profile;
  loading: boolean;
  signInTeacher: (email: string, password: string) => Promise<void>;
  signInStudent: (email: string, password: string) => Promise<void>;
  registerStudent: (data: {
    fullName: string;
    email: string;
    password: string;
    phone: string;
    parentPhone: string;
    grade: GradeId;
  }) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const p = await getUserProfile(u.uid);
        setProfile(p as Profile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  async function signInTeacher(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function signInStudent(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function registerStudent(data: {
    fullName: string;
    email: string;
    password: string;
    phone: string;
    parentPhone: string;
    grade: GradeId;
  }) {
    const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
    await createUserProfile(cred.user.uid, {
      email: data.email,
      fullName: data.fullName,
      role: "student",
      phone: data.phone,
      parentPhone: data.parentPhone,
      grade: data.grade,
    });
  }

  async function signOut() {
    await firebaseSignOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{ user, profile, loading, signInTeacher, signInStudent, registerStudent, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
