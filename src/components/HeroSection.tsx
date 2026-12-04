import { Sprout, FileText, ArrowRight, MapPin } from 'lucide-react'
import { RevealSection, RevealImage, StaggerText } from './Reveal'
import { KOORDINAT_TEKS, LOKASI } from '../lib/lokasi'

const HERO_PLACEHOLDER = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'

export default function HeroSection() {
  const phrase = 'Desa Girimulyo.'
  return (
    <section
      id="beranda"
      className="wrap grid grid-cols-1 items-start gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-28"
    >
      <RevealSection className="min-w-0">
        <StaggerText
          as="span"
          className="inline-flex max-w-full items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-micro"
        >
          <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-siger" />Sentra Alpukat Siger • Reg.
          1666/PVL/2021
        </StaggerText>

        <StaggerText
          as="h1"
          className="mt-6 break-words text-balance text-[2.1rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.9rem] md:text-[3.4rem] lg:text-[3.7rem]"
        >
          Membangun Kemandirian Ekonomi dan Agroforestri Berkelanjutan di{' '}
          <span className="hero-ink-wrap" aria-label={phrase}>
            <span className="hero-gradient-text" aria-hidden="true">{phrase}</span>

            {/* Organic curved underline (draw-in on mount) */}
            <svg
              className="hero-ink-underline"
              viewBox="0 0 520 34"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="g-ink" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#C85A32" />
                  <stop offset="0.5" stopColor="#D97706" />
                  <stop offset="1" stopColor="#B45309" />
                </linearGradient>
              </defs>
              <path
                className="hero-ink-stroke"
                d="M16 24 C 80 10, 160 30, 232 18 C 300 7, 372 30, 504 12"
                fill="none"
                stroke="url(#g-ink)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="hero-ink-stroke-2"
                d="M18 26 C 82 12, 160 32, 232 20 C 300 9, 372 32, 502 14"
                fill="none"
                stroke="url(#g-ink)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </StaggerText>

        <StaggerText as="p" className="mt-6 max-w-prose break-words text-[15px] leading-relaxed text-zinc-500 sm:text-base">
          Pusat layanan dan informasi Pemerintah Desa Girimulyo—mengintegrasikan tata kelola masyarakat yang transparan, penguatan sektor agroforestri, serta pemberdayaan ekonomi lokal secara berkelanjutan.
        </StaggerText>

        <StaggerText className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="#alpukat"
            className="btn group w-full max-w-full sm:w-auto"
            data-magnetic
            data-cursor="LIHAT"
          >
            <Sprout size={16} strokeWidth={2} className="shrink-0" />Jelajahi Potensi Desa
            <ArrowRight size={16} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#layanan"
            className="btn-ghost w-full max-w-full sm:w-auto"
            data-magnetic
            data-cursor="BUKA"
          >
            <FileText size={16} strokeWidth={2} className="shrink-0" />Ajukan Surat Online
          </a>
        </StaggerText>

        <StaggerText as="p" className="mt-9 flex items-center gap-1.5 break-words text-[11px] uppercase tracking-[0.12em] text-micro">
          <MapPin size={12} strokeWidth={2} className="shrink-0" />{KOORDINAT_TEKS} • {LOKASI.plusCode}
        </StaggerText>
      </RevealSection>

      <RevealImage className="min-w-0">
        <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-hairline bg-canvas" data-cursor="LIHAT">
          <img
            src={HERO_PLACEHOLDER}
            alt="Foto contoh kebun dan lanskap agro (placeholder)"
            width={256}
            height={256}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            onError={e => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
          />
          <div className="absolute inset-x-0 bottom-0 bg-ink p-4 sm:p-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">Luas kebun</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">365+ Ha</p>
            <p className="text-[11px] text-white/80 sm:text-xs">Kebun Alpukat Siger • Kec. Marga Sekampung</p>
          </div>
        </div>
      </RevealImage>
    </section>
  )
}
