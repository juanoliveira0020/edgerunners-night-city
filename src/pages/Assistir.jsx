import { useState } from 'react'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Faq from '../components/Faq'
import { NETFLIX_URL } from '../data/site'
import useTitle from '../hooks/useTitle'
export default function Assistir() {
  useTitle('Assistir')
  const [msg, setMsg] = useState('')
  const share = async () => {
    const data = { title: 'Cyberpunk: Edgerunners', text: 'Entre em Night City.', url: location.href }
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); setMsg('Link copiado!') } } catch { /* cancelado */ }
  }
  return (
    <>
      <Hero small kicker="Netflix" title="Assistir" tag="A primeira temporada <em>completa</em> espera por você.">
        <a className="btn" href={NETFLIX_URL} target="_blank" rel="noreferrer">Assistir na Netflix ↗</a>
        <button className="btn ghost" onClick={share}>{msg || 'Compartilhar'}</button>
      </Hero>
      <section>
        <SectionHead n="07" label="Ficha técnica" title={<>O que você <em>precisa saber</em></>} />
        <div className="stats">
          <div><b>10</b><span className="mono">episódios</span></div><div><b>25′</b><span className="mono">por episódio</span></div>
          <div><b>2022</b><span className="mono">estreia</span></div><div><b>T1</b><span className="mono">temporada</span></div>
        </div>
        <Reveal><p className="note">Conteúdo adulto: violência intensa, cenas fortes e temas pesados.</p></Reveal>
      </section>
      <section className="alt"><SectionHead n="08" label="Dúvidas frequentes" title={<>Perguntas <em>frequentes</em></>} /><Faq /></section>
    </>
  )
}
