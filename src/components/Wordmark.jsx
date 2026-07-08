// CSS wordmark — adapts to light/dark backgrounds.
// The original PNG logo is white-on-transparent (only legible on dark),
// so we render the mark in type for crisp scaling + theme adaptation.

export default function Wordmark({ onDark = false, className = '', showSub = true }) {
  const noleColor = onDark ? 'text-nole-green' : 'text-ink-900';
  const subColor = onDark ? 'text-white/55' : 'text-ink-500';
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="NOLE Service GmbH — Startseite">
      <span className={`font-black leading-none tracking-tightest text-[1.5rem] ${noleColor}`}>
        NOLE
      </span>
      <span className="mt-0.5 h-[7px] w-[7px] bg-nole-green transition-transform duration-500 ease-premium group-hover:rotate-90" />
      {showSub && (
        <span className={`hidden sm:block text-[9.5px] font-semibold uppercase leading-[1.35] tracking-[0.24em] ${subColor}`}>
          Service
          <br />
          GmbH
        </span>
      )}
    </a>
  );
}
