import Icon from './Icon';
import { certifications } from '../content/site';

export default function Certifications() {
  return (
    <section id="zertifizierungen" className="bg-paper-100 py-24 lg:py-36">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-12 gap-12 lg:gap-16">
          {/* Left */}
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3" data-aos="fade-up">
              <span className="h-px w-10 bg-nole-deep" />
              <span className="font-mono text-[12px] uppercase tracking-[0.3em] text-nole-deep">
                {certifications.eyebrow}
              </span>
            </div>
            <h2
              className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tighter2 text-ink-900 sm:text-5xl"
              data-aos="fade-up"
              data-aos-delay="60"
            >
              {certifications.heading}
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-500" data-aos="fade-up" data-aos-delay="120">
              {certifications.intro}
            </p>

            <div className="mt-10 flex items-end gap-4" data-aos="fade-up" data-aos-delay="160">
              <span className="text-[5rem] font-extrabold leading-none tracking-tightest text-ink-900">05</span>
              <span className="mb-2 font-mono text-[12px] uppercase leading-tight tracking-[0.12em] text-ink-500">
                aktive
                <br />
                Zertifizierungen
              </span>
            </div>
          </div>

          {/* Right: list */}
          <div className="col-span-12 lg:col-span-7">
            <div className="lg:pt-2" data-aos="fade-up" data-aos-delay="80">
              {certifications.items.map((c) => (
                <a
                  key={c.title}
                  href={c.doc}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 border-t border-line py-5 transition-colors last:border-b hover:bg-paper"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-nole-green text-ink-900 transition-transform duration-300 group-hover:scale-110">
                      <Icon name="check" size={17} strokeWidth={2.2} />
                    </span>
                    <span className="text-[15px] font-semibold text-ink-900 sm:text-[17px]">{c.title}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400 transition-colors group-hover:text-nole-deep">
                    <span className="hidden sm:inline">PDF</span>
                    <Icon name="arrow-up-right" size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
