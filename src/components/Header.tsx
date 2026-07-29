import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Home, Menu, Palette, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-5 md:px-8 py-4 flex items-center justify-between bg-[#f4f7f2]/55 backdrop-blur-xl border-b border-[#0c1210]/6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 text-[#0c1210] hover:opacity-60 transition-opacity md:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} strokeWidth={2.25} />
          </button>
          <Link
            to="/"
            className="font-display text-2xl md:text-3xl font-extrabold tracking-tighter text-[#0c1210] hover:opacity-70 transition-opacity"
          >
            affui
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className="px-4 py-2 text-sm font-semibold tracking-wide text-[#0c1210]/50 hover:text-[#0c1210] transition-colors"
            activeProps={{
              className:
                'px-4 py-2 text-sm font-semibold tracking-wide text-[#0c1210]',
            }}
          >
            首页
          </Link>
          <Link
            to="/gradient"
            className="px-4 py-2 text-sm font-semibold tracking-wide text-[#0c1210]/50 hover:text-[#0c1210] transition-colors"
            activeProps={{
              className:
                'px-4 py-2 text-sm font-semibold tracking-wide text-[#0c1210]',
            }}
          >
            渐变
          </Link>
        </nav>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-[#0c1210] text-[#f4f7f2] z-50 transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <span className="font-display text-xl font-bold tracking-tighter">affui</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-md transition-colors"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 p-4">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-md hover:bg-white/5 transition-colors mb-1"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-md bg-[var(--voltage)] text-[var(--ink)] mb-1',
            }}
          >
            <Home size={18} />
            <span className="font-semibold">首页</span>
          </Link>

          <Link
            to="/gradient"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-md hover:bg-white/5 transition-colors mb-1"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-md bg-[var(--voltage)] text-[var(--ink)] mb-1',
            }}
          >
            <Palette size={18} />
            <span className="font-semibold">渐变</span>
          </Link>
        </nav>
      </aside>
    </>
  )
}
