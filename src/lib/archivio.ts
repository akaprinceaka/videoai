import { STRUMENTI, type Strumento } from '../data/strumenti'

// Archivio dei prompt: una voce per ogni clip o immagine generata.
// Le voci stanno in localStorage sotto `cva:prompt:<Profilo>`.

export interface VocePrompt {
  id: string
  creata: string // data e ora ISO
  giornoCorso?: number // indice del giorno di corso (0 = primo lunedì)
  strumento: Strumento
  testo: string
  risultato?: string // link al video o all'immagine
  immagine?: string // miniatura compressa, come data URL
  cosaCambierei: string
  voto?: number // da 1 a 5
  preferito?: boolean
}

export const chiaveArchivio = (profilo: string) => `cva:prompt:${profilo}`

/** Id univoco anche senza crypto.randomUUID (che manca su http da un altro dispositivo). */
export function nuovoId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

const normalizza = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/** Tiene le voci che contengono tutte le parole cercate, ignorando maiuscole e accenti. */
export function cerca(voci: VocePrompt[], query: string): VocePrompt[] {
  const parole = normalizza(query).split(/\s+/).filter(Boolean)
  if (parole.length === 0) return voci
  return voci.filter((v) => {
    const testo = normalizza([v.testo, v.cosaCambierei, v.strumento, v.risultato ?? ''].join(' '))
    return parole.every((p) => testo.includes(p))
  })
}

/** Controlla un link scritto a mano; aggiunge https:// se manca. Restituisce null se non è valido. */
export function sistemaLink(testo: string): string | null {
  const t = testo.trim()
  if (!t) return ''
  const conProtocollo = /^https?:\/\//i.test(t) ? t : `https://${t}`
  try {
    const url = new URL(conProtocollo)
    return url.hostname.includes('.') ? url.href : null
  } catch {
    return null
  }
}

// ---------- Backup ----------

interface FileBackup {
  app: 'corso-video-ai'
  versione: 1
  profilo: string
  esportato: string
  voci: VocePrompt[]
}

export function esporta(voci: VocePrompt[], profilo: string) {
  const dati: FileBackup = {
    app: 'corso-video-ai',
    versione: 1,
    profilo,
    esportato: new Date().toISOString(),
    voci,
  }
  const blob = new Blob([JSON.stringify(dati, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `archivio-prompt-${profilo.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const testo = (x: unknown) => (typeof x === 'string' ? x : '')

/** Id stabile ricavato dal contenuto, per le voci importate senza id: reimportando lo stesso file non si duplicano. */
function idDaContenuto(...parti: string[]): string {
  let h = 5381
  for (const c of parti.join('|')) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0
  return `imp-${h.toString(36)}`
}

/** Legge un file di backup. Lancia un Error con un messaggio leggibile se il file non va bene. */
export function leggiBackup(contenuto: string): VocePrompt[] {
  let dati: unknown
  try {
    dati = JSON.parse(contenuto)
  } catch {
    throw new Error('Il file non è un backup valido.')
  }
  const grezze: unknown = (dati as { voci?: unknown } | null)?.voci
  if (!Array.isArray(grezze)) throw new Error('Nel file non ci sono prompt da importare.')

  return grezze
    .filter((v): v is Record<string, unknown> => !!v && typeof v === 'object' && !!testo(v.testo))
    .map((v) => {
      const strumento = STRUMENTI.includes(v.strumento as Strumento) ? (v.strumento as Strumento) : 'Altro'
      const voto = typeof v.voto === 'number' && v.voto >= 1 && v.voto <= 5 ? Math.round(v.voto) : undefined
      return {
        id: testo(v.id) || idDaContenuto(testo(v.testo), testo(v.creata), testo(v.strumento)),
        creata: testo(v.creata) || new Date().toISOString(),
        giornoCorso: typeof v.giornoCorso === 'number' ? v.giornoCorso : undefined,
        strumento,
        testo: testo(v.testo),
        risultato: testo(v.risultato) || undefined,
        immagine: testo(v.immagine).startsWith('data:image/') ? testo(v.immagine) : undefined,
        cosaCambierei: testo(v.cosaCambierei),
        voto,
        preferito: v.preferito === true || undefined,
      }
    })
}

/** Aggiunge le voci importate che non ci sono già (stesso id), dalla più recente. */
export function unisci(esistenti: VocePrompt[], importate: VocePrompt[]) {
  const presenti = new Set(esistenti.map((v) => v.id))
  const nuove = importate.filter((v) => !presenti.has(v.id))
  const voci = [...esistenti, ...nuove].sort((a, b) => b.creata.localeCompare(a.creata))
  return { voci, aggiunte: nuove.length }
}
