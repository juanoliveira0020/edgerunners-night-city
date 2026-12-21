import { Link } from 'react-router-dom'
import { asset } from '../hooks/useAsset'
export const Portrait = ({ c }) => (
  <div className="por" data-l={c.initial}>
    {/* Coloque a arte oficial em public/images/characters/<slug>.jpg: se existir, ela cobre o monograma. */}
    <img src={asset(`images/characters/${c.slug}.jpg`)} alt={c.name} loading="lazy" onError={(e) => e.currentTarget.remove()} />
  </div>
)
export default function CharacterCard({ c, i = 0 }) {
  const tilt = (e) => {
    if (!matchMedia('(hover:hover) and (min-width:821px)').matches) return
    const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
    e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`
  }
  return (
    <Link to={`/personagens/${c.slug}`} className="card" style={{ '--a': c.color }} onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
      <Portrait c={c} />
      <span className="mono id">NC-0{i + 1}</span>
      <div className="info"><span className="mono">{c.role}</span><h3>{c.name}</h3><p>{c.desc}</p><span className="more">Ver perfil →</span></div>
    </Link>
  )
}
