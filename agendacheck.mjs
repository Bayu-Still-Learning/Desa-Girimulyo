import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new', args: ['--no-sandbox'] })
const p = await b.newPage()
await p.setViewport({ width: 1280, height: 1000 })
await p.goto('http://localhost:4179/', { waitUntil: 'domcontentloaded', timeout: 60000 })
await p.evaluate(() => document.querySelector('#agenda').scrollIntoView({ block: 'start' }))
await new Promise(r => setTimeout(r, 2500))

// --- struktur baris ---
const rows = await p.evaluate(() => {
  const sec = document.querySelector('#agenda')
  const li = [...sec.querySelectorAll('li')]
  return li.map(l => {
    const btn = l.querySelector('button')
    const cols = btn ? getComputedStyle(btn).gridTemplateColumns.split(' ').length : 0
    const dateBox = l.querySelector('div > div.rounded-xl')
    return {
      cols,
      dateNum: dateBox?.children[0]?.textContent?.trim(),
      dateMon: dateBox?.children[1]?.textContent?.trim(),
      year: l.querySelector('.tabular-nums')?.textContent?.trim(),
      title: l.querySelector('h3')?.textContent?.trim(),
      badge: l.querySelector('span.rounded-full')?.textContent?.trim(),
      hasArrow: !!l.querySelector('svg.lucide-arrow-up-right'),
      accentBar: !!l.querySelector('span.bg-amber-500')
    }
  })
})
console.log('=== ROWS ==='); rows.forEach(r => console.log(JSON.stringify(r)))

// --- filter pill ---
const pill = await p.evaluate(() => {
  const track = document.querySelector('#agenda [role=tablist]')
  const btns = [...track.querySelectorAll('button[role=tab]')]
  return {
    trackBg: getComputedStyle(track).backgroundColor,
    trackRadius: getComputedStyle(track).borderRadius,
    btns: btns.map(b => ({ txt: b.textContent.trim(), on: b.getAttribute('aria-selected') === 'true', color: getComputedStyle(b).color }))
  }
})
console.log('=== FILTER PILL ==='); console.log(JSON.stringify(pill))

// --- hover accent bar ---
await p.hover('#agenda li:first-child button')
await new Promise(r => setTimeout(r, 600))
const accent = await p.evaluate(() => {
  const bar = document.querySelector('#agenda li:first-child span.bg-amber-500')
  const cs = getComputedStyle(bar)
  return { transform: cs.transform, bg: cs.backgroundColor, w: cs.width, h: cs.height }
})
console.log('=== HOVER ACCENT ===', JSON.stringify(accent))

// --- filter interaction ---
await p.evaluate(() => [...document.querySelectorAll('#agenda [role=tab]')].find(b => b.textContent.includes('Akan Datang')).click())
await new Promise(r => setTimeout(r, 1200))
const afterFilter = await p.evaluate(() => ({
  count: document.querySelectorAll('#agenda li').length,
  badges: [...document.querySelectorAll('#agenda li span.rounded-full')].map(b => b.textContent.trim()),
  activeTab: [...document.querySelectorAll('#agenda [role=tab]')].find(b => b.getAttribute('aria-selected') === 'true')?.textContent.trim(),
  pillExists: !!document.querySelector('#agenda [role=tablist] span.bg-\\[\\#18181B\\], #agenda [role=tablist] span[style]')
}))
console.log('=== AFTER FILTER "Akan Datang" ===', JSON.stringify(afterFilter))

// --- open modal ---
await p.click('#agenda li:first-child button')
await new Promise(r => setTimeout(r, 900))
const modal = await p.evaluate(() => {
  const d = document.querySelector('[role=dialog]')
  if (!d) return { open: false }
  const cs = getComputedStyle(d)
  return {
    open: true, bg: cs.backgroundColor, radius: cs.borderRadius, maxW: cs.maxWidth,
    title: d.querySelector('h3')?.textContent?.trim(),
    hasDate: !!d.querySelector('dl'), hasLoc: d.querySelector('dl')?.textContent?.includes('Marga Sekampung'),
    mapsHref: d.querySelector('a[href*="google.com/maps"]')?.getAttribute('href'),
    closeBtn: !!d.querySelector('button[aria-label="Tutup detail"]'),
    plusCode: d.textContent.includes('JMP6+22P')
  }
})
console.log('=== MODAL ==='); console.log(JSON.stringify(modal, null, 1))

// close via X
await p.click('button[aria-label="Tutup detail"]')
await new Promise(r => setTimeout(r, 700))
const closed = await p.evaluate(() => !document.querySelector('[role=dialog]'))
console.log('modal closed after X =', closed)

// --- no gradient / no green ---
const audit = await p.evaluate(() => {
  const sec = document.querySelector('#agenda')
  let grads = 0, greens = 0
  sec.querySelectorAll('*').forEach(el => {
    const cs = getComputedStyle(el)
    if (cs.backgroundImage && cs.backgroundImage.includes('gradient')) grads++
    if (/(lime|emerald|green)/i.test(el.className + ' ' + cs.backgroundColor + ' ' + cs.color)) greens++
  })
  return { grads, greens }
})
console.log('=== AUDIT ===', JSON.stringify(audit))
await b.close()
