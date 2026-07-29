import { createFileRoute } from '@tanstack/react-router'
import { useState, useCallback } from 'react'
import {
  GradientPreview,
  ControlPanel,
  type ColorBlob,
  type Preset,
  type GrainSettings,
  type GrainStyle,
  randomGrainSettings,
} from '@/components/gradient'
import { applyGrainToCanvas } from '@/components/gradient/grain'
import { useToast } from '@/components/ui/Toast'

const presets: Preset[] = [
  { name: '极光', colors: ['#00ff87', '#60efff', '#ff00ea'], background: '#0a0a1a' },
  { name: '日落', colors: ['#ff6b6b', '#feca57', '#ff9ff3'], background: '#1a0a0a' },
  { name: '电压', colors: ['#c8f135', '#5eead4', '#38bdf8'], background: '#0a120e' },
  { name: '森林', colors: ['#11998e', '#38ef7d', '#56ab2f'], background: '#0a1a0a' },
  { name: '信号', colors: ['#ff4d4d', '#ff8a5c', '#ffd166'], background: '#120808' },
  { name: '火焰', colors: ['#f12711', '#f5af19', '#eb3349'], background: '#1a0a0a' },
  { name: '糖果', colors: ['#ff6a88', '#ff99ac', '#ffb3c1'], background: '#fff0f3' },
  { name: '深空', colors: ['#2c3e50', '#4ca1af', '#2c3e50'], background: '#0d1117' },
  { name: '晨曦', colors: ['#ffecd2', '#fcb69f', '#86efac'], background: '#fff8f2' },
  { name: '霓虹', colors: ['#00f5ff', '#ff00ff', '#ffff00'], background: '#0a0a0a' },
]

