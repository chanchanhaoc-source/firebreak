import { Navigation } from "lucide-react";
import StatBar from "./StatBar.jsx";

export default function RouteCard({ route, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(route)}
      className={`overflow-hidden border text-left transition ${
        selected ? "border-signal bg-signal/12 shadow-hud" : "border-white/12 bg-white/[0.055] hover:border-orange-300/45"
      }`}
    >
      <div className="relative h-36 bg-black">
        <img src={route.image} alt="" className="h-full w-full object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-signal">
          <Navigation className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">{route.eta}</span>
        </div>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">{route.status}</p>
          <h3 className="mt-1 text-lg font-bold uppercase text-white">{route.name}</h3>
          <p className="mt-2 text-sm leading-6 text-white/68">{route.description}</p>
        </div>
        <StatBar label="Exposure" value={route.risk} tone="alarm" />
        <StatBar label="Information Clarity" value={route.clarity} />
      </div>
    </button>
  );
}
