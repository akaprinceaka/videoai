// Link usati nel programma, raccolti qui per non ripeterli giorno per giorno.
// Ogni link è stato cercato e controllato (novembre 2026). Quasi tutti sono in inglese.

export interface Riferimento {
  label: string
  url: string
}

const r = (label: string, url: string): Riferimento => ({ label, url })

/** Teoria: linguaggio del cinema, scrittura, montaggio, suono. */
export const TEORIA = {
  inquadrature: r('Guida alle inquadrature (StudioBinder)', 'https://www.studiobinder.com/blog/types-of-camera-shots-sizes-in-film/'),
  composizione: r('Regole di composizione e regola dei terzi (StudioBinder)', 'https://www.studiobinder.com/blog/rules-of-shot-composition/'),
  movimenti: r('Tipi di movimenti di camera (StudioBinder)', 'https://www.studiobinder.com/blog/different-types-of-camera-movements-in-film/'),
  luce: r('Tecniche di illuminazione nel cinema (StudioBinder)', 'https://www.studiobinder.com/blog/film-lighting-techniques/'),
  trePunti: r('Lo schema di luce a tre punti (StudioBinder)', 'https://www.studiobinder.com/blog/three-point-lighting/'),
  spot: r('Come fare uno spot che la gente condivide (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-make-a-commercial-people-will-actually-share/'),
  copioneAV: r('Il copione a due colonne video/audio (StudioBinder)', 'https://www.studiobinder.com/blog/av-script-template/'),
  storyboard: r('Come si fa uno storyboard (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-make-a-storyboard/'),
  shotList: r('Come si fa una shot list (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-make-a-shot-list/'),
  tecnicheCinematografia: r('30 tecniche di cinematografia (StudioBinder)', 'https://www.studiobinder.com/blog/30-best-cinematography-techniques-and-tips-you-didnt-learn-in-film-school/'),
  taglioAzione: r('Il taglio sull’azione (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-a-match-on-action-cut/'),
  matchCut: r('Il match cut (StudioBinder)', 'https://www.studiobinder.com/blog/match-cut/'),
  jCut: r('J-cut e L-cut (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-a-j-cut/'),
  transizioni: r('Tipi di transizioni di montaggio (StudioBinder)', 'https://www.studiobinder.com/blog/types-of-editing-transitions-in-film/'),
  logline: r('Come scrivere una logline, con esempi (StudioBinder)', 'https://www.studiobinder.com/blog/write-compelling-logline-examples/'),
  arco: r('L’arco del personaggio (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-a-character-arc-definition/'),
  desiderioBisogno: r('Cosa vuole e di cosa ha bisogno un personaggio (No Film School)', 'https://nofilmschool.com/character-want-vs-need'),
  colore: r('Il colore nel cinema: 50 palette di film (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-use-color-in-film-50-examples-of-movie-color-palettes/'),
  moodBoard: r('Come fare il mood board di un film (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-make-a-film-mood-board/'),
  trailer: r('Come si fa un trailer (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-make-a-movie-trailer/'),
  trailerSundance: r('Consigli di un montatore di trailer (Sundance Institute)', 'https://www.sundance.org/blogs/an-industry-insiders-top-tips-on-cutting-a-trailer-3/'),
  sound: r('Cos’è il sound design (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-sound-design-for-film/'),
  foley: r('Cos’è il Foley (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-a-foley-artist/'),
  corti: r('Regole per scrivere un buon cortometraggio (StudioBinder)', 'https://www.studiobinder.com/blog/rules-for-writing-award-worthy-short-films/'),
  storyboardCorto: r('Lo storyboard di un cortometraggio (StudioBinder)', 'https://www.studiobinder.com/blog/how-to-storyboard-a-short-film/'),
  animatic: r('Cos’è un animatic (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-an-animatic/'),
  regola180: r('La regola dei 180 gradi (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-the-180-degree-rule/'),
  campoControcampo: r('Campo e controcampo, inquadrature di reazione (StudioBinder)', 'https://www.studiobinder.com/blog/shot-reverse-shot/'),
  colorGrading: r('Correzione e grading del colore (StudioBinder)', 'https://www.studiobinder.com/blog/video-color-correction-color-grading-guide/'),
  bibbia: r('Cos’è la bibbia di una serie (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-a-show-bible/'),
  bibbiaModello: r('Modello di bibbia per una serie (StudioBinder)', 'https://www.studiobinder.com/blog/tv-show-pitch-bible-template/'),
  cliffhanger: r('Cos’è un cliffhanger (StudioBinder)', 'https://www.studiobinder.com/blog/what-is-a-cliffhanger-in-a-story/'),
}

