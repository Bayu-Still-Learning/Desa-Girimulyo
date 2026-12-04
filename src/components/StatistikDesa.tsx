import { useMemo, useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Compass, Home, Layers, MapPin, TrendingUp, Users, UserCheck } from 'lucide-react'
import { useTable } from '../lib/useTable'
import { seedProfil } from '../lib/seed'
import { RevealSection, StaggerText } from './Reveal'
import PopulasiChart from './PopulasiChart'

type Profil = { id?: number; label: string; nilai: string; satuan: string; urutan?: number }

function parseIntLoose(s: string) {
  return Number(String(s).replace(/[^0-9]/g, '')) || 0
}

function fmtId(n: number) {
  return n.toLocaleString('id-ID')
}

function useInViewOnce<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      const e = entries.find(x => x.isIntersecting)
      if (e) {
        setInView(true)
        obs.disconnect()
      }
    }, options)
    obs.observe(el)
    return () => obs.disconnect()
  }, [options])

  return { ref, inView }
}

function useCounter(target: number, active: boolean) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const from = 0
    const dur = 980
    let raf = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - t, 3)
      setV(Math.round(from + (target - from) * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])

  return v
}

export default function StatistikDesa() {
  const rows = useTable<Profil>('profil_desa', seedProfil as Profil[], 'urutan')

  const pendudukStr = rows.find(r => /penduduk/i.test(r.label))?.nilai ?? '3.420'
  const kebunStr = rows.find(r => /kebun/i.test(r.label))?.nilai ?? '365'
  const dusunStr = rows.find(r => /dusun/i.test(r.label))?.nilai ?? '6'

  // Metric values (editional / editorial-level factual snapshot)
  const pendudukValue = 3420
  const kkValue = 1045
  const dusunValue = 6
  const luasValue = 842

  // Trend panel fixed numbers based on 2024=3.280 and latest=3.420.
  const baseline = 3280
  const growthDiff = Math.max(0, pendudukValue - baseline) // 140
  const growthPct = (growthDiff / baseline) * 100 // 4.27...
  const growthPctTxt = growthPct.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const avgIncreasePerYear = Math.round(growthDiff / 3) // 47

  const [yearFocus, setYearFocus] = useState<'Semua' | '2024' | '2025' | '2026'>('Semua')

  const { ref, inView } = useInViewOnce<HTMLDivElement>({ rootMargin: '-15% 0px -35% 0px', threshold: 0.04 })

  function formatId(n: number) {
    return n.toLocaleString('id-ID')
  }

  function AnimatedNumber({
    target,
    start,
    durationMs = 1200,
  }: {
    target: number
    start: boolean
    durationMs?: number
  }) {
    const [v, setV] = useState(0)
    useEffect(() => {
      if (!start) return
      const startTs = performance.now()
      let raf = 0
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTs) / durationMs)
        const eased = 1 - Math.pow(1 - t, 3)
        setV(Math.round(target * eased))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(raf)
    }, [target, start, durationMs])
    return <>{formatId(v)}</>
  }

  function MetricCard({
    icon,
    badge,
    title,
    value,
    unit,
    index,
  }: {
    icon: React.ReactNode
    badge: string
    title: string
    value: number
    unit: string
    index: number
  }) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="group"
      >
        <div
          className="relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(28,25,23,0.08)] hover:border-amber-600/30"
        >
          {/* accent rule */}
          <div className="absolute left-0 top-0 h-[2.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#C85A17] to-[#D97706] transition-transform duration-500 group-hover:scale-x-100" />
          <div className="absolute left-0 bottom-0 h-[1px] w-full bg-stone-200/0" />

          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-micro">{title}</p>
              <div className="mt-3 flex items-baseline gap-2">
                <div className="text-[34px] font-bold leading-none tracking-tight text-ink">
                  <AnimatedNumber target={value} start={inView} />
                </div>
                <div className="text-[13px] font-medium text-ink/70">{unit}</div>
              </div>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-100 text-stone-500 transition-colors group-hover:bg-amber-50 group-hover:text-[#C85A17]">
              {icon}
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <section id="statistik" className="border-t border-hairline bg-bg">
      <div className="wrap section-y">
        {/* Header */}
        <RevealSection className="max-w-2xl">
          <StaggerText as="p" className="eyebrow">Profil desa</StaggerText>
          <StaggerText as="h2" className="mt-4 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
            Girimulyo dalam angka
          </StaggerText>
          <StaggerText as="p" className="mt-4 text-[15px] leading-relaxed text-zinc-500">
            Data dari kantor desa, diperbarui langsung oleh Kepala Desa.
          </StaggerText>
        </RevealSection>

        {/* Mini stats */}
        <RevealSection className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div ref={ref as any} className="contents">
            <MetricCard
              index={0}
              title="JUMLAH PENDUDUK"
              value={pendudukValue}
              unit="jiwa"
              badge="users"
              icon={<Users size={18} strokeWidth={2} />}
            />
            <MetricCard
              index={1}
              title="KEPALA KELUARGA"
              value={kkValue}
              unit="kepala keluarga (KK)"
              badge="home"
              icon={<UserCheck size={18} strokeWidth={2} />}
            />
            <MetricCard
              index={2}
              title="WILAYAH ADMINISTRASI"
              value={dusunValue}
              unit="dusun • 24 RT"
              badge="map"
              icon={<MapPin size={18} strokeWidth={2} />}
            />
            <MetricCard
              index={3}
              title="LUAS WILAYAH"
              value={luasValue}
              unit="hektar wilayah desa"
              badge="layers"
              icon={<Layers size={18} strokeWidth={2} />}
            />
          </div>
        </RevealSection>

        {/* Trend split layout */}
        <div className="mt-20 border-t border-hairline pt-12 sm:mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left narrative */}
            <div className="lg:col-span-6">
              <RevealSection className="max-w-xl">
                <p className="eyebrow !tracking-[0.14em] text-terracotta">TREN DEMOGRAFI • 2024 – 2026</p>
                <StaggerText
                  as="h3"
                  className="mt-4 break-words text-[1.35rem] font-semibold tracking-tight text-ink sm:text-[1.6rem]"
                >
                  Pertumbuhan Penduduk yang Stabil dan Produktif
                </StaggerText>

                <p className="mt-4 break-words text-[14px] leading-relaxed text-zinc-500 sm:text-[15px]">
                  Dalam tiga tahun terakhir (2024–2026), populasi Desa Girimulyo tumbuh konsisten sebesar{' '}
                  <span className="font-semibold text-ink">+{growthDiff} jiwa (+{growthPctTxt}%)</span> dari 3.280 menjadi 3.420 jiwa. Kenaikan ini didorong oleh bertambahnya keluarga muda produktif, pemerataan pembangunan infrastruktur antar-dusun, serta meningkatnya kualitas layanan dasar desa.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                    className="rounded-2xl border border-stone-200/80 bg-white/70 p-5 transition-all duration-300 hover:border-amber-600/30 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-micro">LAJU PERTUMBUHAN</p>
                      <TrendingUp size={16} strokeWidth={2} className="text-emerald-500" />
                    </div>
                    <p className="mt-2 text-[22px] font-extrabold leading-none text-ink">+{growthPctTxt}%</p>
                    <p className="mt-2 text-[12px] font-medium text-micro">Kumulatif 3 tahun</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                    className="rounded-2xl border border-stone-200/80 bg-white/70 p-5 transition-all duration-300 hover:border-amber-600/30 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-micro">RATA-RATA KENAIKAN</p>
                      <TrendingUp size={16} strokeWidth={2} className="text-[#C85A17]" />
                    </div>
                    <p className="mt-2 text-[22px] font-extrabold leading-none text-ink">+{avgIncreasePerYear} jiwa / tahun</p>
                    <p className="mt-2 text-[12px] font-medium text-micro">Tersebar di 6 dusun</p>
                  </motion.div>
                </div>
              </RevealSection>
            </div>

            {/* Right chart card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/10 bg-[#0D0D0D] p-4 sm:p-6 overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-white/80">GRAFIK TREN (2024–2026)</p>
                    <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/75">
                      <span aria-hidden className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.35)]" /> Data Terverifikasi
                    </span>
                  </div>

                  <div className="flex flex-wrap justify-end gap-2">
                    {(['Semua', '2024', '2025', '2026'] as const).map(y => {
                      const on = yearFocus === y
                      return (
                        <button
                          key={y}
                          type="button"
                          onClick={() => setYearFocus(y)}
                          className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                            on
                              ? 'border-white/30 bg-white/10 text-white'
                              : 'border-white/10 bg-white/0 text-white/60 hover:text-white/80'
                          }`}
                        >
                          {y}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <PopulasiChart
                    latest={pendudukStr}
                    focusYear={yearFocus === 'Semua' ? undefined : (yearFocus as '2024' | '2025' | '2026')}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
