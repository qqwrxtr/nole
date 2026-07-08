import Icon from './Icon';
import { services } from '../content/site';

export default function Services() {
  return (
    <section id="leistungen" className="relative bg-paper-50 py-24 lg:py-36">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        {/* header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3" data-aos="fade-up">
              <span className="h-px w-10 bg-nole-deep" />
              <span className="font-mono text-[12px] uppercase tracking-[0.3em] text-nole-deep">Leistungen</span>
            </div>
            <h2
              className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tighter2 text-ink-900 sm:text-5xl lg:text-[3.4rem]"
              data-aos="fade-up"
              data-aos-delay="60"
            >
              Gebäudetechnik.
              <br />
              <span className="text-ink-400">Aus einer Hand.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-500" data-aos="fade-up" data-aos-delay="120">
            Von der Wärmepumpe über Klima und Lüftung bis zum Facility Management – 30 Einzel-Dienstleistungen,
            zertifiziert und aus einer Hand.
          </p>
        </div>

        {/* grid */}
        <div className="mt-14 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <a
              key={s.n}
              href={s.href}
              className="svc-card group relative flex min-h-[290px] flex-col justify-between bg-paper p-8 lg:p-9"
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 80}
            >
              <span className="svc-bar absolute left-0 top-0 h-[3px] w-full bg-nole-green" />
              <div>
                <div className="flex items-start justify-between">
                  <span className="svc-icon text-ink-900 transition-colors duration-300">
                    <Icon name={s.icon} size={30} strokeWidth={1.4} />
                  </span>
                  <span className="font-mono text-[13px] text-ink-300">{s.n}</span>
                </div>
                <h3 className="mt-9 text-xl font-bold tracking-tight text-ink-900">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-500">{s.desc}</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
                Mehr erfahren
                <Icon name="arrow-up-right" size={15} className="svc-arrow" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
