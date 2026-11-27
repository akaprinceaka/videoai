import { useEffect, useRef, useState, type FormEvent } from 'react'
import { STRUMENTI } from '../data/strumenti'
import { sistemaLink, type VocePrompt } from '../lib/archivio'
import { comprimiImmagine } from '../lib/immagini'
import { etichettaGiorno } from '../lib/schedule'

/** Foglio a comparsa per scrivere o modificare una voce dell'archivio. */
export default function ModuloPrompt(props: {
  titolo: string
  iniziale: VocePrompt
  onSalva: (voce: VocePrompt) => string | null // restituisce un errore, o null se è andata bene
  onAnnulla: () => void
}) {
  const { titolo, iniziale, onSalva, onAnnulla } = props
  const [bozza, setBozza] = useState(iniziale)
  const [link, setLink] = useState(iniziale.risultato ?? '')
  const [errore, setErrore] = useState<string | null>(null)
  const [caricando, setCaricando] = useState(false)
  const inputFile = useRef<HTMLInputElement>(null)

  const cambia = (parte: Partial<VocePrompt>) => setBozza((b) => ({ ...b, ...parte }))

  // Esc chiude il foglio; la pagina sotto non scorre mentre è aperto.
  useEffect(() => {
    const tasto = (e: KeyboardEvent) => e.key === 'Escape' && onAnnulla()
    window.addEventListener('keydown', tasto)
    const prima = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', tasto)
      document.body.style.overflow = prima
    }
  }, [onAnnulla])

  const scegliImmagine = async (file: File | undefined) => {
    if (!file) return
    setCaricando(true)
    setErrore(null)
    try {
      cambia({ immagine: await comprimiImmagine(file) })
    } catch (e) {
      setErrore(e instanceof Error ? e.message : 'Immagine non valida.')
    } finally {
      setCaricando(false)
      if (inputFile.current) inputFile.current.value = ''
    }
  }

  const invia = (e: FormEvent) => {
    e.preventDefault()
    if (!bozza.testo.trim()) return setErrore('Scrivi il prompt prima di salvare.')
    const risultato = sistemaLink(link)
    if (risultato === null) return setErrore('Il link del risultato non sembra valido.')
    const errore = onSalva({
      ...bozza,
      testo: bozza.testo.trim(),
      cosaCambierei: bozza.cosaCambierei.trim(),
      risultato: risultato || undefined,
    })
    setErrore(errore)
  }

  const giorno = bozza.giornoCorso !== undefined ? etichettaGiorno(bozza.giornoCorso) : ''

  return (
    <div className="velo" onClick={onAnnulla}>
      <form
        className="foglio"
        onClick={(e) => e.stopPropagation()}
        onSubmit={invia}
        noValidate // il link lo controlla sistemaLink, che accetta anche indirizzi senza https://
        role="dialog"
        aria-modal="true"
        aria-labelledby="titolo-modulo"
      >
        <div className="foglio-testata">
          <h2 id="titolo-modulo">{titolo}</h2>
          {giorno && <span className="etichetta">{giorno}</span>}
        </div>

        <fieldset className="campo">
          <legend>Strumento</legend>
          <div className="pillole">
            {STRUMENTI.map((s) => (
              <button
                key={s}
                type="button"
                className={s === bozza.strumento ? 'pillola attiva' : 'pillola'}
                aria-pressed={s === bozza.strumento}
                onClick={() => cambia({ strumento: s })}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="campo">
          Prompt
          <textarea
            rows={5}
            value={bozza.testo}
            onChange={(e) => cambia({ testo: e.target.value })}
            placeholder="Soggetto, azione, camera, luce, stile…"
            autoFocus
            // Con "Duplica" il testo c'è già: il cursore va in fondo, dove si aggiunge la variante.
            onFocus={(e) => e.target.setSelectionRange(e.target.value.length, e.target.value.length)}
          />
        </label>

        <label className="campo">
          <span>
            Link al risultato <span className="facoltativo">(facoltativo)</span>
          </span>
          <input
            type="url"
            inputMode="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://…"
          />
        </label>

        <div className="campo">
          <span>
            Immagine <span className="facoltativo">(uno screenshot del risultato)</span>
          </span>
          {bozza.immagine ? (
            <div className="anteprima">
              <img src={bozza.immagine} alt="Anteprima del risultato" />
              <button type="button" className="link" onClick={() => cambia({ immagine: undefined })}>
                Togli immagine
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="bottone-secondario"
              onClick={() => inputFile.current?.click()}
              disabled={caricando}
            >
              {caricando ? 'Preparo l’immagine…' : 'Scegli immagine'}
            </button>
          )}
          <input
            ref={inputFile}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => scegliImmagine(e.target.files?.[0])}
          />
        </div>

        <label className="campo">
          Cosa cambierei
          <textarea
            rows={3}
            value={bozza.cosaCambierei}
            onChange={(e) => cambia({ cosaCambierei: e.target.value })}
            placeholder="Cosa è venuto male, cosa proverei la prossima volta"
          />
        </label>

        <fieldset className="campo">
          <legend>Com’è venuta</legend>
          <div className="voto" role="radiogroup" aria-label="Voto">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={bozza.voto === n}
                aria-label={`${n} su 5`}
                className={bozza.voto !== undefined && n <= bozza.voto ? 'stella piena' : 'stella'}
                onClick={() => cambia({ voto: bozza.voto === n ? undefined : n })}
              >
                ★
              </button>
            ))}
          </div>
        </fieldset>

        {errore && (
          <p className="errore" role="alert">
            {errore}
          </p>
        )}

        <div className="foglio-azioni">
          <button type="button" className="bottone-secondario" onClick={onAnnulla}>
            Annulla
          </button>
          <button type="submit" className="bottone" disabled={caricando}>
            Salva
          </button>
        </div>
      </form>
    </div>
  )
}
