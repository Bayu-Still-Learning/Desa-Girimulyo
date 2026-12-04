import { useMemo, useState } from 'react'

import { motion } from 'framer-motion'
import { RevealSection, StaggerText } from './Reveal'

type Kartu = {
  id: string
  judul: string
  lokasi: string
  badge: string
  Svg: () => JSX.Element
}

function SvgBase({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" className="w-full h-full">
      <rect width="800" height="600" fill="#0B0B0A" />
      {children}
    </svg>
  )
}

const Scenes = {
  musrenbang: () => (
    <SvgBase>
      <defs>
        <linearGradient id="skyMB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F5F0" stopOpacity="0.92" />
          <stop offset="1" stopColor="#D97706" stopOpacity="0.10" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyMB)" />
      <path d="M0 420 C 160 360 260 400 380 440 C 520 490 620 470 800 410 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.95" />
      <rect x="250" y="170" width="300" height="240" rx="18" fill="#F7F5F0" opacity="0.92" />
      <rect x="290" y="210" width="220" height="150" rx="14" fill="#F7F5F0" opacity="0.78" />
      <path d="M290 210 L 340 160 L 390 210" fill="#C85A17" opacity="0.35" />
      <path d="M0 510 H800" stroke="#141613" strokeOpacity="0.18" strokeWidth="6" />
    </SvgBase>
  ),

  gotong: () => (
    <SvgBase>
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7F5F0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#2D4A3E" stopOpacity="0.10" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyG)" />
      <path d="M0 430 C 160 370 260 430 380 470 C 520 520 620 510 800 440 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.95" />
      <path d="M120 520 C 250 430 360 450 470 510 C 560 560 640 555 760 500" stroke="#141613" strokeOpacity="0.22" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M150 525 C 280 450 380 470 490 520" stroke="#D97706" strokeOpacity="0.22" strokeWidth="8" fill="none" strokeLinecap="round" />
      {Array.from({ length: 14 }).map((_, i) => (
        <g key={i} transform={`translate(${150 + (i % 7) * 55} ${420 + Math.floor(i / 7) * 65})`} opacity="0.95">
          <circle r="10" cx="0" cy="0" fill="#C85A17" opacity="0.55" />
          <rect x="-4" y="12" width="8" height="34" rx="4" fill="#141613" opacity="0.22" />
        </g>
      ))}
    </SvgBase>
  ),

  posyandu: () => (
    <SvgBase>
      <rect width="800" height="600" fill="#F7F5F0" opacity="0.18" />
      <path d="M0 440 C 170 380 290 430 420 470 C 560 515 660 505 800 460 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.90" />
      <rect x="240" y="160" width="320" height="270" rx="22" fill="#F7F5F0" opacity="0.90" />
      <rect x="270" y="200" width="260" height="160" rx="18" fill="#F7F5F0" opacity="0.72" />
      <circle cx="320" cy="245" r="22" fill="#D97706" opacity="0.40" />
      <circle cx="400" cy="245" r="22" fill="#C85A17" opacity="0.30" />
      <circle cx="480" cy="245" r="22" fill="#2D4A3E" opacity="0.30" />
      <path d="M210 420 H590" stroke="#141613" strokeOpacity="0.16" strokeWidth="10" strokeLinecap="round" />
    </SvgBase>
  ),

  panen: () => (
    <SvgBase>
      <defs>
        <linearGradient id="skyP" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F7F5F0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#D97706" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyP)" />
      <path d="M0 450 C 180 360 310 420 440 470 C 560 515 680 500 800 460 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.95" />
      <path d="M0 430 C 200 330 340 400 480 450 C 600 490 700 480 800 460" stroke="#C85A17" strokeOpacity="0.18" strokeWidth="16" fill="none" strokeLinecap="round" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path
          key={i}
          d={`M${60 + i * 70} 520 C ${80 + i * 70} 470, ${130 + i * 70} 440, ${180 + i * 70} 480`}
          stroke="#141613"
          strokeOpacity="0.14"
          strokeWidth={10 - i * 0.6}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <circle cx="640" cy="170" r="70" fill="#D97706" opacity="0.22" />
    </SvgBase>
  ),

  umkm: () => (
    <SvgBase>
      <rect width="800" height="600" fill="#F7F5F0" opacity="0.20" />
      <path d="M0 420 C 160 360 260 420 380 465 C 520 520 620 505 800 430 L 800 600 L 0 600 Z" fill="#141613" opacity="0.22" />
      <path d="M0 450 C 180 390 300 440 420 480 C 560 530 650 520 800 480 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.85" />
      <rect x="160" y="250" width="180" height="200" rx="18" fill="#F7F5F0" opacity="0.78" />
      <rect x="420" y="240" width="220" height="210" rx="18" fill="#F7F5F0" opacity="0.72" />
      <rect x="180" y="275" width="140" height="24" rx="12" fill="#C85A17" opacity="0.30" />
      <rect x="440" y="270" width="180" height="24" rx="12" fill="#D97706" opacity="0.25" />
      {Array.from({ length: 16 }).map((_, i) => (
        <circle key={i} cx={210 + (i % 8) * 22} cy={360 + Math.floor(i / 8) * 35} r="8" fill="#D97706" opacity="0.25" />
      ))}
    </SvgBase>
  ),

  hijau: () => (
    <SvgBase>
      <defs>
        <linearGradient id="skyH" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F5F0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#2D4A3E" stopOpacity="0.10" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyH)" />
      <path d="M0 450 C 160 370 320 430 460 485 C 590 535 690 520 800 485 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.95" />
      {Array.from({ length: 24 }).map((_, i) => (
        <g key={i} transform={`translate(${90 + (i % 12) * 55} ${430 + Math.floor(i / 12) * 65})`} opacity="0.95">
          <rect x="-4" y="30" width="8" height="46" rx="4" fill="#141613" opacity="0.20" />
          <path d="M0 0 C 10 18 10 34 0 50 C -10 34 -10 18 0 0 Z" fill="#2D4A3E" opacity="0.60" />
        </g>
      ))}
      <circle cx="710" cy="190" r="90" fill="#D97706" opacity="0.18" />
    </SvgBase>
  ),

  budaya: () => (
    <SvgBase>
      <defs>
        <linearGradient id="skyB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7F5F0" stopOpacity="0.96" />
          <stop offset="1" stopColor="#C85A17" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyB)" />
      <path d="M0 460 C 190 400 290 450 420 500 C 560 555 650 540 800 500 L 800 600 L 0 600 Z" fill="#141613" opacity="0.22" />
      <path d="M0 470 C 200 420 310 470 440 520 C 570 565 680 560 800 520 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.90" />
      <rect x="220" y="250" width="360" height="160" rx="20" fill="#F7F5F0" opacity="0.78" />
      <path d="M250 290 H550" stroke="#C85A17" strokeWidth="18" opacity="0.22" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i} transform={`translate(${250 + i * 45} ${210 + (i % 2) * 6})`} opacity="0.95">
          <rect x="-2" y="40" width="4" height="120" rx="2" fill="#141613" opacity="0.26" />
          <path d="M0 40 L 25 60 L 0 80 Z" fill="#D97706" opacity="0.38" />
        </g>
      ))}
    </SvgBase>
  ),

  monitoring: () => (
    <SvgBase>
      <defs>
        <linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F5F0" stopOpacity="0.96" />
          <stop offset="1" stopColor="#2D4A3E" stopOpacity="0.10" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyM)" />
      <path d="M0 470 C 200 410 320 470 460 520 C 600 570 690 560 800 520 L 800 600 L 0 600 Z" fill="#2D4A3E" opacity="0.92" />
      <path d="M160 430 C 300 340 500 340 640 430 L 640 520 L 160 520 Z" fill="#141613" opacity="0.18" />
      <path d="M200 425 C 320 360 480 360 600 425" stroke="#D97706" strokeWidth="14" opacity="0.18" fill="none" strokeLinecap="round" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M${250 + i * 60} 600 L ${300 + i * 60} 430`} stroke="#C85A17" strokeWidth="6" opacity="0.14" />
      ))}
    </SvgBase>
  ),
} as const

export default function AlpukatShowcase() {
  const cards: Kartu[] = useMemo(
    () => [
      { id: 'musrenbang', judul: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbang)', lokasi: 'Suasana rapat & perangkat di Balai Desa', badge: 'MUSRENBANG', Svg: Scenes.musrenbang },
      { id: 'gotong', judul: 'Gotong Royong Perbaikan Jalan & Drainase Dusun', lokasi: 'Warga bekerja bakti membersihkan jalan & saluran', badge: 'GOTONG ROYONG', Svg: Scenes.gotong },
      { id: 'posyandu', judul: 'Pelayanan Administrasi & Posyandu Terpadu', lokasi: 'Kegiatan layanan kesehatan ibu-anak & administrasi warga', badge: 'POSYANDU', Svg: Scenes.posyandu },
      { id: 'panen', judul: 'Panen Raya & Pengelolaan Kebun Agroforestri', lokasi: 'Aktivitas petani mengelola kebun campuran hijau', badge: 'PANEN & KEBUN', Svg: Scenes.panen },
      { id: 'umkm', judul: 'Pelatihan Digitalisasi & Pemberdayaan UMKM Warga', lokasi: 'Pelaku usaha lokal mengemas produk unggulan', badge: 'UMKM', Svg: Scenes.umkm },
      { id: 'hijau', judul: 'Kerja Bakti Penghijauan & Konservasi Lahan', lokasi: 'Penanaman bibit pohon pelindung di kawasan perbukitan', badge: 'KONSERVASI', Svg: Scenes.hijau },
      { id: 'budaya', judul: 'Peringatan Hari Besar & Pentas Seni Budaya Desa', lokasi: 'Kebersamaan masyarakat dalam acara budaya & silaturahmi', badge: 'SENI BUDAYA', Svg: Scenes.budaya },
      { id: 'monitoring', judul: 'Monitoring Infrastruktur & Pembangunan Sarana Umum', lokasi: 'Peninjauan fasilitas umum dan jembatan penghubung dusun', badge: 'INFRASTRUKTUR', Svg: Scenes.monitoring },
    ],
    []
  )

  const doubled = useMemo(() => [...cards, ...cards.map(c => ({ ...c, id: `${c.id}__dup` }))], [cards])
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section id="alpukat" className="border-t border-hairline bg-[#0F0F0E] text-canvas">
      <div className="wrap section-y">
        <RevealSection className="max-w-3xl">
          <StaggerText as="p" className="eyebrow">
            <span style={{ color: '#D97706', letterSpacing: '0.18em' }}>DOKUMENTASI &amp; AKTIVITAS WARGA</span>
          </StaggerText>
          <StaggerText
            as="h2"
            className="mt-3 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-white sm:text-[2.6rem]"
          >
            Kegiatan &amp; Dinamika Desa Girimulyo
          </StaggerText>
        </RevealSection>

        <div className="mt-12 relative">
          {/* edge fade */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#0F0F0E] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#0F0F0E] to-transparent" />

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-4"
              style={{ width: 'max-content', animation: 'marqueePotensi 35s linear infinite' }}
            >
              {doubled.map((c) => {
                const dim = hoveredId !== null && c.id !== hoveredId
                return (
                  <motion.article
                    key={c.id}
                    className="w-[230px] sm:w-[250px] shrink-0 group cursor-pointer"
                    onMouseEnter={() => setHoveredId(c.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    animate={{ opacity: dim ? 0.58 : 1 }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden relative border border-white/10 bg-zinc-900 shadow-lg group-hover:border-amber-500/50 group-hover:shadow-[0_15px_35px_-10px_rgba(217,119,6,0.25)] transition-all">
                      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                        <c.Svg />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

                      <div className="absolute top-3 left-3 z-10 rounded-full backdrop-blur-md bg-black/50 text-white/90 text-[10px] px-2.5 py-0.5">
                        {c.badge}
                      </div>
                    </div>

                    <div className="mt-3 px-0.5">
                      <div className="text-white font-semibold text-sm leading-snug group-hover:text-amber-400 transition-colors duration-300 line-clamp-2">
                        {c.judul}
                      </div>
                      <div className="text-stone-400 text-xs mt-1 line-clamp-1">{c.lokasi}</div>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
