export default function StatBar({ label, value, tone = "signal" }) {
  const color = tone === "ember" ? "bg-ember" : tone === "alarm" ? "bg-alarm" : "bg-signal";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 border border-white/10 bg-white/5">
        <div className={`h-full ${color} shadow-[0_0_14px_currentColor]`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
