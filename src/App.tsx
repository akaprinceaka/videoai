import { useCallback, useMemo, useState } from 'react'
import Archivio from './components/Archivio'
import GuidaModelli from './components/GuidaModelli'
import ModuloPrompt from './components/ModuloPrompt'
import { PROFILI, SETTIMANE, type Profilo, type Riferimento } from './data/course'
import { chiaveArchivio, nuovoId, unisci, type VocePrompt } from './lib/archivio'
import {
  DURATA_GIORNI,
  GIORNI,
  compitiSettimana,
  dataDelGiorno,
  giornata,
  indiceDelGiorno,
  prossimoLunedi,
  tuttiICompiti,
} from './lib/schedule'
import { provaASalvare, useSalvato } from './lib/storage'

type Vista = 'oggi' | 'programma' | 'archivio'
type Fatti = Record<string, boolean>

/** Il foglio del modulo aperto: la voce da modificare e, se nasce dalla clip del giorno, il compito da spuntare. */
interface ModuloAperto {
  voce: VocePrompt
  nuova: boolean
  compitoId?: string
}

const clamp = (n: number) => Math.min(Math.max(n, 0), DURATA_GIORNI - 1)
const NESSUNA_VOCE: VocePrompt[] = []
const SPAZIO_PIENO =
  'Lo spazio del browser è pieno: il prompt non è stato salvato. Togli l’immagine, oppure fai un backup ed elimina qualche immagine vecchia.'

export default function App() {
  const [profilo, setProfiloSalvato] = useSalvato<Profilo>('cva:profilo', 'Virginia')
  const [inizio, setInizio] = useSalvato<string>('cva:inizio', prossimoLunedi())
  const [fatti, setFatti] = useSalvato<Fatti>(`cva:fatti:${profilo}`, {})
  const [voci, setVoci] = useSalvato<VocePrompt[]>(chiaveArchivio(profilo), NESSUNA_VOCE)
  const [vista, setVista] = useState<Vista>('oggi')
  const [modulo, setModulo] = useState<ModuloAperto | null>(null)

  const setProfilo = (p: Profilo) => {
    setModulo(null)
    setProfiloSalvato(p)
  }

  const indiceOggi = indiceDelGiorno(inizio)
  const [scostamento, setScostamento] = useState(0)
  const indice = clamp(indiceOggi + scostamento)

  const totale = useMemo(() => tuttiICompiti(), [])
  const completati = totale.filter((c) => fatti[c.id]).length
  const percentuale = Math.round((completati / totale.length) * 100)

  const toggle = (id: string) => setFatti((f) => ({ ...f, [id]: !f[id] }))
  const vaiA = (i: number) => {
    setScostamento(clamp(i) - indiceOggi)
    setVista('oggi')
  }

  // ---------- Archivio dei prompt ----------

  const giornoCorrente = indiceOggi >= 0 && indiceOggi < DURATA_GIORNI ? indiceOggi : undefined
  const vuota = (giornoCorso: number | undefined): VocePrompt => ({
    id: nuovoId(),
    creata: new Date().toISOString(),
    giornoCorso,
    strumento: voci[0]?.strumento ?? 'Kling', // di solito si riusa lo strumento dell'ultima volta
    testo: '',
    cosaCambierei: '',
  })

  const apriNuovo = () => setModulo({ voce: vuota(giornoCorrente), nuova: true })
  const apriDaClip = (giornoCorso: number, compitoId: string) =>
    setModulo({ voce: vuota(giornoCorso), nuova: true, compitoId })
  const apriModifica = (voce: VocePrompt) => setModulo({ voce, nuova: false })
  const apriDuplica = (voce: VocePrompt) =>
    setModulo({
      voce: { ...vuota(giornoCorrente ?? voce.giornoCorso), strumento: voce.strumento, testo: voce.testo },
      nuova: true,
    })
  const chiudiModulo = useCallback(() => setModulo(null), [])

  const salvaVoce = (voce: VocePrompt): string | null => {
    if (!modulo) return null
    const lista = modulo.nuova ? [voce, ...voci] : voci.map((v) => (v.id === voce.id ? voce : v))
    // Si prova a scrivere subito: con le immagini lo spazio può finire.
    if (!provaASalvare(chiaveArchivio(profilo), lista)) return SPAZIO_PIENO
    setVoci(lista)
    const { compitoId } = modulo
    if (compitoId) setFatti((f) => ({ ...f, [compitoId]: true }))
    setModulo(null)
    return null
  }

  const importaVoci = (importate: VocePrompt[]): string => {
    const { voci: lista, aggiunte } = unisci(voci, importate)
    if (aggiunte === 0) return 'Nessun prompt nuovo: erano già tutti nell’archivio.'
    if (!provaASalvare(chiaveArchivio(profilo), lista)) return SPAZIO_PIENO
    setVoci(lista)
    return aggiunte === 1 ? 'Importato 1 prompt.' : `Importati ${aggiunte} prompt.`
  }

  const annotatePerGiorno = (giornoCorso: number) => voci.filter((v) => v.giornoCorso === giornoCorso).length

  return (
    <div className="app">
      <header className="testata">
        <div>
          <p className="sovratitolo">Corso di video con l&apos;AI</p>
          <h1>Ciao {profilo}</h1>
        </div>
        <div className="profili" role="group" aria-label="Profilo">
          {PROFILI.map((p) => (
            <button key={p} className={p === profilo ? 'attivo' : ''} onClick={() => setProfilo(p)}>
              {p}
            </button>
          ))}
        </div>
      </header>

      <section className="progresso" aria-label="Progresso del corso">
        <div className="barra">
          <div className="riempimento" style={{ width: `${percentuale}%` }} />
        </div>
        <p>
          {percentuale}% del corso · {completati} di {totale.length} compiti
        </p>
      </section>

      <nav className="schede">
        <button className={vista === 'oggi' ? 'attivo' : ''} onClick={() => setVista('oggi')}>
          Oggi
        </button>
        <button className={vista === 'programma' ? 'attivo' : ''} onClick={() => setVista('programma')}>
          Programma
        </button>
        <button className={vista === 'archivio' ? 'attivo' : ''} onClick={() => setVista('archivio')}>
          Archivio
        </button>
      </nav>

      {vista === 'oggi' && (
        <Oggi
          indice={indice}
          indiceOggi={indiceOggi}
          inizio={inizio}
          fatti={fatti}
          annotate={annotatePerGiorno(indice)}
          onToggle={toggle}
          onAnnota={(compitoId) => apriDaClip(indice, compitoId)}
          onVaiAllArchivio={() => setVista('archivio')}
          onSposta={(d) => setScostamento(clamp(indice + d) - indiceOggi)}
          onTornaAOggi={() => setScostamento(0)}
        />
      )}
      {vista === 'programma' && (
        <Programma fatti={fatti} indiceOggi={indiceOggi} onApri={vaiA} inizio={inizio} onInizio={setInizio} />
      )}
      {vista === 'archivio' && (
        <Archivio
          profilo={profilo}
          voci={voci}
          onNuovo={apriNuovo}
          onModifica={apriModifica}
          onDuplica={apriDuplica}
          onPreferito={(id) => setVoci((l) => l.map((v) => (v.id === id ? { ...v, preferito: !v.preferito } : v)))}
          onElimina={(id) => setVoci((l) => l.filter((v) => v.id !== id))}
          onImporta={importaVoci}
        />
      )}

      {modulo && (
        <ModuloPrompt
          key={modulo.voce.id}
          titolo={modulo.nuova ? 'Nuovo prompt' : 'Modifica prompt'}
          iniziale={modulo.voce}
          onSalva={salvaVoce}
          onAnnulla={chiudiModulo}
        />
      )}
    </div>
  )
}

