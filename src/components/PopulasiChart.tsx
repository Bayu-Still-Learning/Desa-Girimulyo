import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const
const parseNum = (s: string) => Number(String(s).replace(/[^\d]/g, '')) || 0
const fmt = (n: number) => n.toLocaleString('id-ID')
const fmtPct = (n: number) => `${n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`

type FocusYear = '2024' | '2025' | '2026'

export default function PopulasiChart({
  latest,
  focusYear,
}: {
  latest: string
  focusYear?: FocusYear
}) {
  const data = useMemo(
    () => [
      { tahun: '2024', nilai: 3280 },
      { tahun: '2025', nilai: 3355 },
      { tahun: '2026', nilai: parseNum(latest) || 3420 },
    ],
    [latest],
  )

  // When focused by external year picker, auto-pin that node.
  // (hover still works)

  const W = 760,
    H = 300,
    PL = 50,
    PR = 26,
    PT = 44,
    PB = 56

  const vals = data.map(d => d.nilai)
  const min = Math.min(...vals)
  const max = Math.max(...vals)
  const pad = Math.max(30, Math.round((max - min) * 0.5))
  const lo = min - pad
  const hi = max + pad
  const xAt = (i: number) => PL + (i * (W - PL - PR)) / (data.length - 1)
  const yAt = (v: number) => PT + (1 - (v - lo) / (hi - lo)) * (H - PT - PB)
  const pts = data.map((d, i) => ({ ...d, x: xAt(i), y: yAt(d.nilai) }))

  const line = pts.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`
    const prev = pts[i - 1]
    const cx = (prev.x + p.x) / 2
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`
  }, '')

  const baseline = H - PB
  const area = `${line} L ${pts[pts.length - 1].x} ${baseline} L ${pts[0].x} ${baseline} Z`

  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const [pinnedIndex, setPinnedIndex] = useState<number>(2)

  useEffect(() => {
    if (!focusYear) return
    const idx = data.findIndex(d => d.tahun === focusYear)
    if (idx >= 0) setPinnedIndex(idx)
  }, [focusYear, data])

  const activeIndex = hoverIndex ?? pinnedIndex
  const active = pts[activeIndex]

  // Tooltip rules:
  // - Mode "Semua" (focusYear undefined) => show tooltip only when hovering a point.
  // - Mode year (focusYear defined) => show tooltip for focused (pinned) point unless hover overrides.
  const tooltipShouldShow = focusYear !== undefined ? true : hoverIndex !== null
  const tooltipIndex = hoverIndex ?? pinnedIndex
  const tooltipPoint = pts[tooltipIndex]

  const getDelta = (i: number) => {
    if (i === 0) return { diff: 0, pct: 0, label: 'Tahun Dasar' }
    const prev = pts[i - 1].nilai
    const diff = pts[i].nilai - prev
    const pct = (diff / prev) * 100
    const sign = diff > 0 ? '+' : ''
    return {
      diff,
      pct,
      label: `${sign}${fmt(diff)} jiwa (${diff > 0 ? '+' : ''}${fmtPct(Math.abs(pct))})`,
    }
  }

  const delta = getDelta(activeIndex)

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Grafik pertumbuhan penduduk 2024 sampai 2026: ${data.map(d => `${d.tahun} ${fmt(d.nilai)} jiwa`).join(', ')}`}
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#D97706" stopOpacity="0.25" />
            <stop offset="1" stopColor="#D97706" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* subtle grid */}
        {[0, 0.5, 1].map(t => {
          const y = PT + t * (H - PT - PB)
          return (
            <line
              key={t}
              x1={PL}
              x2={W - PR}
              y1={y}
              y2={y}
              stroke="rgba(244,242,236,0.12)"
              strokeWidth={1}
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
            />
          )
        })}

        {/* area fill */}
        <path d={area} fill="url(#areaFill)" />

        {/* main stroke */}
        <motion.path
          d={line}
          fill="none"
          stroke="#F4F2EC"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          filter="drop-shadow(0px 10px 18px rgba(217,119,6,0.22))"
          initial={{ pathLength: 0, opacity: 0 } as never}
          whileInView={{ pathLength: 1, opacity: 1 } as never}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: EASE }}
        />

        {/* crosshair */}
        <line
          x1={active.x}
          x2={active.x}
          y1={PT}
          y2={baseline}
          stroke="#F4F2EC"
          strokeWidth={1}
          strokeDasharray="5 6"
          opacity={hoverIndex === null ? 0.5 : 0.85}
          vectorEffect="non-scaling-stroke"
        />

        {/* nodes */}
        {pts.map((p, i) => {
          const isActive = i === activeIndex
          return (
            <g
              key={p.tahun}
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
              onClick={() => setPinnedIndex(i)}
              style={{ cursor: 'pointer' }}
            >
              {isActive && (
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={10}
                  fill="none"
                  stroke="#D97706"
                  strokeWidth={2}
                  initial={{ opacity: 0.75, scale: 0.85 } as never}
                  animate={{ opacity: [0.7, 0.0, 0.7], scale: [0.85, 1.25, 0.85] } as never}
                  transition={{ duration: 1.3, repeat: Infinity, ease: 'easeOut' }}
                />
              )}

              <circle cx={p.x} cy={p.y} r={6} fill="#0D0D0D" stroke="#F4F2EC" strokeWidth={2} />
              <circle cx={p.x} cy={p.y} r={2.25} fill="#D97706" />
            </g>
          )
        })}

        {/* year labels + values */}
        {pts.map((p, i) => (
          <g key={p.tahun}>
            <text
              x={p.x}
              y={H - 18}
              textAnchor="middle"
              fill="rgba(244,242,236,0.55)"
              fontSize={12}
              fontWeight={600}
            >
              {p.tahun}
            </text>
            <text
              x={p.x}
              y={p.y - 16}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={13}
              fontWeight={700}
            >
              {fmt(p.nilai)}
            </text>
          </g>
        ))}
      </svg>

      {/* Glass tooltip */}
      {tooltipShouldShow && (
        (() => {
          const i = tooltipIndex
          const xPct = (tooltipPoint.x / W) * 100
          const yPct = (tooltipPoint.y / H) * 100

          const isLeft = i === 0
          const isMid = i === 1
          const isRight = i === 2

          // Smart edge positioning
          const left = isLeft ? '0%' : isMid ? '50%' : '100%'
          const transform = isLeft ? 'translate(0%, -110%)' : isMid ? 'translate(-50%, -110%)' : 'translate(-100%, -110%)'

          // Avoid overlapping top tabs/buttons
          const minTop = 14
          const maxTop = 78
          const top = `${Math.max(minTop, Math.min(maxTop, yPct + (isRight ? -6 : 0)))}%`

          return (
            <div
              key="tooltip"
              className="pointer-events-none absolute"
              style={{
                left,
                top,
                transform,
              }}
            >
              <div className="rounded-xl bg-zinc-900/90 backdrop-blur-md border border-white/15 shadow-xl px-3.5 py-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">Tahun {tooltipPoint.tahun}</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <div className="text-[15px] font-extrabold text-white">{fmt(tooltipPoint.nilai)}</div>
                  <div className="text-[12px] font-semibold text-white/70">Jiwa</div>
                </div>
                <div className="mt-2 text-[11px] font-medium text-white/75">
                  {i === 0 ? (
                    'Tahun Dasar'
                  ) : (
                    (() => {
                      const prev = pts[i - 1].nilai
                      const diff = tooltipPoint.nilai - prev
                      const pct = (diff / prev) * 100
                      const sign = diff > 0 ? '+' : ''
                      return `${sign}${fmt(diff)} jiwa (${diff > 0 ? '+' : ''}${fmtPct(Math.abs(pct))})`
                    })()
                  )}
                </div>
              </div>
            </div>
          )
        })()
      )}
    </div>
  )
}