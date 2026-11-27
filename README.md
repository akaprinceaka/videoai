# Corso di video con l'AI

App per seguire un corso intensivo di 4 settimane sulla creazione di video con l'AI: una settimana ciascuno per spot, trailer, mini film e serie. Si studia 7 giorni su 7, circa 3-3,5 ore al giorno. Per due persone, Virginia e Diego.

Ogni giornata ha la sua checklist con i tempi, i riferimenti di teoria del giorno e gli strumenti da usare, con i passi pratici e i link alle guide ufficiali.

## Avviarla

Serve [Node.js](https://nodejs.org) (versione 20 o successiva). Dalla cartella del progetto:

```
npm install
npm run dev
```

Poi apri l'indirizzo che compare nel terminale (di solito http://localhost:5173).

## Com'è fatta

- `src/data/course.ts` contiene il programma giorno per giorno: blocchi di lavoro con i minuti, riferimenti di teoria, strumenti con passi e guide, consegna della settimana. Per cambiare i contenuti del corso basta modificare questo file.
- `src/data/riferimenti.ts` raccoglie tutti i link (teoria e guide degli strumenti), controllati a novembre 2026.
- `src/data/modelli.ts` dice quale modello usare per ogni compito su Higgsfield, come far bastare i crediti, il budget per settimana e quando abbonarsi e disdire. Nell'app è nel **Programma**, alla voce «Modelli, crediti e abbonamento».
- `src/lib/schedule.ts` aggiunge a ogni giornata la "clip del giorno", calcola la durata e capisce che giorno di corso è oggi.
- `src/lib/storage.ts` salva i progressi nel browser, separati per profilo.
- `src/lib/archivio.ts` gestisce l'archivio dei prompt: ricerca, backup e importazione. `src/lib/immagini.ts` riduce le immagini a miniature leggere.
- `src/App.tsx` contiene le schermate **Oggi** e **Programma** e collega l'**Archivio** (in `src/components/`).

## Archivio dei prompt

Ogni giorno, dalla "Clip del giorno" in **Oggi**, tocca **Annota nell'archivio**: scrivi il prompt, lo strumento, il link al risultato o uno screenshot, cosa cambieresti e un voto. Salvando, il compito si spunta da solo.

Nella scheda **Archivio** puoi cercare (senza preoccuparti di accenti e maiuscole), filtrare per strumento o preferiti, copiare un prompt e duplicarlo per provarne una variante.

Le immagini vengono ridotte a miniature, ma lo spazio del browser è limitato (circa 5 MB per tutti e due i profili, cioè 100-150 immagini). La barra in fondo all'archivio mostra quanto ne state usando. Ogni tanto usate **Esporta backup**: il file si può reimportare anche su un altro dispositivo, e i prompt già presenti non si duplicano.

## Tappe

- [x] **1. Oggi:** compito del giorno, checklist, barra dei progressi, due profili, data di inizio
- [x] **2. Archivio dei prompt:** prompt, risultato (link o immagine) e note, con ricerca e backup
- [ ] **3. Galleria delle consegne:** caricare i video settimana per settimana
- [ ] **4. Commenti:** il feedback della proiezione della domenica sotto ogni consegna
- [ ] **5. Account e sincronizzazione:** dati condivisi tra i vostri dispositivi (backend, per esempio Supabase)

Fino alla tappa 5 i dati restano nel browser in cui usate l'app: progressi segnati sul telefono non compaiono sul PC.
