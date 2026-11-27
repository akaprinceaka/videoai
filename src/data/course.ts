// Contenuti del corso: 4 settimane, 7 giorni su 7, circa 3-3,5 ore al giorno.
// Una settimana per formato: spot, trailer, mini film, serie.
// Ogni giorno ha i suoi blocchi di lavoro, i riferimenti di teoria e gli
// strumenti da usare, con i passi pratici e le guide ufficiali.
// La "clip del giorno" (20 minuti) viene aggiunta a ogni giornata da src/lib/schedule.ts.

import { GUIDE as G, TEORIA as T, type Riferimento } from './riferimenti'

export type { Riferimento }

export type Formato = 'Spot' | 'Trailer' | 'Mini film' | 'Serie'

export interface Blocco {
  minuti: number
  testo: string
  dettaglio?: string
}

export interface StrumentoDelGiorno {
  nome: string
  perché: string
  come: string[] // passi pratici, con prompt di esempio dove serve
  guide: Riferimento[]
}

export interface Giorno {
  titolo: string
  obiettivo: string
  blocchi: Blocco[]
  teoria: Riferimento[]
  strumenti: StrumentoDelGiorno[]
}

export interface Settimana {
  numero: number
  formato: Formato
  titolo: string
  consegna: string
  giorni: Giorno[] // sempre 7, da lunedì a domenica
}

const b = (minuti: number, testo: string, dettaglio?: string): Blocco => ({ minuti, testo, dettaglio })

// ---------- Blocchi che ritornano ogni domenica ----------

const proiezione = (cosa: string) =>
  b(
    30,
    'Proiezione insieme',
    `Guardate i due ${cosa} due volte di fila. Ognuno dice all’altro una cosa che funziona e un punto preciso da migliorare: in quale secondo e cosa cambiare.`,
  )
const controlloCrediti = (quota: string) =>
  b(
    10,
    'Controlla i crediti Higgsfield',
    `In Manage Account → Subscription guarda i crediti rimasti e confrontali con il budget: ${quota}. Se sei sopra, la settimana prossima più bozze con Seedance 2.0 Fast e meno versioni finali.`,
  )
const versione2 = b(
  70,
  'Versione 2',
  'Correggi il punto che ti ha indicato l’altro: rigenera la clip, rifai il taglio, cambia voce o musica. Duplica il progetto prima, così tieni la versione 1 per il confronto.',
)

// ---------- Settimana 1: spot ----------

