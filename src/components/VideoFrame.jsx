import { Play } from "lucide-react";

export default function VideoFrame({ label = "Placeholder video feed", children, intensity = "medium" }) {
  const opacity = intensity === "high" ? "opacity-80" : "opacity-55";

  return (
    <div className="smoke-vignette relative min-h-[420px] overflow-hidden border border-white/12 bg-black shadow-hud">
      <div className={`absolute inset-0 ${opacity} bg-[radial-gradient(circle_at_52%_35%,rgba(255,122,38,0.44),transparent_26%),linear-gradient(135deg,rgba(66,19,9,0.86),rgba(8,12,16,0.92)_50%,rgba(18,33,38,0.72))]`} />
      <div className="hud-grid absolute inset-0 opacity-30" />
      <div className="absolute left-4 top-4 border border-signal/50 bg-black/55 px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-signal">
        Sim Video
      </div>
      <div className="relative z-10 flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm">
          <Play className="h-9 w-9 fill-white" />
        </div>
        <h2 className="max-w-2xl text-2xl font-bold uppercase tracking-wide text-white">{label}</h2>
        {children ? <div className="mt-5 max-w-2xl text-sm leading-6 text-white/70">{children}</div> : null}
      </div>
    </div>
  );
}
