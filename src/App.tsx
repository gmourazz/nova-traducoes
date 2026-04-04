import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Clients from './pages/Clients'
import Contact from './pages/Contact'
import More from './pages/More'

export default function App() {
  return (
    <BrowserRouter>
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
