import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

const EASE = [0.22, 1, 0.36, 1] as const
const DOMAIN = 'girimulyo.desa.id'

/** Username → email internal Supabase Auth. */
export const keEmailInternal = (username: string) => {
  const u = username.trim().toLowerCase()
  return u.includes('@') ? u : `${u}@${DOMAIN}`
}

/* ---------- Emblem Siger minimalis (garis tipis) ---------- */
function EmblemSiger({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
    <path d="M20 3.5c3.6 4.2 5.6 8.6 5.6 13.2 0 3.1-1 5.7-2.6 7.6-1.1 1.3-1.9 2.9-1.9 4.7V35"
      stroke="#18181B" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M20 35c0-5.4-1.4-9.5-4.2-12.4C13.4 20.1 11 18.4 8 17.4" stroke="#18181B" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M20 35c0-5.4 1.4-9.5 4.2-12.4 2.4-2.5 4.8-4.2 7.8-5.2" stroke="#18181B" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M20 16.6c1.4-1 2.2-2.5 2.2-4.2" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round"/>
    <circle cx="20" cy="6.4" r="1.5" fill="#D97706"/>
  </svg>
}

/* ---------- Ilustrasi: Lereng Gunung Balak & Alpukat Siger ---------- */
function IlustrasiBukitBalak() {
  return <svg viewBox="0 0 420 300" className="h-auto w-full max-w-[380px]" fill="none" role="img"
    aria-label="Ilustrasi garis lereng Gunung Balak dan buah alpukat Siger">
    {/* kontur perbukitan */}
    <path d="M12 214c46-58 74-96 108-96 26 0 38 20 58 20 24 0 34-34 64-34 34 0 52 48 92 110"
      stroke="#E4E4E7" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 244c52-52 82-84 112-84 24 0 36 16 54 16 26 0 40-28 68-28 30 0 50 38 92 96"
      stroke="#E4E4E7" strokeWidth="2" strokeLinecap="round"/>
    <path d="M28 274h364" stroke="#E4E4E7" strokeWidth="2" strokeLinecap="round"/>
    {/* puncak & garis lereng */}
    <path d="M186 132l-22 36M186 132l24 34" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M164 168c8-3 15-3 22 0M210 166c8-3 15-3 22 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" opacity=".55"/>
    {/* matahari hangat */}
    <circle cx="322" cy="86" r="26" stroke="#D97706" strokeWidth="1.6"/>
    <circle cx="322" cy="86" r="11" fill="#D97706" fillOpacity=".14"/>
    {/* pohon kecil di lereng */}
    <path d="M96 236v-22M96 222l-9-9M96 226l9-8" stroke="#18181B" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M282 240v-26M282 226l-10-10M282 230l10-9" stroke="#18181B" strokeWidth="1.4" strokeLinecap="round"/>
    {/* buah alpukat Siger */}
    <g>
      <path d="M150 236c0-24 13-40 30-40s30 16 30 40c0 19-13 31-30 31s-30-12-30-31z"
        stroke="#18181B" strokeWidth="2" strokeLinecap="round"/>
      <path d="M180 196c0-6 2-10 5-13" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round"/>
      <ellipse cx="180" cy="238" rx="12.5" ry="13.5" stroke="#D97706" strokeWidth="1.6"/>
      <path d="M180 205v-9" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round"/>
    </g>
    <path d="M12 262h396" stroke="#E4E4E7" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round"/>
  </svg>
}

type Props = { onSuccess: () => void }

export default function LoginSplitCard({ onSuccess }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!supabase) return setErr('Layanan autentikasi belum dikonfigurasi.')
    setErr(''); setBusy(true)
    const formattedEmail = keEmailInternal(username)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: formattedEmail, password })
      if (error) {
        console.error('Supabase Auth Error:', error)
        const msg = error.message || ''
        if (msg.includes('Invalid API key') || (error.status === 401 && !msg.includes('Invalid login credentials'))) {
          return setErr('Konfigurasi API Key Supabase belum valid (401). Periksa VITE_SUPABASE_ANON_KEY di file .env.')
        }
        if (msg.includes('Email not confirmed')) {
          return setErr('Akun admin belum terkonfirmasi di Supabase Auth. Aktifkan Auto Confirm User.')
        }
        if (msg.includes('Invalid login credentials')) {
          return setErr(`Username atau kata sandi salah (mencoba masuk sebagai ${formattedEmail}). Periksa kembali akun di Supabase Auth.`)
        }
        return setErr(`Gagal masuk: ${msg}`)
      }
      onSuccess()
    } catch (err) {
      console.error('Supabase Auth Error:', err)
      const msg = err instanceof Error ? err.message : String(err)
      return setErr(`Gagal masuk: ${msg}`)
    } finally {
      setBusy(false)
    }
  }

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } } }
  const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }

  return <main className="wrap flex min-h-screen items-center justify-center py-10 sm:py-16">
    <motion.div initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: EASE }}
      className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)]">
      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* ============ SISI KIRI — putih bersih ============ */}
        <div className="relative flex flex-col bg-[#FAFAFA] px-7 pb-7 pt-8 sm:px-10 sm:pb-9 sm:pt-10">
          <motion.div variants={item} initial="hidden" animate="show" className="flex items-start gap-3">
            <EmblemSiger className="mt-0.5 h-9 w-9 shrink-0"/>
            <div className="min-w-0">
              <p className="text-[12px] font-bold uppercase leading-tight tracking-[0.1em] text-[#18181B]">Pemerintah Desa Girimulyo</p>
              <p className="mt-1 text-[11px] leading-snug text-zinc-500">Kec. Marga Sekampung • Kab. Lampung Timur</p>
            </div>
          </motion.div>

          <div className="flex flex-1 items-center justify-center py-8 sm:py-10">
            <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              <IlustrasiBukitBalak/>
            </motion.div>
          </div>

          <p className="text-[10px] leading-relaxed text-zinc-400">© 2026 Pemerintah Desa Girimulyo • Sistem Informasi Desa</p>
        </div>

        {/* ============ SISI KANAN — gelap arang ============ */}
        <div className="relative bg-[#141416] px-7 py-10 text-white sm:px-10 sm:py-12">
          {/* pembatas gelombang organik (desktop: vertikal) */}
          <svg aria-hidden preserveAspectRatio="none" viewBox="0 0 120 800"
            className="pointer-events-none absolute left-0 top-0 hidden h-full w-[70px] -translate-x-full md:block">
            <path d="M120 0C120 0 78 88 92 200c14 112 6 188-14 268-20 80-14 152 6 212 10 30 24 62 36 120V0Z" fill="#141416"/>
          </svg>
          {/* pembatas gelombang organik (mobile: horizontal) */}
          <svg aria-hidden preserveAspectRatio="none" viewBox="0 0 800 120"
            className="pointer-events-none absolute left-0 top-0 h-[44px] w-full -translate-y-full md:hidden">
            <path d="M0 120V64C96 20 196 96 312 70c116-26 196 10 296-18 60-17 130-16 192 22v62H0Z" fill="#141416"/>
          </svg>

          <motion.form onSubmit={submit} variants={container} initial="hidden" animate="show"
            className="relative z-10 flex min-h-full flex-col justify-center md:pl-6">
            <motion.div variants={item}>
              <h1 className="text-[1.65rem] font-bold tracking-tight sm:text-[1.9rem]">Masuk Admin</h1>
              <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-400">Panel Pengelolaan Data Desa Girimulyo</p>
            </motion.div>

            <motion.label variants={item} className="mt-8 block">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">Username</span>
              <input name="username" type="text" autoComplete="username" required value={username}
                onChange={e => setUsername(e.target.value)} placeholder="Masukkan username admin"
                className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/90 px-4 py-3 text-sm text-white placeholder-zinc-400 outline-none transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"/>
            </motion.label>

            <motion.label variants={item} className="mt-5 block">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">Password</span>
              <span className="relative mt-2 block">
                <input name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required
                  value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan kata sandi"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-800/90 px-4 py-3 pr-12 text-sm text-white placeholder-zinc-400 outline-none transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"/>
                <button type="button" onClick={() => setShow(v => !v)}
                  aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} aria-pressed={show}
                  className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-700/50 hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40">
                  {show ? <EyeOff size={16} strokeWidth={1.9}/> : <Eye size={16} strokeWidth={1.9}/>}</button>
              </span>
            </motion.label>

            <AnimatePresence>{err && <motion.p role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25, ease: EASE }}
              className="mt-4 overflow-hidden text-[12.5px] leading-relaxed text-amber-400 [color:#FBBF24]">{err}</motion.p>}</AnimatePresence>

            <motion.div variants={item} className="mt-7">
              <motion.button type="submit" disabled={busy} whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#D97706] px-5 py-3 text-sm font-bold text-[#09090B] transition-shadow duration-300 hover:shadow-[0_12px_28px_-8px_rgba(217,119,6,0.55)] disabled:opacity-70">
                <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"/>
                {busy ? <><Loader2 size={16} strokeWidth={2.2} className="animate-spin"/>Memproses…</>
                  : <><ShieldCheck size={16} strokeWidth={2.2}/>Masuk ke Dashboard</>}
              </motion.button>
            </motion.div>

            <motion.div variants={item} className="mt-6">
              <a href="#/" className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-amber-400">
                <ArrowLeft size={14} strokeWidth={2}/>Kembali ke beranda</a>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </motion.div>
  </main>
}
