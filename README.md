# النبيل للرياضيات — منصة تعليمية (Elnabil for Mathematics)

A production-ready Next.js 14 + TypeScript + Tailwind + Firebase educational platform with
three roles (Admin / Teacher / Student), grade-locked content, file uploads, and an MCQ quiz
engine with automatic grading.

## 1. Install dependencies

```bash
cd elnabil-platform
npm install
```

## 2. Create your Firebase project (step-by-step)

You said you don't have Firebase set up yet — here's exactly what to do:

1. Go to **https://console.firebase.google.com** and click **"Add project"**. Name it
   (e.g. `elnabil-platform`), disable Google Analytics if you don't need it, and create it.
2. **Enable Authentication**: in the left sidebar go to *Build → Authentication → Get started*,
   click the **Email/Password** provider under "Sign-in method" and enable it.
3. **Enable Firestore**: *Build → Firestore Database → Create database*. Choose **Production
   mode** and pick a region close to your users.
4. **Enable Storage**: *Build → Storage → Get started*. Keep the default bucket, production mode.
5. **Register a Web App**: in *Project settings* (gear icon, top left) → scroll to "Your apps" →
   click the **`</>`** (web) icon → register the app (no Firebase Hosting needed) → copy the
   `firebaseConfig` object it gives you.
6. Copy `.env.local.example` to `.env.local` and paste in the values:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 3. Deploy security rules

This repo includes `firestore.rules` and `storage.rules` that enforce the role-based access
described below (students can only read content; only teachers/admin can write; students can
only read/create their own quiz attempts).

Easiest way — paste them by hand:
- Firestore: *Firestore Database → Rules* tab → paste the contents of `firestore.rules` → Publish.
- Storage: *Storage → Rules* tab → paste the contents of `storage.rules` → Publish.

(Optional, if you use the Firebase CLI: `firebase deploy --only firestore:rules,storage:rules`.)

## 4. Create your first Teacher and Admin accounts

Student registration is self-serve from the app (`/register`). Teacher and Admin accounts are
**not** self-serve (by design, for security) — create them like this:

1. *Authentication → Users → Add user* — enter an email + password for your teacher.
2. Copy the generated **User UID**.
3. *Firestore Database → Start collection* (if `users` doesn't exist yet) → collection ID `users`
   → Document ID = the UID you copied → add these fields:
   - `uid` (string) = the same UID
   - `email` (string)
   - `fullName` (string)
   - `role` (string) = `teacher` (or `admin`)
   - `createdAt` (number) = e.g. `1735689600000` (any timestamp in ms)
4. Save. That account can now sign in at `/login` (teacher) and see the teacher dashboard.
   Admins use the same `/login` page — `ProtectedRoute` lets `admin` into both teacher and
   admin areas; visit `/dashboard/admin` directly.

## 5. Run it

```bash
npm run dev
```

Open http://localhost:3000.

## 6. Deploy

This is a standard Next.js app — deploy to **Vercel** (recommended, zero-config: import the repo,
add the same `NEXT_PUBLIC_FIREBASE_*` env vars in the Vercel dashboard, deploy) or any Node
hosting that supports Next.js.

---

## Project structure

```
src/
  app/
    page.tsx                  Landing page (navy/gold hero, grade cards)
    login/                    Teacher login
    student-login/            Student login
    register/                 Student registration (name, phone, parent phone, email, grade)
    dashboard/
      teacher/                Stats, lessons CRUD, quiz creator, student roster
      student/                Grade-locked lessons, materials, quizzes, results
      admin/                  Teachers, students, grades overview, platform stats
  components/
    ui/                       Reusable primitives (button, card, input, dialog, tabs...)
    layout/                   Sidebar, mobile nav, header, theme toggle
    shared/                   ProtectedRoute, StatCard, LessonCard, FileUploader
    quiz/                     QuizCreator (teacher), QuizTaker (student, auto-graded)
  lib/
    firebase.ts                Firebase init
    firestore.ts                All Firestore reads/writes, one place per collection
    storage.ts                  File upload/delete helpers
    types.ts                    Shared TypeScript types + GRADES list
  context/
    AuthContext.tsx             Auth state, sign-in/out, registration
firestore.rules                 Firestore security rules
storage.rules                   Storage security rules
```

## Role-based access (how it's enforced)

- **Client-side**: `ProtectedRoute` redirects unauthenticated users to `/login`, and redirects
  users whose `role` isn't in the page's `allow` list (e.g. students can't open `/dashboard/teacher`).
- **Server-side (the part that actually matters for security)**: `firestore.rules` and
  `storage.rules` enforce the same rules at the database level — a student's Firestore queries for
  lessons outside their grade simply return nothing useful and any write attempt is rejected
  regardless of what the client UI allows.
- Students query lessons/quizzes with `where('grade', '==', studentGrade)`, so they only ever see
  their own grade's content end-to-end.

## Notes / what's intentionally simple

- Quizzes are multiple-choice only, auto-graded client-side against `correctIndex`, then the
  attempt + score is written to Firestore (`attempts` collection) for the teacher to see.
- The admin panel covers the requested viewing/management list (teachers, students, grades,
  platform stats). "Delete inappropriate content" is the same delete action exposed for
  lessons/materials/quizzes — wire an admin-only button to `deleteLesson` / `deleteMaterial` /
  `deleteQuiz` from `src/lib/firestore.ts` if you want it on the admin pages too (they're already
  exported and ready to use).
- Dark/light mode is a simple `class` toggle stored in `localStorage` (no flash-of-wrong-theme
  guarding beyond `suppressHydrationWarning`).
- No file size limit is enforced client-side — set one in Storage Rules if you need it
  (e.g. `request.resource.size < 200 * 1024 * 1024`).
