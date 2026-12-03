import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const
const VIEW = { once: true, amount: 0.2 } as const

/** Pembungkus section: anak-anaknya muncul bertahap dari bawah. */
export function RevealSection({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial="hidden" whileInView="show" viewport={VIEW}
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}>{children}</motion.div>
}

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }
}

/** Satu baris teks / blok yang reveal sendiri. */
export function StaggerText({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'li' | 'span' }) {
  const M = motion[as] as typeof motion.div
  return <M className={className} variants={itemVariant}>{children}</M>
}

/** Gambar / bingkai: gentle scale + clip reveal. */
export function RevealImage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
    viewport={VIEW} transition={{ duration: 0.7, ease: EASE }}>{children}</motion.div>
}

/** Gerbang stagger untuk dipakai di dalam RevealSection. */
export const staggerItem = itemVariant
