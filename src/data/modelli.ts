// Quale modello per quale compito, e quando pagare.
// Fonti: higgsfield.ai/pricing (piano Plus, letto il 27 novembre 2026) e la guida
// ufficiale "Models & Routing" di Higgsfield. I costi esatti in crediti per modello
// non sono pubblicati: si leggono sul pulsante Generate prima di ogni generazione.

import { GUIDE as G, type Riferimento } from './riferimenti'

/** Quanto pesa un compito sul budget. */
export type Costo = 'gratis' | 'illimitato' | 'pochi crediti' | 'molti crediti'

export interface SceltaModello {
  compito: string
  modello: string
  dove: string
  costo: Costo
  nota?: string
}

export interface GruppoModelli {
  titolo: string
  scelte: SceltaModello[]
}

export const MODELLI: GruppoModelli[] = [
  {
    titolo: 'Immagini: si esplora qui, non con i video',
    scelte: [
      { compito: 'Fotogrammi chiave, storyboard, luoghi', modello: 'Nano Banana', dove: 'Higgsfield (sito)', costo: 'illimitato', nota: 'Anche Seedream 4.5, Seedream 5.0 Lite e Flux.2 Pro sono illimitati con il Plus.' },
      { compito: 'Immagini dal look cinematografico', modello: 'Soul Cinema', dove: 'Higgsfield', costo: 'illimitato', nota: '3.000 generazioni gratuite di Soul V2 e Soul Cinema con il Plus.' },
      { compito: 'Persone e personaggi ricorrenti', modello: 'Soul 2.0 + Soul ID', dove: 'Higgsfield → Character', costo: 'pochi crediti', nota: 'Soul ID tiene stabile il volto. Controlla il costo dell’addestramento prima di avviarlo.' },
      { compito: 'Testo esatto: slogan, titoli, locandine', modello: 'GPT Image 2.6', dove: 'Higgsfield', costo: 'illimitato', nota: 'Illimitato solo per 7 giorni dall’abbonamento (fino al 4 dicembre): fai lì le locandine di prova. Dopo usa Gemini, gratis.' },
    ],
  },
  {
    titolo: 'Video: prima la bozza economica, poi la versione finale',
    scelte: [
      { compito: 'Clip del giorno ed esercizi', modello: 'Kling (crediti giornalieri) o Veo 3.1 su Flow', dove: 'kling.ai, labs.google/flow', costo: 'gratis', nota: 'Mai crediti Higgsfield per gli esercizi.' },
      { compito: 'Bozza: il movimento funziona?', modello: 'Seedance 2.0 Fast, 720p, 4-5 s', dove: 'Higgsfield', costo: 'pochi crediti', nota: 'Stesso motore di Seedance 2.0: il prompt approvato si riusa identico per la versione finale.' },
      { compito: 'Schizzo velocissimo di un’azione', modello: 'Hailuo 02 Fast, 512p', dove: 'Higgsfield', costo: 'pochi crediti', nota: 'Senza audio: va bene per provare l’azione, non per la scena finale.' },
      { compito: 'Un movimento di camera preciso come effetto', modello: 'Higgsfield DOP', dove: 'Higgsfield', costo: 'pochi crediti', nota: 'Movimenti scelti da un menu invece che scritti nel prompt, clip da 3-5 secondi.' },
      { compito: 'Clip finale standard', modello: 'Seedance 2.0 a 1080p', dove: 'Higgsfield', costo: 'molti crediti', nota: 'Solo per inquadrature già approvate in bozza. 4K mai: per questo corso non serve.' },
      { compito: 'Passaggio tra due immagini (inizio e fine)', modello: 'Seedance 2.0 o Kling 3.0', dove: 'Higgsfield', costo: 'molti crediti', nota: 'Prepara bene le due immagini prima: sono il vincolo più forte.' },
      { compito: 'Scena con più inquadrature e audio', modello: 'Kling 3.0', dove: 'Higgsfield', costo: 'molti crediti' },
      { compito: 'Più personaggi e luoghi da riferimenti', modello: 'Kling 3.0 Omni', dove: 'Higgsfield', costo: 'molti crediti' },
      { compito: 'Tessuti, capelli, oggetti tenuti in mano', modello: 'Kling 2.6', dove: 'Higgsfield', costo: 'molti crediti' },
      { compito: 'Dialogo con voce e labiale generati insieme', modello: 'Veo 3.1 Fast', dove: 'Prima Flow (gratis), poi Higgsfield', costo: 'molti crediti', nota: 'La qualità massima di Veo 3.1 solo per l’inquadratura più importante del progetto.' },
      { compito: 'Azione e impatti, audio aggiunto dopo', modello: 'Hailuo 2.3', dove: 'Higgsfield', costo: 'molti crediti' },
      { compito: 'Personaggio che parla su un testo fisso', modello: 'Voce ElevenLabs + Lipsync Studio', dove: 'ElevenLabs, Higgsfield', costo: 'pochi crediti' },
    ],
  },
  {
    titolo: 'Audio e montaggio: restano gratuiti',
    scelte: [
      { compito: 'Voci e effetti sonori', modello: 'ElevenLabs', dove: 'elevenlabs.io', costo: 'gratis', nota: 'Piano gratuito mensile.' },
      { compito: 'Musica', modello: 'Suno', dove: 'suno.com', costo: 'gratis' },
      { compito: 'Montaggio e colore', modello: 'CapCut o DaVinci Resolve', dove: 'sul computer o sul telefono', costo: 'gratis' },
    ],
  },
]

