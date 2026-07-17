export default function HUDPanel({ eyebrow, title, children, className = "" }) {
  return (
    <section className={`border border-white/12 bg-black/45 p-5 shadow-hud backdrop-blur-md ${className}`}>
      {eyebrow ? <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-signal">{eyebrow}</p> : null}
      {title ? <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-white">{title}</h2> : null}
      {children}
    </section>
  );
}
