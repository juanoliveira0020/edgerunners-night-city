import Hero from '../components/Hero'
import SectionHead from '../components/SectionHead'
import CharacterCard from '../components/CharacterCard'
import { characters } from '../data/characters'
import useTitle from '../hooks/useTitle'
export default function Personagens() {
  useTitle('Personagens')
  return (
    <>
      <Hero small kicker="Arquivo" title="A equipe" sub="Oito rostos, oito motivos para continuar de pé em Night City." />
      <section>
        <SectionHead n="02" label="Arquivo de personagens" title={<>Conheça os <em>edgerunners</em></>} lead="Escolha um perfil para ver a função na equipe e a dublagem em inglês. Sem spoilers." />
        <div className="cards">{characters.map((c, i) => <CharacterCard key={c.slug} c={c} i={i} />)}</div>
      </section>
    </>
  )
}
