export default function SecondaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 border border-signal/45 bg-signal/10 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-signal transition hover:bg-signal/20 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
