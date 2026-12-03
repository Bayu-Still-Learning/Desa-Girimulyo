import { createClient } from '@supabase/supabase-js'

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

const url = rawUrl?.trim() ?? ''
const key = rawKey?.trim() ?? ''

if (!url || !key) {
  const missing: string[] = []
  if (!url) missing.push('VITE_SUPABASE_URL')
  if (!key) missing.push('VITE_SUPABASE_ANON_KEY')
  console.warn(
    `[Supabase] Variabel environment ${missing.join(' dan ')} kosong atau belum diatur. Periksa file .env.`
  )
}

export const supabase = url && key ? createClient(url, key) : null
