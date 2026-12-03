import { useTable } from '../lib/useTable'
import { seedProfil } from '../lib/seed'
import { RevealSection, StaggerText } from './Reveal'
import PopulasiChart from './PopulasiChart'
type Profil = { id?: number; label: string; nilai: string; satuan: string; urutan?: number }
export default function StatistikDesa() {
  const rows = useTable<Profil>('profil_desa', seedProfil as Profil[], 'urutan')
  const penduduk = rows.find(r => /penduduk/i.test(r.label))?.nilai ?? '3.420'
  return <section id="statistik" className="border-t border-zinc-200/70 bg-bg">
    <div className="wrap section-y">
      <RevealSection className="max-w-2xl">
        <StaggerText as="p" className="eyebrow">Profil desa</StaggerText>
        <StaggerText as="h2" className="mt-4 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">Girimulyo dalam angka</StaggerText>
        <StaggerText as="p" className="mt-4 text-[15px] leading-relaxed text-zinc-500">Data dari kantor desa, diperbarui langsung oleh Kepala Desa.</StaggerText>
      </RevealSection>

      <RevealSection className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-zinc-200/70">
        {rows.map(r => <StaggerText key={r.label} className="min-w-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
          <p className="break-words text-[11px] font-medium uppercase tracking-[0.16em] text-micro">{r.label}</p>
          <p className={`mt-4 break-words font-bold tracking-tight text-ink ${String(r.nilai).length > 8 ? 'text-2xl sm:text-[1.75rem]' : 'text-[2.4rem] leading-none sm:text-[2.9rem]'}`}>{r.nilai}</p>
          <p className="mt-3 break-words text-xs text-zinc-400">{r.satuan}</p>
        </StaggerText>)}
      </RevealSection>

      <RevealSection className="mt-20 border-t border-zinc-200/70 pt-12 sm:mt-24">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <StaggerText as="p" className="eyebrow">Tren tiga tahun</StaggerText>
            <StaggerText as="h3" className="mt-3 break-words text-lg font-semibold tracking-tight text-ink sm:text-xl">Pertumbuhan Jumlah Penduduk Desa Girimulyo (2024 – 2026)</StaggerText>
          </div>
          <StaggerText as="p" className="text-xs text-zinc-400">Dalam jiwa • hover titik untuk selisih</StaggerText>
        </div>
        <StaggerText className="mt-8">
          <PopulasiChart latest={penduduk}/>
        </StaggerText>
      </RevealSection>
    </div></section>
}
