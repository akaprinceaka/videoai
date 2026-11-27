// Trasforma una foto o uno screenshot in una miniatura piccola, da salvare
// in localStorage (circa 5 MB in tutto, condivisi dai due profili).

const LATO_MAX = 512
const CARATTERI_MAX = 60_000 // circa 45 KB di immagine

export async function comprimiImmagine(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Il file scelto non è un’immagine.')

  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    try {
      await img.decode()
    } catch {
      throw new Error('Non riesco a leggere questa immagine.')
    }

    const scala = Math.min(1, LATO_MAX / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scala))
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scala))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Il browser non riesce a elaborare l’immagine.')
    ctx.fillStyle = '#ffffff' // sfondo per le immagini trasparenti
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

    for (const qualita of [0.72, 0.55, 0.4]) {
      const dati = codifica(canvas, qualita)
      if (dati.length <= CARATTERI_MAX) return dati
    }
    return codifica(canvas, 0.3)
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** WebP dove il browser lo sa scrivere, altrimenti JPEG (Safari restituirebbe un PNG enorme). */
function codifica(canvas: HTMLCanvasElement, qualita: number): string {
  const webp = canvas.toDataURL('image/webp', qualita)
  return webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', qualita)
}
