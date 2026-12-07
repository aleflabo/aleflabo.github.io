/**
 * Le scene animate delle schede /lavori/<slug> (variante B «Scena», scelta dal
 * committente il 2026-12-07). Testi da testi.md e testi-en.md, sezione «Schede
 * /lavori: tecnologie e scene animate». In inglese solo Procedo e HomeSweatHome:
 * Grip e il Portale non hanno una scheda inglese (`soloItaliano`).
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
  /** Il pulsante che fa ripartire la scena. */
  rivedi: string;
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
    rivedi: '↻ rivedi',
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
    rivedi: '↻ rivedi',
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
    rivedi: '↻ rivedi',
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
    rivedi: '↻ rivedi',
  },
};

/** Le stesse scene sulle schede inglesi: stessi disegni e riquadri, testi da testi-en.md. */
export const sceneEn: Record<string, Scena> = {
  procedo: {
    ...scene.procedo,
    passi: [
      ['00:41', '1. Remove the side guard'],
      ['02:10', '2. Disconnect the proximity sensor'],
      ['04:55', '3. Loosen the four bolts at 25 Nm'],
      ['06:30', '4. Replace the belt'],
    ],
    riquadri: scene.procedo.riquadri.map(([x, y, w, h], i): Riquadro =>
      [x, y, w, h, ['step 1 · guard', 'step 2 · sensor', 'step 3 · bolts ×4', 'step 4 · belt'][i]]),
    domanda: 'What torque for the guard bolts?',
    risposta: '25 Nm, in a cross pattern.',
    fonte: 'step 3 · 04:55',
    rivedi: '↻ replay',
  },
  homesweathome: {
    ...scene.homesweathome,
    etichetta: 'on the laptop · 30 fps',
    passi: [
      ['', 'Recognizes the exercise: squat'],
      ['rep 1', 'Correct form'],
      ['rep 2', 'Correct form'],
      ['rep 3', 'Back leaning too far forward'],
    ],
    riquadri: scene.homesweathome.riquadri.map(([x, y, w, h], i): Riquadro =>
      [x, y, w, h, ['squat', 'squat · rep 1', 'squat · rep 2', 'rep 3 · back'][i]]),
    risposta: '“Keep your chest up.”',
    fonte: 'spoken aloud while you train · no frame leaves the laptop',
    rivedi: '↻ replay',
  },
};
