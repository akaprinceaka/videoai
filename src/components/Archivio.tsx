import { useEffect, useMemo, useRef, useState } from 'react'
import type { Strumento } from '../data/strumenti'
import { cerca, esporta, leggiBackup, type VocePrompt } from '../lib/archivio'
import { SPAZIO_TOTALE, spazioUsato } from '../lib/storage'
import SchedaPrompt from './SchedaPrompt'

export default function Archivio(props: {
  profilo: string
  voci: VocePrompt[]
  onNuovo: () => void
  onModifica: (voce: VocePrompt) => void
  onDuplica: (voce: VocePrompt) => void
  onPreferito: (id: string) => void
  onElimina: (id: string) => void
  onImporta: (voci: VocePrompt[]) => string // messaggio per l'utente
}) {
  const { profilo, voci, onNuovo, onModifica, onDuplica, onPreferito, onElimina, onImporta } = props
  const [query, setQuery] = useState('')
  const [filtro, setFiltro] = useState<Strumento | null>(null)
  const [soloPreferiti, setSoloPreferiti] = useState(false)
  const [messaggio, setMessaggio] = useState<string | null>(null)
  const inputBackup = useRef<HTMLInputElement>(null)

  // Solo gli strumenti usati davvero, nell'ordine in cui compaiono più spesso.
  const strumentiUsati = useMemo(() => {
    const conteggio = new Map<Strumento, number>()
    for (const v of voci) conteggio.set(v.strumento, (conteggio.get(v.strumento) ?? 0) + 1)
    return [...conteggio.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s)
  }, [voci])

  const visibili = cerca(voci, query).filter(
    (v) => (!filtro || v.strumento === filtro) && (!soloPreferiti || v.preferito),
  )

  // Misurato dopo un attimo: App scrive in localStorage nel suo effetto, che parte dopo i nostri.
  const [spazio, setSpazio] = useState(() => spazioUsato() / SPAZIO_TOTALE)
  useEffect(() => {
    const t = setTimeout(() => setSpazio(spazioUsato() / SPAZIO_TOTALE))
    return () => clearTimeout(t)
  }, [voci])
  const percentualeSpazio = Math.min(100, Math.round(spazio * 100))

  const importa = async (file: File | undefined) => {
    if (!file) return
    try {
      setMessaggio(onImporta(leggiBackup(await file.text())))
    } catch (e) {
      setMessaggio(e instanceof Error ? e.message : 'Importazione non riuscita.')
    } finally {
      if (inputBackup.current) inputBackup.current.value = ''
    }
  }

  const elimina = (v: VocePrompt) => {
    const inizio = v.testo.length > 60 ? `${v.testo.slice(0, 60)}…` : v.testo
    if (window.confirm(`Eliminare questo prompt?\n\n“${inizio}”`)) onElimina(v.id)
  }

  const filtriAttivi = query.trim() !== '' || filtro !== null || soloPreferiti

  return (
    <main>
      <div className="archivio-testata">
        <input
          type="search"
          className="ricerca"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca nei prompt e nelle note"
          aria-label="Cerca nell'archivio"
        />
        <button className="bottone" onClick={onNuovo}>
          + Nuovo
        </button>
      </div>

      {voci.length > 0 && (
        <div className="pillole filtri" role="group" aria-label="Filtri">
          <button
            className={soloPreferiti ? 'pillola attiva' : 'pillola'}
            aria-pressed={soloPreferiti}
            onClick={() => setSoloPreferiti((p) => !p)}
          >
            ♥ Preferiti
          </button>
          {strumentiUsati.map((s) => (
            <button
              key={s}
              className={s === filtro ? 'pillola attiva' : 'pillola'}
              aria-pressed={s === filtro}
              onClick={() => setFiltro((f) => (f === s ? null : s))}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {voci.length === 0 ? (
        <div className="vuoto">
          <p>
            <strong>L’archivio è vuoto.</strong>
          </p>
          <p>
            Ogni giorno annota qui la clip del giorno: il prompt, cosa è uscito e cosa cambieresti. Alla fine del corso
            sarà la tua libreria di prompt che funzionano.
          </p>
        </div>
      ) : visibili.length === 0 ? (
        <div className="vuoto">
          <p>Nessun prompt corrisponde alla ricerca.</p>
          <button
            className="link"
            onClick={() => {
              setQuery('')
              setFiltro(null)
              setSoloPreferiti(false)
            }}
          >
            Togli i filtri
          </button>
        </div>
      ) : (
        <>
          <p className="conteggio">
            {filtriAttivi ? `${visibili.length} di ${voci.length} prompt` : `${voci.length} prompt`}
          </p>
          <div className="schede-prompt">
            {visibili.map((v) => (
              <SchedaPrompt
                key={v.id}
                voce={v}
                onPreferito={() => onPreferito(v.id)}
                onModifica={() => onModifica(v)}
                onDuplica={() => onDuplica(v)}
                onElimina={() => elimina(v)}
              />
            ))}
          </div>
        </>
      )}

      <section className="backup" aria-label="Backup e spazio">
        <div className="spazio">
          <div className={spazio > 0.8 ? 'mini-barra quasi-pieno' : 'mini-barra'}>
            <span style={{ width: `${percentualeSpazio}%` }} />
          </div>
          <p>
            Spazio usato nel browser: {percentualeSpazio}%
            {spazio > 0.8 && ' · fai un backup e togli qualche immagine'}
          </p>
        </div>
        <div className="backup-azioni">
          <button className="bottone-secondario" onClick={() => esporta(voci, profilo)} disabled={voci.length === 0}>
            Esporta backup
          </button>
          <button className="bottone-secondario" onClick={() => inputBackup.current?.click()}>
            Importa backup
          </button>
          <input
            ref={inputBackup}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => importa(e.target.files?.[0])}
          />
        </div>
        {messaggio && (
          <p className="messaggio" role="status">
            {messaggio}
          </p>
        )}
      </section>
    </main>
  )
}
