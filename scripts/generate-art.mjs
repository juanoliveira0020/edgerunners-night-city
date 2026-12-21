// Gera as ilustrações de Night City (SVG original) em public/images. Uso: npm run art
import fs from 'node:fs'
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647
const city = (w, H, o) => {
  const r = rnd(o.seed); let x = -30, out = ''
  const id = 'g' + o.seed
  out += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.top}"/><stop offset="1" stop-color="${o.bot}"/></linearGradient></defs>`
  while (x < w) {
    const bw = Math.round(o.w[0] + r() * (o.w[1] - o.w[0])), bh = Math.round(H * (o.h[0] + r() * (o.h[1] - o.h[0]))), y = H - bh
    out += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="url(#${id})"/>`
    if (r() < 0.3) out += `<rect x="${x + bw / 4}" y="${y - 10}" width="${bw / 2}" height="10" fill="${o.top}"/><rect x="${x + bw / 2 - 1}" y="${y - 34}" width="2" height="34" fill="${o.top}"/><rect x="${x + bw / 2 - 2}" y="${y - 38}" width="4" height="4" fill="${o.win[0]}"/>`
    for (let wy = y + 12; wy < H - 8; wy += o.step[1])
      for (let wx = x + 7; wx < x + bw - o.step[0]; wx += o.step[0])
        if (r() < o.lit) out += `<rect x="${wx}" y="${wy}" width="${(o.step[0] * 0.45).toFixed(1)}" height="${(o.step[1] * 0.4).toFixed(1)}" fill="${o.win[(r() * o.win.length) | 0]}" fill-opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`
    if (r() < o.sign) {
      const c = o.neon[(r() * o.neon.length) | 0], sw = Math.max(5, Math.round(bw * 0.1)), sh = Math.round(40 + r() * Math.min(150, bh * 0.4)), sx = r() < 0.5 ? x + 3 : x + bw - sw - 3, sy = Math.round(y + 16 + r() * bh * 0.3)
      out += `<rect x="${sx - 5}" y="${sy - 5}" width="${sw + 10}" height="${sh + 10}" fill="${c}" fill-opacity=".16"/><rect x="${sx - 2}" y="${sy - 2}" width="${sw + 4}" height="${sh + 4}" fill="${c}" fill-opacity=".28"/><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="${c}"/>`
    }
    x += bw + Math.round(r() * bw * o.gap)
  }
  return out
}
const NEON = ['#FF2E88', '#00E5FF', '#FCEE0A']
const L = {
  far: { seed: 3, top: '#2A1450', bot: '#150A2C', w: [40, 90], h: [0.25, 0.6], lit: 0.3, win: ['#00E5FF', '#FF2E88'], step: [8, 11], sign: 0.12, gap: 0.1, neon: NEON },
  mid: { seed: 7, top: '#1A0D36', bot: '#0D0620', w: [60, 120], h: [0.3, 0.78], lit: 0.24, win: ['#FCEE0A', '#00E5FF', '#FF2E88'], step: [10, 14], sign: 0.22, gap: 0.2, neon: NEON },
  near: { seed: 11, top: '#0B0716', bot: '#05040A', w: [90, 180], h: [0.2, 0.9], lit: 0.18, win: ['#FCEE0A', '#FF8A2B', '#00E5FF'], step: [13, 18], sign: 0.5, gap: 0.4, neon: NEON },
}
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`
for (const [k, o] of Object.entries(L)) fs.writeFileSync(`public/images/skyline-${k}.svg`, svg(1920, 620, city(1920, 620, o)))
// Cenas completas (céu + lua + 3 camadas), usadas como "fotos" nos cards
const scene = (name, sky, moon, seed) => {
  const W = 1200, H = 800
  let b = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${sky.map(([p, c]) => `<stop offset="${p}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="mn"><stop offset="0" stop-color="#F4FFFF"/><stop offset=".6" stop-color="#A6EAFB"/><stop offset="1" stop-color="#5DB8D8"/></radialGradient><radialGradient id="hl"><stop offset="0" stop-color="${moon.glow}" stop-opacity=".6"/><stop offset="1" stop-color="${moon.glow}" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#sky)"/>`
  b += `<circle cx="${moon.x}" cy="${moon.y}" r="${moon.r * 2.6}" fill="url(#hl)"/><circle cx="${moon.x}" cy="${moon.y}" r="${moon.r}" fill="url(#mn)"/>`
  for (const [k, ty, hh] of [['far', 150, 560], ['mid', 220, 560], ['near', 300, 500]]) b += `<g transform="translate(0 ${ty})">${city(W, hh, { ...L[k], seed: L[k].seed + seed })}</g>`
  for (let y = 0; y < H; y += 4) b += `<rect y="${y}" width="${W}" height="1" fill="#000" fill-opacity=".14"/>`
  fs.writeFileSync(`public/images/${name}.svg`, svg(W, H, b))
}
scene('scene-neon', [[0, '#05040C'], [0.4, '#2A0F4F'], [0.75, '#C2305F'], [1, '#FF8A2B']], { x: 880, y: 210, r: 90, glow: '#00E5FF' }, 0)
scene('scene-dusk', [[0, '#04060F'], [0.5, '#0B2A52'], [1, '#00A7C7']], { x: 300, y: 190, r: 70, glow: '#8B3DFF' }, 4)
scene('scene-smog', [[0, '#12060A'], [0.5, '#6A1530'], [1, '#FCEE0A']], { x: 640, y: 260, r: 110, glow: '#FF2E88' }, 9)
console.log('Ilustrações geradas em public/images')
