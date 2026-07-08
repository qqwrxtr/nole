const ITEMS = [
  'Wärmepumpe',
  'Klimaanlage',
  'Lüftung',
  'Kaltwassersatz',
  'Facility Management',
  'Photovoltaik',
  'VDI 6022 Hygiene',
  'Mietlösungen',
  'Technical Services',
];

function Track() {
  return (
    <div className="marquee marquee-slow">
      {[...ITEMS, ...ITEMS].map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-7 text-lg font-semibold tracking-tight text-ink-700">{item}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-nole-green" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-line bg-paper-50 py-5">
      <Track />
    </section>
  );
}