function Oggi(props: {
  indice: number
  indiceOggi: number
  inizio: string
  fatti: Fatti
  annotate: number // voci dell'archivio legate a questo giorno
  onToggle: (id: string) => void
  onAnnota: (compitoId: string) => void
  onVaiAllArchivio: () => void
  onSposta: (delta: number) => void
  onTornaAOggi: () => void
}) {
  const { indice, indiceOggi, inizio, fatti, annotate, onToggle, onAnnota, onVaiAllArchivio, onSposta, onTornaAOggi } =
    props
  const g = giornata(indice)
  const èOggi = indice === indiceOggi

  let avviso: string | null = null
  if (indiceOggi < 0) avviso = `Il corso inizia ${dataDelGiorno(inizio, 0)}. Intanto puoi dare un'occhiata alla prima giornata.`
  else if (indiceOggi >= DURATA_GIORNI) avviso = 'Il corso è finito. Puoi rivedere qualsiasi giornata.'

  return (
    <main>
      {avviso && <p className="avviso">{avviso}</p>}

      <div className="navigazione-giorno">
        <button onClick={() => onSposta(-1)} disabled={indice === 0} aria-label="Giorno precedente">
          ←
        </button>
        <div className="giorno-titolo">
          <span className={`formato formato-${g.settimana.formato.replace(' ', '-').toLowerCase()}`}>
            {g.settimana.formato}
          </span>
          <h2>
            Settimana {g.settimana.numero} · {GIORNI[g.giorno]}
          </h2>
          <p className="data">
            {dataDelGiorno(inizio, indice)}
            {!èOggi && indiceOggi >= 0 && indiceOggi < DURATA_GIORNI && (
              <button className="link" onClick={onTornaAOggi}>
                Torna a oggi
              </button>
            )}
          </p>
        </div>
        <button onClick={() => onSposta(1)} disabled={indice === DURATA_GIORNI - 1} aria-label="Giorno successivo">
          →
        </button>
      </div>

      <p className="tema">
        <strong>{g.contenuto.titolo}</strong> · {g.tempo}
      </p>
      <p className="obiettivo">{g.contenuto.obiettivo}</p>

      <ul className="compiti">
        {g.compiti.map((c) => (
          <li key={c.id} className={fatti[c.id] ? 'fatto' : ''}>
            <label>
              <input type="checkbox" checked={!!fatti[c.id]} onChange={() => onToggle(c.id)} />
              <span>
                <span className="compito-testo">
                  {c.testo} <span className="minuti">{c.minuti} min</span>
                </span>
                {c.dettaglio && <span className="compito-dettaglio">{c.dettaglio}</span>}
              </span>
            </label>
            {c.clip && (
              <div className="compito-azioni">
                <button className="bottone-piccolo" onClick={() => onAnnota(c.id)}>
                  {annotate > 0 ? 'Annota un’altra clip' : 'Annota nell’archivio'}
                </button>
                {annotate > 0 && (
                  <button className="link" onClick={onVaiAllArchivio}>
                    {annotate === 1 ? '1 annotata' : `${annotate} annotate`}
                  </button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>

      {g.contenuto.teoria.length > 0 && (
        <section className="sezione-giorno" aria-labelledby="titolo-teoria">
          <h3 id="titolo-teoria">Teoria di oggi</h3>
          <ListaRiferimenti riferimenti={g.contenuto.teoria} />
        </section>
      )}

      {g.contenuto.strumenti.length > 0 && (
        <section className="sezione-giorno" aria-labelledby="titolo-strumenti">
          <h3 id="titolo-strumenti">Strumenti di oggi</h3>
          <div className="strumenti">
            {g.contenuto.strumenti.map((s) => (
              <article key={s.nome} className="strumento">
                <h4>{s.nome}</h4>
                <p className="strumento-perche">{s.perché}</p>
                <ol className="passi">
                  {s.come.map((passo) => (
                    <li key={passo}>{passo}</li>
                  ))}
                </ol>
                <ListaRiferimenti riferimenti={s.guide} />
              </article>
            ))}
          </div>
        </section>
      )}

      <p className="nota-piede">
        <strong>Consegna della settimana:</strong> {g.settimana.consegna}
      </p>
      <p className="nota-piede">Le guide sono quasi tutte in inglese: la traduzione automatica del browser funziona bene.</p>
    </main>
  )
}

const fonte = (url: string) => new URL(url).hostname.replace(/^www\./, '')

function ListaRiferimenti({ riferimenti }: { riferimenti: Riferimento[] }) {
  return (
    <ul className="riferimenti">
      {riferimenti.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noreferrer">
            {r.label}
          </a>
          <span className="fonte">{fonte(r.url)}</span>
        </li>
      ))}
    </ul>
  )
}

function Programma(props: {
  fatti: Fatti
  inizio: string
  indiceOggi: number
  onApri: (indice: number) => void
  onInizio: (data: string) => void
}) {
  const { fatti, inizio, indiceOggi, onApri, onInizio } = props
  return (
    <main>
      <label className="impostazione">
        Data di inizio (un lunedì)
        <input type="date" value={inizio} onChange={(e) => e.target.value && onInizio(e.target.value)} />
      </label>

      <GuidaModelli />

      <ol className="settimane">
        {SETTIMANE.map((s) => {
          const compiti = compitiSettimana(s.numero)
          const fattiN = compiti.filter((c) => fatti[c.id]).length
          const pct = Math.round((fattiN / compiti.length) * 100)
          return (
            <li key={s.numero} className="settimana">
              <div className="settimana-testata">
                <span className="settimana-numero">{s.numero}</span>
                <span className="settimana-testo">
                  <span className="settimana-formato">{s.formato}</span>
                  <span className="settimana-titolo">{s.titolo}</span>
                  <span className="settimana-consegna">Consegna: {s.consegna}</span>
                  <span className="mini-barra">
                    <span style={{ width: `${pct}%` }} />
                  </span>
                </span>
              </div>
              <ol className="giorni-settimana">
                {s.giorni.map((giorno, i) => {
                  const indice = (s.numero - 1) * 7 + i
                  const tuttoFatto = giornata(indice).compiti.every((c) => fatti[c.id])
                  return (
                    <li key={i}>
                      <button onClick={() => onApri(indice)} className={indice === indiceOggi ? 'oggi' : ''}>
                        <span className="giorno-nome">{GIORNI[i].slice(0, 3)}</span>
                        <span className="giorno-argomento">{giorno.titolo}</span>
                        {tuttoFatto && <span className="giorno-fatto" aria-label="Completato">✓</span>}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
