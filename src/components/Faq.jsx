import { useState } from 'react'
import { faq } from '../data/site'
export default function Faq({ limit }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {faq.slice(0, limit).map(([q, a], i) => (
        <div key={q} className={`q ${open === i ? 'open' : ''}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><b>{open === i ? '−' : '+'}</b></button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  )
}