const settimana1: Giorno[] = [
  {
    titolo: 'Inquadrature e composizione',
    obiettivo: 'Saper nominare ogni tipo di inquadratura e ottenerla in un prompt.',
    blocchi: [
      b(40, 'Teoria: le inquadrature', 'Campo lunghissimo, campo lungo, figura intera, piano americano, piano medio, primo piano, dettaglio. Poi la regola dei terzi. Per ogni inquadratura scrivi a cosa serve.'),
      b(30, 'Analizza 3 spot reali', 'Scegli 3 spot da 30 secondi su YouTube. Conta le inquadrature e scrivi il tipo di ognuna.'),
      b(30, 'Tutorial: immagini con Nano Banana', 'Leggi le guide qui sotto e prova 3 prompt semplici su Higgsfield. Guarda anche la guida «quale modello per quale compito»: la userai tutto il mese.'),
      b(70, 'Pratica: la stessa scena in 6 inquadrature', 'Una tazzina di caffè sul tavolo di un bar. Genera la stessa scena in 6 inquadrature diverse cambiando solo la parte di camera del prompt: soggetto, luce e stile restano identici.'),
      b(15, 'Annota nell’archivio', 'Salva le immagini migliori con il loro prompt: domani le animerai.'),
    ],
    teoria: [T.inquadrature, T.composizione],
    strumenti: [
      {
        nome: 'Higgsfield: Nano Banana (immagini)',
        perché: 'Con il Plus Nano Banana è illimitato: le immagini diventano il primo fotogramma delle clip, e l’inquadratura si decide qui, senza spendere crediti video.',
        come: [
          'Su higgsfield.ai apri Image e scegli Nano Banana. È illimitato solo dal sito, non dalla CLI. In alternativa c’è lo stesso modello su gemini.google.com, gratis con un limite giornaliero.',
          'Imposta il formato (16:9) nel parametro, non solo nel prompt: i modelli non lo deducono dalle parole.',
          'Scrivi frasi intere, non elenchi di parole chiave: soggetto, ambiente, inquadratura, luce, stile.',
          'Esempio: «Foto pubblicitaria di una tazzina di espresso su un tavolo di marmo in un bar romano, piano medio ad altezza del tavolo, luce calda del mattino da una finestra a sinistra, sfondo sfocato, formato 16:9.»',
          'Per cambiare solo l’inquadratura chiedi una modifica dell’immagine precedente: «stessa scena, ora un dettaglio della crema del caffè dall’alto».',
          'Fino al 4 dicembre anche GPT Image 2.6 è illimitato: provalo sulle immagini con un testo (il nome del prodotto).',
        ],
        guide: [G.geminiPrompt, G.higgsModelli, G.higgsPrezzi],
      },
    ],
  },
  {
    titolo: 'Movimenti di camera',
    obiettivo: 'Far muovere la camera in modo voluto, non a caso.',
    blocchi: [
      b(35, 'Teoria: i movimenti di camera', 'Panoramica, inclinazione (tilt), carrellata avanti e indietro (dolly), carrellata laterale, gru, camera a mano, zoom. Per ognuno scrivi che sensazione dà.'),
      b(30, 'Tutorial: Kling, da immagine a video', 'Leggi le due guide di Kling e guarda gli esempi.'),
      b(90, 'Pratica: 4 immagini, 4 movimenti', 'Anima 4 immagini di ieri con 4 movimenti diversi: carrellata in avanti, panoramica, gru dall’alto, camera a mano. Una clip da 5 secondi ciascuna, con i crediti gratuiti di Kling. Poi rifai il movimento più difficile con Higgsfield DOP e confronta.'),
      b(20, 'Confronto', 'Il movimento è quello che hai chiesto? Se no, riscrivi il prompt, rigenera e annota cosa è cambiato.'),
    ],
    teoria: [T.movimenti],
    strumenti: [
      {
        nome: 'Kling',
        perché: 'Anima un’immagine controllando il movimento della camera. Dà crediti gratuiti ogni giorno: usali per le prove.',
        come: [
          'Su kling.ai scegli Video → Image to Video e carica l’immagine di partenza.',
          'Nel prompt descrivi solo cosa si muove: il soggetto, lo sfondo e la camera. Non ridescrivere l’immagine e non chiedere cose che la contraddicono, o Kling taglierà su un’altra scena.',
          'Per la camera usa i controlli dedicati se il tuo piano li offre, altrimenti scrivi il movimento nel prompt: «slow dolly in», «pan left», «crane shot rising», «handheld».',
          'Parti con clip da 5 secondi in modalità standard: costano meno crediti.',
        ],
        guide: [G.klingImmagine, G.klingCamera],
      },
      {
        nome: 'Higgsfield DOP (pochi crediti)',
        perché: 'I movimenti di camera si scelgono da un menu invece di descriverli: utile quando il movimento è il punto della scena.',
        come: [
          'Su Higgsfield apri Video, scegli Higgsfield DOP e carica l’immagine di partenza.',
          'Scegli il movimento dall’elenco dei preset e scrivi nel prompt solo cosa fa il soggetto.',
          'Usa la versione Lite: le versioni Standard e Turbo cambiano solo la velocità di generazione, non lo stile.',
          'Una clip sola oggi: è un confronto, non la produzione.',
        ],
        guide: [G.higgsModelli],
      },
    ],
  },
  {
    titolo: 'Il prompt da regista e la luce',
    obiettivo: 'Scrivere prompt video completi e capire in cosa sono diversi Kling e Veo.',
    blocchi: [
      b(35, 'Teoria: la luce', 'Luce dura e morbida, luce motivata (che viene da una fonte visibile), schema a tre punti, ora dorata, controluce.'),
      b(30, 'Tutorial: i prompt di Kling e Veo', 'Nota la struttura che le due guide hanno in comune: inquadratura e camera, soggetto, azione, ambiente, luce, stile, audio.'),
      b(20, 'Prepara Google Flow', 'Apri Flow, crea un progetto e guarda quanti crediti costa ogni modello di Veo.'),
      b(80, 'Pratica: una scena, tre modelli, tre luci', 'Scrivi un prompt da regista per una scena di 5-8 secondi e generala con Kling (gratis), con Veo 3.1 su Flow (gratis) e con Seedance 2.0 Fast su Higgsfield (pochi crediti). Poi, sul modello migliore, cambia solo la luce (mattino, notte al neon, controluce) e rigenera.'),
      b(15, 'Confronto scritto', 'Cosa fa meglio ciascuno: movimento, volti, luce, audio. Ti servirà per scegliere nelle prossime settimane.'),
    ],
    teoria: [T.luce, T.trePunti],
    strumenti: [
      {
        nome: 'Veo 3.1 (Google Flow)',
        perché: 'Per le scene più importanti: è forte su luce e realismo e genera l’audio insieme al video (voci, effetti, ambiente).',
        come: [
          'Apri labs.google/flow con Chrome o Edge. Con l’account gratuito hai crediti giornalieri da usare per Veo 3.1: controlla il costo di ogni modello prima di generare.',
          'Segui l’ordine: inquadratura e camera, soggetto, azione, ambiente, luce, stile, audio.',
          'Esempio: «Primo piano, lenta carrellata in avanti. Una barista versa il latte in una tazzina disegnando un cuore. Bar di Roma all’alba, luce dorata dalla vetrina. Stile spot pubblicitario, colori caldi. Audio: la macchina del caffè che sibila, brusio leggero.»',
          'Se vuoi partire da un’immagine già fatta, usa la generazione da fotogrammi invece del solo testo.',
        ],
        guide: [G.veoPrompt, G.flowAiuto, G.flowCrediti],
      },
      {
        nome: 'Kling (da testo a video)',
        perché: 'Da confrontare con Veo sullo stesso prompt.',
        come: [
          'Usa la formula della guida: soggetto + movimento del soggetto + scena + (linguaggio di camera + luce + atmosfera).',
          'Una sola azione principale per clip: più azioni in fila vengono peggio.',
        ],
        guide: [G.klingTesto],
      },
      {
        nome: 'Higgsfield: Seedance 2.0 Fast (pochi crediti)',
        perché: 'Seedance è la famiglia predefinita di Higgsfield. La versione Fast serve per le bozze: stesso motore di Seedance 2.0, quindi un prompt approvato si riusa identico per la versione finale.',
        come: [
          'Su Higgsfield apri Video e scegli Seedance 2.0 Fast. Imposta 720p, 16:9 e la durata minima (4-5 secondi).',
          'Leggi il costo sul pulsante Generate prima di generare: è l’abitudine che fa durare i crediti tutto il mese.',
          'Segui la regola della guida di Higgsfield: prima scegli il modello giusto per il compito, poi lavori sulle parole del prompt.',
        ],
        guide: [G.higgsPrompt, G.higgsModelli],
      },
    ],
  },
  {
    titolo: 'Struttura dello spot, copione e storyboard',
    obiettivo: 'Passare da un’idea a un copione di 30 secondi e a uno storyboard con le immagini chiave.',
    blocchi: [
      b(30, 'Teoria: com’è fatto uno spot', 'Gancio, problema, soluzione, beneficio, chiusura con marchio e slogan. Il copione a due colonne: a sinistra cosa si vede, a destra cosa si sente. 30 secondi sono circa 65-80 parole di voce.'),
      b(20, 'Tutorial: scrivere bene per Claude', 'Leggi le buone pratiche: contesto, obiettivo, formato della risposta.'),
      b(50, 'Copione con Claude', 'Inventa un prodotto, scrivi un brief di 5 righe, chiedi 3 idee diverse, scegline una e fatti scrivere il copione a due colonne con i tempi.'),
      b(30, 'Storyboard', 'Dividi il copione in 6-8 inquadrature. Per ognuna scrivi tipo di inquadratura, movimento di camera e cosa si sente.'),
      b(60, 'Immagini chiave', 'Genera con Nano Banana su Higgsfield (illimitato) il primo fotogramma di ogni inquadratura, tutte con lo stesso stile e la stessa palette. Prova 2-3 varianti per inquadratura: qui non costa niente.'),
    ],
    teoria: [T.copioneAV, T.spot, T.storyboard],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'Idee, copione, storyboard e anche i prompt per gli altri strumenti.',
        come: [
          'Dai il contesto: pubblico, durata, tono, cosa deve ricordare chi guarda.',
          'Chiedi formati precisi: «copione in tabella a due colonne, VIDEO e AUDIO, con il minutaggio di ogni riga».',
          'Chiedi più opzioni e poi scegli: «3 idee molto diverse tra loro, una frase ciascuna».',
          'Alla fine chiedi di trasformare ogni riga dello storyboard in un prompt per Gemini con lo stesso stile.',
        ],
        guide: [G.claudePrompt, G.claudeChiaro],
      },
      {
        nome: 'Higgsfield: Nano Banana e GPT Image 2.6 (illimitati)',
        perché: 'Fotogrammi chiave coerenti tra loro, senza consumare crediti.',
        come: [
          'Scrivi una volta sola lo «stile dello spot» (luce, colori, obiettivo, grana) e incollalo identico in ogni prompt.',
          'Se un’immagine è quasi giusta, chiedi una modifica invece di rigenerarla da zero.',
          'Per il fotogramma finale con slogan e marchio usa GPT Image 2.6: è il modello per il testo esatto, illimitato fino al 4 dicembre.',
        ],
        guide: [G.geminiGuida, G.higgsModelli],
      },
    ],
  },
  {
    titolo: 'Produzione: clip e voce',
    obiettivo: 'Generare tutte le clip dello spot e la voce narrante.',
    blocchi: [
      b(20, 'Teoria: la shot list', 'L’elenco delle inquadrature da produrre, in ordine di lavorazione e non di montaggio.'),
      b(25, 'Tutorial: ElevenLabs', 'Leggi le buone pratiche per la sintesi vocale.'),
      b(100, 'Genera le clip', 'Per ogni fotogramma chiave: bozza con Seedance 2.0 Fast a 720p; quando il movimento è giusto, versione finale con Seedance 2.0 a 1080p, stesso prompt. Le 1-2 inquadrature più importanti con Veo 3.1 su Flow (gratis). Chiama i file con il numero dell’inquadratura (01-tazzina.mp4).'),
      b(40, 'Voce narrante', 'Genera la voce con ElevenLabs. Prova 3 voci e 2 interpretazioni diverse della stessa battuta, poi scegli.'),
    ],
    teoria: [T.shotList],
    strumenti: [
      {
        nome: 'ElevenLabs',
        perché: 'Voce narrante e voci dei personaggi, con un piano gratuito mensile.',
        come: [
          'In Text to Speech incolla il testo, scegli una voce dalla libreria e ascolta l’anteprima.',
          'La punteggiatura cambia l’interpretazione: virgole e puntini di sospensione per le pause, frasi brevi per un tono deciso.',
          'Se una parola viene pronunciata male, riscrivila come si legge.',
          'Genera ogni frase a parte: in montaggio potrai spostarle e regolare le pause.',
        ],
        guide: [G.elevenVoce],
      },
      {
        nome: 'Higgsfield: Seedance 2.0 Fast → Seedance 2.0',
        perché: 'Le clip dello spot: bozza economica, poi versione finale solo per ciò che funziona.',
        come: [
          'Lavora seguendo lo storyboard, un’inquadratura alla volta.',
          'Bozza: Seedance 2.0 Fast, 720p, 4-5 secondi, audio spento (la voce e la musica le metti in montaggio).',
          'Finale: Seedance 2.0 a 1080p con lo stesso prompt. Mai 4K: per questo corso non serve e costa molto di più.',
          'Se una bozza non va, cambia una cosa sola (camera, azione o luce) e annotala nell’archivio.',
          'Budget della settimana 1: circa il 15% dei crediti (180 su 1.200).',
        ],
        guide: [G.higgsSeedance, G.higgsModelli],
      },
      {
        nome: 'Veo 3.1 (Google Flow)',
        perché: 'Le 1-2 inquadrature più importanti, con i crediti gratuiti di Flow.',
        come: ['Usa Veo 3.1 Fast per le prove e la qualità piena solo per la versione che tieni.'],
        guide: [G.veoPrompt, G.flowCrediti],
      },
    ],
  },
  {
    titolo: 'Musica, montaggio e consegna',
    obiettivo: 'Montare e consegnare lo spot finito.',
    blocchi: [
      b(25, 'Teoria: i tagli', 'Il taglio sull’azione e le transizioni: quando tagliare netto e quando usare una dissolvenza.'),
      b(30, 'Tutorial: CapCut', 'Segui il tutorial per principianti fino all’esportazione.'),
      b(35, 'Musica con Suno', 'Genera 3-4 tracce strumentali e scegli quella che segue meglio il copione.'),
      b(90, 'Montaggio', 'Prima la voce, poi le clip sopra, poi la musica sotto. Aggiungi slogan e marchio come testo. Esporta in 1080p.'),
      b(15, 'Consegna', 'Guarda lo spot dall’inizio alla fine senza fermarti e annota 3 cose da migliorare.'),
    ],
    teoria: [T.taglioAzione, T.transizioni],
    strumenti: [
      {
        nome: 'Suno',
        perché: 'Musica originale per i vostri video.',
        come: [
          'Attiva Instrumental se non vuoi una voce cantata.',
          'Nello stile scrivi genere, atmosfera, strumenti e tempo, separati da virgole: «cinematic, warm, acoustic guitar and soft piano, 90 bpm, uplifting».',
          'Non usare nomi di artisti reali: descrivi il suono che vuoi.',
          'Genera più versioni e in montaggio tieni solo il pezzo che ti serve.',
        ],
        guide: [G.sunoTesto],
      },
      {
        nome: 'CapCut',
        perché: 'Montaggio semplice e veloce, gratis, anche da telefono.',
        come: [
          'Nuovo progetto, importa clip, voce e musica e trascinali sulla timeline.',
          'Taglia con Dividi (Split) e cancella il pezzo in più.',
          'Abbassa la musica quando parla la voce.',
          'Aggiungi i testi dalla scheda Testo e regola per quanto restano a schermo.',
          'Esporta in 1080p a 30 fotogrammi al secondo.',
        ],
        guide: [G.capcutBase, G.capcutTesto],
      },
    ],
  },
  {
    titolo: 'Proiezione, remake e idea per il trailer',
    obiettivo: 'Migliorare lo spot con il feedback dell’altro e preparare la settimana del trailer.',
    blocchi: [
      proiezione('spot'),
      versione2,
      controlloCrediti('a fine settimana 1 dovresti averne usati al massimo 180 su 1.200 (15%)'),
      b(50, 'Remake di una scena', 'Scegli 5 secondi di uno spot reale che ti piace e rifalli con gli strumenti AI, solo come esercizio. Confronta inquadratura, luce e ritmo.'),
      b(35, 'Prepara la settimana 2', 'Inventa il film di cui farai il trailer: genere, protagonista, cosa vuole, cosa glielo impedisce. Scrivi la logline con Claude.'),
    ],
    teoria: [T.logline],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'Trovare la logline del film.',
        come: [
          'Chiedi 5 logline diverse con la formula: quando [evento], [protagonista] decide di [azione] contro [antagonista].',
          'Scegli quella che ti fa più voglia di vedere il film e riscrivila con parole tue.',
        ],
        guide: [G.claudePrompt],
      },
      {
        nome: 'CapCut',
        perché: 'La versione 2 dello spot.',
        come: ['Duplica il progetto prima di modificarlo, così puoi confrontare le due versioni.'],
        guide: [G.capcutBase],
      },
    ],
  },
]

