import { useState } from 'react';
import Icon from './Icon';
import Button from './Button';
import { contact, legal } from '../content/site';

const CHANNELS = [
  { icon: 'phone', label: 'Telefon', value: contact.phone, href: contact.phoneHref },
  { icon: 'phone', label: 'Kostenfrei', value: contact.tollFree, href: contact.tollFreeHref },
  { icon: 'mail', label: 'E-Mail', value: contact.email, href: contact.emailHref },
  {
    icon: 'map-pin',
    label: 'Adresse',
    value: `${contact.address.street}, ${contact.address.city}`,
    href: contact.address.maps,
  },
];

const inputCls =
  'w-full rounded-sm border border-line bg-paper-50 px-4 py-3.5 text-[15px] text-ink-900 placeholder-ink-400 outline-none transition-colors duration-300 focus:border-nole-deep focus:bg-paper';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="kontakt" className="bg-paper py-24 lg:py-36">
      <div className="mx-auto max-w-container px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-12 gap-12 lg:gap-16">
          {/* Left: details */}
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3" data-aos="fade-up">
              <span className="h-px w-9 bg-nole-deep" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-nole-deep">Kontakt</span>
            </div>
            <h2
              className="mt-6 text-4xl font-black leading-[1.06] tracking-tighter2 text-ink-900 sm:text-5xl"
              data-aos="fade-up"
              data-aos-delay="60"
            >
              Sprechen wir über Ihr Projekt.
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-600" data-aos="fade-up" data-aos-delay="120">
              Ob Wärmepumpe, Klima oder Facility Management – wir beraten Sie persönlich und
              unverbindlich. <span className="font-semibold text-nole-deep">24/7 erreichbar.</span>
            </p>

            <div className="mt-10" data-aos="fade-up" data-aos-delay="160">
              {CHANNELS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.icon === 'map-pin' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 border-t border-line py-4 last:border-b"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-paper-100 text-nole-deep transition-colors group-hover:bg-nole-green group-hover:text-ink-900">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-400">
                      {c.label}
                    </span>
                    <span className="block text-[15px] font-semibold text-ink-900 group-hover:text-nole-deep">
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="col-span-12 lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <div className="rounded-lg border border-line bg-paper p-7 shadow-card sm:p-10">
              {sent ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-sm bg-nole-green text-ink-900">
                    <Icon name="check" size={32} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-7 text-2xl font-black text-ink-900">Nachricht erhalten!</h3>
                  <p className="mt-3 max-w-sm text-[15px] text-ink-500">
                    Vielen Dank. Wir melden uns schnellstmöglich bei Ihnen – in der Regel innerhalb von 24 Stunden.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-8 text-[13px] font-semibold text-nole-deep hover:underline"
                  >
                    Weitere Nachricht senden
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.1em] text-ink-500">
                        E-Mail *
                      </span>
                      <input type="email" required placeholder="ihre@email.de" className={inputCls} />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.1em] text-ink-500">
                        Telefon
                      </span>
                      <input type="tel" placeholder="+49 …" className={inputCls} />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.1em] text-ink-500">
                      Betreff
                    </span>
                    <input type="text" placeholder="Worum geht es?" className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.1em] text-ink-500">
                      Nachricht *
                    </span>
                    <textarea required rows={5} placeholder="Ihre Nachricht an uns …" className={`${inputCls} resize-none`} />
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 pt-1">
                    <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-nole-green" />
                    <span className="text-[13px] leading-snug text-ink-500">
                      Ich habe die{' '}
                      <a href={legal[2].href} target="_blank" rel="noreferrer" className="font-medium text-nole-deep underline underline-offset-2">
                        Datenschutzerklärung
                      </a>{' '}
                      zur Kenntnis genommen.
                    </span>
                  </label>

                  <div className="pt-2">
                    <Button as="button" type="submit" variant="primary" icon="send" className="w-full sm:w-auto">
                      Nachricht senden
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