/** Guide ufficiali degli strumenti. */
export const GUIDE = {
  geminiPrompt: r('Come scrivere prompt per le immagini di Gemini (Google Developers)', 'https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/'),
  geminiConsigli: r('4 consigli per Nano Banana (Google)', 'https://blog.google/products/gemini/nano-banana-tips/'),
  geminiPro: r('7 consigli per Nano Banana Pro, anche per il testo nelle immagini (Google)', 'https://blog.google/products/gemini/prompting-tips-nano-banana-pro/'),
  geminiGuida: r('Guida ai prompt per immagini (Google DeepMind)', 'https://deepmind.google/models/gemini-image/prompt-guide/'),
  klingImmagine: r('Kling: da immagine a video', 'https://kling.ai/quickstart/image-to-video-guide'),
  klingCamera: r('Kling: controllo della camera', 'https://kling.ai/quickstart/ai-camera-control-guide'),
  klingTesto: r('Kling: guida ai prompt da testo a video', 'https://kling.ai/quickstart/text-to-video-prompt-guide'),
  klingInizioFine: r('Kling: fotogramma iniziale e finale', 'https://kling.ai/quickstart/ai-video-start-end-frames'),
  klingCoerenza: r('Kling: personaggi coerenti con gli Elements', 'https://kling.ai/quickstart/ai-video-character-consistency'),
  klingElementi: r('Kling: la libreria degli Elements', 'https://kling.ai/quickstart/klingai-element-library-3-user-guide'),
  klingLabiale: r('Kling: lip sync', 'https://kling.ai/quickstart/ai-lip-sync-guide'),
  veoPrompt: r('La guida ai prompt di Veo 3.1 (Google Cloud)', 'https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1'),
  veoAnatomia: r('Com’è fatto un prompt per Veo (Google Cloud)', 'https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide'),
  flowAiuto: r('Come iniziare con Google Flow (Guida Google)', 'https://support.google.com/flow/answer/16353333'),
  flowCrediti: r('I crediti di Google Flow (Guida Google)', 'https://support.google.com/flow/answer/16526234'),
  elevenVoce: r('ElevenLabs: buone pratiche per la sintesi vocale', 'https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices'),
  elevenDesign: r('ElevenLabs: creare una voce con Voice Design', 'https://elevenlabs.io/docs/eleven-creative/voices/voice-design'),
  elevenEffetti: r('ElevenLabs: effetti sonori', 'https://elevenlabs.io/docs/overview/capabilities/sound-effects'),
  sunoTesto: r('Suno: la modalità Custom (stile, testo e titolo)', 'https://help.suno.com/en/articles/3197377'),
  sunoTestiPropri: r('Suno: usare testi propri (modalità Custom)', 'https://help.suno.com/en/articles/2415873'),
  capcutBase: r('CapCut: tutorial completo per principianti (in italiano)', 'https://www.capcut.com/it-it/resource/capcut-tutorial-for-beginners'),
  capcutTesto: r('CapCut: aggiungere testi e regolarne i tempi', 'https://www.capcut.com/resource/how-to-add-and-edit-on-screen-text-and-its-timing'),
  davinci: r('DaVinci Resolve: guide gratuite di Blackmagic', 'https://www.blackmagicdesign.com/products/davinciresolve/training'),
  heygenProgetto: r('HeyGen Academy: creare un nuovo progetto', 'https://www.heygen.com/academy/ai-studio/how-to-create-a-new-project'),
  heygenStudio: r('HeyGen: iniziare con l’editor AI Studio', 'https://help.heygen.com/en/articles/11049837-how-to-get-started-with-our-new-editing-studio'),
  higgsModelli: r('Higgsfield: quale modello per quale compito (Models & Routing)', 'https://higgsfield.ai/enterprise-help-center/platform/ai-models'),
  higgsPrompt: r('Higgsfield: come si scrive un prompt', 'https://higgsfield.ai/enterprise-help-center/platform/prompting'),
  higgsSeedance: r('Higgsfield: guida ai prompt di Seedance 2.5', 'https://higgsfield.ai/enterprise-help-center/platform/seedance-prompt-guides'),
  higgsPrezzi: r('Higgsfield: piani, crediti e modelli illimitati', 'https://higgsfield.ai/pricing'),
  higgsCrediti: r('Higgsfield: crediti, saldo e data di rinnovo', 'https://higgsfield.ai/enterprise-help-center/manage-account/buy-credits'),
  higgsPersonaggi: r('Higgsfield: personaggi e Soul ID', 'https://higgsfield.ai/character'),
  higgsCinema: r('Higgsfield: Cinema Studio (camere, obiettivi, movimenti)', 'https://higgsfield.ai/cinematic-video-generator'),
  higgsLipsync: r('Higgsfield: Lipsync Studio', 'https://higgsfield.ai/lipsync-studio'),
  higgsNanoBanana: r('Higgsfield: guida ai prompt di Nano Banana Pro', 'https://higgsfield.ai/nano-banana-pro-prompt-guide'),
  claudePrompt: r('Buone pratiche per scrivere prompt (Claude, in italiano)', 'https://claude.com/it/resources/articles/best-practices-for-prompt-engineering'),
  claudeChiaro: r('Essere chiari e diretti con Claude (documentazione)', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct'),
}
