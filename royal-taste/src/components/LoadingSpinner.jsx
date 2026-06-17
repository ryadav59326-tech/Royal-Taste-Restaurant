/**
 * LoadingSpinner – Full-screen loader shown on initial page load.
 */
export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-charcoal z-[9999] flex flex-col items-center justify-center">
      {/* Logo mark */}
      <div className="mb-8 text-center">
        <p className="font-display text-gold text-lg tracking-[0.4em] uppercase mb-1">Royal</p>
        <p className="font-body text-ivory/40 text-xs tracking-[0.6em] uppercase">Taste</p>
      </div>

      {/* Spinning ring */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold animate-spin" />
      </div>

      <p className="mt-6 font-body text-ivory/40 text-xs tracking-[0.3em] uppercase">
        Preparing your experience…
      </p>
    </div>
  );
}
