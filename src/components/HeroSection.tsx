import { motion } from 'framer-motion'
import { Sprout, FileText, ArrowRight, MapPin } from 'lucide-react'
import { RevealSection, RevealImage, StaggerText } from './Reveal'
import { KOORDINAT_TEKS, LOKASI } from '../lib/lokasi'
const TILE = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/13/4214/6499'
export default function HeroSection() {
  return <section id="beranda" className="wrap grid grid-cols-1 items-start gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-28">
    <RevealSection className="min-w-0">
      <StaggerText as="span" className="inline-flex max-w-full items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-micro">
        <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-siger"/>Sentra Alpukat Siger • Reg. 1666/PVL/2021</StaggerText>
      <StaggerText as="h1" className="mt-6 break-words text-balance text-[2.1rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.9rem] md:text-[3.4rem] lg:text-[3.7rem]">Dari lereng Gunung Balak, alpukat sebesar 1 kilogram.</StaggerText>
      <StaggerText as="p" className="mt-6 max-w-prose break-words text-[15px] leading-relaxed text-zinc-500 sm:text-base">Girimulyo adalah rumah Alpukat Siger Ratu Puan, varietas yang lahir di kebun warga dan kini ditanam di 365 hektar agroforestri Lampung Timur. Di sini buah tidak menunggu musim.</StaggerText>
      <StaggerText className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="#alpukat" className="btn group w-full max-w-full sm:w-auto"><Sprout size={16} strokeWidth={2} className="shrink-0"/>Jelajahi Potensi Desa<ArrowRight size={16} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"/></a>
        <a href="#layanan" className="btn-ghost w-full max-w-full sm:w-auto"><FileText size={16} strokeWidth={2} className="shrink-0"/>Ajukan Surat Online</a></StaggerText>
      <StaggerText as="p" className="mt-9 flex items-center gap-1.5 break-words text-[11px] uppercase tracking-[0.12em] text-micro"><MapPin size={12} strokeWidth={2} className="shrink-0"/>{KOORDINAT_TEKS} • {LOKASI.plusCode}</StaggerText>
    </RevealSection>
    <RevealImage className="min-w-0">
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-50">
        <img src={TILE} alt="Citra satelit Desa Girimulyo dan Register 38 Gunung Balak" width={256} height={256}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          onError={e => (e.currentTarget.style.display = 'none')}/>
        <div className="absolute inset-x-0 bottom-0 bg-zinc-950/55 p-4 sm:p-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">Luas kebun</p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">365+ Ha</p>
          <p className="text-[11px] text-white/80 sm:text-xs">Kebun Alpukat Siger • Kec. Marga Sekampung</p></div></div>
    </RevealImage>
  </section>
}
