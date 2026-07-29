import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '../lib/utils'

interface DiffusedBackgroundProps {
  className?: string
  children?: React.ReactNode
  blobColors?: string[]
  backgroundColor?: string
}

type Blob = {
  id: string
  color: string
  x: number
  y: number
  size: number
  vx: number
  vy: number
  delay: number
  duration: number
}

const DEFAULT_COLORS = ['#c8f135', '#5eead4', '#38bdf8', '#a3e635', '#2dd4bf']

function isDarkHex(color: string): boolean {
  const hex = color.trim()
  if (!hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) {
    // hsl/unknown — treat very dark-looking strings
    return /0a0a|070b|0d11|1208|#0/i.test(hex) || hex.startsWith('hsl') && /%\s*[0-9]%/.test(hex)
  }
  const full =
    hex.length === 4
      ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
      : hex
  const r = parseInt(full.slice(1, 3), 16)
  const g = parseInt(full.slice(3, 5), 16)
  const b = parseInt(full.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance < 0.35
}

export function DiffusedBackground({
  className,
  children,
  blobColors = DEFAULT_COLORS,
  backgroundColor = '#f4f7f2',
}: DiffusedBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [blobs, setBlobs] = useState<Blob[]>([])
  const prefersReducedMotion = useRef(false)
  const darkField = useMemo(() => isDarkHex(backgroundColor), [backgroundColor])

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const initialBlobs = Array.from({ length: 6 }).map((_, i) => ({
      id: `blob-${i}`,
      color: blobColors[i % blobColors.length],
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      size: 45 + Math.random() * 35,
      vx: (Math.random() - 0.5) * 0.06,
      vy: (Math.random() - 0.5) * 0.06,
      delay: Math.random() * 4,
      duration: 4 + Math.random() * 5,
    }))
    setBlobs(initialBlobs)
  }, [blobColors])

  useEffect(() => {
    if (prefersReducedMotion.current) return

    let animationFrameId: number

    const animate = () => {
      setBlobs((prevBlobs) =>
        prevBlobs.map((blob) => {
          let newX = blob.x + blob.vx
          let newY = blob.y + blob.vy
          let { vx, vy } = blob

          if (newX <= -25 || newX >= 125) vx *= -1
          if (newY <= -25 || newY >= 125) vy *= -1

          return {
            ...blob,
            x: newX,
            y: newY,
            vx,
            vy,
          }
        })
      )
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationFrameId)
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full min-h-screen overflow-hidden', className)}
      style={{ backgroundColor }}
    >
      <div className="absolute inset-0 pointer-events-none animate-field-drift">
        {blobs.map((blob) => (
          <div
            key={blob.id}
            className={cn(
              'absolute rounded-full filter blur-[90px] opacity-80 animate-pulse',
              darkField ? 'mix-blend-screen' : 'mix-blend-multiply'
            )}
            style={{
              backgroundColor: blob.color,
              width: `${blob.size}%`,
              height: `${blob.size}%`,
              left: `${blob.x}%`,
              top: `${blob.y}%`,
              transform: 'translate(-50%, -50%)',
              animationDelay: `${blob.delay}s`,
              animationDuration: `${blob.duration}s`,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: darkField
            ? 'radial-gradient(ellipse 85% 70% at 50% 35%, transparent 35%, rgba(0,0,0,0.45) 100%)'
            : `radial-gradient(ellipse 80% 70% at 50% 40%, transparent 40%, color-mix(in srgb, ${backgroundColor} 55%, transparent) 100%)`,
        }}
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  )
}
