/**
 * Gambar fallback (Unsplash) per kategori komoditas.
 * Dipakai hanya bila kolom `foto_url` di Supabase masih kosong.
 * Parameter ?auto=format&fit=crop&w=1200&q=70 menjaga payload tetap ringan.
 */
const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=68`

export const FALLBACK_KOMODITAS: Record<string, string> = {
  // buah alpukat segar (potongan di atas talenan kayu)
  'Alpukat Siger': U('1601039641847-7857b994d704'),
  // hutan pegunungan tropis
  'Agroforestri Hutan': U('1441974231531-c6227db76b6e'),
  // kebun jagung
  'Tumpangsari Jagung': U('1551754655-cd27e38d2076'),
  // ngarai/hutan tropis hijau (ecotourism Gua Pandan)
  'Agrowisata (Gua Pandan)': U('1504893524553-b855bce32c67')
}

export const imgKomoditas = (kategori: string, fotoUrl?: string | null) =>
  (fotoUrl && fotoUrl.trim()) ? fotoUrl : (FALLBACK_KOMODITAS[kategori] ?? U('1441974231531-c6227db76b6e'))
