import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { motion } from 'framer-motion'
import { MessageCircle, MapPin, Navigation } from 'lucide-react'
import { RevealSection, StaggerText } from './Reveal'
import { KOORDINAT_TEKS, LOKASI } from '../lib/lokasi'

const CENTER: [number, number] = [-5.3649375, 105.6600625]
const ZOOM_START = 15

function buildGoldenPin() {
  return L.divIcon({
    className: 'custom-golden-pin',
    iconSize: [26, 26],
    iconAnchor: [13, 26],
    html: `
      <div style="width:26px;height:26px;transform:translate(-50%,-100%);">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22s8-5.3 8-12a8 8 0 1 0-16 0c0 6.7 8 12 8 12Z" fill="#D97706" stroke="#141613" stroke-width="1.3"/>
          <circle cx="12" cy="10" r="3" fill="#F7F5F0"/>
        </svg>
      </div>
    `,
  })
}

export default function PetaDesa() {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  const [tileMode, setTileMode] = useState<'k' | 'm'>('k')
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!mapRef.current) return

    // Ensure map only initializes once.
    if (mapInstanceRef.current) return

    const map = L.map(mapRef.current, {
      center: CENTER,
      zoom: ZOOM_START,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      dragging: true,
      zoomControl: true,
    })

    mapInstanceRef.current = map

    const googleSatellite = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      attribution: '© Google',
      maxZoom: 19,
    })

    // Roadmap (tanpa watermark API key): Google Maps Roads
    const googleRoad = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      attribution: '© Google',
      maxZoom: 19,
    })

    // Default mode satelit.
    googleSatellite.addTo(map)

    const pin = buildGoldenPin()
    const marker = L.marker(CENTER, { icon: pin }).addTo(map)

    // Permanent label (always open)
    marker.bindTooltip(`
      <div style="
        background:#ffffff;
        color:#1A1D18;
        font-weight:600;
        font-size:12px;
        padding:8px 14px;
        border-radius:10px;
        box-shadow:0 10px 24px rgba(0,0,0,0.12);
        border:1px solid rgba(26,29,24,0.12);
        white-space:nowrap;
      ">
        Balai Desa Girimulyo
      </div>
    `, {
      permanent: true,
      direction: 'top',
      offset: [0, -22],
      opacity: 1,
      className: 'leaflet-tooltip-permanent-custom',
    })

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    const markerLayers: L.Layer[] = []
    map.eachLayer(l => {
      if (l instanceof L.Marker) markerLayers.push(l)
    })

    // Remove all layers except marker (label follows marker).
    map.eachLayer(l => {
      if (!(l instanceof L.Marker)) map.removeLayer(l)
    })

    const googleSatellite = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      attribution: '© Google',
      maxZoom: 19,
    })

    // Roadmap (tanpa watermark API key): Google Maps Roads
    const googleRoad = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      attribution: '© Google',
      maxZoom: 19,
    })

    if (tileMode === 'k') googleSatellite.addTo(map)
    else googleRoad.addTo(map)

    // Re-add marker layers (if removed)
    markerLayers.forEach(m => {
      if (!map.hasLayer(m)) m.addTo(map)
    })
  }, [tileMode])

  return (
    <footer id="peta" className="w-full max-w-full border-t border-hairline bg-bg">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-20 sm:py-28">
        {/* Left: info */}
        <RevealSection className="min-w-0 lg:col-span-5">
          <StaggerText as="p" className="eyebrow">
            LOKASI &amp; KONTAK
          </StaggerText>

          <StaggerText as="h2" className="mt-4 break-words text-[1.6rem] font-bold tracking-tight text-ink sm:text-[2rem]">
            Balai Desa Girimulyo
          </StaggerText>

          <StaggerText as="p" className="mt-5 flex gap-2 break-words text-[14px] leading-relaxed text-zinc-500">
            <MapPin size={15} strokeWidth={1.9} className="mt-0.5 shrink-0 text-zinc-400" />
            <span>{LOKASI.alamat}</span>
          </StaggerText>

          <StaggerText as="p" className="mt-4 break-words text-[11px] uppercase tracking-[0.12em] text-micro">
            {KOORDINAT_TEKS} • {LOKASI.plusCode}
          </StaggerText>

          <StaggerText as="div" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`https://maps.google.com/?q=${LOKASI.lat},${LOKASI.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn group w-full max-w-full sm:w-auto"
              data-magnetic
              data-cursor="BUKA"
            >
              <Navigation size={15} strokeWidth={2} className="shrink-0" />
              Buka di Google Maps
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>

            <a
              href="https://wa.me/6200000000000"
              className="btn-ghost group w-full max-w-full sm:w-auto"
              data-magnetic
              data-cursor="BUKA"
            >
              <MessageCircle size={15} strokeWidth={2} className="shrink-0" />
              WhatsApp layanan desa
            </a>
          </StaggerText>
        </RevealSection>

        {/* Right: leaflet map 3D compact */}
        <div className="lg:col-span-7">
          <motion.div
            className="w-full max-w-[560px] h-[300px] sm:h-[320px] rounded-2xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(28,25,23,0.18)] border border-stone-200/90 relative ml-auto"
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            whileHover={{ y: -4, boxShadow: '0px 28px 60px -15px rgba(28,25,23,0.24)' } as any}
            onHoverStart={() => setHovering(true)}
            onHoverEnd={() => setHovering(false)}
          >
            {/* Toggle pill */}
            <div className="absolute top-3.5 right-3.5 z-[1000] bg-[#F7F5F0]/95 backdrop-blur-md p-1 rounded-full shadow-lg border border-stone-200 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setTileMode('k')}
                className={`px-4 py-1.5 text-xs rounded-full transition-all font-semibold ${
                  tileMode === 'k' ? 'bg-[#2D4A3E] text-white' : 'text-stone-700 hover:text-stone-900 font-medium'
                }`}
              >
                Satelit
              </button>
              <button
                type="button"
                onClick={() => setTileMode('m')}
                className={`px-4 py-1.5 text-xs rounded-full transition-all ${
                  tileMode === 'm' ? 'bg-[#2D4A3E] text-white' : 'text-stone-700 hover:text-stone-900 font-medium'
                }`}
              >
                Peta Jalan
              </button>
            </div>

            {/* Map container */}
            <div
              ref={mapRef}
              className="h-full w-full"
              style={{ background: '#F4F2EC' }}
              role="region"
              aria-label="Peta Balai Desa Girimulyo"
            />
          </motion.div>
        </div>
      </div>

      {/* Footer bawah (copyright) */}
      <div className="border-t border-zinc-200/70">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-2 py-8 text-[11px] text-micro sm:flex-row sm:items-center sm:justify-between">
          <p className="break-words">© 2026 Pemerintah Desa Girimulyo • Kec. Marga Sekampung</p>
          <p className="break-words uppercase tracking-[0.12em]">{LOKASI.plusCode} • Lampung Timur</p>
        </div>
      </div>
    </footer>
  )
}
