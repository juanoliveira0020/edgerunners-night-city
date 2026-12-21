import { Link } from 'react-router-dom'
import { NETFLIX_URL } from '../data/site'
export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="foot-grid">
        <div><div className="logo"><span>NC</span>EDGERUNNERS</div><p>Em Night City, todo sonho tem preço. Maratone a primeira temporada.</p></div>
        <div><span className="mono">Explorar</span><Link to="/personagens">Personagens</Link><Link to="/episodios">Episódios</Link><Link to="/night-city">Night City</Link></div>
        <div><span className="mono">Assistir</span><a href={NETFLIX_URL} target="_blank" rel="noreferrer">Netflix ↗</a><Link to="/assistir">Perguntas frequentes</Link></div>
      </div>
      <p className="legal">Projeto de fã, sem fins lucrativos. Cyberpunk: Edgerunners © CD PROJEKT RED, Studio Trigger e Netflix. Todos os direitos reservados aos seus donos. Feito com React + Vite por <a href="https://github.com/juanoliveira0020" target="_blank" rel="noreferrer">Juan Oliveira</a>.</p>
    </footer>
  )
}