// ---------- Settimana 2: trailer ----------

const settimana2: Giorno[] = [
  {
    titolo: 'Personaggi coerenti',
    obiettivo: 'Avere lo stesso volto in ogni scena.',
    blocchi: [
      b(30, 'Teoria: il personaggio', 'Cosa vuole (l’obiettivo esterno) e di cosa ha bisogno (il cambiamento interiore). Scrivi le due cose per il tuo protagonista.'),
      b(30, 'Tutorial: Soul ID su Higgsfield', 'Come si crea un personaggio con un volto stabile da riusare in tutte le immagini.'),
      b(70, 'Scheda personaggio', 'Con Soul 2.0 su Higgsfield (generazioni gratuite con il Plus) crea il protagonista e poi la stessa persona da più angolazioni: fronte, tre quarti, profilo, figura intera e 2 espressioni. Vestiti e capelli identici.'),
      b(50, 'Prova di coerenza', 'Crea il Soul ID del protagonista e mettilo in 2 luoghi diversi. Anima le due immagini con Seedance 2.0 Fast a 720p. Il volto resta lo stesso anche in movimento?'),
      b(15, 'Annota cosa rompe la coerenza', 'Luce troppo diversa, angolazione estrema, descrizione cambiata nel prompt…'),
    ],
    teoria: [T.arco, T.desiderioBisogno],
    strumenti: [
      {
        nome: 'Higgsfield: Soul 2.0 e Soul ID',
        perché: 'Soul è il modello di Higgsfield per le persone, e Soul ID tiene lo stesso volto in ogni immagine. Le immagini Soul sono gratuite con il Plus; l’addestramento del Soul ID consuma crediti.',
        come: [
          'Genera prima un ritratto frontale ben illuminato su sfondo neutro: sarà il riferimento principale.',
          'Poi le altre angolazioni, con una descrizione fissa del personaggio (età, viso, capelli, vestiti) incollata identica in ogni prompt.',
          'In Character crea il Soul ID con le immagini migliori. Prima di avviarlo leggi quanti crediti costa.',
          'Da qui in poi i fotogrammi con il protagonista nascono dal Soul ID e diventano il fotogramma iniziale dei video.',
        ],
        guide: [G.higgsPersonaggi, G.higgsModelli],
      },
      {
        nome: 'Kling Elements (alternativa gratuita)',
        perché: 'Con i crediti giornalieri di kling.ai tieni lo stesso personaggio anche nelle clip di prova.',
        come: [
          'Nella libreria Elements crea un elemento con un’immagine principale e fino a 3 immagini aggiuntive da angolazioni diverse.',
          'Richiama l’elemento nella generazione e nel prompt descrivi solo azione, luogo e camera.',
          'Più angolazioni dai, più il volto resta stabile quando la camera gira intorno al personaggio.',
        ],
        guide: [G.klingCoerenza, G.klingElementi],
      },
    ],
  },
  {
    titolo: 'Mondo, palette e locandina',
    obiettivo: 'Dare al film un aspetto riconoscibile.',
    blocchi: [
      b(35, 'Teoria: il colore e il mood board', 'Palette complementari e monocromatiche, cosa comunicano i colori, come si costruisce un mood board.'),
      b(25, 'Analizza 3 locandine del tuo genere', 'Titolo, colori, dove guarda il personaggio, cosa promette la frase di lancio.'),
      b(50, 'Mood board', 'Raccogli 12-15 immagini (film, foto, quadri) e scegli una palette di 4-5 colori.'),
      b(50, 'Ambientazioni', 'Genera 2 luoghi del film con Soul Cinema o Nano Banana su Higgsfield (illimitati), nella palette scelta, con e senza il protagonista.'),
      b(30, 'Locandina', 'Prima versione con titolo, protagonista e frase di lancio.'),
    ],
    teoria: [T.colore, T.moodBoard],
    strumenti: [
      {
        nome: 'Higgsfield: Soul Cinema e Nano Banana (illimitati)',
        perché: 'Luoghi coerenti con la palette, senza consumare crediti.',
        come: [
          'Soul Cinema per il look da film, Nano Banana quando devi modificare un’immagine che hai già.',
          'Nomina i colori nel prompt («palette di blu petrolio e arancio bruciato») e la luce che li produce.',
        ],
        guide: [G.higgsModelli, G.higgsNanoBanana],
      },
      {
        nome: 'Gemini (locandina con il titolo)',
        perché: 'Dopo i primi 7 giorni GPT Image 2.6 su Higgsfield non è più illimitato: per il testo della locandina Gemini è gratis.',
        come: [
          'Per la locandina scrivi il titolo esatto tra virgolette e descrivi carattere e posizione del testo.',
          'Se il testo esce sbagliato, chiedi di correggere solo il testo lasciando invariato il resto.',
        ],
        guide: [G.geminiPro, G.geminiGuida],
      },
    ],
  },
  {
    titolo: 'Struttura e ritmo del trailer',
    obiettivo: 'Progettare il trailer prima di generarlo.',
    blocchi: [
      b(30, 'Teoria: com’è fatto un trailer', 'Presentazione del mondo, conflitto, crescendo, titolo. Perché le scene non vanno in ordine e non si racconta il finale.'),
      b(40, 'Analizza 3 trailer col cronometro', 'Durata media delle inquadrature all’inizio e alla fine, dove cambia la musica, quanti testi a schermo.'),
      b(50, 'Scaletta con Claude', 'La scaletta del trailer in 3 atti con 15-20 inquadrature e i testi a schermo.'),
      b(60, 'Storyboard', 'Il fotogramma chiave di ogni inquadratura con il Soul ID del protagonista e i luoghi già fatti (gratis su Higgsfield).'),
    ],
    teoria: [T.trailer, T.trailerSundance],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'La scaletta del trailer.',
        come: [
          'Dai logline, personaggio e luoghi, e chiedi una tabella: numero, durata, inquadratura, azione, testo a schermo, musica.',
          'Chiedi che le inquadrature si accorcino verso la fine, per il crescendo.',
        ],
        guide: [G.claudeChiaro],
      },
      {
        nome: 'Higgsfield: Soul ID e Nano Banana',
        perché: 'I fotogrammi chiave dello storyboard, gratis.',
        come: [
          'Ogni fotogramma con il protagonista parte dal suo Soul ID.',
          'Per un’altra inquadratura della stessa immagine chiedi una modifica a Nano Banana invece di rigenerare tutto.',
          'Aggiungi alla scaletta una colonna con il modello video di ogni inquadratura: guarda la guida ai modelli nel Programma.',
        ],
        guide: [G.higgsModelli],
      },
    ],
  },
  {
    titolo: 'Produzione con immagini di riferimento',
    obiettivo: 'Generare tutte le clip del trailer con il personaggio coerente.',
    blocchi: [
      b(20, 'Teoria: ripasso della shot list', 'Raggruppa le inquadrature per luogo e personaggio: si produce in quest’ordine.'),
      b(25, 'Tutorial: riferimenti e fotogrammi', 'Riferimenti in Kling 3.0 Omni, fotogramma iniziale e finale in Seedance 2.0 e Kling 3.0.'),
      b(110, 'Genera le clip', 'Bozze con Seedance 2.0 Fast partendo dai fotogrammi dello storyboard. Versioni finali: Seedance 2.0 a 1080p per le clip con il protagonista, Kling 3.0 Omni quando in scena ci sono più personaggi, Veo 3.1 su Flow per le 2-3 scene chiave. Budget della settimana: circa 300 crediti.'),
      b(30, 'Transizioni', 'Con fotogramma iniziale e finale crea 1-2 passaggi fluidi tra due scene.'),
    ],
    teoria: [T.shotList, T.tecnicheCinematografia],
    strumenti: [
      {
        nome: 'Higgsfield: Seedance 2.0 e Kling 3.0 Omni',
        perché: 'Le clip del trailer. Seedance è il modello predefinito; Kling 3.0 Omni prende personaggi, luoghi e stile da immagini diverse.',
        come: [
          'Ogni clip parte da un fotogramma dello storyboard: il modello deve solo animarlo.',
          'Per Kling 3.0 Omni carica come riferimenti separati il personaggio, il luogo e lo stile.',
          'Clip brevi: nei trailer le inquadrature durano 1-3 secondi, quindi genera 4-5 secondi e taglia in montaggio.',
        ],
        guide: [G.higgsSeedance, G.higgsModelli],
      },
      {
        nome: 'Veo 3.1 (Google Flow)',
        perché: 'Le scene chiave, con personaggio e luogo presi dalle tue immagini.',
        come: [
          'Usa le immagini di riferimento (fino a 3) per tenere personaggio, oggetto o luogo.',
          'Con il primo e l’ultimo fotogramma Veo genera il movimento tra due immagini che hai già.',
          'I crediti di Flow sono pochi: prova prima il prompt con Seedance 2.0 Fast e passa a Veo quando funziona.',
        ],
        guide: [G.veoPrompt, G.flowAiuto],
      },
      {
        nome: 'Fotogramma iniziale e finale (Seedance 2.0 o Kling 3.0)',
        perché: 'Transizioni controllate tra due immagini. Su Higgsfield lo fanno Seedance 2.0 e Kling 3.0; sul sito di Kling si usano i crediti gratuiti.',
        come: [
          'Carica due immagini simili come inizio e fine: se sono troppo diverse Kling taglia invece di muovere la camera.',
          'Tieni uguali palette, luce e ambiente nelle due immagini.',
        ],
        guide: [G.klingInizioFine],
      },
    ],
  },
  {
    titolo: 'Sound design e musica',
    obiettivo: 'Far sentire il trailer, non solo vederlo.',
    blocchi: [
      b(35, 'Teoria: sound design e Foley', 'Ambienti, effetti, colpi sui tagli, silenzi. Perché un trailer senza suoni sembra finto.'),
      b(25, 'Tutorial: effetti sonori con ElevenLabs', 'Leggi la guida e genera 3 effetti di prova.'),
      b(50, 'Effetti', 'Gli effetti del trailer: ambiente, passi, porte, colpi sui tagli, un «whoosh» per i titoli.'),
      b(40, 'Musica in crescendo', 'Con Suno 2-3 versioni: scegli quella che cresce nel punto giusto.'),
      b(40, 'Voce', '2-3 battute del protagonista o una voce narrante con ElevenLabs.'),
    ],
    teoria: [T.sound, T.foley],
    strumenti: [
      {
        nome: 'ElevenLabs (effetti sonori)',
        perché: 'Effetti su misura per ogni scena.',
        come: [
          'Descrivi azione, luogo e atmosfera: «passi lenti su ghiaia bagnata, di notte, eco lontano».',
          'Per sequenze complesse genera ogni suono a parte e combinali in montaggio.',
        ],
        guide: [G.elevenEffetti],
      },
      {
        nome: 'Suno',
        perché: 'La musica del trailer.',
        come: [
          'Descrivi la struttura nello stile: «cinematic trailer, slow build, starts with soft piano, builds to full orchestra and drums, big hit at the end».',
          'In montaggio fai coincidere il momento più forte della musica con il titolo.',
        ],
        guide: [G.sunoTesto],
      },
    ],
  },
  {
    titolo: 'Montaggio e consegna del trailer',
    obiettivo: 'Montare il trailer sul ritmo della musica.',
    blocchi: [
      b(20, 'Teoria: tagliare sulla musica', 'J-cut e L-cut: il suono della scena dopo che arriva prima dell’immagine, e viceversa.'),
      b(20, 'Tutorial: testi in CapCut', 'Testi a schermo e loro durata.'),
      b(120, 'Montaggio', 'Prima la musica, poi le clip sui colpi, poi effetti e voce, infine testi a schermo e titolo.'),
      b(25, 'Locandina definitiva', 'Aggiorna la locandina con un fotogramma del trailer.'),
      b(15, 'Consegna', 'Guarda il trailer senza fermarti e annota 3 cose da migliorare.'),
    ],
    teoria: [T.jCut, T.matchCut],
    strumenti: [
      {
        nome: 'CapCut',
        perché: 'Il montaggio del trailer.',
        come: [
          'Metti un marcatore su ogni colpo della musica e taglia le clip su quei punti.',
          'Per i testi a schermo usa sempre lo stesso carattere e tienili 1,5-2 secondi.',
          'Usa le dissolvenze solo quando passa del tempo; per il resto tagli netti.',
        ],
        guide: [G.capcutTesto, G.capcutBase],
      },
    ],
  },
  {
    titolo: 'Proiezione, remake e idea per il mini film',
    obiettivo: 'Migliorare il trailer e preparare la storia della settimana 3.',
    blocchi: [
      proiezione('trailer'),
      versione2,
      controlloCrediti('a fine settimana 2 al massimo 480 (40%)'),
      b(50, 'Remake di un trailer', 'Rifai i primi 10 secondi di un trailer vero: stesso ritmo, stessi tipi di inquadratura, i tuoi personaggi.'),
      b(35, 'Prepara la settimana 3', 'L’idea del corto: un personaggio, un desiderio, un ostacolo, una svolta. Scrivi la logline.'),
    ],
    teoria: [T.corti, T.logline],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'Trovare l’idea del corto.',
        come: [
          'Chiedi 10 idee per un corto di un minuto con un solo luogo e al massimo due personaggi.',
          'Per ogni idea fatti dire desiderio, ostacolo e svolta: scarta quelle dove manca uno dei tre.',
        ],
        guide: [G.claudePrompt],
      },
    ],
  },
]

