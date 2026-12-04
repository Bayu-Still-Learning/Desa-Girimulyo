import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { MessageCircle, MapPin, Navigation } from 'lucide-react'
import { RevealSection, StaggerText, RevealImage } from './Reveal'
import { LOKASI, TITIK, ZOOM, URL_MAPS, KOORDINAT_TEKS } from '../lib/lokasi'

export default function PetaDesa() {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!el.current) return
    const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' })
    const map = L.map(el.current, {
      center: TITIK,
      zoom: ZOOM,
      layers: [osm],
      scrollWheelZoom: true,
      doubleClickZoom: true,
      dragging: true,
      zoomControl: true,
    })

    const redPin = L.divIcon({
      className: 'custom-red-pin',
      html: `<div style="width:22px;height:22px;transform:translate(-50%,-100%);">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z" fill="#B85D3B"/>
          <circle cx="12" cy="11" r="3" fill="#F4F2EC"/>
        </svg>
      </div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 22],
    })

    const marker = L.marker(TITIK, { icon: redPin }).addTo(map)
    marker.bindPopup(`Balai Desa Girimulyo (${LOKASI.plusCode})`)

    return () => { map.remove() }
  }, [])
  return <footer id="peta" className="w-full max-w-full border-t border-hairline bg-bg">
    <div className="wrap grid grid-cols-1 gap-12 py-20 sm:gap-16 sm:py-28 lg:grid-cols-[1fr_1.5fr] lg:items-start">
      <RevealSection className="min-w-0">
        <StaggerText as="p" className="eyebrow">Lokasi & kontak</StaggerText>
        <StaggerText as="h2" className="mt-4 break-words text-[1.6rem] font-bold tracking-tight text-ink sm:text-[2rem]">Balai Desa Girimulyo</StaggerText>
        <StaggerText as="p" className="mt-5 flex gap-2 break-words text-[14px] leading-relaxed text-zinc-500">
          <MapPin size={15} strokeWidth={1.9} className="mt-0.5 shrink-0 text-zinc-400"/>
          <span>{LOKASI.alamat}</span></StaggerText>
        <StaggerText as="p" className="mt-4 break-words text-[11px] uppercase tracking-[0.12em] text-micro">{KOORDINAT_TEKS} • {LOKASI.plusCode}</StaggerText>
        <StaggerText className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`https://maps.google.com/?q=${LOKASI.lat},${LOKASI.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn group w-full max-w-full sm:w-auto"
            data-magnetic
            data-cursor="BUKA"
          >
            <Navigation size={15} strokeWidth={2} className="shrink-0"/>Buka di Google Maps
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span></a>
          <a href="https://wa.me/6200000000000" className="btn-ghost group w-full max-w-full sm:w-auto" data-magnetic data-cursor="BUKA"><MessageCircle size={15} strokeWidth={2} className="shrink-0"/>WhatsApp layanan desa</a></StaggerText>
      </RevealSection>
      <RevealImage className="min-w-0">
        <div className="overflow-hidden rounded-xl border border-hairline" data-cursor="LIHAT">
          <div ref={el} className="leaflet-map h-[280px] w-full max-w-full overflow-hidden sm:h-[360px] md:h-[420px]" role="region" aria-label="Peta lokasi Balai Desa Girimulyo"/>
        </div>
      </RevealImage>
    </div>
    <div className="border-t border-zinc-200/70">
      <div className="wrap flex flex-col gap-2 py-8 text-[11px] text-micro sm:flex-row sm:items-center sm:justify-between">
        <p className="break-words">© {new Date().getFullYear()} Pemerintah Desa Girimulyo • Sentra Alpukat Siger Ratu Puan</p>
        <p className="break-words uppercase tracking-[0.12em]">{LOKASI.plusCode} • Lampung Timur</p></div></div></footer>
}
