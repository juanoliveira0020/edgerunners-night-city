import { useEffect, useRef } from 'react'

// Lua procedural (arte original): base, mares, crateras e sombra lateral.
export default function Moon({ className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const g = ref.current.getContext('2d')
    let s = 42
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647
    const spot = (x, y, R, a, b) => {
      const f = g.createRadialGradient(x, y, 0, x, y, R)
      f.addColorStop(0, a); f.addColorStop(1, b)
      g.fillStyle = f; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill()
    }
    g.beginPath(); g.arc(360, 360, 358, 0, 7); g.clip()
    g.fillStyle = '#cfe6ee'; g.fillRect(0, 0, 720, 720)
    for (let i = 0; i < 38; i++) spot(130 + r() * 380, 90 + r() * 400, 30 + r() * 90, 'rgba(62,92,124,.32)', 'rgba(62,92,124,0)')
    for (let i = 0; i < 420; i++) {
      const x = r() * 720, y = r() * 720, R = 2 + r() ** 4 * 34
      spot(x, y, R, 'rgba(50,70,100,.28)', 'rgba(50,70,100,.1)')
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1 + R / 22
      g.beginPath(); g.arc(x, y, R, 0.2, 3.3); g.stroke()
    }
    const sh = g.createRadialGradient(270, 250, 160, 360, 360, 400)
    sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(12,8,44,.82)')
    g.fillStyle = sh; g.fillRect(0, 0, 720, 720)
  }, [])
  return <canvas ref={ref} width="720" height="720" className={`lua ${className}`} aria-hidden="true" />
}
