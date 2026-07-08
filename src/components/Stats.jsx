import { useEffect, useRef, useState } from 'react';
import { stats } from '../content/site';

function useInView(ref, once = true) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, once]);
  return inView;
}

function CountUp({ target, inView, duration = 1700 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    let startTs;
    const tick = (now) => {
      if (startTs === undefined) startTs = now;
      const p = Math.min((now - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return <>{val}</>;
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section ref={ref} className="border-y border-line bg-paper-50 py-20 lg:py-24">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-9 bg-nole-deep" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-nole-deep">nole in Zahlen</span>
        </div>

        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-2 lg:px-8 ${i !== 0 ? 'lg:border-l lg:border-line' : ''}`}>
              <div className="flex items-baseline text-[3.5rem] font-black leading-none tracking-tightest text-ink-900 sm:text-[4.5rem] lg:text-[5rem]">
                <CountUp target={s.value} inView={inView} />
                <span className="text-nole-green">{s.suffix}</span>
              </div>
              <div className="mt-4 h-px w-10 bg-nole-green" />
              <div className="mt-4 text-[13px] font-medium uppercase tracking-[0.12em] text-ink-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
