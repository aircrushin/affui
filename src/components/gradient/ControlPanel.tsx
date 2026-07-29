import { Plus } from 'lucide-react'
import { ColorBlob, Preset } from './types'
import { GrainSettings, GrainStyle, GRAIN_STYLES } from './grain'
import { PresetSelector } from './PresetSelector'
import { ColorControl } from './ColorControl'
import { Slider } from '../ui/Slider'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

interface ControlPanelProps {
  presets: Preset[]
  activePreset: string | null
  blurAmount: number
  background: string
  blobs: ColorBlob[]
  grain: GrainSettings
  presetsExpanded: boolean
  onSelectPreset: (preset: Preset) => void
  onTogglePresetsExpanded: () => void
  onBlurAmountChange: (amount: number) => void
  onBackgroundChange: (color: string) => void
  onGrainAmountChange: (amount: number) => void
  onGrainStyleChange: (style: GrainStyle) => void
  onAddBlob: () => void
  onUpdateBlob: (id: string, updates: Partial<ColorBlob>) => void
  onRemoveBlob: (id: string) => void
}

function Panel({
  title,
  children,
  action,
}: {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl p-5 border border-[#0c1210]/8 shadow-[0_12px_40px_-24px_rgba(12,18,16,0.35)]">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display font-bold text-sm tracking-tight">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  )
}

export function ControlPanel({
  presets,
  activePreset,
  blurAmount,
  background,
  blobs,
  grain,
  presetsExpanded,
  onSelectPreset,
  onTogglePresetsExpanded,
  onBlurAmountChange,
  onBackgroundChange,
  onGrainAmountChange,
  onGrainStyleChange,
  onAddBlob,
  onUpdateBlob,
  onRemoveBlob,
}: ControlPanelProps) {
  return (
    <div className="space-y-5 animate-rise-delay-2">
      <PresetSelector
        presets={presets}
        activePreset={activePreset}
        onSelectPreset={onSelectPreset}
        expanded={presetsExpanded}
        onToggleExpanded={onTogglePresetsExpanded}
      />

      <Panel
        title="模糊度"
        action={
          <span className="text-xs font-mono font-semibold text-[#6b7c30]">
            {blurAmount}px
          </span>
        }
      >
        <Slider
          min="20"
          max="150"
          value={blurAmount}
          onChange={(e) => onBlurAmountChange(Number(e.target.value))}
          className="w-full"
        />
      </Panel>

      <Panel
        title="颗粒感"
        action={
          <span className="text-xs font-mono font-semibold text-[#6b7c30]">
            {grain.amount}%
          </span>
        }
      >
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0c1210]/40 mb-2">
              强度
            </p>
            <Slider
              min="0"
              max="80"
              value={grain.amount}
              onChange={(e) => onGrainAmountChange(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0c1210]/40 mb-2">
              质感
            </p>
            <div className="grid grid-cols-3 gap-2">
              {GRAIN_STYLES.map((item) => {
                const active = grain.style === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onGrainStyleChange(item.id)}
                    className={cn(
                      'rounded-lg border px-2 py-2.5 text-left transition-all duration-200',
                      active
                        ? 'border-[#0c1210] bg-[#0c1210] text-[#f4f7f2] shadow-[0_8px_24px_-16px_rgba(12,18,16,0.55)]'
                        : 'border-[#0c1210]/10 bg-white/50 text-[#0c1210] hover:border-[#0c1210]/25'
                    )}
                  >
                    <span className="block text-xs font-bold tracking-tight">
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        'block text-[10px] mt-0.5',
                        active ? 'text-[#f4f7f2]/65' : 'text-[#0c1210]/40'
                      )}
                    >
                      {item.description}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
          <p className="text-[11px] text-[#0c1210]/45 leading-relaxed">
            随机生成时会一并抽选颗粒强度与质感，也可在此手动微调。
          </p>
        </div>
      </Panel>

      <Panel title="背景颜色">
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={background}
            onChange={(e) => onBackgroundChange(e.target.value)}
            className="w-12 h-12 rounded-md cursor-pointer border-2 border-[#0c1210]/10 overflow-hidden"
          />
          <Input
            type="text"
            value={background}
            onChange={(e) => onBackgroundChange(e.target.value)}
            className="flex-1 font-mono text-sm"
            placeholder="#000000"
          />
        </div>
      </Panel>

      <Panel
        title="自定义颜色"
        action={
          <Button onClick={onAddBlob} variant="outline" size="sm">
            <Plus size={16} />
            添加
          </Button>
        }
      >
        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {blobs.map((blob, index) => (
            <ColorControl
              key={blob.id}
              blob={blob}
              index={index}
              showRemove={blobs.length > 2}
              onColorChange={(color) => onUpdateBlob(blob.id, { color })}
              onSizeChange={(size) => onUpdateBlob(blob.id, { size })}
              onRemove={() => onRemoveBlob(blob.id)}
            />
          ))}
        </div>
      </Panel>
    </div>
  )
}
