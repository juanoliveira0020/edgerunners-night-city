import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { episodes } from '../data/episodes'
import { NETFLIX_URL } from '../data/site'
import useTitle from '../hooks/useTitle'
export default function Episodios() {
  useTitle('Episódios')
  return (
    <>
      <Hero small kicker="Temporada 1" title="Episódios" sub="Dez episódios, cerca de 4 horas. Os títulos, sem uma linha de spoiler." />
      <section>
        <SectionHead n="03" label="Guia de maratona" title={<>Do primeiro ao <em>último</em></>} lead="Assista em ordem. Cada episódio empurra a história um pouco mais para o limite." />
        <div className="ep-list">
          {episodes.map((e, i) => (
            <Reveal key={e.n} delay={i * 0.03}>
              <a className="ep" href={NETFLIX_URL} target="_blank" rel="noreferrer">
                <b>{String(e.n).padStart(2, '0')}</b><h3>{e.title}</h3><span className="mono">{e.duration}</span><i>▶</i>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="center"><Link className="btn" to="/assistir">Como assistir</Link></Reveal>
      </section>
    </>
  )
}
