import { ArrowRight, Headphones, Globe2, Wifi, Languages } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import CTABanner from '../components/CTABanner'

export default function Home() {
  const navigate = useNavigate()
  const goContact = () => { navigate('/contato'); window.scrollTo({ top: 0 }) }

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative flex items-center overflow-hidden bg-white min-h-[calc(100vh-80px)]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(245,166,35,0.07) 0%, transparent 65%)' }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-8">
              <Globe2 className="w-4 h-4 text-amber-500" />
              <span className="text-amber-600 text-sm font-medium tracking-wide">Empresa de Tradução Simultânea</span>
            </div>

            <h1 className="font-display text-3xl lg:text-4xl font-bold leading-[1.1] mb-6">
              <span className="gold-shimmer">Tradução</span><br />
              <span className="text-gray-900">Simultânea</span><br />
              <span className="text-amber-500 italic">na Bahia</span>
            </h1>

            <ul className="space-y-3 mb-10">
              {[
                { icon: Headphones, text: 'Tradução Simultânea na Bahia' },
                { icon: Globe2,     text: 'Tradução Simultânea em Salvador' },
                { icon: Wifi,       text: 'Equipamento Digital' },
                { icon: Languages,  text: 'Diversos Idiomas' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="text-gray-700 font-medium text-base">{text}</span>
                </li>
              ))}
            </ul>

            <button onClick={goContact}
              className="group inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-amber-300/40 hover:-translate-y-0.5">
              Entre em Contato Conosco
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-gray-200 border border-gray-100">
              <img src="/img/novatraducoesbanner.webp" alt="Equipamento de tradução simultânea"
                className="w-full h-[500px] object-cover"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=700&q=80'
                }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.2) 0%, transparent 55%)' }} />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-amber-500 rounded-2xl px-5 py-4 shadow-lg animate-float">
              <div className="text-black font-bold text-2xl leading-none">10+</div>
              <div className="text-black/70 text-sm font-medium mt-0.5">Anos de Experiência</div>
            </div>
            <div className="absolute -top-3 -right-3 w-16 h-16 rounded-2xl border-4 border-amber-200 opacity-50 pointer-events-none" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100" />
      </section>

      {/* ── RSI Section ── */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2">
            <div className="relative">
              <img src="/img/traducaosimultanea.webp" alt="Tradução Simultânea Remota"
                className="w-full h-80 md:h-full object-cover"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=700&q=80'
                }} />
            </div>
            <div className="p-12 flex flex-col justify-center">
              <span className="text-amber-400 text-base font-semibold tracking-widest uppercase mb-2">RSI</span>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-2">
                Tradução Simultânea Remota <span className="text-amber-500">(TSR)</span>
              </h2>
              <p className="text-amber-600 font-medium mb-6">Eventos Internacionais em Videoconferência</p>
              <ul className="space-y-3">
                {[
                  'Tradução simultânea remota em congressos e eventos virtuais',
                  'Empresa de tradução simultânea para eventos online',
                  'Profissionais experientes e atenciosos',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-gray-600 text-base">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pt-2 pb-8 px-6 max-w-7xl mx-auto">
        <CTABanner keywords="EMPRESA DE TRADUÇÃO SIMULTÂNEA · TRADUÇÃO SIMULTÂNEA NA BAHIA · TRADUÇÃO SIMULTÂNEA EM SALVADOR" />
      </section>
    </div>
  )
}