/** Regole per non sprecare crediti. */
export const REGOLE: string[] = [
  'Esplora con le immagini, che sono gratuite o illimitate. Passa al video solo quando l’inquadratura è approvata.',
  'Ogni inquadratura passa da una bozza economica (Seedance 2.0 Fast, 720p, 4-5 secondi) prima della versione finale.',
  'Genera la durata minima che ti serve: in montaggio si taglia, non si allunga.',
  'Se l’audio lo aggiungi in montaggio, spegni l’audio del modello con l’interruttore invece di scrivere «senza suono» nel prompt.',
  'Prima di ogni generazione leggi il costo sul pulsante Generate.',
  'Se una generazione non va, cambia una cosa sola e sai dire quale. Rigenerare a caso brucia crediti.',
  'La clip del giorno si fa con i crediti gratuiti di Kling e Flow, mai con quelli di Higgsfield.',
]

/** Budget indicativo dei 1.200 crediti del Plus, settimana per settimana. */
export const BUDGET: { settimana: number; quota: number; perché: string }[] = [
  { settimana: 1, quota: 15, perché: 'Spot: quasi tutto con strumenti gratuiti, bozze su Higgsfield' },
  { settimana: 2, quota: 25, perché: 'Trailer: molte clip brevi con il personaggio' },
  { settimana: 3, quota: 30, perché: 'Mini film: dialoghi e scene chiave' },
  { settimana: 4, quota: 30, perché: 'Serie: due episodi e trailer, poi si spende il resto' },
]

/** Il calendario dell'abbonamento. */
export const ABBONAMENTO = {
  piano: 'Higgsfield Plus mensile: 1.200 crediti, 40 $ il primo mese con lo sconto Black Friday (fino al 28 novembre, 01:00 ora italiana), poi 59 $',
  passi: [
    'Oggi, 27 novembre: abbonatevi al Plus mensile, non annuale. Il mese va fino al 27 dicembre e copre tutto il corso.',
    'Fino al 4 dicembre (primi 7 giorni): GPT Image 2.6 e Seedream 5.0 Pro sono illimitati. Usateli per locandine e immagini con testo.',
    'Ogni domenica: controllate i crediti rimasti in Manage Account → Subscription e confrontateli con il budget.',
    'Lunedì 21 dicembre: disdite il rinnovo automatico. Il piano resta attivo fino a fine periodo, quindi non perdete niente.',
    'Sabato 26 dicembre: i crediti non passano al mese dopo. Spendete quelli rimasti per rifare le inquadrature peggiori.',
  ],
  nonServe: 'davinci.ai non serve: vende gli stessi modelli (Kling, Seedance, Veo, Nano Banana), quindi pagarlo insieme a Higgsfield vorrebbe dire pagare due volte.',
  guide: [G.higgsPrezzi, G.higgsCrediti, G.higgsModelli] as Riferimento[],
}
