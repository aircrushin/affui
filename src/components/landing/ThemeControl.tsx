import { Shuffle, X, Check } from 'lucide-react'
import { ColorTheme, colorThemes } from './types'

interface ThemeControlProps {
  currentTheme: ColorTheme
  onThemeChange: (theme: ColorTheme) => void
  onRandomTheme: () => void
  isOpen: boolean
  onToggle: () => void
  triggerButton?: React.ReactNode
}

export function ThemeControl({
  currentTheme,
  onThemeChange,
  onRandomTheme,
  isOpen,
  onToggle,
}: ThemeControlProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onToggle}
      />

      <div
        className={`fixed top-1/2 right-4 md:right-6 -translate-y-1/2 z-40 bg-[#0c1210] text-[#f4f7f2] rounded-xl shadow-2xl border border-white/10 p-5 transition-all duration-400 ease-out ${
          isOpen
            ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-x-8 scale-95 pointer-events-none'
        }`}
        style={{ width: 'min(320px, calc(100vw - 2rem))' }}
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--voltage)]">
                Theme
              </p>
              <h3 className="font-display font-bold text-xl tracking-tight mt-0.5">色彩主题</h3>
            </div>
            <button
              onClick={onToggle}
              className="p-2 rounded-md hover:bg-white/10 transition-colors"
              title="关闭"
            >
              <X size={18} className="text-white/50" />
            </button>
          </div>

          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
            <p className="text-[10px] text-white/40 font-semibold uppercase tracking-wider mb-2">
              当前 · {currentTheme.name}
            </p>
            <div className="flex gap-1.5">
              {currentTheme.colors.map((color, i) => (
                <div
                  key={i}
                  className="flex-1 h-9 rounded-md transition-transform hover:scale-105"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          <button
            onClick={onRandomTheme}
            className="w-full py-3 px-4 rounded-md bg-[var(--voltage)] text-[var(--ink)] font-bold flex items-center justify-center gap-2 hover:brightness-105 transition-all active:scale-[0.98]"
          >
            <Shuffle size={17} />
            随机生成主题
          </button>

          <div className="space-y-3">
            <p className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">
              预设主题
            </p>
            <div className="grid grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
              {colorThemes.map((theme) => {
                const isSelected = currentTheme.id === theme.id
                return (
                  <button
                    key={theme.id}
                    onClick={() => onThemeChange(theme)}
                    className={`relative p-2.5 rounded-lg border transition-all duration-200 hover:scale-[1.02] text-left ${
                      isSelected
                        ? 'border-[var(--voltage)] bg-[var(--voltage)]/10'
                        : 'border-white/10 hover:border-white/25 hover:bg-white/5'
                    }`}
                    title={theme.name}
                  >
                    {isSelected && (
                      <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[var(--voltage)] rounded-full flex items-center justify-center">
                        <Check size={11} className="text-[var(--ink)]" strokeWidth={3} />
                      </div>
                    )}
                    <div className="flex gap-0.5 mb-2 overflow-hidden rounded-md">
                      {theme.colors.slice(0, 4).map((color, i) => (
                        <div
                          key={i}
                          className="flex-1 h-6"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <p
                      className={`text-xs font-semibold truncate ${
                        isSelected ? 'text-[var(--voltage)]' : 'text-white/70'
                      }`}
                    >
                      {theme.name}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
