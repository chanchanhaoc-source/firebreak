import { ChevronRight } from "lucide-react";

export default function PrimaryButton({ children, className = "", icon: Icon = ChevronRight, ...props }) {
  return (
    <button
      className={`group inline-flex items-center justify-center gap-2 border border-orange-300/40 bg-gradient-to-r from-alarm to-ember px-5 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-ember transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    >
      <span>{children}</span>
      {Icon ? <Icon className="h-4 w-4 transition group-hover:translate-x-0.5" /> : null}
    </button>
  );
}
