/**
 * Gambar fallback (Unsplash) per kategori komoditas.
 * Dipakai hanya bila kolom `foto_url` di Supabase masih kosong.
 * Parameter ?auto=format&fit=crop&w=1200&q=70 menjaga payload tetap ringan.
 */
const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=68`

export const FALLBACK_KOMODITAS: Record<string, string> = {
  // Alpukat Siger
  'Alpukat Siger': 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800',
  // Wanatani Register 38 (Hutan)
  'Agroforestri Hutan': 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800',
  // Tumpang Sari Jagung
  'Tumpangsari Jagung': 'https://images.unsplash.com/photo-1551754655-cd27e38d20f6?w=800',
  // Wisata Gua
  'Agrowisata (Gua Pandan)': 'https://images.unsplash.com/photo-1507163519048-d900fd29a0f6?w=800'
}

export const imgKomoditas = (kategori: string, fotoUrl?: string | null) =>
  (fotoUrl && fotoUrl.trim()) ? fotoUrl : (FALLBACK_KOMODITAS[kategori] ?? U('1441974231531-c6227db76b6e'))
