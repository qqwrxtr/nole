import Icon from './Icon';
import Wordmark from './Wordmark';
import Button from './Button';
import { company, contact, social, services, nav, legal } from '../content/site';

export default function Footer() {
  return (
    <footer className="bg-paper">
      {/* Pre-footer CTA */}
      <div className="border-t border-line bg-paper-50">
        <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-8 px-5 py-16 sm:px-6 lg:flex-row lg:items-center xl:px-10">
          <div>
            <h2 className="max-w-2xl text-3xl font-black leading-[1.08] tracking-tighter2 text-ink-900 sm:text-[2.6rem]">
              Bereit für moderne <span className="text-nole-deep">Gebäudetechnik?</span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] text-ink-500">
              Sprechen Sie mit uns – persönlich, kompetent und rund um die Uhr erreichbar.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button as="a" href="#kontakt" variant="primary">
              Kontakt aufnehmen
            </Button>
            <Button as="a" href={contact.phoneHref} variant="ghost" icon="phone" showIcon>
              {contact.phone}
            </Button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-container grid-cols-2 gap-10 border-t border-line px-5 py-16 sm:px-6 lg:grid-cols-12 xl:px-10">
        <div className="col-span-2 lg:col-span-4">
          <Wordmark />
          <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-ink-500">
            {company.name} – Ihr Fachbetrieb für Gebäudetechnik. Wärmepumpe, Klima, Lüftung &amp;
            Facility Management aus {contact.address.city.replace(/^\d+\s/, '')}.
          </p>
          <div className="mt-7 flex items-center gap-3">
            {social.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-line text-ink-500 transition-colors hover:border-nole-green hover:bg-nole-green hover:text-ink-900"
              >
                <Icon name={s.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 lg:col-start-6">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">Leistungen</h3>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.n}>
                <a href={s.href} className="text-[14px] text-ink-600 transition-colors hover:text-nole-deep">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">Unternehmen</h3>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.label}>
                <a href={n.href} className="text-[14px] text-ink-600 transition-colors hover:text-nole-deep">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">Kontakt</h3>
          <ul className="mt-5 space-y-4 text-[14px] text-ink-600">
            <li className="flex items-start gap-3">
              <Icon name="map-pin" size={16} className="mt-0.5 shrink-0 text-nole-deep" />
              <span>
                {contact.address.street}
                <br />
                {contact.address.city}
              </span>
            </li>
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-nole-deep">
                <Icon name="phone" size={16} className="shrink-0 text-nole-deep" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="flex items-center gap-3 transition-colors hover:text-nole-deep">
                <Icon name="mail" size={16} className="shrink-0 text-nole-deep" /> {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3 font-medium text-nole-deep">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-nole-green" /> {contact.availability}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-4 px-5 py-6 sm:px-6 md:flex-row xl:px-10">
          <p className="text-[12px] text-ink-400">
            © {company.founded} {company.name}. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-6">
            {legal.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="text-[12px] font-medium text-ink-500 transition-colors hover:text-nole-deep"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#top"
            className="group flex items-center gap-2 text-[12px] font-medium text-ink-500 transition-colors hover:text-nole-deep"
          >
            Nach oben
            <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-line transition-colors group-hover:border-nole-green">
              <Icon name="arrow-down" size={13} className="rotate-180" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
