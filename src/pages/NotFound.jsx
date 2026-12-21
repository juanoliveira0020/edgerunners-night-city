import { Link } from 'react-router-dom'
import useTitle from '../hooks/useTitle'
export default function NotFound() {
  useTitle('404')
  return (
    <section className="nf"><span className="mono">Erro de conexão</span><h1 className="gl" data-t="404">404</h1>
      <p className="lead">Esse setor de Night City não existe (ou foi apagado).</p><Link className="btn" to="/">Voltar ao início</Link></section>
  )
}
