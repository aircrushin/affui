import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Palette, Waves, Zap, SlidersHorizontal } from 'lucide-react'
import { useState, useCallback } from 'react'
import { DiffusedBackground } from '../components/DiffusedBackground'
import { Button } from '../components/ui/Button'
import { ThemeControl, colorThemes, generateRandomTheme, type ColorTheme } from '../components/landing'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  const [currentTheme, setCurrentTheme] = useState<ColorTheme>(colorThemes[0])
  const [isThemeControlOpen, setIsThemeControlOpen] = useState(false)

  const handleThemeChange = useCallback((theme: ColorTheme) => {
    setCurrentTheme(theme)
  }, [])

  const handleRandomTheme = useCallback(() => {
    setCurrentTheme(generateRandomTheme())
  }, [])

  const isDark = Boolean(currentTheme.isDark)

  return (
    <DiffusedBackground
      blobColors={currentTheme.colors}
      backgroundColor={currentTheme.background}
      className={currentTheme.textColor}
    >
      <ThemeControl
        currentTheme={currentTheme}
        onThemeChange={handleThemeChange}
        onRandomTheme={handleRandomTheme}
        isOpen={isThemeControlOpen}
        onToggle={() => setIsThemeControlOpen(!isThemeControlOpen)}
      />

      {/* Hero — one composition: brand, headline, line, CTAs, full-bleed field */}
      <section className="relative min-h-screen flex flex-col justify-end md:justify-center px-6 md:px-12 lg:px-16 pb-16 md:pb-24 pt-28">
        <div className="max-w-6xl w-full">
          <p className="font-display text-[clamp(4.5rem,18vw,14rem)] leading-[0.82] tracking-tighter font-extrabold animate-rise animate-brand-pulse select-none">
            affui
          </p>

          <h1 className="mt-6 md:mt-8 font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl animate-rise-delay-1">
            让色彩呼吸
          </h1>

          <p
            className={`mt-4 md:mt-5 text-lg md:text-xl max-w-xl leading-relaxed font-medium animate-rise-delay-2 ${
              isDark ? 'text-white/70' : 'text-black/55'
            }`}
          >
            弥散渐变美学实验——极简界面，满幅色场，每一次交互都是光影律动。
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-8 md:mt-10 animate-rise-delay-3">
            <Button to="/gradient" variant="voltage" size="xl" className="group">
              立即体验
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </Button>
            <Button
              onClick={() => setIsThemeControlOpen(!isThemeControlOpen)}
              variant="outline"
              size="xl"
              className={
                isDark
                  ? 'border-white/25 text-white hover:bg-white/10 hover:border-white/40'
                  : 'border-black/15 bg-white/40 backdrop-blur-sm hover:bg-white/60'
              }
            >
              <Palette size={18} />
              {isThemeControlOpen ? '关闭主题' : '切换主题'}
            </Button>
          </div>
        </div>

        <div
          className={`absolute bottom-8 right-6 md:right-12 hidden sm:flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] animate-rise-delay-3 ${
            isDark ? 'text-white/40' : 'text-black/35'
          }`}
        >
          <Waves size={14} />
          diffused field
        </div>
      </section>

      {/* One job: what it does — below the fold, no hero cards */}
      <section
        className={`relative px-6 md:px-12 lg:px-16 py-24 md:py-32 border-t ${
          isDark ? 'border-white/10 bg-black/25' : 'border-black/8 bg-white/35'
        } backdrop-blur-md`}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4">
            三个信号
          </h2>
          <p className={`text-lg max-w-2xl mb-14 ${isDark ? 'text-white/60' : 'text-black/50'}`}>
            柔和色场、干脆交互、随手定制——少一层装饰，多一点存在感。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
            <div className="space-y-3 group">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-md transition-transform duration-300 group-hover:scale-110 ${
                  isDark ? 'bg-[var(--voltage)] text-[var(--ink)]' : 'bg-[#0c1210] text-[var(--voltage)]'
                }`}
              >
                <Waves size={20} />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight">极致柔和</h3>
              <p className={`leading-relaxed ${isDark ? 'text-white/55' : 'text-black/50'}`}>
                高斯模糊与多层混合，铺出有呼吸感的弥散背景。
              </p>
            </div>

            <div className="space-y-3 group">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-md transition-transform duration-300 group-hover:scale-110 ${
                  isDark ? 'bg-[var(--voltage)] text-[var(--ink)]' : 'bg-[#0c1210] text-[var(--voltage)]'
                }`}
              >
                <Zap size={20} />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight">灵动交互</h3>
              <p className={`leading-relaxed ${isDark ? 'text-white/55' : 'text-black/50'}`}>
                微动效只服务层次与反馈，不堆噪声。
              </p>
            </div>

            <div className="space-y-3 group">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-md transition-transform duration-300 group-hover:scale-110 ${
                  isDark ? 'bg-[var(--voltage)] text-[var(--ink)]' : 'bg-[#0c1210] text-[var(--voltage)]'
                }`}
              >
                <SlidersHorizontal size={20} />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight">深度定制</h3>
              <p className={`leading-relaxed ${isDark ? 'text-white/55' : 'text-black/50'}`}>
                预设与随机主题随手切换，颜色、模糊、动态皆可调。
              </p>
            </div>
          </div>
        </div>
      </section>
    </DiffusedBackground>
  )
}
