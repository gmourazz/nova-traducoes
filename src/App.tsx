import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Clients from './pages/Clients'
import Contact from './pages/Contact'
import More from './pages/More'

const BASE_URL = 'https://novatraducoes.com'

const canonicalMap: Record<string, string> = {
  '/': `${BASE_URL}/`,
  '/sobre-nos': `${BASE_URL}/sobre-nos`,
  '/servicos': `${BASE_URL}/servicos`,
  '/clientes': `${BASE_URL}/clientes`,
  '/contato': `${BASE_URL}/contato`,
  '/mais': `${BASE_URL}/mais`,
}

function CanonicalUpdater() {
  const { pathname } = useLocation()

  useEffect(() => {
    const canonical = canonicalMap[pathname] ?? `${BASE_URL}${pathname}`
    const tag = document.getElementById('canonical-tag') as HTMLLinkElement | null
    if (tag) tag.href = canonical
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <CanonicalUpdater />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre-nos" element={<About />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/clientes" element={<Clients />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/mais" element={<More />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
