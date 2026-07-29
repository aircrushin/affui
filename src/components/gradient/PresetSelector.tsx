import { Palette, ChevronDown } from 'lucide-react'
import { Preset } from './types'

interface PresetSelectorProps {
  presets: Preset[]
  activePreset: string | null
  onSelectPreset: (preset: Preset) => void
  expanded: boolean
  onToggleExpanded: () => void
}

export function PresetSelector({
  presets,
  activePreset,
  onSelectPreset,
  expanded,
  onToggleExpanded,
}: PresetSelectorProps) {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl p-5 border border-[#0c1210]/8 shadow-[0_12px_40px_-24px_rgba(12,18,16,0.35)]">
      <h2 className="font-display font-bold text-sm tracking-tight mb-4 flex items-center gap-2">
        <Palette size={16} className="text-[#8a9a2e]" />
        风格预设
      </h2>
      <div className="grid grid-cols-2 gap-2.5">
        {(expanded ? presets : presets.slice(0, 4)).map((preset) => (
          <button
            key={preset.name}
            onClick={() => onSelectPreset(preset)}
            className={`relative p-2.5 rounded-lg border-2 transition-all duration-200 group hover:scale-[1.02] text-left ${
              activePreset === preset.name
                ? 'border-[#0c1210] bg-[#0c1210] text-[#f4f7f2] shadow-md'
                : 'border-[#0c1210]/10 hover:border-[#0c1210]/30'
            }`}
          >
            <div
              className="w-full h-11 rounded-md mb-2 overflow-hidden"
              style={{ backgroundColor: preset.background }}
            >
              <div className="flex h-full">
                {preset.colors.map((color, i) => (
                  <div
                    key={i}
                    className="flex-1 blur-md transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <span className="text-sm font-semibold">{preset.name}</span>
            {activePreset === preset.name && (
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--voltage)]" />
            )}
          </button>
        ))}
      </div>
      {presets.length > 4 && (
        <button
          onClick={onToggleExpanded}
          className="w-full mt-3 py-2 text-sm font-semibold text-[#0c1210]/50 hover:text-[#0c1210] hover:bg-[#0c1210]/5 rounded-md transition-all flex items-center justify-center gap-1"
        >
          {expanded ? '收起' : `展开更多 (${presets.length - 4})`}
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      )}
    </div>
  )
}
