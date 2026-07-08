import Icon from './Icon';
import Button from './Button';

const POINTS = [
  'Deutlich geringere Heiz- und Energiekosten',
  'Förderfähig, nachhaltig und zukunftssicher',
  'Leiser, effizienter und wartungsarmer Betrieb',
  'Komplett-Service: Beratung, Planung, Montage & Wartung',
];

export default function FeatureWaermepumpe() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Image */}
          <div className="col-span-12 lg:col-span-6" data-aos="fade-right">
            <div className="relative">
              <div className="media is-hoverable aspect-[4/3] w-full rounded-lg shadow-lift">
                <img src="/assets/waermepumpe-villa.jpg" alt="Moderne Wärmepumpen-Anlage an einem Wohngebäude" />
              </div>
              {/* floating efficiency chip */}
              <div className="glass absolute -bottom-6 -right-3 hidden rounded-lg px-6 py-5 shadow-lift sm:block lg:-right-6">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-nole-deep">
                  <Icon name="leaf" size={14} /> Effizienz
                </div>
                <div className="mt-1 text-3xl font-black tracking-tight text-ink-900">A+++</div>
                <div className="text-[12px] text-ink-500">nachhaltig heizen &amp; kühlen</div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="col-span-12 lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-3" data-aos="fade-up">
              <span className="h-px w-9 bg-nole-deep" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-nole-deep">
                Im Fokus · Wärmepumpe
              </span>
            </div>
            <h2
              className="mt-6 text-4xl font-black leading-[1.05] tracking-tighter2 text-ink-900 sm:text-5xl"
              data-aos="fade-up"
              data-aos-delay="60"
            >
              Ihre Heizung von morgen — schon heute.
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-600" data-aos="fade-up" data-aos-delay="120">
              Als zertifizierter Fachbetrieb planen und installieren wir moderne Wärmepumpen,
              die Effizienz, Komfort und Nachhaltigkeit vereinen — individuell für Ihr Gebäude.
            </p>

            <ul className="mt-8 space-y-3.5" data-aos="fade-up" data-aos-delay="160">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-nole-green text-ink-900">
                    <Icon name="check" size={14} strokeWidth={2.4} />
                  </span>
                  <span className="text-[15.5px] text-ink-700">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10" data-aos="fade-up" data-aos-delay="200">
              <Button as="a" href="#kontakt" variant="dark">
                Wärmepumpe anfragen
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
