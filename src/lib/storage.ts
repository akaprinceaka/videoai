import { useCallback, useEffect, useState } from 'react'

// Per la prima versione i dati restano nel browser (localStorage).
// In una tappa successiva verranno spostati su un backend condiviso.

function leggi<T>(chiave: string, iniziale: T): T {
  try {
    const raw = localStorage.getItem(chiave)
    return raw === null ? iniziale : (JSON.parse(raw) as T)
  } catch {
    return iniziale
  }
}

const èSpazioPieno = (e: unknown) =>
  e instanceof DOMException && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED')

/**
 * Scrive subito il valore e dice se c'era spazio. Da usare prima di salvare
 * dati grandi (le immagini dell'archivio), così l'app può avvisare invece di
 * perdere il salvataggio in silenzio. Se localStorage non è proprio disponibile
 * restituisce true: i dati restano in memoria come per il resto dell'app.
 */
export function provaASalvare(chiave: string, valore: unknown): boolean {
  try {
    localStorage.setItem(chiave, JSON.stringify(valore))
    return true
  } catch (e) {
    return !èSpazioPieno(e)
  }
}

/** Caratteri occupati in localStorage da questa app (il limite tipico è circa 5 milioni). */
export function spazioUsato(): number {
  let totale = 0
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k) totale += k.length + (localStorage.getItem(k)?.length ?? 0)
    }
  } catch {
    /* storage non disponibile */
  }
  return totale
}

export const SPAZIO_TOTALE = 5_000_000

type Aggiorna<T> = T | ((prima: T) => T)

/**
 * Come useState, ma salvato in localStorage sotto `chiave`.
 * Lo stato ricorda a quale chiave appartiene: cambiando chiave (es. cambio
 * profilo) si legge il valore nuovo senza sovrascriverlo con quello vecchio.
 */
export function useSalvato<T>(chiave: string, iniziale: T) {
  const [stato, setStato] = useState(() => ({ chiave, valore: leggi(chiave, iniziale) }))

  let corrente = stato
  if (stato.chiave !== chiave) {
    corrente = { chiave, valore: leggi(chiave, iniziale) }
    setStato(corrente)
  }

  useEffect(() => {
    try {
      localStorage.setItem(stato.chiave, JSON.stringify(stato.valore))
    } catch {
      /* spazio esaurito o storage non disponibile: si continua senza salvare */
    }
  }, [stato])

  const setValore = useCallback(
    (agg: Aggiorna<T>) =>
      setStato((s) => {
        const base = s.chiave === chiave ? s.valore : leggi(chiave, iniziale)
        const valore = typeof agg === 'function' ? (agg as (p: T) => T)(base) : agg
        return { chiave, valore }
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chiave],
  )

  return [corrente.valore, setValore] as const
}
