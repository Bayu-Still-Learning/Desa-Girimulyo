import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Send } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { seedWarga } from '../lib/seed'
import { RevealSection, StaggerText } from './Reveal'
import LiquidTabs from './LiquidTabs'

type Hasil = { nik: string; nama: string; status: string; bantuan: string }
const maskNik = (n: string) => n.slice(0, 4) + '•••••••••' + n.slice(-3)
const maskNama = (s: string) =>
  s
    .split(' ')
    .map(w => w[0] + '•'.repeat(Math.max(w.length - 1, 1)))
    .join(' ')
const EASE = [0.22, 1, 0.36, 1] as const

export default function LayananWarga() {
  const [tab, setTab] = useState<'cek' | 'surat'>('cek')
  const [q, setQ] = useState('')
  const [hasil, setHasil] = useState<Hasil[] | null>(null)
  const [msg, setMsg] = useState('')

  async function cari(e: FormEvent) {
    e.preventDefault()
    if (q.trim().length < 3) return setMsg('Masukkan minimal 3 karakter.')
    setMsg('')

    if (supabase) {
      const { data, error } = await supabase.rpc('cek_warga', { q: q.trim() })
      if (error) return setMsg('Pencarian gagal. Coba lagi.')
      return setHasil(data as Hasil[])
    }

    setHasil(
      seedWarga
        .filter(w => w.nik === q.trim() || w.nama.toLowerCase().includes(q.toLowerCase()))
        .map(w => ({
          nik: maskNik(w.nik),
          nama: maskNama(w.nama),
          status: w.status,
          bantuan: w.bantuan,
        })),
    )
  }

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>

    if (supabase) {
      const { error } = await supabase.from('pengajuan_surat').insert({ ...d, status: 'Menunggu' })
      if (error) return setMsg('Pengajuan gagal dikirim. Periksa isian Anda.')
    }

    setMsg('Pengajuan diterima. Perangkat desa akan menghubungi lewat nomor WhatsApp Anda.')
    f.reset()
  }

  return (
    <section id="layanan" className="border-t border-hairline bg-surface">
      <div className="wrap section-y grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <RevealSection className="min-w-0">
          <StaggerText as="p" className="eyebrow">
            Layanan warga
          </StaggerText>
          <StaggerText
            as="h2"
            className="mt-4 break-words text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]"
          >
            Urus surat tanpa antre di balai desa
          </StaggerText>
          <StaggerText as="p" className="mt-5 max-w-md break-words text-[14px] leading-relaxed text-zinc-500">
            Ajukan surat keterangan dari rumah, atau cek apakah data Anda sudah tercatat. Data pribadi selalu ditampilkan tersamar.
          </StaggerText>
        </RevealSection>

        <RevealSection className="min-w-0">
          <div className="rounded-xl border border-hairline bg-canvas p-5 sm:p-7">
            <LiquidTabs
              items={[{ key: 'cek', label: 'Cek status warga' }, { key: 'surat', label: 'Pengajuan surat' }]}
              active={tab}
              onChange={k => {
                setTab(k as 'cek' | 'surat')
                setMsg('')
              }}
              group="layanan"
              className="w-full"
              itemClassName="flex-1 justify-center !py-2"
            />

            <div className="mt-7 border-t border-dashed border-hairline pt-7" id="layayanan-panel">
              <AnimatePresence mode="wait" initial={false}>
                {tab === 'cek' ? (
                  <motion.form
                    key="cek"
                    onSubmit={cari}
                    className="space-y-5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <label className="block text-[13px] font-medium text-ink">
                      NIK atau nama lengkap
                      <input
                        className="input-underline mt-2"
                        value={q}
                        onChange={e => setQ(e.target.value)}
                        placeholder="Contoh: Sutrisno"
                      />
                    </label>

                    <button className="btn group w-full max-w-full sm:w-auto" data-magnetic data-cursor="BUKA">
                      <Search size={15} strokeWidth={2} className="shrink-0" />Cari data
                    </button>

                    {hasil && (
                      hasil.length ? (
                        hasil.map((h, i) => (
                          <div key={i} className="min-w-0 border-t border-hairline pt-4">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <p className="break-words text-[14px] font-semibold text-ink">{h.nama}</p>
                              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-terracotta">{h.status}</span>
                            </div>
                            <p className="mt-1.5 break-all font-mono text-[11px] text-micro">NIK {h.nik}</p>
                            <p className="mt-1.5 break-words text-[13px] text-micro">Bantuan: {h.bantuan}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-[13px] text-micro">Data tidak ditemukan. Periksa ejaan atau datang ke kantor desa.</p>
                      )
                    )}
                  </motion.form>
                ) : (
                  <motion.form
                    key="surat"
                    onSubmit={kirim}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <label className="min-w-0 text-[13px] font-medium text-ink">
                      Nama lengkap
                      <input required name="nama" className="input-underline mt-2" />
                    </label>
                    <label className="min-w-0 text-[13px] font-medium text-ink">
                      NIK
                      <input
                        required
                        name="nik"
                        inputMode="numeric"
                        pattern="[0-9]{16}"
                        title="16 digit"
                        className="input-underline mt-2"
                      />
                    </label>
                    <label className="min-w-0 text-[13px] font-medium text-ink">
                      Jenis surat
                      <select name="jenis" className="input-underline mt-2">
                        <option>Surat Keterangan Usaha</option>
                        <option>Surat Keterangan Domisili</option>
                        <option>Surat Pengantar</option>
                      </select>
                    </label>
                    <label className="min-w-0 text-[13px] font-medium text-ink">
                      Nomor WhatsApp
                      <input required name="telepon" inputMode="tel" className="input-underline mt-2" />
                    </label>
                    <label className="text-[13px] font-medium text-ink sm:col-span-2">
                      Keperluan
                      <textarea required name="keperluan" rows={3} className="input-underline mt-2" />
                    </label>
                    <button className="btn group w-full max-w-full sm:col-span-2" data-magnetic data-cursor="BUKA">
                      <Send size={15} strokeWidth={2} className="shrink-0" />Kirim pengajuan
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {msg && <p role="status" className="mt-5 break-words border-t border-hairline pt-4 text-[13px] text-terracotta">{msg}</p>}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}
