import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const
const parseNum = (s: string) => Number(String(s).replace(/[^\d]/g, '')) || 0
const fmt = (n: number) => n.toLocaleString('id-ID')

/**
 * Grafik pertumbuhan penduduk dengan animasi SVG Path Draw.
 * Tahun terakhir (2026) terhubung dinamis ke angka penduduk dari Supabase.
 */
export default function PopulasiChart({ latest }: { latest: string }) {
  const [hover, setHover] = useState<number | null>(null)
  const data = useMemo(() => ([
    { tahun: '2024', nilai: 3280 },
    { tahun: '2025', nilai: 3355 },
    { tahun: '2026', nilai: parseNum(latest) || 3420 }
  ]), [latest])

  const W = 760, H = 300, PL = 34, PR = 26, PT = 44, PB = 44
  const vals = data.map(d => d.nilai)
  const min = Math.min(...vals), max = Math.max(...vals)
  const pad = Math.max(30, Math.round((max - min) * 0.5))
  const lo = min - pad, hi = max + pad
  const xAt = (i: number) => PL + (i * (W - PL - PR)) / (data.length - 1)
  const yAt = (v: number) => PT + (1 - (v - lo) / (hi - lo)) * (H - PT - PB)

  const pts = data.map((d, i) => ({ ...d, x: xAt(i), y: yAt(d.nilai) }))
  // Kurva halus: setiap segmen diakhiri tepat di titik simpul (C ... p.x p.y),
  // sehingga garis selalu menyambung utuh dari 2024 → 2025 → 2026 tanpa sisa.
  const line = pts.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`
    const prev = pts[i - 1], cx = (prev.x + p.x) / 2
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`
  }, '')

  const grid = [0, 0.25, 0.5, 0.75, 1].map(t => PT + t * (H - PT - PB))

  return <div className="relative w-full">
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
      aria-label={`Grafik pertumbuhan penduduk 2024 sampai 2026: ${data.map(d => `${d.tahun} ${fmt(d.nilai)} jiwa`).join(', ')}`}>
      {/* gridline minimalis */}
      {grid.map((y, i) => <line key={i} x1={PL} x2={W - PR} y1={y} y2={y}
        className="stroke-zinc-200" strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>)}
      {/* garis utama: path draw */}
      <motion.path d={line} fill="none" className="stroke-ink" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 } as never} whileInView={{ pathLength: 1, opacity: 1 } as never}
        viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.6, ease: EASE }}/>
      {/* titik simpul: tumbuh via radius (lebih andal untuk SVG) */}
      {pts.map((p, i) => <motion.circle key={'c' + p.tahun} cx={p.x} cy={p.y} className="fill-white stroke-ink" strokeWidth={2}
        initial={{ r: 0, opacity: 0 }} whileInView={{ r: 5, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ delay: 0.3 + 1.1 * (i / Math.max(1, pts.length - 1)), duration: 0.4, ease: EASE }}/>)}
      {/* label nilai & tahun (statis di koordinat final, hanya fade-in) */}
      {pts.map((p, i) => <g key={'l' + p.tahun}>
        <motion.text x={p.x} y={H - 14} textAnchor="middle" className="fill-micro text-[11px] font-medium"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}>{p.tahun}</motion.text>
        <motion.text x={p.x} y={p.y - 15} textAnchor="middle" className="fill-ink text-[13px] font-semibold"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.55 + i * 0.12, duration: 0.5, ease: EASE }}>{fmt(p.nilai)}</motion.text>
      </g>)}
      {/* area hover + tooltip selisih */}
      {pts.map((p, i) => {
        const diff = i > 0 ? p.nilai - pts[i - 1].nilai : null
        const tw = 74
        return <g key={'h' + p.tahun} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
          <rect x={p.x - (W - PL - PR) / (2 * (pts.length - 1))} y={0} width={(W - PL - PR) / (pts.length - 1)} height={H} fill="transparent" className="cursor-pointer"/>
          {hover === i && diff !== null && <g pointerEvents="none">
            <rect x={p.x - tw / 2} y={p.y - 52} width={tw} height={26} rx={6} className="fill-ink"/>
            <text x={p.x} y={p.y - 34.5} textAnchor="middle" className="fill-white text-[11px] font-medium">
              {diff > 0 ? '+' : ''}{fmt(diff)} jiwa</text>
          </g>}
        </g>
      })}
    </svg>
  </div>
}
