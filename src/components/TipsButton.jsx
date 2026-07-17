import { Info } from "lucide-react";

export default function TipsButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center border border-signal/55 bg-black/70 text-signal shadow-hud backdrop-blur transition hover:bg-signal/15"
      aria-label="Open simulation tips"
      title="Tips"
    >
      <Info className="h-5 w-5" />
    </button>
  );
}
