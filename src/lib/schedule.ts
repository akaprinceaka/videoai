import { SETTIMANE, type Giorno, type Settimana } from '../data/course'

export const GIORNI = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'] as const
export const DURATA_GIORNI = SETTIMANE.length * 7

export interface Compito {
  id: string
  testo: string
  dettaglio?: string
  minuti: number
  clip?: boolean // la "clip del giorno", che si annota nell'archivio dei prompt
}

export interface Giornata {
  indice: number // 0 = primo lunedì del corso
  settimana: Settimana
  giorno: number // 0 = lunedì ... 6 = domenica
  contenuto: Giorno
  tempo: string // durata totale, per esempio "3 h 25 min"
  compiti: Compito[]
}

const CLIP_DEL_GIORNO = {
  clip: true,
  minuti: 20,
  testo: 'Clip del giorno',
  dettaglio: 'Una clip con un’idea nuova, fuori dal progetto della settimana. Annotala nell’archivio: prompt, risultato e cosa cambieresti.',
}

export function formatoDurata(minuti: number): string {
  const h = Math.floor(minuti / 60)
  const m = minuti % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h} h` : `${h} h ${m} min`
}

export function giornata(indice: number): Giornata {
  const settimana = SETTIMANE[Math.floor(indice / 7)]
  const giorno = indice % 7
  const contenuto = settimana.giorni[giorno]
  const compiti = [CLIP_DEL_GIORNO, ...contenuto.blocchi].map((c, n) => ({
    ...c,
    id: `s${settimana.numero}-g${giorno}-${n}`,
  }))
  const minuti = compiti.reduce((tot, c) => tot + c.minuti, 0)
  return { indice, settimana, giorno, contenuto, tempo: formatoDurata(minuti), compiti }
}

export function tuttiICompiti(): Compito[] {
  return Array.from({ length: DURATA_GIORNI }, (_, i) => giornata(i).compiti).flat()
}

export function compitiSettimana(numero: number): Compito[] {
  const inizio = (numero - 1) * 7
  return Array.from({ length: 7 }, (_, i) => giornata(inizio + i).compiti).flat()
}

/** Indice del giorno di corso per una data, partendo da `inizio` (YYYY-MM-DD). */
export function indiceDelGiorno(inizio: string, oggi = new Date()): number {
  const [a, m, g] = inizio.split('-').map(Number)
  const start = Date.UTC(a, m - 1, g)
  const now = Date.UTC(oggi.getFullYear(), oggi.getMonth(), oggi.getDate())
  return Math.round((now - start) / 86_400_000)
}

/** Prossimo lunedì (o oggi se è lunedì), in formato YYYY-MM-DD. */
export function prossimoLunedi(da = new Date()): string {
  const d = new Date(da.getFullYear(), da.getMonth(), da.getDate())
  const offset = (8 - d.getDay()) % 7
  d.setDate(d.getDate() + offset)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

/** Etichetta breve di un giorno di corso, per esempio "Sett. 2 · Mercoledì". */
export function etichettaGiorno(indice: number): string {
  if (indice < 0 || indice >= DURATA_GIORNI) return ''
  return `Sett. ${Math.floor(indice / 7) + 1} · ${GIORNI[indice % 7]}`
}

export function dataDelGiorno(inizio: string, indice: number): string {
  const [a, m, g] = inizio.split('-').map(Number)
  const d = new Date(a, m - 1, g + indice)
  return d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })
}
