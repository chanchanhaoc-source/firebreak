import { Info } from "lucide-react";

export default function EvaluationRow({ row, onTips }) {
  const percent = Math.max(0, Math.min(100, Math.round((row.value / row.max) * 100)));

  return (
    <div className="border border-white/12 bg-white/[0.045] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">{row.label}</h3>
          <p className="mt-1 text-sm leading-6 text-white/58">{row.detail}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-signal">{row.value}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/45">of {row.max}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => onTips(row)}
          className="inline-flex items-center gap-2 border border-signal/45 bg-signal/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-signal transition hover:bg-signal/20"
        >
          <Info className="h-4 w-4" />
          Tips
        </button>
      </div>
      <div className="mt-4 h-2 border border-white/10 bg-black/40">
        <div className="h-full bg-gradient-to-r from-ember to-signal" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
