import { Plus } from 'lucide-react'
import { ColorBlob, Preset } from './types'
import { PresetSelector } from './PresetSelector'
import { ColorControl } from './ColorControl'
import { Slider } from '../ui/Slider'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

interface ControlPanelProps {
  presets: Preset[]
  activePreset: string | null
  blurAmount: number
  background: string
  blobs: ColorBlob[]
  presetsExpanded: boolean
  onSelectPreset: (preset: Preset) => void
  onTogglePresetsExpanded: () => void
  onBlurAmountChange: (amount: number) => void
  onBackgroundChange: (color: string) => void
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
  presetsExpanded,
  onSelectPreset,
  onTogglePresetsExpanded,
  onBlurAmountChange,
  onBackgroundChange,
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
