/**
 * Sumber tunggal data lokasi Balai Desa Girimulyo.
 * Plus Code: JMP6+22P
 */
export const LOKASI = {
  plusCode: 'JMP6+22P',
  lat: -5.3649375,
  lng: 105.6600625,
  alamat: 'JMP6+22P, Giri Mulyo, Kec. Marga Sekampung, Kabupaten Lampung Timur, Lampung 34384',
  label: 'Balai Desa Girimulyo'
} as const

/** Titik koordinat untuk Leaflet: [lat, lng] */
export const TITIK: [number, number] = [LOKASI.lat, LOKASI.lng]

export const ZOOM = 17

/** Tautan luar "Buka di Google Maps" / "Petunjuk Arah" */
export const URL_MAPS =
  `https://www.google.com/maps/search/?api=1&query=${LOKASI.lat},${LOKASI.lng}`

/** URL iframe Google Maps Embed (cadangan bila memakai embed) */
export const URL_EMBED =
  `https://maps.google.com/maps?q=${LOKASI.lat},${LOKASI.lng}%20(Balai%20Desa%20Girimulyo)&t=&z=${ZOOM}&ie=UTF8&iwloc=&output=embed`

/** Koordinat terformat untuk ditampilkan */
export const KOORDINAT_TEKS =
  `${LOKASI.lat}° S, ${LOKASI.lng}° E`
