import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, FileText, MapPin, Sprout } from 'lucide-react'
import { RevealSection, StaggerText } from './Reveal'
import { KOORDINAT_TEKS, LOKASI } from '../lib/lokasi'

const DioramaSVG = () => {
  return (
    <svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      {/* Background base */}
      <rect width="600" height="420" fill="#F7F5F0" />

      {/* Sun + sky */}
      <g>
        <circle cx="470" cy="96" r="70" fill="#D97706" opacity="0.92" />
        <path d="M0 120 C 140 70 260 95 360 130 C 480 172 560 160 600 140 L 600 0 L 0 0 Z" fill="#F7F5F0" opacity="0.9" />
        <path
          d="M70 105 C 90 80 120 78 145 95 C 160 78 195 78 210 98 C 220 120 195 135 170 128 C 145 142 105 130 100 115 C 85 120 70 116 70 105 Z"
          fill="#D97706"
          opacity="0.14"
        />
      </g>

      {/* Isometric land base (layered shading) */}
      <g>
        <path d="M90 265 L 300 170 L 510 265 L 300 360 Z" fill="#2D4A3E" opacity="0.35" />
        <path d="M90 265 L 300 170 L 300 360 L 90 265 Z" fill="#2D4A3E" opacity="0.22" />
        <path d="M300 170 L 510 265 L 300 360 L 300 170 Z" fill="#141613" opacity="0.18" />
        <path
          d="M125 270 L 300 194 L 475 270 L 300 346 Z"
          fill="#2D4A3E"
          opacity="0.55"
        />
        <path d="M120 284 C 210 242 380 244 490 286" stroke="#D97706" strokeWidth="6" opacity="0.10" fill="none" strokeLinecap="round" />
        <path d="M115 300 C 230 260 370 260 495 304" stroke="#C85A17" strokeWidth="4" opacity="0.10" fill="none" strokeLinecap="round" />
      </g>

      {/* Village paths + river */}
      <g>
        <path
          d="M155 292 C 220 260 250 258 312 275 C 370 292 405 308 450 330 C 420 340 372 352 312 347 C 242 340 200 322 155 292 Z"
          fill="#D97706"
          opacity="0.14"
        />
        <path
          d="M170 300 C 235 270 270 270 318 285 C 370 300 398 316 435 335"
          stroke="#D97706"
          strokeWidth="8"
          opacity="0.12"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M178 306 C 240 282 272 282 320 296 C 370 310 395 324 426 340"
          stroke="#2D4A3E"
          strokeWidth="12"
          opacity="0.09"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M240 212 C 280 208 310 220 340 250 C 320 258 295 260 272 252 C 250 244 235 232 240 212 Z"
          fill="#141613"
          opacity="0.10"
        />
        <path
          d="M240 212 C 282 205 318 222 348 252"
          stroke="#2D4A3E"
          strokeWidth="10"
          opacity="0.12"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Balai Desa (modern-tropical building) */}
      <g>
        {/* shadow base */}
        <path d="M235 250 C 260 240 340 240 365 250 C 350 280 250 280 235 250 Z" fill="#141613" opacity="0.15" />

        {/* podium */}
        <path d="M242 238 L 300 210 L 358 238 L 300 268 Z" fill="#F7F5F0" opacity="0.95" stroke="#141613" strokeOpacity="0.18" strokeWidth="2" />

        {/* building body */}
        <path d="M270 236 L 300 222 L 330 236 L 300 256 Z" fill="#F7F5F0" opacity="0.98" stroke="#141613" strokeOpacity="0.16" strokeWidth="2" />
        <path d="M254 250 L 300 226 L 346 250 L 300 280 Z" fill="#F7F5F0" opacity="0.90" stroke="#141613" strokeOpacity="0.16" strokeWidth="2" />

        {/* roof */}
        <path d="M235 238 L 300 200 L 365 238 L 300 268 Z" fill="#C85A17" opacity="0.20" />
        <path d="M244 238 L 300 210 L 356 238" stroke="#C85A17" strokeWidth="10" opacity="0.24" fill="none" strokeLinecap="round" />

        {/* pillars */}
        <rect x="280" y="245" width="16" height="34" rx="6" fill="#F7F5F0" opacity="0.96" stroke="#141613" strokeOpacity="0.16" />
        <rect x="304" y="245" width="16" height="34" rx="6" fill="#F7F5F0" opacity="0.96" stroke="#141613" strokeOpacity="0.16" />

        {/* entrance */}
        <rect x="288" y="258" width="24" height="22" rx="8" fill="#141613" opacity="0.08" stroke="#141613" strokeOpacity="0.18" />
        <path d="M288 275 H312" stroke="#C85A17" strokeWidth="3" opacity="0.35" strokeLinecap="round" />

        {/* flags */}
        <rect x="300" y="150" width="8" height="95" rx="4" fill="#141613" opacity="0.22" />
        <path d="M306 165 L 350 180 L 306 196 Z" fill="#C85A17" opacity="0.30" />
        <path d="M306 195 L 350 210 L 306 226 Z" fill="#D97706" opacity="0.18" />
      </g>

      {/* Agroforestry low-poly (no fruit) */}
      <g>
        {[
          { x: 140, y: 235, s: 1.0 },
          { x: 175, y: 255, s: 0.85 },
          { x: 430, y: 250, s: 0.95 },
          { x: 465, y: 270, s: 0.80 },
          { x: 250, y: 275, s: 0.75 },
          { x: 330, y: 275, s: 0.78 },
        ].map((t, i) => (
          <g key={i} transform={`translate(${t.x} ${t.y}) scale(${t.s})`} opacity="0.98">
            <path d="M0 30 L 18 0 L 36 30 Z" fill="#2D4A3E" opacity="0.55" />
            <path d="M6 30 L 18 12 L 30 30 Z" fill="#2D4A3E" opacity="0.30" />
            <rect x="16" y="30" width="6" height="16" rx="3" fill="#141613" opacity="0.14" />
          </g>
        ))}
      </g>

      {/* Soft ground shadow (floating) */}
      <g opacity="0.30">
        <ellipse cx="300" cy="370" rx="190" ry="34" fill="#141613" />
      </g>
    </svg>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const m = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!m) return
    const onChange = () => setReduced(!!m.matches)
    onChange()
    m.addEventListener?.('change', onChange)
    return () => m.removeEventListener?.('change', onChange)
  }, [])
  return reduced
}

