import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Word from '../components/Word'
import { themes } from '../data/themes'
import { parallels } from '../data/parallels'
import { asset } from '../hooks/useAsset'
import useTitle from '../hooks/useTitle'
const scenes = [['scene-neon', 'Neon', 'Anoitecer sobre os arranha-céus'], ['scene-dusk', 'Crepúsculo', 'A cidade fria depois da chuva'], ['scene-smog', 'Neblina', 'Luz suja e céu queimado']]
export default function NightCity() {
  useTitle('Night City')
  return (
    <>
      <Hero small kicker="Universo" title="Night City" tag="Grandiosa, sedutora e <em>implacável</em>." />
      <section>
        <SectionHead n="04" label="A experiência" title={<>Mais que <em>neon</em> e violência</>} />
        <Reveal><p className="quote">É sobre pessoas tentando achar seu lugar num mundo que <em>não liga</em> para elas.</p></Reveal>
        <div className="themes">{themes.map((t) => <Reveal key={t.title} className="theme"><h3>{t.title}</h3><p>{t.text}</p></Reveal>)}</div>
      </section>
      <section className="alt">
        <SectionHead n="05" label="Night City e a nossa realidade" title={<>A ficção já <em>respira</em> aqui</>} lead="Seis ideias da cidade que ainda ecoam no mundo em que vivemos." />
        <Reveal><p className="note">Não são equivalências: a realidade é mais complexa que qualquer ficção. A proposta é apenas estabelecer paralelos e estimular a reflexão.</p></Reveal>
        <div className="pairs">
          {parallels.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.09} className="pair">
              <h3><small>0{i + 1}</small>{p.title}</h3>
              <div><span className="mono">Em Night City</span><p>{p.fiction}</p></div>
              <div className="real"><span className="mono">No mundo real</span><p>{p.real}</p></div>
            </Reveal>
          ))}
        </div>
      </section>
      <section>
        <SectionHead n="06" label="O universo visual" title={<>A cidade como <em>personagem</em></>} />
        <div className="gallery">
          {scenes.map(([f, t, d], i) => (
            <Reveal key={f} delay={i * 0.1} className="shot"><img src={asset(`images/${f}.svg`)} alt={d} loading="lazy" /><figcaption><span className="mono">{t}</span><p>{d}</p></figcaption></Reveal>
          ))}
        </div>
        <div className="words"><Word>Grandiosa.</Word><Word>Sedutora.</Word><Word>Desigual.</Word><Word>Implacável.</Word></div>
      </section>
    </>
  )
}
