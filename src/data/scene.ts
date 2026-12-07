/**
 * Le scene animate delle schede /lavori/<slug> (variante B «Scena», scelta dal
 * committente il 2026-12-07). Testi da testi.md, sezione «Scene animate delle
 * schede». Solo italiano: le schede inglesi non hanno ancora la loro copy.
 *
 * I riquadri sono in unità del viewBox 400×250 del disegno: [x, y, w, h, etichetta].
 */
export type Riquadro = [number, number, number, number, string];

export interface Scena {
  disegno: 'procedo' | 'homesweathome' | 'grip' | 'portale-ricambi';
  /** Scritta in alto a destra nel riquadro scuro. */
  etichetta: string;
  /** Barra di avanzamento come in un video, col timestamp del passo. */
  video?: boolean;
  passi: [string, string][];
  /** Un riquadro per passo; per HomeSweatHome segue lo scheletro, conta solo l'etichetta. */
  riquadri: Riquadro[];
  domanda?: string;
  risposta: string;
  fonte: string;
  /** Il passo che la risposta cita. */
  cita: number;
}

export const scene: Record<string, Scena> = {
  procedo: {
    disegno: 'procedo',
    etichetta: '00:00',
    video: true,
    passi: [
      ['00:41', '1. Smonta il carter laterale'],
      ['02:10', '2. Scollega il sensore di prossimità'],
      ['04:55', '3. Allenta i quattro bulloni a 25 Nm'],
      ['06:30', '4. Sostituisci la cinghia'],
    ],
    riquadri: [
      [140, 64, 208, 112, 'passo 1 · carter'],
      [168, 160, 112, 46, 'passo 2 · sensore'],
      [30, 180, 120, 22, 'passo 3 · bulloni ×4'],
      [140, 74, 200, 90, 'passo 4 · cinghia'],
    ],
    domanda: 'Che coppia per i bulloni del carter?',
    risposta: '25 Nm, a croce.',
    fonte: 'passo 3 · 04:55',
    cita: 2,
  },
  homesweathome: {
    disegno: 'homesweathome',
    etichetta: 'sul portatile · 30 fps',
    passi: [
      ['', "Riconosce l'esercizio: squat"],
      ['rep 1', 'Esecuzione corretta'],
      ['rep 2', 'Esecuzione corretta'],
      ['rep 3', 'Schiena troppo inclinata in avanti'],
    ],
    riquadri: [
      [0, 0, 0, 0, 'squat'],
      [0, 0, 0, 0, 'squat · rep 1'],
      [0, 0, 0, 0, 'squat · rep 2'],
      [0, 0, 0, 0, 'rep 3 · schiena'],
    ],
    risposta: '«Tieni il petto alto.»',
    fonte: 'detto a voce, mentre ti alleni · nessun frame esce dal portatile',
    cita: 3,
  },
  grip: {
    disegno: 'grip',
    etichetta: 'il banco di oggi',
    passi: [
      ['banco', 'Targa letta: cliente e auto in anagrafica'],
      ['deposito', 'Gomme invernali dallo scaffale B3'],
      ['officina', 'Montaggio ed equilibratura'],
      ['cassa', 'Vendita registrata, statistiche aggiornate'],
    ],
    riquadri: [
      [220, 144, 34, 20, 'targa'],
      [196, 102, 100, 52, 'deposito · B3'],
      [40, 148, 60, 60, 'ruota ant.'],
      [144, 182, 82, 66, 'vendita'],
    ],
    domanda: 'Quante gomme invernali abbiamo in deposito?',
    risposta: '128, di cui 36 da riconsegnare entro venerdì.',
    fonte: 'statistiche per area',
    cita: 1,
  },
  'portale-ricambi': {
    disegno: 'portale-ricambi',
    etichetta: 'matricola 2291',
    passi: [
      ['', 'Il cliente apre la sua macchina in 3D'],
      ['', 'Esploso del gruppo riduttore'],
      ['', "Clic sull'ingranaggio"],
      ['', 'Richiesta già col codice interno'],
    ],
    riquadri: [
      [120, 80, 140, 120, 'riduttore'],
      [74, 106, 262, 88, 'esploso'],
      [184, 114, 72, 72, 'ingranaggio Z32'],
      [168, 36, 104, 32, 'codice interno'],
    ],
    domanda: 'Mi serve questo pezzo.',
    risposta: 'Richiesta arrivata in ufficio ricambi, già associata al codice.',
    fonte: 'cod. 40-117-B',
    cita: 3,
  },
};
