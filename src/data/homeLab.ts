import type { Locale } from '../i18n/ui';
import { localizedPath } from '../i18n/ui';
import { site } from './site';

/**
 * I testi della home «Laboratorio» (spec 2026-11-08). Italiano da testi.md,
 * sezione «/ — home «Laboratorio»»; inglese da testi-en.md, sezione «Home
 * «Laboratorio»», approvate dal committente l'8 novembre 2026.
 */
export interface HomeLab {
  nome: string;
  verbo: string;
  parole: string[];
  luogo: string;
  info: { chiave: string; valore: string }[];
  ctaPrimaria: string;
  hrefPrimaria: string;
  ctaSecondaria: string;
  hrefSecondaria: string;
  suggerimentoFoto: string;
  etichettaPosa: string;
  etichettaCard: string;
  etichettaOra: string;
  numeri: { valore: number; etichetta: string }[];
  porte: { titolo: string; testo: string; piede: string; href: string; percorso: string }[];
  stack: string[];
  lavori: {
    titolo: string;
    /** Quante righe mostra /lavori (o /en/work). Non si ricava da projects.ts:
     *  la pagina ha anche voci che stanno solo lì. `verifica-rotte.mjs`
     *  fallisce se questo numero e la pagina divergono. */
    totale: number;
    tutti: string;
    righe: { slug: string; categoria: string; descrizione: string }[];
  };
}

// Uguale nelle due lingue: nomi propri di strumenti.
const stack = [
  'Python', 'PyTorch', 'OpenCV', 'MediaPipe', 'Flask + Celery', 'PostgreSQL',
  'Gemini', 'AWS', 'Astro', 'Angular', 'Laravel', 'Nuxt',
];

export const homeLab: Record<Locale, HomeLab> = {
  it: {
    nome: site.it.hero.name,
    verbo: 'costruisco',
    parole: ['computer vision', 'LLM applicati', 'agenti AI', 'software su misura'],
    luogo: 'Venezia',
    info: [
      { chiave: 'ex', valore: 'CTO · Procedo' },
      { chiave: 'phd', valore: 'Sapienza – PINlab' },
      { chiave: 'pub', valore: 'CVPR · ICCV · IROS' },
    ],
    ctaPrimaria: site.it.prenotaMezzora ?? '',
    hrefPrimaria: `${localizedPath('it', '/')}#parliamone`,
    ctaSecondaria: 'Guarda cosa ho costruito',
    hrefSecondaria: localizedPath('it', '/lavori'),
    suggerimentoFoto: '↑ passaci sopra',
    etichettaPosa: 'pose · 11 keypoints',
    etichettaCard: 'Ritratto di Alessandro Flaborea; al passaggio compare la posa stimata da un modello',
    etichettaOra: 'ora locale',
    numeri: [
      { valore: 10, etichetta: 'articoli pubblicati' },
      { valore: 609, etichetta: 'citazioni' },
      { valore: 1, etichetta: 'Best Paper Award' },
      { valore: 2, etichetta: 'anni da CTO' },
    ],
    porte: [
      {
        titolo: 'Per le aziende',
        testo: "Aiuto le aziende a capire dove serve l'intelligenza artificiale e poi la costruisco.",
        piede: 'diagnosi · audit · software · formazione →',
        href: localizedPath('it', '/servizi'),
        percorso: '/servizi',
      },
      {
        titolo: 'Per chi è del mestiere',
        testo: 'Ogni articolo che ho pubblicato esce insieme al codice.',
        piede: 'paper · codice · note →',
        href: localizedPath('it', '/ricerca'),
        percorso: '/ricerca',
      },
    ],
    stack,
    lavori: {
      titolo: 'Alcune cose che ho costruito',
      totale: 12,
      tutti: 'Tutti i lavori, compresa la ricerca',
      righe: [
        { slug: 'procedo', categoria: 'Industria · in produzione', descrizione: 'I video girati in reparto diventano procedure passo-passo, e chi lavora può fare domande alla documentazione della propria azienda.' },
        { slug: 'homesweathome', categoria: 'Computer vision · MVP', descrizione: "Un personal trainer che dalla webcam di un portatile legge la postura e corregge l'esecuzione mentre ti alleni, senza mandare niente nel cloud perché il ritardo renderebbe il consiglio inutile." },
        { slug: 'grip', categoria: 'Automotive · gestionale', descrizione: 'Una dashboard gestionale per il settore gomme: anagrafiche, statistiche per area e il lavoro quotidiano di chi sta al banco.' },
        { slug: 'portale-ricambi', categoria: 'Meccanica · commessa reale', descrizione: "Il cliente apre il modello 3D della macchina che ha comprato, clicca il pezzo che gli serve, e in azienda la richiesta arriva già associata al codice interno di quel componente." },
      ],
    },
  },
  en: {
    nome: site.en.hero.name,
    verbo: 'I build',
    parole: ['computer vision', 'applied LLMs', 'AI agents', 'custom software'],
    luogo: 'Venice',
    info: [
      { chiave: 'ex', valore: 'CTO · Procedo' },
      { chiave: 'phd', valore: 'Sapienza – PINlab' },
      { chiave: 'pub', valore: 'CVPR · ICCV · IROS' },
    ],
    ctaPrimaria: site.en.prenotaMezzora ?? '',
    hrefPrimaria: `${localizedPath('en', '/')}#parliamone`,
    ctaSecondaria: "See what I've built",
    hrefSecondaria: localizedPath('en', '/work'),
    suggerimentoFoto: '↑ hover over it',
    etichettaPosa: 'pose · 11 keypoints',
    etichettaCard: 'Portrait of Alessandro Flaborea; on hover, the pose estimated by a model appears',
    etichettaOra: 'local time',
    numeri: [
      { valore: 10, etichetta: 'published papers' },
      { valore: 609, etichetta: 'citations' },
      { valore: 1, etichetta: 'Best Paper Award' },
      { valore: 2, etichetta: 'years as CTO' },
    ],
    porte: [
      {
        titolo: 'For companies',
        testo: 'I help companies work out where AI is needed, and then I build it.',
        piede: 'diagnosis · audit · software · training →',
        href: localizedPath('en', '/services'),
        percorso: '/services',
      },
      {
        titolo: 'For fellow engineers',
        testo: 'Every paper I published came out together with the code.',
        piede: 'papers · code · notes →',
        href: localizedPath('en', '/research'),
        percorso: '/research',
      },
    ],
    stack,
    lavori: {
      titolo: "Some of the things I've built",
      totale: 10,
      tutti: 'All the work, research included',
      righe: [
        { slug: 'procedo', categoria: 'Industry · in production', descrizione: "A platform that turns video shot on the shop floor into step-by-step procedures, and lets the people doing the work ask questions of their own company's documentation." },
        { slug: 'homesweathome', categoria: 'Computer vision · MVP', descrizione: 'A personal trainer that reads your posture from a laptop webcam and corrects your execution while you train, without sending anything to the cloud because the delay would make the advice useless.' },
        { slug: 'spannum', categoria: 'Applied psychometrics · online', descrizione: 'A working-memory test built to the protocol published in the literature, with age norms and the sources cited.' },
        { slug: 'fanta-mundial', categoria: 'Gamification · with real users', descrizione: 'A World Cup prediction league with around forty active players.' },
      ],
    },
  },
};
