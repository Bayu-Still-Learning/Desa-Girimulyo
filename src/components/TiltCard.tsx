import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { ReactNode, MouseEvent } from 'react'
export default function TiltCard({ children, className = '', max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const cfg = { stiffness: 150, damping: 22 }
  const rx = useSpring(useTransform(y, [-.5, .5], [max, -max]), cfg)
  const ry = useSpring(useTransform(x, [-.5, .5], [-max, max]), cfg)
  const move = (e: MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5) }
  const reset = () => { x.set(0); y.set(0) }
  // Efek 3D dinonaktifkan (max=0) agar kartu terasa tenang & profesional, bukan gimmick.
  if (!max) return <div className={className}>{children}</div>
  return <div style={{ perspective: 1200 }} className={className}>
    <motion.div onMouseMove={move} onMouseLeave={reset} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="h-full">{children}</motion.div></div>
}
