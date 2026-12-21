import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import CharacterCard, { Portrait } from '../components/CharacterCard'
import { characters } from '../data/characters'
import { NETFLIX_URL } from '../data/site'
import useTitle from '../hooks/useTitle'
import NotFound from './NotFound'
export default function Personagem() {
  const { slug } = useParams()
  const c = characters.find((x) => x.slug === slug)
  useTitle(c?.name)
  if (!c) return <NotFound />
  const others = characters.filter((x) => x !== c).slice(0, 4)
  return (
    <>
      <section className="detail" style={{ '--a': c.color }}>
        <Link to="/personagens" className="mono back">← Todos os personagens</Link>
        <div className="detail-grid">
          <motion.div className="card static" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}><Portrait c={c} /></motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <span className="mono role">{c.role}</span>
            <h1 className="dname">{c.name}</h1>
            <p className="lead">{c.desc}</p>
            <dl><dt className="mono">Dublagem em inglês</dt><dd>{c.voice}</dd><dt className="mono">Temporada</dt><dd>1 · 10 episódios</dd></dl>
            <div className="cta"><a className="btn" href={NETFLIX_URL} target="_blank" rel="noreferrer">Assistir na Netflix ↗</a></div>
          </motion.div>
        </div>
      </section>
      <section className="alt">
        <h2>Conheça <em>também</em></h2>
        <div className="cards">{others.map((o) => <CharacterCard key={o.slug} c={o} i={characters.indexOf(o)} />)}</div>
      </section>
    </>
  )
}
