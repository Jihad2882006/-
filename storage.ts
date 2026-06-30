// Firebase Storage helpers for uploading lesson materials (video/pdf/doc/image).
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./firebase";

export function uploadFile(
  path: string,
  file: File,
  onProgress?: (pct: number) => void
): Promise<{ url: string; path: string }> {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const task = uploadBytesResumable(storageRef, file);
    task.on(
      "state_changed",
      (snap) => {
        const pct = (snap.bytesTransferred / snap.totalBytes) * 100;
        onProgress?.(pct);
      },
      (err) => reject(err),
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        resolve({ url, path });
      }
    );
  });
}

export async function deleteFile(path: string) {
  await deleteObject(ref(storage, path));
}

export function materialTypeFromFile(file: File): "video" | "pdf" | "doc" | "image" {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  if (["mp4", "webm", "mov", "avi"].includes(ext)) return "video";
  if (ext === "pdf") return "pdf";
  if (["doc", "docx"].includes(ext)) return "doc";
  return "image";
}
