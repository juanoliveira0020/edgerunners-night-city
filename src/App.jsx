import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollBar from './components/ScrollBar'
import Home from './pages/Home'
import Personagens from './pages/Personagens'
import Personagem from './pages/Personagem'
import Episodios from './pages/Episodios'
import NightCity from './pages/NightCity'
import Assistir from './pages/Assistir'
import NotFound from './pages/NotFound'

function Shell() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <ScrollBar /><Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personagens" element={<Personagens />} />
          <Route path="/personagens/:slug" element={<Personagem />} />
          <Route path="/episodios" element={<Episodios />} />
          <Route path="/night-city" element={<NightCity />} />
          <Route path="/assistir" element={<Assistir />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [])
  return <HashRouter><Shell /></HashRouter>
}
