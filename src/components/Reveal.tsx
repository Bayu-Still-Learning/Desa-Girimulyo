import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const
const VIEW = { once: true, amount: 0.2 } as const

/** Pembungkus section: masked reveal + physics-like easing. */
export function RevealSection({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial="hidden" whileInView="show" viewport={VIEW}
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}>{children}</motion.div>
}

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 18, rotate: -2 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.65, ease: EASE } }
}

/** Satu baris teks / blok yang reveal sendiri. */
export function StaggerText({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'li' | 'span' }) {
  const M = motion[as] as typeof motion.div
  return (
    <M className={className} variants={itemVariant} style={{ perspective: 900 }}>
      <span className="block overflow-hidden [transform:translateZ(0)]">
        {children}
      </span>
    </M>
  )
}

/** Gambar / bingkai: gentle scale + clip reveal. */
export function RevealImage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      style={{ position: 'relative' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEW}
      transition={{ duration: 0.55, ease: EASE }}>
      <motion.div
        style={{ position: 'relative' }}
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
        viewport={VIEW}
        transition={{ duration: 0.75, ease: EASE }}>
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Gerbang stagger untuk dipakai di dalam RevealSection. */
export const staggerItem = itemVariant
