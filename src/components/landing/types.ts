export type ColorTheme = {
  id: string
  name: string
  colors: string[]
  background: string
  textColor: string
  accentColor: string
  isDark?: boolean
}

export const colorThemes: ColorTheme[] = [
  {
    id: 'voltage',
    name: '电压青柠',
    colors: ['#c8f135', '#5eead4', '#38bdf8', '#a3e635', '#2dd4bf'],
    background: '#f4f7f2',
    textColor: 'text-[#0c1210]',
    accentColor: 'from-[#b8e62e] to-[#2dd4bf]',
  },
  {
    id: 'ink-tide',
    name: '墨潮',
    colors: ['#0ea5e9', '#22d3ee', '#34d399', '#67e8f9', '#5eead4'],
    background: '#eef6f8',
    textColor: 'text-[#0b1520]',
    accentColor: 'from-sky-500 to-teal-400',
  },
  {
    id: 'ember',
    name: '余烬',
    colors: ['#fb7185', '#fdba74', '#f97316', '#f43f5e', '#fbbf24'],
    background: '#fff7f5',
    textColor: 'text-[#1a0f0d]',
    accentColor: 'from-rose-500 to-orange-400',
  },
  {
    id: 'forest',
    name: '林脉',
    colors: ['#34d399', '#86efac', '#14b8a6', '#4ade80', '#2dd4bf'],
    background: '#f2faf5',
    textColor: 'text-[#0c1612]',
    accentColor: 'from-emerald-500 to-lime-400',
  },
  {
    id: 'midnight',
    name: '午夜场',
    colors: ['#22d3ee', '#a3e635', '#38bdf8', '#4ade80', '#67e8f9'],
    background: '#070b0a',
    textColor: 'text-[#f4f7f2]',
    accentColor: 'from-lime-300 to-cyan-300',
    isDark: true,
  },
  {
    id: 'signal',
    name: '信号红',
    colors: ['#ff4d4d', '#ff8a5c', '#ffd166', '#ff6b6b', '#ffa94d'],
    background: '#120808',
    textColor: 'text-[#fff5f0]',
    accentColor: 'from-red-400 to-amber-300',
    isDark: true,
  },
]

export function generateRandomTheme(): ColorTheme {
  const hue = Math.floor(Math.random() * 360)
  const colors = Array.from({ length: 5 }, (_, i) => {
    const h = (hue + i * 28) % 360
    const s = 65 + Math.random() * 25
    const l = 52 + Math.random() * 22
    return `hsl(${h}, ${s}%, ${l}%)`
  })

  const isDark = Math.random() > 0.65

  return {
    id: `custom-${Date.now()}`,
    name: '随机主题',
    colors,
    background: isDark ? '#070b0a' : '#f4f7f2',
    textColor: isDark ? 'text-[#f4f7f2]' : 'text-[#0c1210]',
    accentColor: `from-[hsl(${hue},75%,50%)] to-[hsl(${(hue + 50) % 360},75%,55%)]`,
    isDark,
  }
}
