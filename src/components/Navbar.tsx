import { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home',      path: '/' },
  { label: 'Sobre Nós', path: '/sobre-nos' },
  { label: 'Serviços',  path: '/servicos' },
  { label: 'Clientes',  path: '/clientes' },
  { label: 'Contato',   path: '/contato' },
  { label: 'Mais',      path: '/mais' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (path: string) => {
    setOpen(false)
    navigate(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-[#F5A623] transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Left links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.slice(0, 3).map(link => (
              <button key={link.path} onClick={() => handleNav(link.path)}
                className={`text-sm font-semibold tracking-widest uppercase transition-all duration-200
                  ${isActive(link.path) ? 'text-black border-b-2 border-black pb-0.5' : 'text-black/70 hover:text-black'}`}>
                {link.label}
              </button>
            ))}
          </div>

          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav('/')}>
            <Globe className="w-6 h-6 text-black/80 hidden lg:block" />
            <div className="font-display flex flex-col lg:flex-row lg:items-center lg:gap-2">
              <span className="text-3xl font-bold tracking-wider text-black leading-none">NOVA</span>
              <span className="text-2xl font-light text-black tracking-widest leading-none">traduções</span>
            </div>
          </div>

          {/* Right links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.slice(3).map(link => (
              <button key={link.path} onClick={() => handleNav(link.path)}
                className={`text-sm font-semibold tracking-widest uppercase transition-all duration-200
                  ${isActive(link.path) ? 'text-black border-b-2 border-black pb-0.5' : 'text-black/70 hover:text-black'}`}>
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile button */}
          <button className="lg:hidden text-black/80 hover:text-black" onClick={() => setOpen(!open)}>
            {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-gray-900 py-4 px-4 space-y-1 border-t border-gray-700">
            {navLinks.map(link => (
              <button key={link.path} onClick={() => handleNav(link.path)}
                className={`block w-full text-left py-3 px-4 text-xl font-semibold rounded-lg transition-all
                  ${isActive(link.path) ? 'text-amber-400 bg-gray-800' : 'text-white/80 hover:text-white hover:bg-gray-800'}`}>
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
