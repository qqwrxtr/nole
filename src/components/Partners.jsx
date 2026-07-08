import { partners } from '../content/site';

export default function Partners() {
  return (
    <section className="border-t border-line bg-paper py-16 lg:py-20">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        <div className="flex flex-col items-center gap-3 text-center" data-aos="fade-up">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-400">
            Mitgliedschaften &amp; Partner
          </span>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4" data-aos="fade-up" data-aos-delay="80">
          {partners.map((p) => (
            <div
              key={p.name}
              className="group flex h-32 items-center justify-center bg-paper px-6 transition-colors hover:bg-paper-50"
              title={p.name}
            >
              <img
                src={p.logo}
                alt={p.name}
                className="max-h-14 max-w-[80%] object-contain opacity-60 grayscale transition-all duration-500 ease-premium group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
