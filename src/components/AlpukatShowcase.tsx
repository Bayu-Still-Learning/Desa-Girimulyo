import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTable } from '../lib/useTable'
import { seedKomoditas } from '../lib/seed'
import { RevealSection, StaggerText, RevealImage } from './Reveal'
import LiquidTabs from './LiquidTabs'
import { imgKomoditas } from '../lib/images'
const cats = ['Semua', 'Alpukat Siger', 'Tumpangsari Jagung', 'Agroforestri Hutan', 'Agrowisata (Gua Pandan)']
const short: Record<string, string> = { 'Agroforestri Hutan': 'Agroforestri', 'Agrowisata (Gua Pandan)': 'Agrowisata' }
export default function AlpukatShowcase() {
  const rows = useTable<{ id?: number; judul: string; kategori: string; deskripsi: string; harga?: string; foto_url?: string }>('komoditas', seedKomoditas, 'urutan')
  const [cat, setCat] = useState('Semua')
  const list = rows.filter(r => cat === 'Semua' || r.kategori === cat)
  return <section id="alpukat" className="border-t border-zinc-200/70 bg-surface">
    <div className="wrap section-y">
      <RevealSection className="max-w-2xl">
        <StaggerText as="p" className="eyebrow">Komoditas unggulan</StaggerText>
        <StaggerText as="h2" className="mt-4 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">Yang tumbuh di tanah vulkanik Girimulyo</StaggerText>
      </RevealSection>

      <RevealSection className="mt-10 overflow-x-auto pb-1">
        <LiquidTabs items={cats.map(c => ({ key: c, label: short[c] ?? c }))} active={cat} onChange={setCat} group="kategori"
          className="w-max gap-1" itemClassName="!px-3.5 !py-1.5 !text-[12px]"/>
      </RevealSection>

      <motion.div layout className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((r, i) => <motion.article layout key={r.id ?? r.judul}
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
            className="group flex min-w-0 flex-col">
            <div className="w-full overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100">
              <img src={imgKomoditas(r.kategori, r.foto_url)} alt={r.judul} loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"/>
            </div>
            <div className="mt-5 flex min-w-0 flex-1 flex-col">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-goldDeep">{r.kategori}</p>
              <h3 className="mt-2.5 break-words text-[17px] font-semibold leading-snug tracking-tight text-ink sm:text-lg">{r.judul}</h3>
              <p className="mt-2 break-words text-[14px] leading-relaxed text-zinc-500">{r.deskripsi}</p>
              {r.harga && <p className="mt-4 text-[13px] font-medium text-zinc-700">{r.harga}</p>}
            </div></motion.article>)}
        </AnimatePresence>
      </motion.div>
    </div></section>
}
