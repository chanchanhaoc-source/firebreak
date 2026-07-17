import { Check, Package } from "lucide-react";

export default function SelectableItemCard({ item, selected, disabled, onToggle }) {
  return (
    <button
      onClick={() => onToggle(item)}
      disabled={disabled && !selected}
      className={`group flex min-h-[188px] flex-col border p-4 text-left transition ${
        selected
          ? "border-signal bg-signal/12 shadow-[0_0_24px_rgba(22,229,255,0.18)]"
          : "border-white/12 bg-white/[0.055] hover:border-orange-300/45 hover:bg-orange-500/10"
      } disabled:cursor-not-allowed disabled:opacity-40`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center border border-white/15 bg-black/35 text-signal">
          <Package className="h-6 w-6" />
        </div>
        <div className={`flex h-7 w-7 items-center justify-center border ${selected ? "border-signal bg-signal text-black" : "border-white/20"}`}>
          {selected ? <Check className="h-4 w-4" /> : null}
        </div>
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">{item.category}</p>
      <h3 className="mt-1 text-base font-bold uppercase text-white">{item.name}</h3>
      <p className="mt-3 text-sm leading-6 text-white/68">{item.description}</p>
      <p className="mt-auto pt-4 text-xs uppercase tracking-[0.18em] text-white/45">Retrieval {item.timeCost} min</p>
    </button>
  );
}
