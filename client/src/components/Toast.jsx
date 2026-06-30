import { useToast } from "../context/ToastContext";

const VARIANT_STYLES = {
  info: "border-ink-border bg-ink-800 text-mist-100",
  success: "border-accent-dim/40 bg-ink-800 text-mist-100",
  error: "border-danger/40 bg-ink-800 text-mist-100",
};

const VARIANT_DOT = {
  info: "bg-accent",
  success: "bg-emerald-400",
  error: "bg-danger",
};

export default function Toast() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-6 right-6 z-50 flex w-full max-w-sm flex-col gap-2"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-soft animate-fadeInUp ${VARIANT_STYLES[toast.variant]}`}
        >
          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${VARIANT_DOT[toast.variant]}`} />
          <p className="flex-1 text-sm leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="text-mist-400 transition-colors hover:text-mist-100"
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
