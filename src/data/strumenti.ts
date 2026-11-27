// Strumenti con cui si generano le clip e le immagini del corso.
// L'ordine è quello in cui compaiono nel modulo dell'archivio.

export const STRUMENTI = [
  'Kling',
  'Veo 3.1',
  'Gemini',
  'ChatGPT',
  'Claude',
  'ElevenLabs',
  'Suno',
  'HeyGen',
  'Altro',
] as const

export type Strumento = (typeof STRUMENTI)[number]
