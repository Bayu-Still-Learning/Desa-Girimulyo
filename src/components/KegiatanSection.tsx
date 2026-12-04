import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ArrowUpRight, X, CalendarDays, Clock, Navigation } from 'lucide-react'
import { useTable } from '../lib/useTable'
import { seedKegiatan } from '../lib/seed'
import { RevealSection, StaggerText } from './Reveal'
import { URL_MAPS, LOKASI } from '../lib/lokasi'

const EASE = [0.22, 1, 0.36, 1] as const
const FILTERS = ['Semua', 'Akan Datang', 'Selesai'] as const
const LOCALE = 'id-ID'

type Kegiatan = { id?: number; judul: string; tanggal: string; lokasi: string; status: string; deskripsi: string }
const BULAN = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES']
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const fmtFull = (d: string) => new Date(d).toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const fmtJam = (d: string) => {
  const dt = new Date(d); const h = dt.getHours().toString().padStart(2, '0'); const m = dt.getMinutes().toString().padStart(2, '0')
  return `${h}.${m}`
}

function KegiatanRow({ r, onOpen, delay }: { r: Kegiatan; onOpen: () => void; delay: number }) {
  const dt = new Date(r.tanggal)
  const tgl = dt.getDate()
  const bln = BULAN[dt.getMonth()]
  const thn = dt.getFullYear()
  const hari = HARI[dt.getDay()]
  const akan = r.status === 'Akan Datang'

  return <motion.li
    initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, ease: EASE, delay }}>
    <button
      onClick={onOpen}
      data-magnetic
      data-cursor="BUKA"
      className="group relative w-full overflow-hidden border-b border-hairline px-5 py-6 text-left transition-colors duration-200 hover:bg-[#EAE6DC] md:grid md:grid-cols-12 md:items-center md:gap-4 md:gap-6"
    >
      <div className="flex items-center gap-4 md:col-span-3">
        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-hairline bg-canvas">
          <span className="text-xl font-bold leading-none text-ink">{tgl}</span>
          <span className="mt-1 text-[10px] font-semibold tracking-widest text-micro">{bln}</span>
        </div>
        <div className="min-w-0">
          <p className="tabular-nums text-sm font-medium text-ink">{thn}</p>
          <p className="mt-0.5 tabular-nums text-[11px] font-medium text-micro">{hari} • {fmtJam(r.tanggal)} WIB</p>
        </div>
      </div>

      <div className="mt-4 min-w-0 md:col-span-6 md:mt-0">
        <h3 className="text-lg font-semibold text-ink transition-transform duration-200 group-hover:translate-x-1">{r.judul}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-micro">{r.deskripsi}</p>
        <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-micro">
          <MapPin size={13} strokeWidth={1.9} className="shrink-0"/>{r.lokasi}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 md:col-span-3 md:mt-0 md:justify-end">
        {akan
          ? <span className="inline-flex items-center gap-1.5 rounded-full border border-terracotta bg-canvas px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-terracotta">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-terracotta"/>
              {r.status}
            </span>
          : <span className="rounded-full border border-hairline bg-canvas px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-micro">{r.status}</span>}

        <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-transform duration-200 group-hover:rotate-[45deg]">
          <ArrowUpRight size={16} strokeWidth={2}/>
        </span>
      </div>
    </button>
  </motion.li>
}

