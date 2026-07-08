import Icon from './Icon';
import { mission } from '../content/site';

const VALUES = [
  { icon: 'check', title: 'Unser Wort gilt', text: 'Wir handeln konsequent und verbindlich.' },
  { icon: 'zap', title: 'Flexibel & dynamisch', text: 'Persönlich über Hierarchien hinweg.' },
  { icon: 'leaf', title: 'Nachhaltig', text: 'Höchste Qualität mit Verantwortung.' },
];

export default function Mission() {
  return (
    <section id="mission" className="relative bg-paper py-24 lg:py-36">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-12 gap-12 lg:gap-16">
          {/* Left: copy */}
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-center gap-3" data-aos="fade-up">
              <span className="h-px w-10 bg-nole-deep" />
              <span className="font-mono text-[12px] uppercase tracking-[0.3em] text-nole-deep">
                {mission.eyebrow}
              </span>
            </div>

            <h2
              className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tighter2 text-ink-900 sm:text-5xl lg:text-[3.4rem]"
              data-aos="fade-up"
              data-aos-delay="60"
            >
              {mission.lead}
            </h2>

            <div className="mt-10 max-w-2xl space-y-5">
              {mission.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[17px] leading-relaxed text-ink-500"
                  data-aos="fade-up"
                  data-aos-delay={120 + i * 60}
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3" data-aos="fade-up" data-aos-delay="120">
              {VALUES.map((v) => (
                <div key={v.title} className="border-t border-line pt-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-ink-900 text-nole-green">
                    <Icon name={v.icon} size={17} />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-ink-900">{v.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-snug text-ink-500">{v.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: office image */}
          <div className="col-span-12 lg:col-span-5" data-aos="fade-left" data-aos-delay="80">
            <div className="relative h-full min-h-[420px]">
              <span className="absolute -right-2 -top-2 z-10 h-8 w-8 border-r-2 border-t-2 border-nole-green" />
              <div className="media media-caption is-hoverable h-full min-h-[420px] w-full rounded-lg">
                <img src="/assets/nole-building.jpg" alt="Firmensitz der NOLE Service GmbH in Göppingen" />
              </div>
              <div className="absolute bottom-0 left-0 z-20 max-w-[85%] bg-ink-950 px-6 py-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-nole-green">
                  <Icon name="map-pin" size={13} /> Firmensitz
                </div>
                <div className="mt-2 text-lg font-bold leading-tight text-white">Göppingen, Baden-Württemberg</div>
                <div className="mt-1 text-[13px] text-white/55">3 Standorte · seit über 20 Jahren aktiv</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
