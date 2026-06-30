"use client";
import { useState, useRef } from "react";
import { UploadCloud, FileVideo, FileText, FileImage, File as FileIcon, X } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { uploadFile, materialTypeFromFile } from "@/lib/storage";
import { addMaterial } from "@/lib/firestore";
import toast from "react-hot-toast";

const ICONS = { video: FileVideo, pdf: FileText, doc: FileIcon, image: FileImage };

export function FileUploader({ lessonId, onUploaded }: { lessonId: string; onUploaded?: () => void }) {
  const [progress, setProgress] = useState<number | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setFileName(file.name);
    setProgress(0);
    const type = materialTypeFromFile(file);
    const path = `lessons/${lessonId}/${Date.now()}_${file.name}`;
    try {
      const { url } = await uploadFile(path, file, setProgress);
      await addMaterial({ lessonId, type, name: file.name, url, storagePath: path });
      toast.success("تم رفع الملف بنجاح");
      onUploaded?.();
    } catch (e) {
      toast.error("فشل رفع الملف");
    } finally {
      setProgress(null);
      setFileName("");
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-navy-200 dark:border-navy-600 rounded-xl2 p-8 cursor-pointer hover:border-gold-400 hover:bg-gold-50/30 dark:hover:bg-navy-800 transition">
        <UploadCloud className="w-8 h-8 text-navy-400" />
        <p className="text-sm font-semibold text-navy-600 dark:text-navy-200">اضغط لرفع فيديو، PDF، Word أو صورة</p>
        <p className="text-xs text-navy-400">الحد الأقصى يعتمد على إعدادات Firebase Storage</p>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".mp4,.webm,.mov,.pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </label>
      {progress !== null && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1.5 text-navy-500">
            <span>{fileName}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>
      )}
    </div>
  );
}

export function MaterialIcon({ type }: { type: keyof typeof ICONS }) {
  const Icon = ICONS[type] || FileIcon;
  return <Icon className="w-5 h-5" />;
}
