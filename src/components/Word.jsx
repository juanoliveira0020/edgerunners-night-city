import { useRef } from 'react'
import { useInView } from 'framer-motion'
export default function Word({ children }) {
  const ref = useRef(null)
  const on = useInView(ref, { amount: 0.8 })
  return <p ref={ref} className={on ? 'in' : ''}>{children}</p>
}
