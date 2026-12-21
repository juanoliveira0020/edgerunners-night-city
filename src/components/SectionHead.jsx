import Reveal from './Reveal'
export default function SectionHead({ n, label, title, lead }) {
  return (
    <>
      <Reveal className="eyebrow"><b>{n}</b><span className="mono">// {label}</span><i /></Reveal>
      <Reveal><h2>{title}</h2></Reveal>
      {lead && <Reveal><p className="lead">{lead}</p></Reveal>}
    </>
  )
}
