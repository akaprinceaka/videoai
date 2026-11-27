import { ABBONAMENTO, BUDGET, MODELLI, REGOLE, type Costo } from '../data/modelli'

const CREDITI_PLUS = 1200

const classeCosto: Record<Costo, string> = {
  gratis: 'costo costo-gratis',
  illimitato: 'costo costo-gratis',
  'pochi crediti': 'costo costo-pochi',
  'molti crediti': 'costo costo-molti',
}

/** Quale modello per quale compito, budget dei crediti e calendario dell'abbonamento. */
export default function GuidaModelli() {
  return (
    <details className="guida-modelli">
      <summary>
        <span className="guida-titolo">Modelli, crediti e abbonamento</span>
        <span className="guida-sottotitolo">Quale modello usare per ogni compito, e quando pagare</span>
      </summary>

      <section>
        <h3>Abbonamento</h3>
        <p className="guida-piano">{ABBONAMENTO.piano}</p>
        <ol className="passi">
          {ABBONAMENTO.passi.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
        <p className="nota-piede">{ABBONAMENTO.nonServe}</p>
      </section>

      <section>
        <h3>Regole per far bastare i crediti</h3>
        <ul className="regole">
          {REGOLE.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Budget per settimana</h3>
        <ul className="budget">
          {BUDGET.map((b) => (
            <li key={b.settimana}>
              <span className="budget-riga">
                <span>Settimana {b.settimana}</span>
                <strong>{Math.round((b.quota / 100) * CREDITI_PLUS)} crediti</strong>
              </span>
              <span className="mini-barra">
                <span style={{ width: `${b.quota}%` }} />
              </span>
              <span className="budget-perche">{b.perché}</span>
            </li>
          ))}
        </ul>
      </section>

      {MODELLI.map((g) => (
        <section key={g.titolo}>
          <h3>{g.titolo}</h3>
          <ul className="scelte">
            {g.scelte.map((s) => (
              <li key={s.compito}>
                <span className="scelta-compito">{s.compito}</span>
                <span className="scelta-modello">
                  <strong>{s.modello}</strong> · {s.dove} <span className={classeCosto[s.costo]}>{s.costo}</span>
                </span>
                {s.nota && <span className="scelta-nota">{s.nota}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="nota-piede">
        I costi esatti in crediti non sono pubblicati da Higgsfield: si leggono sul pulsante Generate, prima di ogni
        generazione. Guide:{' '}
        {ABBONAMENTO.guide.map((r, i) => (
          <span key={r.url}>
            {i > 0 && ' · '}
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.label}
            </a>
          </span>
        ))}
      </p>
    </details>
  )
}
