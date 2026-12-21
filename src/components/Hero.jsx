import { motion, useScroll, useTransform } from 'framer-motion'
import { asset } from '../hooks/useAsset'
export default function Hero({ small, kicker, title, tag, sub, children, meta }) {
  const { scrollY } = useScroll()
  const far = useTransform(scrollY, [0, 900], [0, 90])
  const mid = useTransform(scrollY, [0, 900], [0, 45])
  return (
    <header id="hero" className={small ? 'small' : ''}>
      <div className="moon" />
      <motion.div className="layer" style={{ y: far }}><img src={asset('images/skyline-far.svg')} alt="" /></motion.div>
      <motion.div className="layer" style={{ y: mid }}><img src={asset('images/skyline-mid.svg')} alt="" /></motion.div>
      <div className="layer"><img src={asset('images/skyline-near.svg')} alt="" /></div>
      <div className="fx scan" /><div className="fx vig" /><div className="hud" />
      <div className="hero-in">
        {kicker && <div className="kicker">{kicker}</div>}
        <h1 className="gl" data-t={title}>{title}</h1>
        {tag && <p className="tag" dangerouslySetInnerHTML={{ __html: tag }} />}
        {sub && <p className="sub">{sub}</p>}
        {children && <div className="cta">{children}</div>}
      </div>
      {meta && <div className="meta mono">{meta.map((m) => <span key={m}>{m}</span>)}</div>}
    </header>
  )
}
