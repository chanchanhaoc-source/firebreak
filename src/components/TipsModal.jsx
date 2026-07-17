import ModalDialog from "./ModalDialog.jsx";
import { tips } from "../data/tips.js";

export default function TipsModal({ onClose }) {
  return (
    <ModalDialog title="Field Tips" onClose={onClose}>
      <div className="grid gap-4 md:grid-cols-2">
        {tips.map((tip) => (
          <article key={tip.title} className="border border-white/12 bg-white/[0.045] p-4">
            <h3 className="text-sm font-bold uppercase tracking-wide text-signal">{tip.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/68">{tip.body}</p>
          </article>
        ))}
      </div>
    </ModalDialog>
  );
}
