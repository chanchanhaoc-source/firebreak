import { X } from "lucide-react";

export default function ModalDialog({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/76 p-5 backdrop-blur-sm">
      <div className="w-full max-w-2xl border border-signal/45 bg-[#071014]/95 p-6 shadow-hud">
        <div className="mb-5 flex items-start justify-between gap-5">
          <h2 className="text-xl font-bold uppercase tracking-wide text-white">{title}</h2>
          <button onClick={onClose} className="border border-white/15 p-2 text-white/70 transition hover:border-signal hover:text-signal" aria-label="Close tips">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
