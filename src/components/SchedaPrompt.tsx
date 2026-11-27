import { useState } from 'react'
import type { VocePrompt } from '../lib/archivio'
import { etichettaGiorno } from '../lib/schedule'

async function copiaTesto(testo: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(testo)
    return true
  } catch {
    // navigator.clipboard manca su http da un altro dispositivo: metodo vecchio.
    const area = document.createElement('textarea')
    area.value = testo
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

const formatoData = (iso: string) =>
  new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })

export default function SchedaPrompt(props: {
  voce: VocePrompt
  onPreferito: () => void
  onModifica: () => void
  onDuplica: () => void
  onElimina: () => void
}) {
  const { voce, onPreferito, onModifica, onDuplica, onElimina } = props
  const [copiato, setCopiato] = useState(false)

  const copia = async () => {
    if (await copiaTesto(voce.testo)) {
      setCopiato(true)
      setTimeout(() => setCopiato(false), 1500)
    }
  }

  const giorno = voce.giornoCorso !== undefined ? etichettaGiorno(voce.giornoCorso) : ''

  return (
    <article className="scheda">
      <div className="scheda-testata">
        <span className="etichetta">{voce.strumento}</span>
        <span className="scheda-quando">
          {giorno ? `${giorno} · ` : ''}
          {formatoData(voce.creata)}
        </span>
        <button
          className={voce.preferito ? 'cuore attivo' : 'cuore'}
          onClick={onPreferito}
          aria-pressed={!!voce.preferito}
          aria-label={voce.preferito ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
        >
          {voce.preferito ? '♥' : '♡'}
        </button>
      </div>

      {voce.immagine && <img className="scheda-immagine" src={voce.immagine} alt="Risultato" loading="lazy" />}

      <p className="scheda-prompt">{voce.testo}</p>

      {voce.voto !== undefined && (
        <p className="scheda-voto" aria-label={`Voto: ${voce.voto} su 5`}>
          {'★'.repeat(voce.voto)}
          <span>{'★'.repeat(5 - voce.voto)}</span>
        </p>
      )}

      {voce.cosaCambierei && (
        <p className="scheda-note">
          <strong>Cosa cambierei:</strong> {voce.cosaCambierei}
        </p>
      )}

      {voce.risultato && (
        <a className="scheda-link" href={voce.risultato} target="_blank" rel="noreferrer">
          Apri il risultato ↗
        </a>
      )}

      <div className="scheda-azioni">
        <button onClick={copia}>{copiato ? 'Copiato!' : 'Copia'}</button>
        <button onClick={onDuplica}>Duplica</button>
        <button onClick={onModifica}>Modifica</button>
        <button className="pericolo" onClick={onElimina}>
          Elimina
        </button>
      </div>
    </article>
  )
}
