import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
const items = [['/', 'Início'], ['/personagens', 'Personagens'], ['/episodios', 'Episódios'], ['/night-city', 'Night City'], ['/assistir', 'Assistir']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav>
      <Link className="logo" to="/" aria-label="Início" onClick={() => setOpen(false)}><span>NC</span>EDGERUNNERS</Link>
      <div className={`links ${open ? 'open' : ''}`}>
        {items.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'on' : '')} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
      </div>
      <Link className="btn nb" to="/assistir">Assistir</Link>
      <button className="menu" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
    </nav>
  )
}
