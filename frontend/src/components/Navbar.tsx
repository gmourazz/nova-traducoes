import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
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
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-[#FF9C00] transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        {/* Mobile header */}
        <div className="flex lg:hidden items-center h-24">
          <div className="flex-1 flex items-center">
            <button className="text-black/80 hover:text-black" onClick={() => setOpen(!open)}>
              {open ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center cursor-pointer" onClick={() => handleNav('/')}>
            <div className="font-display flex flex-col items-center">
              <span className="text-4xl font-bold tracking-wider text-black leading-none">NOVA</span>
              <span className="text-3xl font-light text-black tracking-widest leading-none">traduções</span>
            </div>
          </div>
          <div className="flex-1" />
        </div>

        {/* Desktop header */}
        <div className="hidden lg:flex items-center justify-between h-20">
          <div className="flex items-center gap-9">
            {navLinks.slice(0, 3).map(link => (
              <button key={link.path} onClick={() => handleNav(link.path)}
                className={`text-[13px] font-semibold tracking-widest uppercase transition-all duration-200
                  ${isActive(link.path) ? 'text-black border-b-2 border-black pb-0.5' : 'text-black/70 hover:text-black'}`}>
                {link.label}
              </button>
            ))}
          </div>
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('/')}>
            <div className="font-display">
              <span className="text-4xl font-bold tracking-wider text-black">NOVA</span>
              <span className="ml-2 text-3xl font-light text-black tracking-widest">traduções</span>
            </div>
          </div>
          <div className="flex items-center gap-9">
            {navLinks.slice(3).map(link => (
              <button key={link.path} onClick={() => handleNav(link.path)}
                className={`text-[13px] font-semibold tracking-widest uppercase transition-all duration-200
                  ${isActive(link.path) ? 'text-black border-b-2 border-black pb-0.5' : 'text-black/70 hover:text-black'}`}>
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-24 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-40">
          {navLinks.map(link => (
            <button key={link.path} onClick={() => handleNav(link.path)}
              className={`block w-full text-left px-8 py-3.5 text-xl font-semibold border-b border-gray-50 transition-all duration-200
                ${isActive(link.path)
                  ? 'text-amber-500 bg-amber-50 border-l-4 border-l-amber-400 pl-7'
                  : 'text-gray-500 border-l-4 border-l-transparent hover:bg-amber-50 hover:text-amber-500 hover:border-l-amber-300 hover:pl-7'}`}>
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
