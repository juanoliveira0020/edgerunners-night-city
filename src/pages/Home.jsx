import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import CharacterCard from '../components/CharacterCard'
import Marquee from '../components/Marquee'
import Faq from '../components/Faq'
import { characters } from '../data/characters'
import { episodes } from '../data/episodes'
import { reasons, NETFLIX_URL } from '../data/site'
import { asset } from '../hooks/useAsset'
import useTitle from '../hooks/useTitle'

export default function Home() {
  useTitle()
  return (
    <>
      <Hero kicker="Cyberpunk:" title="Edgerunners" tag="Em Night City, ou você vira <em>lenda</em>, ou vira poeira."
        sub="Uma história sobre ambição, família e o preço de ir além do limite. Primeira temporada completa na Netflix."
        meta={['Temporada 1 · 10 episódios', 'Studio Trigger × CD Projekt Red', 'Sistema online ▮']}>
        <a className="btn" href={NETFLIX_URL} target="_blank" rel="noreferrer">Assistir na Netflix <span aria-hidden="true">↗</span></a>
        <Link className="btn ghost" to="/night-city">Entrar em Night City</Link>
      </Hero>
      <Marquee items={characters.map((c) => c.name)} />

      <section>
        <SectionHead n="01" label="Por que assistir" title={<>Uma cidade que <em>devora</em> sonhos</>}
          lead="Cyberpunk: Edgerunners é um anime original da Netflix ambientado em Night City, uma metrópole de neon, publicidade e desigualdade. Um garoto comum tenta sobreviver como edgerunner, um mercenário fora da lei." />
        <div className="reasons">
          {reasons.map(([t, d], i) => <Reveal key={t} delay={i * 0.08} className="reason"><span className="mono">0{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </section>

      <section className="alt">
        <SectionHead n="02" label="A equipe" title={<>Quem corre <em>com você</em></>} lead="Quatro rostos para começar. Cada perfil tem sua própria página." />
        <div className="cards">{characters.slice(0, 4).map((c, i) => <CharacterCard key={c.slug} c={c} i={i} />)}</div>
        <Reveal className="center"><Link className="btn ghost" to="/personagens">Ver os 8 personagens</Link></Reveal>
      </section>

      <section>
        <SectionHead n="03" label="Maratona" title={<>10 episódios. <em>Uma noite.</em></>} />
        <Reveal className="ep-strip">
          {episodes.map((e) => <Link key={e.n} to="/episodios"><b>{String(e.n).padStart(2, '0')}</b><span>{e.title}</span></Link>)}
        </Reveal>
      </section>

      <section className="split">
        <Reveal className="split-img"><img src={asset('images/scene-neon.svg')} alt="Ilustração de Night City ao anoitecer, com a Lua sobre os arranha-céus" loading="lazy" /></Reveal>
        <div>
          <SectionHead n="04" label="Night City e a nossa realidade" title={<>A ficção já <em>respira</em> aqui</>}
            lead="Desigualdade, megacorporações, vigilância, dependência tecnológica. Edgerunners exagera, mas não inventa do zero." />
          <Reveal><Link className="btn" to="/night-city">Explorar os paralelos</Link></Reveal>
        </div>
      </section>

      <section className="alt">
        <SectionHead n="05" label="Dúvidas" title={<>Antes de <em>entrar</em></>} />
        <Faq limit={4} />
        <Reveal className="center"><Link className="btn ghost" to="/assistir">Todas as perguntas</Link></Reveal>
      </section>

      <section className="cta-band">
        <Reveal><h2>Todo sonho <em>tem preço</em></h2><p className="lead">Pronto para descobrir o seu?</p>
          <div className="cta"><a className="btn" href={NETFLIX_URL} target="_blank" rel="noreferrer">Assistir na Netflix ↗</a></div></Reveal>
      </section>
    </>
  )
}
