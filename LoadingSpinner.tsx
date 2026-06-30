export function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20">
      <div className="w-10 h-10 border-4 border-navy-100 border-t-gold-500 rounded-full animate-spin" />
      {label && <p className="text-navy-400 text-sm">{label}</p>}
    </div>
  );
}
