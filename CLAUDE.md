# Contesto del progetto

App web per seguire un corso intensivo di 4 settimane sulla creazione di video con l'AI. La usano due persone: Diego (chi sviluppa l'app) e Virginia, che fanno il corso insieme, ognuno con le proprie consegne.

## Il corso

- Percorso: una settimana per formato. Spot (1), trailer (2), mini film (3), serie in due episodi (4).
- Ritmo: 7 giorni su 7, senza giorni di riposo, tra 3 h 15 e 3 h 40 al giorno, in gran parte pratica.
  - Ogni giorno si apre con la "clip del giorno" (20 min, una clip nuova annotata nell'archivio dei prompt), aggiunta automaticamente da `schedule.ts`.
  - Schema di ogni settimana: da lunedì a mercoledì tecnica e preparazione, giovedì e venerdì produzione, sabato montaggio e consegna, domenica proiezione insieme (feedback reciproco), versione 2, remake di una scena e idea per la settimana dopo.
- Ogni giornata ha contenuti propri: blocchi con i minuti, riferimenti di teoria e strumenti del giorno (perché si usano, passi pratici, guide ufficiali).
- Strumenti gratuiti: Claude (copione, storyboard, prompt), Gemini (immagini con testo), Kling (clip, crediti giornalieri), Veo 3.1 su Google Flow (scene migliori, crediti gratuiti giornalieri; con l'account gratuito non si usa più da AI Studio), ElevenLabs (voce ed effetti), Suno (musica), CapCut o DaVinci Resolve (montaggio e colore), HeyGen (avatar, l'ultimo giorno).
- Strumento a pagamento: Higgsfield Plus mensile (1.200 crediti), scelto il 27 novembre 2026 per lo sconto Black Friday (40 $ il primo mese, poi 59 $). Il mese copre tutto il corso. Si disdice lunedì 21 dicembre (giorno 22) e il 26 dicembre (giorno 27) si spendono i crediti rimasti: sono compiti nel programma. davinci.ai è stato scartato perché vende gli stessi modelli.
- `src/data/modelli.ts` dice quale modello usare per ogni compito (fonte: la guida ufficiale «Models & Routing» di Higgsfield), contiene le regole per risparmiare crediti, il budget per settimana (15/25/30/30%) e il calendario dell'abbonamento. Si vede nel Programma, nella sezione apribile «Modelli, crediti e abbonamento». La regola di fondo: si esplora con le immagini, che con il Plus sono illimitate (Nano Banana, Soul, Seedream), poi una bozza con Seedance 2.0 Fast a 720p, e la versione finale (Seedance 2.0 a 1080p, o il modello specialista) solo per le inquadrature approvate.
- Higgsfield non pubblica il costo in crediti di ogni modello: nel programma c'è solo una fascia (gratis, illimitato, pochi crediti, molti crediti). Non inventare numeri. Per leggerli serve la CLI autenticata (`higgsfield generate cost <modello> ...`, dopo `higgsfield auth login`).
- Il programma completo è in `src/data/course.ts`, che è la fonte di verità per i contenuti. I link sono in `src/data/riferimenti.ts`: sono stati controllati uno per uno (stato HTTP e titolo della pagina). Chi aggiunge un link lo deve verificare allo stesso modo, senza mai inventarne uno.

## Decisioni prese

- Stack: React + TypeScript + Vite. Interfaccia in italiano, pensata prima di tutto per il telefono, con tema chiaro e scuro.
- Nomi di variabili e funzioni in italiano, come nel codice esistente.
- Fino alla tappa 5 i dati stanno in localStorage, separati per profilo (`cva:fatti:<Profilo>`), tramite l'hook `useSalvato` in `src/lib/storage.ts`.
- Si costruisce un pezzo alla volta: ogni tappa deve essere usabile da sola prima di passare alla successiva.
- Archivio dei prompt: voci in `cva:prompt:<Profilo>` (tipo `VocePrompt` in `src/lib/archivio.ts`). Il risultato è un link e/o una miniatura compressa (max 512 px, WebP o JPEG, sotto i 60.000 caratteri, vedi `src/lib/immagini.ts`), salvata come data URL. I video veri non stanno in localStorage: arriveranno con la tappa 3 o 5.
- I salvataggi che possono essere grandi passano da `provaASalvare` (in `storage.ts`) prima di aggiornare lo stato, così se lo spazio è pieno l'utente vede un errore invece di perdere i dati in silenzio.
- La "clip del giorno" è il compito con `clip: true` in `schedule.ts`: da lì si apre il modulo dell'archivio e, salvando, il compito si spunta.

## Tappe

1. [fatta] Oggi: compito del giorno, checklist, barra dei progressi, profili Virginia/Diego, data di inizio.
2. [fatta] Archivio dei prompt: prompt, strumento usato, risultato (link o file), note "cosa cambierei", ricerca.
3. Galleria delle consegne: caricare i video settimana per settimana.
4. Commenti: feedback della proiezione della domenica sotto ogni consegna, scritto dall'altro profilo.
5. Account e sincronizzazione tra dispositivi (backend, per esempio Supabase).
