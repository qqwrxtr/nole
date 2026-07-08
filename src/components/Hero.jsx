import Icon from './Icon';
import Button from './Button';

const TRUST = [
  { icon: 'clock', big: '24/7', label: 'Erreichbarkeit' },
  { icon: 'shield', big: '5', label: 'Zertifizierungen' },
  { icon: 'zap', big: '20+', label: 'Jahre Erfahrung' },
  { icon: 'map-pin', big: '3', label: 'Standorte' },
];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-paper">
      {/* Full-bleed photography */}
      <div className="absolute inset-0">
        <img
          src="/assets/hero-heatpump.jpg"
          alt="Von NOLE installierte Wärmepumpe an einem modernen Wohnhaus"
          className="kenburns h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 scrim-hero" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-container flex-col justify-center px-5 pb-44 pt-32 sm:px-6 lg:pb-52 xl:px-10">
        <div className="max-w-2xl">
          <div className="rise flex items-center gap-3">
            <span className="h-px w-9 bg-nole-deep" />
            <span className="text-[12px] font-medium uppercase tracking-[0.24em] text-nole-deep">
              Fachbetrieb für Gebäudetechnik · Göppingen
            </span>
          </div>

          <h1 className="rise rise-d1 mt-7 text-[3rem] font-black leading-[0.98] tracking-tightest text-ink-900 sm:text-6xl lg:text-[5.2rem]">
            Moderne Gebäude&shy;technik.
            <br />
            <span className="text-ink-400">Aus einer Hand.</span>
          </h1>

          <p className="rise rise-d2 mt-7 max-w-xl text-lg leading-relaxed text-ink-600">
            Wärmepumpe, Klima, Lüftung und Facility Management — höchste Qualität und
            Nachhaltigkeit aus Göppingen. Persönlich, kompetent und rund um die Uhr für Sie da.
          </p>

          <div className="rise rise-d3 mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button as="a" href="#kontakt" variant="primary" icon="arrow-right">
              Kostenlose Beratung
            </Button>
            <Button as="a" href="#leistungen" variant="ghost" icon="arrow-down" showIcon>
              Unsere Leistungen
            </Button>
          </div>
        </div>
      </div>

      {/* Proof strip */}
      <div className="rise rise-d4 absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-container px-5 pb-6 sm:px-6 xl:px-10">
          <div className="glass grid grid-cols-2 rounded-lg shadow-lift md:grid-cols-4">
            {TRUST.map((t, i) => (
              <div
                key={t.label}
                className={`flex items-center gap-4 px-6 py-5 ${
                  i !== 0 ? 'md:border-l md:border-ink-900/10' : ''
                } ${i < 2 ? 'border-b border-ink-900/10 md:border-b-0' : ''} ${
                  i % 2 === 1 ? 'border-l border-ink-900/10 md:border-l' : ''
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-ink-900 text-nole-green">
                  <Icon name={t.icon} size={18} />
                </span>
                <span>
                  <span className="block text-2xl font-black leading-none tracking-tight text-ink-900">
                    {t.big}
                  </span>
                  <span className="mt-1 block text-[12px] font-medium uppercase tracking-[0.1em] text-ink-500">
                    {t.label}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