// ---------- Settimana 3: mini film ----------

const settimana3: Giorno[] = [
  {
    titolo: 'Scrivere una storia breve',
    obiettivo: 'Avere una sceneggiatura di una pagina che regge.',
    blocchi: [
      b(35, 'Teoria: le regole dei corti', 'Un’idea sola, un personaggio, un desiderio, un ostacolo, una svolta. Mostrare invece di spiegare.'),
      b(35, 'Guarda 2-3 cortometraggi brevi', 'Anche fatti con l’AI, su YouTube o Vimeo. Per ognuno scrivi desiderio, ostacolo e svolta.'),
      b(70, 'Sceneggiatura con Claude', 'Dal soggetto (mezza pagina) alla scaletta delle scene, alla sceneggiatura di una pagina (circa un minuto).'),
      b(45, 'Rileggi a voce alta e taglia', 'Ogni battuta che si può mostrare con un’immagine va tolta.'),
    ],
    teoria: [T.corti, T.arco],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'Scrivere e criticare la sceneggiatura.',
        come: [
          'Chiedi il formato di sceneggiatura: intestazione di scena, azione, nome del personaggio, battuta.',
          'Poi chiedi a Claude di fare il lettore critico: «dove si annoia lo spettatore? cosa non si capisce?».',
          'Tieni le battute corte: nelle clip AI le frasi lunghe vengono male.',
        ],
        guide: [G.claudePrompt, G.claudeChiaro],
      },
    ],
  },
  {
    titolo: 'Storyboard e animatic',
    obiettivo: 'Vedere il film prima di generarlo.',
    blocchi: [
      b(30, 'Teoria: storyboard e animatic', 'Come si fa lo storyboard di un corto e perché l’animatic fa risparmiare crediti.'),
      b(25, 'Tutorial: l’animatic in CapCut', 'Immagini con durata fissa, voce e musica provvisorie.'),
      b(75, 'Storyboard', 'Un fotogramma chiave per ogni inquadratura, con il Soul ID di ogni personaggio (gratis su Higgsfield). L’animatic si fa con le immagini: zero crediti video per capire se la storia funziona.'),
      b(30, 'Voci provvisorie', 'Le battute con ElevenLabs, anche con una voce qualsiasi.'),
      b(30, 'Animatic', 'Monta le immagini con voci e musica provvisoria. La durata torna? La storia si capisce?'),
    ],
    teoria: [T.storyboardCorto, T.animatic],
    strumenti: [
      {
        nome: 'Higgsfield: Soul ID e Soul Cinema',
        perché: 'I fotogrammi dello storyboard, gratis.',
        come: [
          'Crea un Soul ID per il secondo personaggio, se ancora non c’è (consuma crediti: guarda il costo prima).',
          'Riusa le schede dei personaggi come partenza e cambia solo azione, inquadratura e luogo.',
        ],
        guide: [G.higgsPersonaggi],
      },
      {
        nome: 'CapCut',
        perché: 'L’animatic.',
        come: [
          'Importa le immagini e dai a ognuna la durata prevista dell’inquadratura.',
          'Un leggero zoom sulle immagini (effetto Ken Burns) aiuta a immaginare il movimento.',
        ],
        guide: [G.capcutBase],
      },
      {
        nome: 'ElevenLabs',
        perché: 'Le voci provvisorie.',
        come: ['Basta una voce dalla libreria: le voci definitive le crei domani.'],
        guide: [G.elevenVoce],
      },
    ],
  },
  {
    titolo: 'Dialoghi e voci dei personaggi',
    obiettivo: 'Far parlare i personaggi in modo credibile.',
    blocchi: [
      b(30, 'Teoria: la regola dei 180 gradi', 'Campo e controcampo, e perché la camera non deve scavalcare la linea tra i due personaggi.'),
      b(30, 'Tutorial: Voice Design e lip sync', 'Come si crea una voce da una descrizione e come si sincronizza il labiale.'),
      b(40, 'Voci', 'Crea una voce diversa per ogni personaggio e genera tutte le battute.'),
      b(70, 'Scena di dialogo', 'Genera campo e controcampo rispettando i 180 gradi, con tre metodi: il labiale su una clip già fatta (Lipsync Studio di Higgsfield o lip sync di Kling), e il dialogo generato direttamente da Veo 3.1 Fast (prima su Flow, gratis).'),
      b(15, 'Confronto', 'Quale metodo funziona meglio per la tua scena? Annotalo.'),
    ],
    teoria: [T.regola180, T.campoControcampo],
    strumenti: [
      {
        nome: 'ElevenLabs (Voice Design)',
        perché: 'Una voce unica per ogni personaggio.',
        come: [
          'Descrivi la voce: età, accento, timbro, ritmo, emozione e qualità audio. Esempio: «voce femminile sui 40 anni, calda, leggermente roca, parla piano, registrazione pulita».',
          'Ogni richiesta dà 3 proposte: salva quella giusta e usala sempre per quel personaggio.',
        ],
        guide: [G.elevenDesign],
      },
      {
        nome: 'Higgsfield: Lipsync Studio',
        perché: 'Il personaggio dice esattamente la battuta registrata con ElevenLabs: è la strada indicata da Higgsfield per chi parla su un testo fisso.',
        come: [
          'Carica l’immagine o la clip del personaggio e la battuta audio.',
          'Volto frontale o di tre quarti, ben illuminato: il labiale viene meglio.',
          'Prova prima su una battuta corta e leggi il costo prima di generare.',
        ],
        guide: [G.higgsLipsync, G.higgsModelli],
      },
      {
        nome: 'Kling (lip sync, crediti gratuiti)',
        perché: 'Il labiale su una clip che hai già.',
        come: [
          'Funziona su personaggi umani, anche 3D o disegnati, con il volto intero e ben visibile.',
          'Carica la battuta fatta con ElevenLabs: se l’audio è più lungo della clip viene tagliato.',
        ],
        guide: [G.klingLabiale],
      },
      {
        nome: 'Veo 3.1 (Google Flow)',
        perché: 'Dialogo, voce e labiale generati insieme.',
        come: [
          'Scrivi la battuta tra virgolette e indica chi la dice e con che tono.',
          'In una clip da 8 secondi stanno una o due frasi brevi.',
          'Finiti i crediti di Flow, usa Veo 3.1 Fast su Higgsfield. La qualità massima solo per la battuta più importante del film.'
        ],
        guide: [G.veoPrompt],
      },
    ],
  },
  {
    titolo: 'Produzione del mini film',
    obiettivo: 'Generare tutte le clip del corto.',
    blocchi: [
      b(20, 'Teoria: continuità tra inquadrature', 'Stessa luce, stessa direzione degli sguardi, stessi oggetti in scena.'),
      b(140, 'Genera le clip', 'Segui lo storyboard e la colonna dei modelli: bozza con Seedance 2.0 Fast, finale con Seedance 2.0 a 1080p. Kling 2.6 per le inquadrature con mani, oggetti, capelli o vestiti in movimento; Hailuo 2.3 per un’azione veloce. Rigenera finché luce e sguardi non tornano, cambiando una cosa alla volta. Budget della settimana: circa 360 crediti.'),
      b(30, 'Effetti sonori', 'Gli effetti di ogni scena con ElevenLabs.'),
    ],
    teoria: [T.regola180, T.tecnicheCinematografia],
    strumenti: [
      {
        nome: 'Higgsfield: Seedance 2.0, Kling 2.6, Hailuo 2.3',
        perché: 'Ogni modello è forte su una cosa diversa: scegliere quello giusto conta più del prompt.',
        come: [
          'Seedance 2.0: il modello predefinito per quasi tutte le inquadrature.',
          'Kling 2.6: quando conta il contatto fisico (tessuti, capelli, oggetti tenuti in mano).',
          'Hailuo 2.3: azione e impatti. Non ha audio, quindi gli effetti li aggiungi tu con ElevenLabs.',
          'Audio del modello spento quando suoni e voci li monti dopo.',
        ],
        guide: [G.higgsModelli, G.higgsSeedance],
      },
      {
        nome: 'Veo 3.1 (Google Flow)',
        perché: 'Le scene chiave.',
        come: ['Usa le immagini di riferimento per personaggio e luogo, e scrivi nel prompt anche l’audio d’ambiente.'],
        guide: [G.veoAnatomia],
      },
      {
        nome: 'ElevenLabs (effetti sonori)',
        perché: 'I suoni della scena.',
        come: ['Un effetto per prompt, descritto con azione, materiale e ambiente.'],
        guide: [G.elevenEffetti],
      },
    ],
  },
  {
    titolo: 'Montaggio e colore',
    obiettivo: 'Montare il corto e dargli un colore unico.',
    blocchi: [
      b(35, 'Teoria: montaggio e colore', 'Taglio sull’azione, J-cut e L-cut nei dialoghi, uso del silenzio. Correzione del colore (rendere le clip uguali) e grading (dare un look).'),
      b(30, 'Tutorial: il colore', 'In CapCut, oppure con la guida gratuita di DaVinci Resolve se vuoi uno strumento più preciso.'),
      b(100, 'Montaggio del corto', 'Segui l’animatic e sostituisci le immagini con le clip. Nei dialoghi usa J-cut e L-cut.'),
      b(30, 'Colore', 'Prima uniforma esposizione e bilanciamento del bianco, poi applica lo stesso look a tutte le clip.'),
    ],
    teoria: [T.taglioAzione, T.jCut, T.colorGrading],
    strumenti: [
      {
        nome: 'CapCut',
        perché: 'Montaggio e colore di base.',
        come: [
          'Nei dialoghi fai partire la voce di chi risponde mezzo secondo prima del suo controcampo (J-cut).',
          'In Regola cambia esposizione, contrasto, temperatura e saturazione, poi copia le impostazioni su tutte le clip della stessa scena.',
        ],
        guide: [G.capcutBase],
      },
      {
        nome: 'DaVinci Resolve (facoltativo)',
        perché: 'Correzione del colore più precisa, nella versione gratuita.',
        come: [
          'Scarica la Beginner’s Guide dalla pagina Training di Blackmagic e segui il capitolo sulla pagina Color.',
          'Importa il montaggio esportato da CapCut e lavora solo sul colore.',
        ],
        guide: [G.davinci],
      },
    ],
  },
  {
    titolo: 'Mix audio, rifinitura e consegna',
    obiettivo: 'Consegnare il mini film finito.',
    blocchi: [
      b(25, 'Teoria: il mix', 'Dialoghi davanti, musica e ambienti sotto, e dove serve il silenzio.'),
      b(40, 'Musica finale', 'Con Suno, seguendo l’emozione delle scene.'),
      b(80, 'Mix e rifinitura', 'Livelli audio, effetti mancanti, titoli di testa e di coda.'),
      b(30, 'Rigenera 1-2 clip che stonano', 'Quelle che rompono la continuità: luce, volto o sguardo sbagliato. Usa i crediti rimasti della settimana, non quelli della prossima.'),
      b(15, 'Consegna', 'Guarda il corto senza fermarti e annota 3 cose da migliorare.'),
    ],
    teoria: [T.sound, T.foley],
    strumenti: [
      {
        nome: 'Suno',
        perché: 'La musica del corto.',
        come: ['Descrivi l’arco emotivo: «quiet and tense at the start, warm and hopeful at the end, piano and strings».'],
        guide: [G.sunoTesto],
      },
      {
        nome: 'CapCut',
        perché: 'Il mix finale.',
        come: [
          'Metti dissolvenze audio brevissime (0,2-0,5 secondi) su ogni taglio, per evitare scatti.',
          'Ascolta il mix anche con le cuffie del telefono: è così che lo sentiranno gli altri.',
        ],
        guide: [G.capcutBase],
      },
    ],
  },
  {
    titolo: 'Proiezione, remake e idea per la serie',
    obiettivo: 'Migliorare il corto e preparare la serie.',
    blocchi: [
      proiezione('mini film'),
      versione2,
      controlloCrediti('a fine settimana 3 al massimo 840 (70%)'),
      b(50, 'Remake di un dialogo', 'Rifai una breve scena di dialogo di un film che ti piace: inquadrature, tagli e pause uguali.'),
      b(35, 'Prepara la settimana 4', 'L’idea della serie: protagonista, mondo, conflitto che dura più episodi. Scrivi la logline.'),
    ],
    teoria: [T.bibbia, T.logline],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'L’idea della serie.',
        come: [
          'Chiedi idee per una serie di episodi da un minuto con pochi luoghi ricorrenti: nelle serie AI la coerenza vale più della varietà.',
          'Per ogni idea fatti dire qual è il conflitto che regge più episodi.',
        ],
        guide: [G.claudePrompt],
      },
    ],
  },
]