function generateRandomColor(): string {
  const hue = Math.floor(Math.random() * 360)
  const saturation = 70 + Math.floor(Math.random() * 30)
  const lightness = 50 + Math.floor(Math.random() * 30)
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`
}

function generateRandomBlobs(colors: string[]): ColorBlob[] {
  return colors.map((color, index) => ({
    id: `blob-${index}-${Date.now()}`,
    color,
    x: 20 + Math.random() * 60,
    y: 20 + Math.random() * 60,
    size: 40 + Math.random() * 30,
  }))
}

function GradientGenerator() {
  const { addToast } = useToast()
  const [blobs, setBlobs] = useState<ColorBlob[]>(() =>
    generateRandomBlobs(presets[2].colors)
  )
  const [background, setBackground] = useState(presets[2].background)
  const [blurAmount, setBlurAmount] = useState(80)
  const [grain, setGrain] = useState<GrainSettings>({ amount: 18, style: 'medium' })
  const [activePreset, setActivePreset] = useState<string | null>(presets[2].name)
  const [presetsExpanded, setPresetsExpanded] = useState(false)

  const applyPreset = useCallback((preset: Preset) => {
    setBlobs(generateRandomBlobs(preset.colors))
    setBackground(preset.background)
    setActivePreset(preset.name)
    addToast({ type: 'success', message: `已应用 "${preset.name}" 预设` })
  }, [addToast])

  const randomize = useCallback(() => {
    const numColors = 3 + Math.floor(Math.random() * 3)
    const colors = Array.from({ length: numColors }, () => generateRandomColor())
    const isDark = Math.random() > 0.5
    const bg = isDark
      ? `hsl(${Math.floor(Math.random() * 360)}, 20%, 8%)`
      : `hsl(${Math.floor(Math.random() * 360)}, 30%, 95%)`
    const nextGrain = randomGrainSettings()
    setBlobs(generateRandomBlobs(colors))
    setBackground(bg)
    setGrain(nextGrain)
    setActivePreset(null)
    const grainNote =
      nextGrain.amount === 0
        ? '无颗粒'
        : `${nextGrain.style === 'fine' ? '细腻' : nextGrain.style === 'coarse' ? '粗糙' : '胶片'} ${nextGrain.amount}%`
    addToast({ type: 'info', message: `已生成随机渐变 · ${grainNote}` })
  }, [addToast])

  const addBlob = useCallback(() => {
    const newBlob: ColorBlob = {
      id: `blob-${Date.now()}`,
      color: generateRandomColor(),
      x: 30 + Math.random() * 40,
      y: 30 + Math.random() * 40,
      size: 40 + Math.random() * 30,
    }
    setBlobs((prev) => [...prev, newBlob])
    setActivePreset(null)
    addToast({ type: 'success', message: '已添加新颜色' })
  }, [addToast])

  const removeBlob = useCallback((id: string) => {
    setBlobs((prev) => prev.filter((b) => b.id !== id))
    setActivePreset(null)
    addToast({ type: 'info', message: '已移除颜色' })
  }, [addToast])

  const updateBlob = useCallback((id: string, updates: Partial<ColorBlob>) => {
    setBlobs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updates } : b))
    )
    setActivePreset(null)
  }, [])

  const updateGrainAmount = useCallback((amount: number) => {
    setGrain((prev) => ({ ...prev, amount }))
  }, [])

  const updateGrainStyle = useCallback((style: GrainStyle) => {
    setGrain((prev) => ({ ...prev, style }))
  }, [])

  const downloadImage = useCallback(async () => {
    const width = 1920
    const height = 1080
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = background
    ctx.fillRect(0, 0, width, height)

    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = width
    tempCanvas.height = height
    const tempCtx = tempCanvas.getContext('2d')
    if (!tempCtx) return

    for (const blob of blobs) {
      const centerX = (blob.x / 100) * width
      const centerY = (blob.y / 100) * height
      const radius = (blob.size / 100) * Math.min(width, height) / 2

      const gradient = tempCtx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, radius
      )
      gradient.addColorStop(0, blob.color + 'cc')
      gradient.addColorStop(1, blob.color + '00')

      tempCtx.fillStyle = gradient
      tempCtx.beginPath()
      tempCtx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      tempCtx.fill()
    }

    ctx.filter = `blur(${blurAmount}px)`
    ctx.drawImage(tempCanvas, 0, 0)
    ctx.filter = 'none'

    applyGrainToCanvas(ctx, width, height, grain)

    const link = document.createElement('a')
    link.download = `gradient-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()

    addToast({ type: 'success', message: '图片下载成功！' })
  }, [blobs, background, blurAmount, grain, addToast])

  return (
    <div className="min-h-screen bg-[#f4f7f2] pt-24 pb-16 px-5 md:px-10 lg:px-14">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 md:mb-12 max-w-3xl animate-rise">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6b7c30] mb-3">
            Generator
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tighter text-[#0c1210] leading-[0.95]">
            弥散渐变
            <br />
            <span className="text-[#8a9a2e]">生成器</span>
          </h1>
          <p className="mt-4 text-lg text-[#0c1210]/55 font-medium max-w-xl">
            铺满色场，调模糊与颗粒，导出一张有呼吸感的渐变图。
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          <GradientPreview
            blobs={blobs}
            background={background}
            blurAmount={blurAmount}
            grain={grain}
            onRandomize={randomize}
            onDownload={downloadImage}
          />

          <ControlPanel
            presets={presets}
            activePreset={activePreset}
            blurAmount={blurAmount}
            background={background}
            blobs={blobs}
            grain={grain}
            presetsExpanded={presetsExpanded}
            onSelectPreset={applyPreset}
            onTogglePresetsExpanded={() => setPresetsExpanded(!presetsExpanded)}
            onBlurAmountChange={setBlurAmount}
            onBackgroundChange={(color) => {
              setBackground(color)
              setActivePreset(null)
            }}
            onGrainAmountChange={updateGrainAmount}
            onGrainStyleChange={updateGrainStyle}
            onAddBlob={addBlob}
            onUpdateBlob={updateBlob}
            onRemoveBlob={removeBlob}
          />
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/gradient')({
  component: GradientGenerator,
})
