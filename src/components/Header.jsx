import { useEffect, useState, useRef } from 'react';
import Icon from './Icon';
import Wordmark from './Wordmark';
import Button from './Button';
import { nav, services, contact, social } from '../content/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => (document.body.style.overflow = '');
  }, [mobileOpen]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/95 backdrop-blur-md transition-shadow duration-500 ease-premium ${
        scrolled || megaOpen ? 'shadow-card' : ''
      }`}
    >
      {/* Utility bar */}
      <div
        className={`hidden overflow-hidden border-b border-line transition-all duration-500 ease-premium lg:block ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-container items-center justify-between px-6 py-2.5 xl:px-10">
          <div className="flex items-center gap-6 text-[12px] text-ink-500">
            <span className="inline-flex items-center gap-2">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-nole-green" />
              <span className="font-medium text-nole-deep">{contact.availability}</span>
            </span>
            <a href={contact.tollFreeHref} className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-900">
              <Icon name="phone" size={13} /> {contact.tollFree}
              <span className="text-ink-300">· kostenfrei</span>
            </a>
            <a href={contact.emailHref} className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-900">
              <Icon name="mail" size={13} /> {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[12px] text-ink-400">
              {contact.address.street} · {contact.address.city}
            </span>
            <span className="h-3 w-px bg-line" />
            <div className="flex items-center gap-3">
              {social.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="text-ink-400 transition-colors hover:text-nole-deep"
                >
                  <Icon name={s.icon} size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className="mx-auto flex max-w-container items-center justify-between px-5 py-4 sm:px-6 xl:px-10"
        onMouseLeave={closeMega}
      >
        <Wordmark />

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) =>
            item.mega ? (
              <div key={item.label} className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
                <button
                  type="button"
                  className="link-underline inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-700 transition-colors hover:text-ink-900"
                >
                  {item.label}
                  <Icon
                    name="chevron-down"
                    size={15}
                    className={`transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="link-underline text-[14px] font-medium text-ink-700 transition-colors hover:text-ink-900"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink-900 transition-colors hover:text-nole-deep"
          >
            <Icon name="phone" size={16} />
            {contact.phone}
          </a>
          <Button as="a" href="#kontakt" variant="primary" className="!px-5 !py-3">
            Beratung
          </Button>
        </div>

        <button
          type="button"
          className="text-ink-900 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menü öffnen"
        >
          <Icon name={mobileOpen ? 'x' : 'menu'} size={26} />
        </button>
      </div>

      {/* Mega menu */}
      <div
        onMouseEnter={openMega}
        onMouseLeave={closeMega}
        className={`absolute inset-x-0 top-full hidden origin-top border-t border-line bg-paper shadow-lift transition-all duration-300 ease-premium lg:block ${
          megaOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <div className="mx-auto grid max-w-container grid-cols-12 gap-10 px-6 py-9 xl:px-10">
          <div className="col-span-3 flex flex-col justify-between border-r border-line pr-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-nole-deep">Leistungen</p>
              <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tighter2 text-ink-900">
                Gebäudetechnik aus einer Hand.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                30 Einzel-Dienstleistungen – von der Wärmepumpe bis zum Facility Management.
              </p>
            </div>
            <a
              href="#leistungen"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-ink-900 hover:text-nole-deep"
            >
              Alle Leistungen <Icon name="arrow-right" size={15} />
            </a>
          </div>
          <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-1">
            {services.map((s) => (
              <a
                key={s.n}
                href={s.href}
                onClick={() => setMegaOpen(false)}
                className="group flex items-start gap-4 rounded-sm px-3 py-3.5 transition-colors hover:bg-paper-100"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-paper-100 text-ink-700 transition-colors group-hover:bg-ink-900 group-hover:text-nole-green">
                  <Icon name={s.icon} size={18} />
                </span>
                <span>
                  <span className="text-[15px] font-semibold text-ink-900">{s.title}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-500">{s.desc}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 top-[68px] z-40 flex flex-col bg-paper transition-all duration-500 ease-premium lg:hidden ${
          mobileOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        <nav className="flex-1 overflow-y-auto px-6 py-8">
          {nav.map((item) =>
            item.mega ? (
              <div key={item.label} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setMobileServices((v) => !v)}
                  className="flex w-full items-center justify-between py-4 text-left text-xl font-bold text-ink-900"
                >
                  {item.label}
                  <Icon name={mobileServices ? 'minus' : 'plus'} size={20} className="text-nole-deep" />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-premium ${
                    mobileServices ? 'max-h-[640px] pb-4' : 'max-h-0'
                  }`}
                >
                  {services.map((s) => (
                    <a
                      key={s.n}
                      href={s.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 py-2.5 text-ink-600"
                    >
                      <Icon name={s.icon} size={16} className="text-nole-deep" />
                      <span className="text-[15px]">{s.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-line py-4 text-xl font-bold text-ink-900"
              >
                {item.label}
              </a>
            )
          )}

          <div className="mt-8 space-y-4">
            <Button as="a" href="#kontakt" variant="primary" className="w-full" onClick={() => setMobileOpen(false)}>
              Kostenlose Beratung
            </Button>
            <a href={contact.phoneHref} className="flex items-center gap-3 py-2 text-ink-900">
              <Icon name="phone" size={18} className="text-nole-deep" /> {contact.phone}
            </a>
            <a href={contact.emailHref} className="flex items-center gap-3 py-2 text-ink-600">
              <Icon name="mail" size={18} className="text-nole-deep" /> {contact.email}
            </a>
            <div className="flex items-center gap-5 pt-2">
              {social.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="text-ink-400 hover:text-nole-deep">
                  <Icon name={s.icon} size={20} />
                </a>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
