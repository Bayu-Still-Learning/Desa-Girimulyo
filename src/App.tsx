import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatistikDesa from './components/StatistikDesa'
import PemerintahanDesa from './components/PemerintahanDesa'
import AlpukatShowcase from './components/AlpukatShowcase'
import KegiatanSection from './components/KegiatanSection'
import LayananWarga from './components/LayananWarga'
import PetaDesa from './components/PetaDesa'
import AdminDashboard from './components/AdminDashboard'
import { useLenis } from './lib/useLenis'
import { CursorAndMagnet } from './lib/CursorAndMagnet'
export default function App() {
  const [admin, setAdmin] = useState(location.hash === '#/admin')
  useEffect(() => { const f = () => setAdmin(location.hash === '#/admin'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useLenis()
  const shell = 'w-full max-w-full overflow-x-hidden'
  if (admin) return <div className={shell}><AdminDashboard/></div>
  return (
    <div className={shell}>
      <CursorAndMagnet />
      <Navbar />
      <main className="w-full max-w-full"><HeroSection /><StatistikDesa /><PemerintahanDesa /><AlpukatShowcase /><KegiatanSection /><LayananWarga /></main>
      <PetaDesa />
    </div>
  )
}
