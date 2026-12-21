import { useEffect } from 'react'
export default function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} · Cyberpunk: Edgerunners` : 'Cyberpunk: Edgerunners — Entre em Night City' }, [t])
}
