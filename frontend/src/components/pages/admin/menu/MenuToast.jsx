import { FiCheckCircle } from "react-icons/fi";

export default function MenuToast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-lg shadow-emerald-500/10 transition-all animate-in fade-in slide-in-from-top-2">
      <FiCheckCircle className="size-4 text-emerald-600 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