function useIsCoarsePointer() {
  const [coarse, setCoarse] = useState(false)
  useEffect(() => {
    const m = window.matchMedia?.('(hover: none)')
    if (!m) return
    const onChange = () => setCoarse(!!m.matches)
    onChange()
    m.addEventListener?.('change', onChange)
    return () => m.removeEventListener?.('change', onChange)
  }, [])
  return coarse
}

function Diorama3D() {
  const reducedMotion = usePrefersReducedMotion()
  const isCoarse = useIsCoarsePointer()
  const cardRef = useRef<HTMLDivElement | null>(null)
  const glareRef = useRef<HTMLDivElement | null>(null)

  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(my, [0, 1], [12, -12]), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 180, damping: 22 })

  // Parallax translations (multi-layer)
  const skyShiftX = useTransform(mx, [0, 1], [-8, 8])
  const skyShiftY = useTransform(my, [0, 1], [-6, 6])
  const landShiftX = useTransform(mx, [0, 1], [-14, 14])
  const landShiftY = useTransform(my, [0, 1], [-10, 10])
  const buildingShiftX = useTransform(mx, [0, 1], [-10, 10])
  const buildingShiftY = useTransform(my, [0, 1], [-8, 8])
  const treesShiftX = useTransform(mx, [0, 1], [-18, 18])
  const treesShiftY = useTransform(my, [0, 1], [-14, 14])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    const nx = Math.max(0, Math.min(1, x))
    const ny = Math.max(0, Math.min(1, y))
    mx.set(nx)
    my.set(ny)

    if (glareRef.current) {
      glareRef.current.style.setProperty('--gx', `${nx * 100}%`)
      glareRef.current.style.setProperty('--gy', `${ny * 100}%`)
    }
  }

  const onLeave = () => {
    mx.set(0.5)
    my.set(0.5)
    if (glareRef.current) {
      glareRef.current.style.setProperty('--gx', `50%`)
      glareRef.current.style.setProperty('--gy', `45%`)
    }
  }

  return (
    <div
      ref={cardRef}
      className="relative max-w-[480px] w-full mx-auto lg:ml-auto"
      style={{ perspective: 1000 }}
      onMouseMove={isCoarse ? undefined : onMove}
      onMouseLeave={isCoarse ? undefined : onLeave}
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden bg-white p-3 border border-stone-200/80 shadow-[0_20px_50px_-15px_rgba(28,25,23,0.18)]"
        style={{ transformStyle: 'preserve-3d' }}
        animate={isCoarse && !reducedMotion ? { y: [0, -6, 0] } : undefined}
        transition={{ duration: 2.8, repeat: isCoarse && !reducedMotion ? Infinity : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Specular glare layer (NO background page gradient; only local reflection) */}
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0"
          style={{
            '--gx': '50%',
            '--gy': '45%',
            background: 'radial-gradient( circle at var(--gx) var(--gy), rgba(255,255,255,0.45), rgba(255,255,255,0) 58% )',
            opacity: isCoarse ? 0.45 : 0.8,
          } as React.CSSProperties}
        />

        <motion.div
          className="relative"
          style={{
            transformStyle: 'preserve-3d',
            rotateX,
            rotateY,
          }}
        >
          {/* Diarama as layered motion-groups inside a single SVG */}
          <svg viewBox="0 0 600 420" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
            <defs>
              <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#141613" floodOpacity="0.18" />
              </filter>
            </defs>
            <motion.g style={{ x: skyShiftX, y: skyShiftY, z: 10, transformStyle: 'preserve-3d' }}>
              <rect width="600" height="420" fill="#F7F5F0" />
              <circle cx="470" cy="96" r="70" fill="#D97706" opacity="0.92" />
              <path
                d="M0 120 C 140 70 260 95 360 130 C 480 172 560 160 600 140 L 600 0 L 0 0 Z"
                fill="#F7F5F0"
                opacity="0.9"
              />
              <path
                d="M70 105 C 90 80 120 78 145 95 C 160 78 195 78 210 98 C 220 120 195 135 170 128 C 145 142 105 130 100 115 C 85 120 70 116 70 105 Z"
                fill="#D97706"
                opacity="0.14"
              />
            </motion.g>

            <motion.g style={{ x: landShiftX, y: landShiftY, z: 20, transformStyle: 'preserve-3d' }}>
              <path d="M90 265 L 300 170 L 510 265 L 300 360 Z" fill="#2D4A3E" opacity="0.35" />
              <path d="M90 265 L 300 170 L 300 360 L 90 265 Z" fill="#2D4A3E" opacity="0.22" />
              <path d="M300 170 L 510 265 L 300 360 L 300 170 Z" fill="#141613" opacity="0.18" />
              <path d="M125 270 L 300 194 L 475 270 L 300 346 Z" fill="#2D4A3E" opacity="0.55" />
              <path d="M120 284 C 210 242 380 244 490 286" stroke="#D97706" strokeWidth="6" opacity="0.10" fill="none" strokeLinecap="round" />
              <path d="M115 300 C 230 260 370 260 495 304" stroke="#C85A17" strokeWidth="4" opacity="0.10" fill="none" strokeLinecap="round" />

              {/* Paths + river */}
              <path
                d="M155 292 C 220 260 250 258 312 275 C 370 292 405 308 450 330 C 420 340 372 352 312 347 C 242 340 200 322 155 292 Z"
                fill="#D97706"
                opacity="0.14"
              />
              <path
                d="M170 300 C 235 270 270 270 318 285 C 370 300 398 316 435 335"
                stroke="#D97706"
                strokeWidth="8"
                opacity="0.12"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M178 306 C 240 282 272 282 320 296 C 370 310 395 324 426 340"
                stroke="#2D4A3E"
                strokeWidth="12"
                opacity="0.09"
                fill="none"
                strokeLinecap="round"
              />
            </motion.g>

            <motion.g style={{ x: buildingShiftX, y: buildingShiftY, z: 46, transformStyle: 'preserve-3d' }} filter="url(#softShadow)">
              <path d="M235 250 C 260 240 340 240 365 250 C 350 280 250 280 235 250 Z" fill="#141613" opacity="0.15" />
              <path d="M242 238 L 300 210 L 358 238 L 300 268 Z" fill="#F7F5F0" opacity="0.95" stroke="#141613" strokeOpacity="0.18" strokeWidth="2" />
              <path d="M270 236 L 300 222 L 330 236 L 300 256 Z" fill="#F7F5F0" opacity="0.98" stroke="#141613" strokeOpacity="0.16" strokeWidth="2" />
              <path d="M254 250 L 300 226 L 346 250 L 300 280 Z" fill="#F7F5F0" opacity="0.90" stroke="#141613" strokeOpacity="0.16" strokeWidth="2" />
              <path d="M235 238 L 300 200 L 365 238 L 300 268 Z" fill="#C85A17" opacity="0.20" />
              <path d="M244 238 L 300 210 L 356 238" stroke="#C85A17" strokeWidth="10" opacity="0.24" fill="none" strokeLinecap="round" />
              <rect x="280" y="245" width="16" height="34" rx="6" fill="#F7F5F0" opacity="0.96" stroke="#141613" strokeOpacity="0.16" />
              <rect x="304" y="245" width="16" height="34" rx="6" fill="#F7F5F0" opacity="0.96" stroke="#141613" strokeOpacity="0.16" />
              <rect x="288" y="258" width="24" height="22" rx="8" fill="#141613" opacity="0.08" stroke="#141613" strokeOpacity="0.18" />
              <path d="M288 275 H312" stroke="#C85A17" strokeWidth="3" opacity="0.35" strokeLinecap="round" />

              {/* Flag */}
              <rect x="300" y="150" width="8" height="95" rx="4" fill="#141613" opacity="0.22" />
              <path d="M306 165 L 350 180 L 306 196 Z" fill="#C85A17" opacity="0.30" />
              <path d="M306 195 L 350 210 L 306 226 Z" fill="#D97706" opacity="0.18" />
            </motion.g>

            <motion.g style={{ x: treesShiftX, y: treesShiftY, z: 60, transformStyle: 'preserve-3d' }}>
              {[
                { x: 140, y: 235, s: 1.0 },
                { x: 175, y: 255, s: 0.85 },
                { x: 430, y: 250, s: 0.95 },
                { x: 465, y: 270, s: 0.8 },
                { x: 250, y: 275, s: 0.75 },
                { x: 330, y: 275, s: 0.78 },
              ].map((t, i) => (
                <g key={i} transform={`translate(${t.x} ${t.y}) scale(${t.s})`} opacity="0.98">
                  <path d="M0 30 L 18 0 L 36 30 Z" fill="#2D4A3E" opacity="0.55" />
                  <path d="M6 30 L 18 12 L 30 30 Z" fill="#2D4A3E" opacity="0.30" />
                  <rect x="16" y="30" width="6" height="16" rx="3" fill="#141613" opacity="0.14" />
                </g>
              ))}
              <ellipse cx="300" cy="370" rx="190" ry="34" fill="#141613" opacity="0.30" />
            </motion.g>
          </svg>

          {/* Floating glassmorphism pills */}
          <motion.div
            className="absolute -top-3 left-4 rounded-2xl px-3 py-2 bg-white/10 backdrop-blur-md border border-white/15 shadow-xl"
            style={{ transformStyle: 'preserve-3d', translateZ: 40 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-[15px]">🏛️</span>
              <span className="text-[12px] font-semibold tracking-[0.02em] text-ink/90 whitespace-nowrap">
                Tata Kelola Transparan
              </span>
            </div>
          </motion.div>
          <motion.div
            className="absolute bottom-4 right-3 rounded-2xl px-3 py-2 bg-white/10 backdrop-blur-md border border-white/15 shadow-xl"
            style={{ transformStyle: 'preserve-3d', translateZ: 40 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-[15px]">🌿</span>
              <span className="text-[12px] font-semibold tracking-[0.02em] text-ink/90 whitespace-nowrap">
                842 Ha Agroforestri
              </span>
            </div>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-3 rounded-2xl px-3 py-2 bg-white/10 backdrop-blur-md border border-white/15 shadow-xl"
            style={{ transformStyle: 'preserve-3d', translateZ: 40 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-[15px]">📍</span>
              <span className="text-[12px] font-semibold tracking-[0.02em] text-ink/90 whitespace-nowrap">
                6 Dusun • Lampung Timur
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* subtle corner label */}
        <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-stone-200/60 bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-700/80">
          ISOMETRIC DIORAMA
        </div>
      </motion.div>
    </div>
  )
}

export default function HeroSection() {
  const phrase = 'Desa Girimulyo.'

  return (
    <section id="beranda" className="w-full max-w-full pb-20 pt-16 sm:pt-24 lg:pb-28 lg:pt-28">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Kolom Kiri */}
        <div className="lg:col-span-6">
          <RevealSection className="min-w-0">
            <StaggerText
              as="span"
              className="inline-flex max-w-full items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-micro"
            >
              <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-siger" />
              PORTAL RESMI DESA GIRIMULYO • KEC. MARGA SEKAMPUNG
            </StaggerText>

            <StaggerText
              as="h1"
              className="mt-6 break-words text-balance text-[2.1rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.9rem] md:text-[3.4rem] lg:text-[3.7rem]"
            >
              Membangun Kemandirian Ekonomi dan Agroforestri Berkelanjutan di{' '}
              <span className="hero-ink-wrap" aria-label={phrase}>
                <span className="hero-gradient-text" aria-hidden="true">{phrase}</span>

                {/* Organic curved underline (draw-in on mount via CSS) */}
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

            <StaggerText
              as="p"
              className="mt-6 max-w-prose break-words text-[15px] leading-relaxed text-zinc-500 sm:text-base"
            >
              Pusat layanan dan informasi Pemerintah Desa Girimulyo—mengintegrasikan tata kelola masyarakat yang transparan, penguatan sektor agroforestri, serta pemberdayaan ekonomi lokal secara berkelanjutan.
            </StaggerText>

            <StaggerText className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#alpukat"
                className="btn group w-full max-w-full sm:w-auto"
                data-magnetic
                data-cursor="LIHAT"
              >
                <Sprout size={16} strokeWidth={2} className="shrink-0" />
                Jelajahi Potensi Desa
                <ArrowRight size={16} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#layanan"
                className="btn-ghost w-full max-w-full sm:w-auto"
                data-magnetic
                data-cursor="BUKA"
              >
                <FileText size={16} strokeWidth={2} className="shrink-0" />
                Ajukan Surat Online
              </a>
            </StaggerText>

            <StaggerText
              as="p"
              className="mt-9 flex items-center gap-1.5 break-words text-[11px] uppercase tracking-[0.12em] text-micro"
            >
              <MapPin size={12} strokeWidth={2} className="shrink-0" />
              {KOORDINAT_TEKS} • {LOKASI.plusCode}
            </StaggerText>
          </RevealSection>
        </div>

        {/* Kolom Kanan: Draggable Deck */}
        <div className="lg:col-span-6">
          <Diorama3D />
        </div>
      </div>
    </section>
  )
}
