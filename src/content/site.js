// ============================================================
// NOLE Service GmbH — site content (scraped from noleservice.de)
// Single source of truth for all copy. German, verbatim where
// possible; service blurbs are concise professional drafts the
// client can refine.
// ============================================================

export const company = {
  name: 'NOLE Service GmbH',
  short: 'nole',
  claim: 'Investing in the Future',
  industry: 'Gebäudetechnik',
  founded: 2020,
};

export const contact = {
  phone: '+49 (0)7161-65166-60',
  phoneHref: 'tel:+4971616516660',
  tollFree: '0800 6516660',
  tollFreeHref: 'tel:08006516660',
  email: 'info@noleservice.de',
  emailHref: 'mailto:info@noleservice.de',
  availability: '24/7 erreichbar',
  address: {
    street: 'Hermannstraße 4',
    city: '73033 Göppingen',
    country: 'Deutschland',
    maps: 'https://www.google.com/maps/search/?api=1&query=Hermannstra%C3%9Fe+4+73033+G%C3%B6ppingen',
  },
};

export const social = [
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/nole.service/' },
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/noleservicegmbh' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/nole-service-gmbh' },
  { name: 'Xing', icon: 'xing', url: 'https://www.xing.com/pages/noleservicegmbh' },
];

export const nav = [
  { label: 'Unternehmen', href: '#top' },
  { label: 'Über uns', href: '#mission' },
  { label: 'Leistungen', href: '#leistungen', mega: true },
  { label: 'Zertifizierungen', href: '#zertifizierungen' },
  { label: 'Kontakt', href: '#kontakt' },
];

export const services = [
  {
    n: '01',
    title: 'Wärmepumpe',
    icon: 'thermometer',
    desc: 'Planung, Installation und Wartung effizienter Luft- und Wasser-Wärmepumpen für nachhaltige Wärme.',
    href: '#kontakt',
    featured: true,
  },
  {
    n: '02',
    title: 'Klimaanlage',
    icon: 'snowflake',
    desc: 'Klimatisierung für Gewerbe und Privat – leise, energieeffizient und zuverlässig.',
    href: '#kontakt',
  },
  {
    n: '03',
    title: 'Lüftung',
    icon: 'wind',
    desc: 'Lüftungstechnik und -anlagen für ein gesundes, sauberes Raumklima.',
    href: '#kontakt',
  },
  {
    n: '04',
    title: 'Kaltwassersatz',
    icon: 'droplet',
    desc: 'Kaltwassersätze und Prozesskühlung für industrielle und gewerbliche Anwendungen.',
    href: '#kontakt',
  },
  {
    n: '05',
    title: 'Technical Services',
    icon: 'wrench',
    desc: 'Technischer Service, Inspektion und Instandhaltung Ihrer gebäudetechnischen Anlagen.',
    href: '#kontakt',
  },
  {
    n: '06',
    title: 'Mietlösungen',
    icon: 'package',
    desc: 'Flexible Miet- und Leihlösungen für Kälte, Klima und Wärme – schnell verfügbar.',
    href: '#kontakt',
  },
  {
    n: '07',
    title: 'Facility Management',
    icon: 'building',
    desc: 'Ganzheitliche Betreuung und wirtschaftlicher Betrieb Ihrer Gebäudetechnik.',
    href: '#kontakt',
  },
  {
    n: '08',
    title: 'Photovoltaik',
    icon: 'sun',
    desc: 'Solarstrom-Lösungen für eine nachhaltige, unabhängige Energieversorgung.',
    href: '#kontakt',
  },
  {
    n: '09',
    title: 'Hygiene Lüftungsreinigung',
    icon: 'shield',
    desc: 'Zertifizierte Lüftungs- und Kanalreinigung nach VDI 6022 für höchste Hygiene.',
    href: '#kontakt',
  },
];

export const stats = [
  { value: 20, suffix: '', label: 'Jahre Erfahrung' },
  { value: 3, suffix: '', label: 'Standorte' },
  { value: 30, suffix: '', label: 'Einzel-Dienstleistungen' },
  { value: 24, suffix: '/7', label: 'Erreichbarkeit' },
];

export const mission = {
  eyebrow: 'Unsere Mission',
  lead: 'Ein professioneller Ansprechpartner für moderne Gebäudetechnik – mit höchster Qualität und Nachhaltigkeit.',
  paragraphs: [
    'Uns treibt die Leitidee, ein professioneller Ansprechpartner für moderne Dienstleistungen in den Bereichen Gebäudetechnik zu sein – spezialisiert auf Wärmepumpen, Klimaanlagen, Lüftungstechnik, Lüftungskanalreinigung nach VDI 6022 und Mietlösungen.',
    'Die Ansprüche unserer Kunden erfüllen wir besser als der Markt. Dabei handeln wir stets konsequent – unser Wort gilt! Wir haben klare Ziele, die wir strukturiert und tatkräftig verfolgen.',
    'Wir sind „klein" genug für persönliche Kontakte, die über Hierarchien und Funktionen hinweggehen – das macht unsere Flexibilität und Dynamik aus. Und „groß" genug, um Instrumente und Strukturen professionell zu gestalten.',
  ],
};

export const certifications = {
  eyebrow: 'Zertifizierungen',
  heading: 'Geprüfte Qualifikation, durchgängig hohe Qualität.',
  intro:
    'Unsere Zertifizierungen bescheinigen unsere Qualifikation und die durchgängig hohe Qualität unserer Arbeit.',
  items: [
    { title: 'Zertifizierung nach § 6022 VDI', doc: '/assets/docs/zertifikat-vdi-6022.pdf' },
    { title: 'Zertifizierung gem. § 6 ChemKlimaschutzV', doc: '/assets/docs/zertifikat-chemklimaschutzv.pdf' },
    { title: 'Amtl. Verz. präqualifizierter Unternehmen', doc: '/assets/docs/zertifikat-praequalifizierte-unternehmen.pdf' },
    { title: 'Zertifizierung nach § 6454 VDI', doc: '/assets/docs/zertifikat-vdi-6454.pdf' },
    { title: 'Sachkunde für ASI-Arbeiten an Asbest', doc: '/assets/docs/zertifikat-asi-asbest.pdf' },
  ],
};

export const partners = [
  { name: 'Bundesverband Wärmepumpe (BWP)', logo: '/assets/partners/bwp.jpg' },
  { name: 'Handwerkskammer Stuttgart', logo: '/assets/partners/hwk-stuttgart.jpg' },
  { name: 'Wirtschaftsrat', logo: '/assets/partners/wirtschaftsrat.jpg' },
  { name: 'DFLW', logo: '/assets/partners/dflw.jpg' },
];

export const legal = [
  { label: 'Impressum', href: '/assets/docs/impressum.pdf' },
  { label: 'AGB', href: '/assets/docs/agb-terms.pdf' },
  { label: 'Datenschutz', href: '/assets/docs/datenschutz-privacy.pdf' },
];