// ---------- Settimana 4: serie ----------

const settimana4: Giorno[] = [
  {
    titolo: 'La bibbia della serie',
    obiettivo: 'Mettere per iscritto personaggi, mondo, tono e regole visive.',
    blocchi: [
      b(35, 'Teoria: la bibbia', 'Cos’è, a cosa serve e quali sezioni ha: logline, tono, personaggi, mondo, regole visive, arco della stagione.'),
      b(90, 'Bibbia con Claude', 'Una bibbia di 2 pagine e la trama di 4 episodi (anche se ne farete 2).'),
      b(60, 'Regole visive', 'Palette, luce, inquadrature ricorrenti, stile del titolo. Scrivile come un «blocco di stile» da incollare in ogni prompt.'),
      b(5, 'Disdici il rinnovo di Higgsfield', 'Dalle impostazioni dell’account disdici il rinnovo automatico del Plus: il piano e i crediti restano attivi fino a fine periodo (27 dicembre), poi non paghi i 59 $ del mese dopo.'),
    ],
    teoria: [T.bibbia, T.bibbiaModello],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'Scrivere e tenere la bibbia.',
        come: [
          'Chiedi le sezioni una per una: logline, tono, personaggi (desiderio, bisogno, difetto), mondo, regole visive, trama di ogni episodio.',
          'Salva la bibbia in un file e incollala all’inizio di ogni nuova chat sulla serie.',
        ],
        guide: [G.claudePrompt, G.claudeChiaro],
      },
      {
        nome: 'Higgsfield: abbonamento',
        perché: 'Disdire ora non fa perdere niente e ti evita il rinnovo a sorpresa.',
        come: [
          'Controlla la data di rinnovo passando sull’icona di informazione accanto al contatore dei crediti.',
          'Disdici dalle impostazioni dell’account: il piano resta attivo fino alla fine del periodo pagato.',
        ],
        guide: [G.higgsCrediti, G.higgsPrezzi],
      },
    ],
  },
  {
    titolo: 'La libreria di personaggi e luoghi',
    obiettivo: 'Preparare tutto ciò che si riusa negli episodi.',
    blocchi: [
      b(25, 'Teoria: il riuso', 'Perché le serie riusano luoghi, inquadrature e colori, e come aiuta la coerenza.'),
      b(90, 'Personaggi', 'La scheda e il Soul ID di ogni personaggio su Higgsfield. Riusa quelli delle settimane scorse se tornano nella serie.'),
      b(50, 'Luoghi', '3 luoghi ricorrenti, ognuno in più inquadrature (campo lungo, piano medio, dettaglio).'),
      b(25, 'Archivio', 'Segna come preferiti i prompt di stile, personaggi e luoghi: saranno la vostra libreria.'),
    ],
    teoria: [T.moodBoard, T.colore],
    strumenti: [
      {
        nome: 'Higgsfield: Soul ID, Soul Cinema, Nano Banana',
        perché: 'La libreria della serie, quasi tutta gratis: le immagini sono illimitate, solo i Soul ID nuovi consumano crediti.',
        come: [
          'Usa il blocco di stile della bibbia in ogni prompt, identico.',
          'Dai ai Soul ID il nome del personaggio, così li ritrovi subito.',
          'Per ogni luogo genera campo lungo, piano medio e dettaglio: saranno i fotogrammi iniziali degli episodi.',
        ],
        guide: [G.higgsPersonaggi, G.higgsModelli],
      },
    ],
  },
  {
    titolo: 'Episodio 1: sceneggiatura e cliffhanger',
    obiettivo: 'Scrivere un episodio che finisce con la voglia di vedere il prossimo.',
    blocchi: [
      b(30, 'Teoria: il cliffhanger', 'I tipi principali: pericolo, rivelazione, decisione, mistero.'),
      b(60, 'Sceneggiatura dell’episodio 1', 'Una pagina, con Claude, che finisce con un cliffhanger.'),
      b(50, 'Storyboard', 'I fotogrammi chiave dalla libreria di personaggi e luoghi.'),
      b(50, 'Prime clip', 'Inizia la produzione dalle scene più difficili.'),
    ],
    teoria: [T.cliffhanger],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'Sceneggiatura e cliffhanger.',
        come: ['Chiedi 3 cliffhanger diversi per lo stesso episodio, uno per tipo, e scegli il più forte.'],
        guide: [G.claudePrompt],
      },
      {
        nome: 'Higgsfield: storyboard e bozze',
        perché: 'Storyboard gratis, poi le prime clip in bozza.',
        come: [
          'Parti sempre dalla libreria: non creare personaggi o luoghi nuovi se non servono davvero.',
          'Le prime clip in bozza con Seedance 2.0 Fast; la versione finale domani, quando l’episodio è tutto approvato.',
        ],
        guide: [G.higgsModelli],
      },
    ],
  },
  {
    titolo: 'Episodio 1: produzione e montaggio',
    obiettivo: 'Consegnare l’episodio 1.',
    blocchi: [
      b(15, 'Ripasso', 'La regola dei 180 gradi e il taglio sull’azione.'),
      b(110, 'Produzione', 'Tutte le clip dell’episodio 1.'),
      b(30, 'Voci ed effetti', 'Con le voci dei personaggi già salvate in ElevenLabs.'),
      b(40, 'Montaggio e consegna', 'Montaggio, colore e mix in CapCut.'),
    ],
    teoria: [T.regola180, T.taglioAzione],
    strumenti: [
      {
        nome: 'Higgsfield: Seedance 2.0, Kling 3.0, Veo 3.1',
        perché: 'Le clip dell’episodio 1.',
        come: [
          'Seedance 2.0 a 1080p per le inquadrature approvate in bozza.',
          'Kling 3.0 per una scena con più inquadrature e audio in un colpo solo.',
          'Veo 3.1 (Flow o Higgsfield) per l’inquadratura del cliffhanger: è quella che merita la qualità migliore.',
          'Budget della settimana 4: circa 360 crediti, metà per episodio.',
        ],
        guide: [G.higgsModelli, G.veoPrompt],
      },
      {
        nome: 'ElevenLabs e CapCut',
        perché: 'Voci, effetti e montaggio.',
        come: ['Salva il progetto CapCut dell’episodio 1 come modello: titolo, colore e livelli audio serviranno uguali per l’episodio 2.'],
        guide: [G.elevenVoce, G.capcutBase],
      },
    ],
  },
  {
    titolo: 'Episodio 2: sceneggiatura e produzione',
    obiettivo: 'Un secondo episodio coerente con il primo.',
    blocchi: [
      b(20, 'Teoria: continuità tra episodi', 'Riprendere dal cliffhanger, richiamare l’episodio prima, far avanzare il conflitto.'),
      b(40, 'Sceneggiatura dell’episodio 2', 'Con Claude, partendo dalla bibbia e dal cliffhanger dell’episodio 1.'),
      b(110, 'Produzione', 'Riusa la libreria: stessi personaggi, stessi luoghi, stesso blocco di stile.'),
      b(25, 'Voci', 'Tutte le battute dell’episodio 2.'),
    ],
    teoria: [T.cliffhanger, T.bibbia],
    strumenti: [
      {
        nome: 'Claude',
        perché: 'L’episodio 2.',
        come: ['Incolla bibbia e sceneggiatura dell’episodio 1 e chiedi che l’episodio 2 risolva il cliffhanger e ne apra uno nuovo.'],
        guide: [G.claudeChiaro],
      },
      {
        nome: 'Higgsfield: stessi modelli dell’episodio 1',
        perché: 'Le clip dell’episodio 2. Cambiare modello tra un episodio e l’altro cambia anche il look.',
        come: [
          'Usa gli stessi modelli, la stessa risoluzione e lo stesso blocco di stile dell’episodio 1.',
          'Confronta ogni clip con una dell’episodio 1: se non sembrano della stessa serie, rigenera.',
        ],
        guide: [G.higgsModelli, G.veoAnatomia],
      },
    ],
  },
  {
    titolo: 'Episodio 2: montaggio e trailer della serie',
    obiettivo: 'Chiudere l’episodio 2 e lanciare la serie.',
    blocchi: [
      b(20, 'Ripasso: il trailer', 'Rileggi la struttura del trailer della settimana 2.'),
      b(15, 'Spendi i crediti rimasti', 'I crediti di Higgsfield non passano al mese dopo: usa quelli rimasti per la versione finale delle 2-3 inquadrature peggiori dei due episodi.'),
      b(80, 'Montaggio dell’episodio 2', 'Con il modello dell’episodio 1: stesso titolo, stesso colore, stesso mix.'),
      b(60, 'Trailer della serie', '30 secondi con il materiale dei due episodi e una musica di Suno.'),
      b(30, 'Locandina della serie', 'Con Gemini, nello stile della bibbia.'),
    ],
    teoria: [T.trailer, T.matchCut],
    strumenti: [
      {
        nome: 'CapCut',
        perché: 'Episodio 2 e trailer.',
        come: ['Per il trailer della serie parti dalle inquadrature più forti dei due episodi e non svelare la risposta al primo cliffhanger.'],
        guide: [G.capcutTesto],
      },
      {
        nome: 'Suno',
        perché: 'La musica del trailer della serie.',
        come: ['Usa nel trailer lo stesso tema musicale degli episodi, così la serie si riconosce.'],
        guide: [G.sunoTestiPropri, G.sunoTesto],
      },
      {
        nome: 'Gemini (immagini)',
        perché: 'La locandina.',
        come: ['Titolo esatto tra virgolette, personaggi dalla libreria, palette della bibbia.'],
        guide: [G.geminiPro],
      },
    ],
  },
  {
    titolo: 'Proiezione finale e bilancio',
    obiettivo: 'Vedere quanta strada avete fatto.',
    blocchi: [
      b(45, 'Proiezione finale', 'Episodio 1, episodio 2 e trailer della serie, di entrambi. Feedback reciproco.'),
      b(40, 'Presentazione con avatar', 'Un video di 30-45 secondi in cui un avatar di HeyGen presenta la vostra serie, come un annuncio.'),
      b(50, 'Prima e dopo', 'Riguardate lo spot della settimana 1 e poi l’episodio 2. Scrivete cosa sapete fare adesso che prima non sapevate.'),
      b(40, 'Il vostro ricettario', 'Rileggete l’archivio dei prompt e segnate come preferiti i 10 migliori.'),
    ],
    teoria: [T.bibbiaModello],
    strumenti: [
      {
        nome: 'HeyGen',
        perché: 'Un presentatore virtuale che annuncia la serie.',
        come: [
          'Crea un nuovo progetto video e scegli un avatar dalla libreria pubblica. Il piano gratuito ha limiti di durata e la filigrana.',
          'Incolla il testo dell’annuncio, oppure carica una voce fatta con ElevenLabs.',
          'Metti come sfondo la locandina o una clip della serie.',
        ],
        guide: [G.heygenProgetto, G.heygenStudio],
      },
    ],
  },
]

