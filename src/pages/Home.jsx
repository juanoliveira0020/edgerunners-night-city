import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Moon from '../components/Moon'
import { asset } from '../hooks/useAsset'
import { characters } from '../data/characters'
import { parallels } from '../data/parallels'
import { NETFLIX_URL } from '../data/site'
import { levels, arc, facts } from '../data/story'

const City = () => ['far', 'mid', 'near'].map((l) => <img key={l} className={`sky ${l}`} src={asset(`images/skyline-${l}.svg`)} alt="" />)
const go = (id) => document.getElementById(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
const Watch = () => <a className="act" href={NETFLIX_URL} target="_blank" rel="noreferrer">Assistir na Netflix</a>

function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    const on = () => scrollY < innerHeight * 1.3 && ref.current.style.setProperty('--s', `${scrollY}px`)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <section className="hero" ref={ref}>
      <Moon className="hm" />
      <div className="cloud" /><City /><div className="rain" />
      <div className="title">
        <h1><span>Cyberpunk</span><b data-t="Edgerunners">Edgerunners</b></h1>
        <p>Em Night City, todo mundo olha para cima. Poucos chegam lá.</p>
        <button className="act out" onClick={() => go('ruas')}>Descer até a cidade</button>
        <Watch />
      </div>
    </section>
  )
}

function Chrome() {
  const [v, setV] = useState(20)
  const [name, text] = v < 40 ? ['Sob controle', 'Um implante devolve um braço, amplia a visão, garante um emprego.']
    : v < 75 ? ['No limite', 'Mais cromo, mais desempenho, mais remédios para o corpo não rejeitar a máquina.']
    : ['Ciberpsicose', 'A mente deixa de reconhecer onde termina a pessoa. Night City responde com força letal.']
  return (
    <section className={`chrome ${v >= 75 ? 'psy' : ''}`} style={{ '--g': v / 100 }}>
      <h2>Quanto de você ainda é você?</h2>
      <label htmlFor="load">Arraste para instalar cyberware</label>
      <input id="load" type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} />
      <output htmlFor="load"><strong>{name}</strong><span>{text}</span></output>
    </section>
  )
}

function Crew() {
  const [open, setOpen] = useState(0)
  return (
    <section className="crew">
      <h2>A equipe</h2>
      <ul>{characters.map((c, i) => (
        <li key={c.slug} style={{ '--k': c.color }} className={open === i ? 'open' : ''}>
          <button aria-expanded={open === i} onClick={() => setOpen(i)}><span>{c.name}</span><small>{c.role}</small></button>
          {open === i && <div><p>{c.desc}</p><Link to={`/personagens/${c.slug}`}>Abrir ficha de {c.name}</Link></div>}
        </li>
      ))}</ul>
    </section>
  )
}

export default function Home() {
  useEffect(() => { document.title = 'Cyberpunk: Edgerunners — Entre em Night City' }, [])
  return (
    <div className="edge">
      <Hero />
      <section className="city" id="ruas">
        <h2>Night City não é cenário. É quem manda.</h2>
        {levels.map(([where, who, t]) => (
          <article key={where}><p className="lvl">{where}</p><h3>{who}</h3><p>{t}</p></article>
        ))}
        <Link to="/night-city">Explorar os temas da cidade</Link>
      </section>
      <section className="david">
        <h2>David Martinez</h2>
        <ol>{arc.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol>
      </section>
      <Crew />
      <Chrome />
      <section className="luna">
        <Moon className="lm" />
        <h2>Longe o bastante para ser livre</h2>
        <p>Para Lucy, a Lua é o lugar onde Night City não alcança.</p>
        <p>Para David, o sonho dela vira um motivo. Entre os dois, a Lua deixa de ser um ponto no céu e vira uma promessa.</p>
      </section>
      <section className="world">
        <h2>Night City já começou</h2>
        {parallels.map((p) => (
          <article key={p.title}>
            <h3>{p.title}</h3>
            <p className="f"><b>Na série</b> {p.fiction}</p>
            <p><b>Aqui</b> {p.real} {facts[p.title]}</p>
          </article>
        ))}
      </section>
      <section className="end">
        <Moon className="em" />
        <City />
        <div>
          <h2>Olhe para cima antes de sair</h2>
          <Watch />
          <Link className="act out" to="/personagens">Rever a equipe</Link>
          <small>Projeto de fã, sem vínculo oficial. Arte original.</small>
        </div>
      </section>
    </div>
  )
}
