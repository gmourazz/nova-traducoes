import { Globe, Mail, Phone, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()
  const go = (path: string) => { navigate(path); window.scrollTo({ top: 0 }) }

  return (
    <footer style={{ background: 'linear-gradient(135deg, #000000 0%, #111111 100%)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-6 h-6 text-amber-500" />
              <span className="font-display text-2xl font-bold text-amber-400">NOVA traduções</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Empresa de tradução simultânea especializada em Salvador, Bahia.
            </p>
          </div>
          <div>
            <h4 className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-4">Navegação</h4>
            <ul className="space-y-2">
              {[['Home','/'],[' Sobre Nós','/sobre-nos'],['Serviços','/servicos'],['Clientes','/clientes'],['Contato','/contato'],['Mais','/mais']].map(([l,p]) => (
                <li key={p}><button onClick={() => go(p)} className="text-white/50 hover:text-amber-400 text-sm transition-colors">{l}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <a href="mailto:contato@novatraducoes.com" className="text-white/50 hover:text-amber-400 text-sm transition-colors">contato@novatraducoes.com</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <a href="https://wa.me/5571988756300" className="text-white/50 hover:text-amber-400 text-sm transition-colors">WhatsApp +55 (71) 98875-6300</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm">Av. Tancredo Neves, 274-B, Sala 734, Salvador, Bahia, Brasil</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <a href="https://www.instagram.com/traducaosimultaneasalvador/" target="_blank" rel="noopener noreferrer"
                  className="text-white/50 hover:text-amber-400 text-sm transition-colors">@traducaosimultaneasalvador</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2026 NOVA traduções e serviços. Todos os direitos reservados.</p>
          <a href="mailto:contato@novatraducoes.com" className="text-white/20 text-xs hover:text-amber-400 transition-colors">contato@novatraducoes.com</a>
        </div>
      </div>
    </footer>
  )
}