export const SETTIMANE: Settimana[] = [
  {
    numero: 1,
    formato: 'Spot',
    titolo: 'Linguaggio del video e primo spot',
    consegna: 'Spot di 30 secondi per un prodotto inventato: almeno 5 inquadrature, voce narrante, musica e slogan finale.',
    giorni: settimana1,
  },
  {
    numero: 2,
    formato: 'Trailer',
    titolo: 'Personaggi coerenti e ritmo',
    consegna: 'Trailer di 45-60 secondi del film inventato, con testi a schermo e musica in crescendo, più la locandina.',
    giorni: settimana2,
  },
  {
    numero: 3,
    formato: 'Mini film',
    titolo: 'Storia, dialoghi e montaggio',
    consegna: 'Mini film di 60-90 secondi con almeno una scena di dialogo, effetti sonori e colori uniformi.',
    giorni: settimana3,
  },
  {
    numero: 4,
    formato: 'Serie',
    titolo: 'Una serie in due episodi',
    consegna: 'Episodi 1 e 2 (60-90 secondi ciascuno, il primo con cliffhanger) e trailer della serie di 30 secondi.',
    giorni: settimana4,
  },
]

export const PROFILI = ['Virginia', 'Diego'] as const
export type Profilo = (typeof PROFILI)[number]
