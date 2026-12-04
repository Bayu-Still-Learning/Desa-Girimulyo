import { Clock, MessageCircle, UserRound } from 'lucide-react'
import { useTable } from '../lib/useTable'
import { seedPerangkat } from '../lib/seed'
import { RevealSection, StaggerText } from './Reveal'

type Perangkat = { id?: number; nama: string; jabatan: string; foto_url?: string; urutan?: number }

const AVATAR_FALLBACK = 'https://images.unsplash.com/photo-1524504388940-b1c1720e46a1?w=200&auto=format&fit=crop&q=80'

const JAM = [
  { hari: 'Senin – Kamis', waktu: '08.00 – 15.00 WIB' },
  { hari: 'Jumat', waktu: '08.00 – 11.00 WIB' },
  { hari: 'Sabtu – Minggu', waktu: 'Tutup' }
]

export default function PemerintahanDesa() {
  const rows = useTable<Perangkat>('perangkat_desa', seedPerangkat, 'urutan')
  return <section id="pemerintahan" className="border-t border-zinc-200/70 bg-bg">
    <div className="wrap section-y">
      <RevealSection className="max-w-2xl">
        <StaggerText as="p" className="eyebrow">Pemerintahan desa</StaggerText>
        <StaggerText as="h2" className="mt-4 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">Perangkat & jam pelayanan</StaggerText>
        <StaggerText as="p" className="mt-4 text-[15px] leading-relaxed text-zinc-500">Struktur perangkat Desa Girimulyo beserta waktu pelayanan balai desa.</StaggerText>
      </RevealSection>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        {/* a) Struktur perangkat desa */}
        <RevealSection className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {rows.map(p => <StaggerText key={p.id ?? p.jabatan} className="flex min-w-0 items-start gap-4">
            <div className="relative h-14 w-14 shrink-0">
              {/* offset ring */}
              <span aria-hidden className="absolute -left-1 -top-1 h-14 w-14 rounded-full border border-hairline"/>
              {p.foto_url
                ? <img src={p.foto_url} alt={p.nama} loading="lazy"
                    className="relative h-14 w-14 shrink-0 rounded-full border border-hairline object-cover grayscale transition-all duration-500 hover:grayscale-0"/>
                : <img
                    src={AVATAR_FALLBACK}
                    alt={p.nama}
                    loading="lazy"
                    onError={e => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
                    className="relative h-14 w-14 shrink-0 rounded-full border border-hairline object-cover grayscale transition-all duration-500 hover:grayscale-0"
                  />}
            </div>
            <div className="min-w-0 pt-0.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-goldDeep">{p.jabatan}</p>
              <p className="mt-1.5 break-words text-[15px] font-semibold leading-snug tracking-tight text-ink">{p.nama}</p>
            </div></StaggerText>)}
        </RevealSection>

        {/* b) Jam pelayanan + kontak */}
        <RevealSection className="min-w-0">
          <div className="rounded-xl border border-hairline p-6 sm:p-7">
            <StaggerText className="flex items-center gap-2">
              <Clock size={15} strokeWidth={1.9} className="shrink-0 text-zinc-400"/>
              <p className="eyebrow !tracking-[0.14em]">Jam pelayanan</p></StaggerText>
            <StaggerText as="p" className="mt-4 text-[15px] font-semibold tracking-tight text-ink">Senin – Jumat, 08.00 – 15.00 WIB</StaggerText>
            <dl className="mt-5 space-y-0 border-t border-dashed border-hairline pt-5">
              {JAM.map(j => <div key={j.hari} className="flex items-baseline justify-between gap-4 border-b border-dashed border-hairline py-2">
                <dt className="text-[13px] text-micro">{j.hari}</dt>
                <dd className={`shrink-0 text-right text-[13px] font-medium ${j.waktu === 'Tutup' ? 'text-micro' : 'text-ink'}`}>{j.waktu}</dd>
              </div>)}
            </dl>
            <StaggerText className="mt-6">
              <a href="https://wa.me/6200000000000?text=Saya%20ingin%20bertanya%20tentang%20layanan%20Desa%20Girimulyo"
                target="_blank" rel="noopener noreferrer" className="btn group w-full" data-magnetic>
                <MessageCircle size={15} strokeWidth={2} className="shrink-0"/>Hubungi pelayanan warga
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span></a>
            </StaggerText>
          </div></RevealSection>
      </div>
    </div></section>
}
