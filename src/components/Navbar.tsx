import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, LogIn } from 'lucide-react'
import LiquidTabs from './LiquidTabs'

const links = [
  ['Beranda', '#beranda'],
  ['Profil', '#statistik'],
  ['Potensi Desa', '#alpukat'],
  ['Agenda', '#agenda'],
  ['Layanan', '#layanan'],
  ['Peta', '#peta'],
]
const ids = links.map(([, h]) => h.slice(1))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('beranda')

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        const vis = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full max-w-full border-b border-hairline bg-canvas">
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-6">
        <a href="#beranda" className="min-w-0 shrink" data-cursor="LIHAT">
          <span className="block truncate font-head text-[13px] font-bold uppercase tracking-[0.1em] text-ink sm:text-sm leading-[1.05]">
            Desa Girimulyo
          </span>
          <span className="mt-0.5 block truncate text-[10px] text-micro leading-tight">Marga Sekampung • Lampung Timur</span>
        </a>

        <nav className="hidden items-center xl:flex" aria-label="Utama">
          <LiquidTabs
            items={links.map(([label, href]) => ({ key: href.slice(1), label }))}
            active={active}
            onChange={k => {
              location.hash = '#' + k
            }}
            group="nav"
            className="gap-0.5"
            itemClassName="!px-3.5 !py-2"
          />
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="#/admin"
            className="btn-nav whitespace-nowrap"
            data-magnetic
            data-cursor="BUKA"
          >
            <LogIn size={14} strokeWidth={1.9} className="hidden shrink-0 sm:block" />
            <span>Admin</span>
          </a>
          <button
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(v => !v)}
            className="btn-nav whitespace-nowrap !px-2.5 xl:hidden"
            data-magnetic
            data-cursor="BUKA"
          >
            {open ? <X size={17} strokeWidth={1.9} /> : <Menu size={17} strokeWidth={1.9} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-zinc-900/10 xl:hidden"
            />
            <motion.nav
              id="menu-mobile"
              aria-label="Menu seluler"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-4rem)] w-full max-w-full overflow-y-auto border-b border-hairline bg-canvas px-5 py-3 sm:px-8 xl:hidden"
            >
              <ul className="flex flex-col">
                {links.map(([l, h]) => (
                  <li key={l}>
                    <a
                      href={h}
                      onClick={() => setOpen(false)}
                      className="block break-words rounded-lg px-2 py-3 text-sm font-medium text-ink transition-colors hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
                <li className="mt-2 border-t border-hairline pt-2">
                  <a
                    href="#/admin"
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-3 text-sm font-medium text-terracotta"
                  >
                    Login Admin
                  </a>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
