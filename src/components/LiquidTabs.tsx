import { motion } from 'framer-motion'
import { useId } from 'react'

export const LIQUID_SPRING = { type: 'spring', stiffness: 380, damping: 28, mass: 0.8 } as const

type Item = { key: string; label: string }
type Props = {
  items: Item[]
  active: string
  onChange: (key: string) => void
  /** penanda id unik agar layoutId tidak bentrok antar komponen */
  group: string
  className?: string
  itemClassName?: string
}

/**
 * Tab bar dengan efek "Liquid Bulge": pil latar aktif mengalir cair (layoutId)
 * dan sedikit membesar elastis saat kursor melintas.
 *
 * Kontras: label tab aktif SELALU putih di atas pil arang. Karena pil digambar
 * oleh `motion.span` (absolute, -z-10) yang bisa telat satu frame saat transisi
 * layout, teks aktif diberi warna eksplisit dan pil memakai latar solid opaque
 * sehingga tidak pernah ada kondisi putih-di-atas-putih.
 */
export default function LiquidTabs({ items, active, onChange, group, className = '', itemClassName = '' }: Props) {
  const uid = useId()
  return <div role="tablist" className={`flex items-center gap-1 ${className}`}>
    {items.map(it => {
      const on = it.key === active
      return <motion.button key={it.key} type="button" role="tab" aria-selected={on}
        onClick={() => onChange(it.key)}
        className={`relative isolate shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium ${on ? 'text-white' : 'text-zinc-600 hover:text-ink'} ${itemClassName}`}
        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={LIQUID_SPRING}>
        {on && <motion.span layoutId={`liquid-${group}-${uid}`} aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-[#18181B]"
          transition={LIQUID_SPRING} style={{ originY: 0.5 }}/>}
        <span className={`relative z-10 ${on ? 'text-white' : ''}`}>{it.label}</span>
      </motion.button>
    })}
  </div>
}

