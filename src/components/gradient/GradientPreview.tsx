import { Shuffle, Download } from 'lucide-react'
import { useRef, useState } from 'react'
import { ColorBlob } from './types'
import { Button } from '../ui/Button'

interface GradientPreviewProps {
  blobs: ColorBlob[]
  background: string
  blurAmount: number
  onRandomize: () => void
  onDownload: () => void
}

export function GradientPreview({
  blobs,
  background,
  blurAmount,
  onRandomize,
  onDownload,
}: GradientPreviewProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      await onDownload()
    } finally {
      setTimeout(() => setIsDownloading(false), 500)
    }
  }

  return (
    <div className="lg:col-span-2 space-y-4 animate-rise-delay-1">
      <div
        ref={canvasRef}
        data-preview="true"
        className="relative w-full aspect-video overflow-hidden border-2 border-[#0c1210]/10 shadow-[0_32px_80px_-28px_rgba(12,18,16,0.45)] group"
        style={{ backgroundColor: background, borderRadius: '0.75rem' }}
      >
        {blobs.map((blob) => (
          <div
            key={blob.id}
            className="absolute rounded-full transition-all duration-500"
            style={{
              backgroundColor: blob.color,
              width: `${blob.size}%`,
              height: `${blob.size}%`,
              left: `${blob.x}%`,
              top: `${blob.y}%`,
              transform: 'translate(-50%, -50%)',
              filter: `blur(${blurAmount}px)`,
              opacity: 0.85,
            }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-t from-black/40 to-transparent pointer-events-none">
          <p className="text-white/90 text-xs font-semibold uppercase tracking-[0.2em]">
            Live field
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button
          onClick={onRandomize}
          variant="outline"
          size="lg"
          className="flex-1 sm:flex-none border-[#0c1210]/15"
        >
          <Shuffle size={18} />
          随机生成
        </Button>
        <Button
          onClick={handleDownload}
          variant="voltage"
          size="lg"
          disabled={isDownloading}
          className="flex-1 sm:flex-none"
        >
          <Download size={18} className={isDownloading ? 'animate-bounce' : ''} />
          {isDownloading ? '下载中...' : '下载图片'}
        </Button>
      </div>
    </div>
  )
}
