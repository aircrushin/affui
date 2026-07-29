export type GrainStyle = 'fine' | 'medium' | 'coarse'

export type GrainSettings = {
  amount: number
  style: GrainStyle
}

export const GRAIN_STYLES: { id: GrainStyle; label: string; description: string }[] = [
  { id: 'fine', label: '细腻', description: '高频微粒' },
  { id: 'medium', label: '胶片', description: '经典颗粒' },
  { id: 'coarse', label: '粗糙', description: '粗粝质感' },
]

/** CSS feTurbulence baseFrequency by style */
export const GRAIN_FREQUENCY: Record<GrainStyle, number> = {
  fine: 0.9,
  medium: 0.55,
  coarse: 0.28,
}

/** Canvas noise cell size (px) by style — larger = coarser */
export const GRAIN_CELL_SIZE: Record<GrainStyle, number> = {
  fine: 1,
  medium: 2,
  coarse: 4,
}

export function randomGrainSettings(): GrainSettings {
  const roll = Math.random()
  // ~25% clean, otherwise varied grain
  if (roll < 0.25) {
    return { amount: 0, style: 'medium' }
  }
  const styles: GrainStyle[] = ['fine', 'medium', 'coarse']
  const style = styles[Math.floor(Math.random() * styles.length)]
  const amount = 12 + Math.floor(Math.random() * 48) // 12–59
  return { amount, style }
}

/**
 * Paint film-grain noise onto a canvas context (full rect).
 * `amount` is 0–100 opacity strength.
 */
export function applyGrainToCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  settings: GrainSettings
) {
  if (settings.amount <= 0) return

  const cell = GRAIN_CELL_SIZE[settings.style]
  const tileW = Math.ceil(width / cell)
  const tileH = Math.ceil(height / cell)
  const noise = document.createElement('canvas')
  noise.width = tileW
  noise.height = tileH
  const nctx = noise.getContext('2d')
  if (!nctx) return

  const imageData = nctx.createImageData(tileW, tileH)
  const data = imageData.data
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.floor(Math.random() * 256)
    data[i] = v
    data[i + 1] = v
    data[i + 2] = v
    data[i + 3] = 255
  }
  nctx.putImageData(imageData, 0, 0)

  ctx.save()
  ctx.globalAlpha = Math.min(settings.amount, 100) / 100
  ctx.globalCompositeOperation = 'overlay'
  ctx.imageSmoothingEnabled = settings.style !== 'coarse'
  ctx.drawImage(noise, 0, 0, width, height)
  ctx.restore()
}

/** Stable SVG data-URI for CSS grain overlay (tileable). */
export function grainSvgDataUri(style: GrainStyle): string {
  const freq = GRAIN_FREQUENCY[style]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}
