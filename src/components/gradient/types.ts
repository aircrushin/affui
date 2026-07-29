export type ColorBlob = {
  id: string
  color: string
  x: number
  y: number
  size: number
}

export type Preset = {
  name: string
  colors: string[]
  background: string
}

export type { GrainStyle, GrainSettings } from './grain'
export { GRAIN_STYLES, randomGrainSettings } from './grain'