function DetailModal({ r, onClose }: { r: Kegiatan | null; onClose: () => void }) {
  return <AnimatePresence>
    {r && (
      <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}>
        <div aria-hidden onClick={onClose} className="absolute inset-0 bg-zinc-900/30 backdrop-blur-[2px]"/>
        <motion.div role="dialog" aria-modal="true" aria-label={`Detail agenda: ${r.judul}`}
          initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="relative z-10 w-full max-w-lg rounded-3xl border border-zinc-200 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] sm:p-8">
          <button onClick={onClose} aria-label="Tutup detail"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900">
            <X size={18} strokeWidth={2}/></button>
          <div className="flex items-center gap-3">
            {r.status === 'Akan Datang'
              ? <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/90 bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500"/>{r.status}</span>
              : <span className="rounded-full border border-zinc-200/80 bg-zinc-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{r.status}</span>}
            <p className="eyebrow">{fmtFull(r.tanggal)}</p>
          </div>
          <h3 className="mt-5 break-words text-2xl font-bold tracking-tight text-zinc-900">{r.judul}</h3>
          <p className="mt-3 break-words text-[15px] leading-relaxed text-zinc-600">{r.deskripsi}</p>
          <dl className="mt-7 space-y-4 border-t border-zinc-200/80 pt-6">
            <div className="flex items-start gap-3">
              <CalendarDays size={17} strokeWidth={1.9} className="mt-0.5 shrink-0 text-zinc-400"/>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">Tanggal &amp; waktu</dt>
                <dd className="mt-1 text-sm font-medium text-zinc-800">{fmtFull(r.tanggal)}</dd>
                <dd className="mt-0.5 flex items-center gap-1.5 text-xs font-medium tabular-nums text-zinc-500">
                  <Clock size={12} strokeWidth={1.9}/>{fmtJam(r.tanggal)} WIB</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={17} strokeWidth={1.9} className="mt-0.5 shrink-0 text-zinc-400"/>
              <div className="min-w-0">
                <dt className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">Lokasi</dt>
                <dd className="mt-1 break-words text-sm font-medium text-zinc-800">{r.lokasi}</dd>
                <dd className="mt-0.5 break-words text-xs text-zinc-500">Desa Girimulyo • {LOKASI.alamat}</dd>
                <a href={URL_MAPS} target="_blank" rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 transition-colors hover:text-amber-800">
                  <Navigation size={12} strokeWidth={2}/>Buka di Google Maps</a>
              </div>
            </div>
          </dl>
          <div className="mt-7 flex justify-end">
            <button onClick={onClose} className="btn-ghost !px-4 !py-2 !text-[13px]">Tutup</button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
}
export default function KegiatanSection() {
  const rows = useTable<Kegiatan>('kegiatan', seedKegiatan, 'tanggal')
  const [filter, setFilter] = useState<typeof FILTERS[number]>("Semua")
  const [open, setOpen] = useState<Kegiatan | null>(null)

  const list = useMemo(() => filter === "Semua" ? rows : rows.filter(r => r.status === filter), [rows, filter])

  return <section id="agenda" className="border-t border-hairline bg-bg">
    <div className="wrap section-y">
      <RevealSection className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <StaggerText className="max-w-xl">
          <p className="eyebrow">Informasi publik</p>
          <h2 className="mt-4 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">Agenda & pengumuman</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-zinc-500">Agenda resmi dan kegiatan warga Desa Girimulyo.</p>
        </StaggerText>
        <StaggerText>
          {/* 3D Tactile Embossed Pill Tab Bar */}
          <div
            className="perspective-[800px] relative inline-flex shrink-0 items-center p-1.5 rounded-full bg-[#EFECE6] border border-[#E2DDD5] shadow-[inset_0_2px_5px_rgba(28,25,23,0.08),0_1px_0_rgba(255,255,255,0.9)]"
            role="tablist"
            aria-label="Filter agenda"
          >
            {FILTERS.map(f => {
              const on = filter === f
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(f)}
                  className="relative px-5 py-2 rounded-full text-xs focus:outline-none"
                >
                  {on && (
                    <motion.span
                      layoutId="agenda3DPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 26, mass: 0.85 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-[#D96B27] to-[#B84E10] text-white border border-[#E57D3C]/50 shadow-[0_6px_14px_-2px_rgba(184,78,16,0.38),0_2px_0_#8F3907,inset_0_1.5px_1px_rgba(255,255,255,0.45)]"
                      whileTap={{ y: 1.5, scale: 0.97 }}
                    />
                  )}
                  <span
                    className={
                      on
                        ? 'relative z-10 font-semibold text-white'
                        : 'relative z-10 font-medium text-stone-600 hover:text-[#C85A17]'
                    }
                  >
                    {f}
                  </span>
                </button>
              )
            })}
          </div>
        </StaggerText>
      </RevealSection>

      <ul className="mt-10 space-y-1">
        <AnimatePresence mode="popLayout">
          {list.map((r, i) => <KegiatanRow key={r.id ?? r.judul} r={r} delay={i * 0.06} onOpen={() => setOpen(r)}/>)}
        </AnimatePresence>
      </ul>

      {list.length === 0 && <p className="mt-10 rounded-2xl border border-dashed border-zinc-200 px-5 py-12 text-center text-sm text-zinc-400">
        Tidak ada agenda pada kategori ini.</p>}

      <DetailModal r={open} onClose={() => setOpen(null)}/>
    </div></section>
}