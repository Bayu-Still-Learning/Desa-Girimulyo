import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabaseClient'
import LoginSplitCard from './LoginSplitCard'
type F = { k: string; l: string; t?: 'textarea' | 'select' | 'date'; o?: string[] }
type Cfg = { table: string; label: string; fields: F[]; add?: boolean; del?: boolean; title: string; order: string }
const TABS: Cfg[] = [
 { table: 'profil_desa', label: 'Statistik', title: 'label', order: 'urutan', fields: [{ k: 'label', l: 'Label' }, { k: 'nilai', l: 'Nilai' }, { k: 'satuan', l: 'Satuan' }] },
 { table: 'perangkat_desa', label: 'Perangkat', title: 'nama', order: 'urutan', add: true, del: true, fields: [{ k: 'nama', l: 'Nama' }, { k: 'jabatan', l: 'Jabatan' }, { k: 'foto_url', l: 'URL foto' }, { k: 'urutan', l: 'Urutan' }] },
 { table: 'komoditas', label: 'Komoditas', title: 'judul', order: 'urutan', add: true, del: true, fields: [{ k: 'judul', l: 'Judul' }, { k: 'kategori', l: 'Kategori', t: 'select', o: ['Alpukat Siger', 'Tumpangsari Jagung', 'Agroforestri Hutan', 'Agrowisata (Gua Pandan)'] }, { k: 'deskripsi', l: 'Deskripsi', t: 'textarea' }, { k: 'foto_url', l: 'URL foto' }, { k: 'harga', l: 'Harga pasar' }, { k: 'urutan', l: 'Urutan' }] },
 { table: 'kegiatan', label: 'Agenda', title: 'judul', order: 'tanggal', add: true, del: true, fields: [{ k: 'judul', l: 'Judul' }, { k: 'tanggal', l: 'Tanggal', t: 'date' }, { k: 'lokasi', l: 'Lokasi' }, { k: 'deskripsi', l: 'Deskripsi', t: 'textarea' }, { k: 'status', l: 'Status', t: 'select', o: ['Akan Datang', 'Selesai'] }] },
 { table: 'pengajuan_surat', label: 'Surat masuk', title: 'nama', order: 'created_at', del: true, fields: [{ k: 'status', l: 'Status', t: 'select', o: ['Menunggu', 'Diproses', 'Selesai'] }] },
 { table: 'warga', label: 'Data warga', title: 'nama', order: 'nama', add: true, del: true, fields: [{ k: 'nik', l: 'NIK' }, { k: 'nama', l: 'Nama' }, { k: 'dusun', l: 'Dusun' }, { k: 'status', l: 'Status' }, { k: 'bantuan', l: 'Bantuan' }] }]

function Crud({ c }: { c: Cfg }) {
  const [rows, setRows] = useState<any[]>([]); const [ed, setEd] = useState<any | null>(null); const [err, setErr] = useState('')
  const load = () => { supabase!.from(c.table).select('*').order(c.order).then(({ data }) => setRows(data ?? [])) }
  useEffect(() => { setEd(null); load() }, [c.table])
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, any>
    if (d.urutan) d.urutan = Number(d.urutan)
    const r = ed.id ? await supabase!.from(c.table).update(d).eq('id', ed.id) : await supabase!.from(c.table).insert(d)
    if (r.error) return setErr(r.error.message); setErr(''); setEd(null); load()
  }
  async function hapus(id: number) { if (confirm('Hapus data ini? Tindakan tidak bisa dibatalkan.')) { await supabase!.from(c.table).delete().eq('id', id); load() } }
  return <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
    <div className="space-y-2">{c.add && <button className="btn group mb-3" onClick={() => setEd({})}>Tambah data</button>}
      {rows.length === 0 && <p className="text-[13px] text-zinc-400">Belum ada data.</p>}
      {rows.map(r => <div key={r.id} className="flex items-center justify-between gap-3 border-b border-zinc-200/70 py-3">
        <div className="min-w-0"><p className="truncate text-[14px] font-medium text-ink">{r[c.title]}</p><p className="mt-0.5 text-[11px] text-micro">{r.status ?? r.nilai ?? r.kategori ?? ''}{r.jenis ? ` • ${r.jenis}` : ''}</p></div>
        <div className="flex shrink-0 gap-2"><button className="rounded-lg border border-zinc-200 bg-transparent px-3 py-1 text-[13px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-ink" onClick={() => setEd(r)}>Ubah</button>
          {c.del && <button className="rounded-lg border border-transparent px-3 py-1 text-[13px] font-medium text-red-600 transition-colors hover:border-red-200 hover:bg-red-50" onClick={() => hapus(r.id)}>Hapus</button>}</div></div>)}</div>
    {ed && <form key={ed.id ?? 'new'} onSubmit={save} className="h-fit space-y-4 rounded-xl border border-zinc-200/70 bg-bg p-5">
      {c.fields.map(f => <label key={f.k} className="block text-[13px] font-medium text-zinc-700">{f.l}
        {f.t === 'textarea' ? <textarea name={f.k} defaultValue={ed[f.k] ?? ''} rows={3} className="input mt-2"/>
          : f.t === 'select' ? <select name={f.k} defaultValue={ed[f.k] ?? f.o![0]} className="input mt-2">{f.o!.map(o => <option key={o}>{o}</option>)}</select>
          : <input name={f.k} type={f.t === 'date' ? 'date' : 'text'} defaultValue={ed[f.k] ?? ''} className="input mt-2"/>}</label>)}
      {err && <p className="text-[13px] font-medium text-red-600">{err}</p>}
      <div className="flex gap-2 pt-1"><button className="btn">Simpan perubahan</button><button type="button" className="btn-ghost" onClick={() => setEd(null)}>Batal</button></div></form>}</div>
}
export default function AdminDashboard() {
  const [ok, setOk] = useState(false); const [tab, setTab] = useState(0)
  useEffect(() => { supabase?.auth.getSession().then(({ data }) => setOk(!!data.session)) }, [])
  if (!supabase) return <main className="wrap py-28"><div className="max-w-md"><p className="eyebrow">Panel administrasi</p><h1 className="mt-3 text-2xl font-bold tracking-tight text-ink">Supabase belum terhubung</h1><p className="mt-4 text-[14px] leading-relaxed text-zinc-500">Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di file .env, lalu jalankan ulang.</p><a href="#/" className="btn-ghost mt-8">Kembali ke beranda</a></div></main>
  if (!ok) return <LoginSplitCard onSuccess={() => setOk(true)}/>
  return <main className="wrap py-12"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Panel administrasi</p><h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-[1.9rem]">Dashboard Kepala Desa</h1></div>
    <div className="flex gap-2"><a href="#/" className="btn-ghost !px-3 !py-2 !text-[13px]">Lihat situs</a><button className="btn-ghost !px-3 !py-2 !text-[13px]" onClick={async () => { await supabase?.auth.signOut(); setOk(false) }}>Keluar</button></div></div>
    <div className="mt-10 flex gap-1 overflow-x-auto border-b border-zinc-200/70 pb-0">{TABS.map((t, i) => <button key={t.table} onClick={() => setTab(i)} className={`shrink-0 border-b-2 px-3 py-2.5 text-[13px] font-medium transition-colors ${tab === i ? 'border-ink text-ink' : 'border-transparent text-zinc-400 hover:text-ink'}`}>{t.label}</button>)}</div>
    <div className="mt-8"><Crud c={TABS[tab]}/></div></main>
}
