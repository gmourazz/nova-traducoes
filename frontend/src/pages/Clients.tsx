import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import CTABanner from '../components/CTABanner'
import SEO from '../components/SEO'

const clientLogos = [
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/img/cliente${i + 1}.webp`,
    alt: `Cliente ${i + 1}`,
    fallback: ['BAHIANA', 'CETEB', 'CLAC', 'FAIRTRADE', 'PLAN INTL', 'CIDACS', 'UFBA', 'FAPESB', 'SEBRAE', 'SENAI'][i],
  })),
  { src: '/img/logo-oabba.png',   alt: 'OAB-BA',  fallback: 'OAB-BA' },
  { src: '/img/logo-ufrj.png',    alt: 'UFRJ',    fallback: 'UFRJ' },
  { src: '/img/logo-fiocruz.png', alt: 'Fiocruz', fallback: 'FIOCRUZ' },
  { src: '/img/logo-fida.png',    alt: 'FIDA',    fallback: 'FIDA' },
  { src: '/img/logo-bayer.png',   alt: 'Bayer',   fallback: 'BAYER' },
  { src: '/img/logo-pgeba.png',   alt: 'PGE-BA',  fallback: 'PGE-BA' },
  { src: '/img/logo-sbgm.png',    alt: 'SBGM',    fallback: 'SBGM' },
  { src: '/img/logo-bid.png',     alt: 'BID',     fallback: 'BID' },
  { src: '/img/logo-unicef.png',  alt: 'UNICEF',  fallback: 'UNICEF' },
  { src: '/img/logo-braskem.png', alt: 'Braskem', fallback: 'BRASKEM' },
]

function LogoItem({ logo }: { logo: typeof clientLogos[0] }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="flex-shrink-0 w-36 sm:w-44 h-24 flex items-center justify-center px-4 transition-all duration-300">
      {failed
        ? <span className="text-xs font-bold text-gray-400 text-center leading-tight">{logo.fallback}</span>
        : <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain" loading="lazy" onError={() => setFailed(true)} />
      }
    </div>
  )
}

function LogosCarousel() {
  const [idx, setIdx] = useState(0)
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const n = clientLogos.length

  const next = () => setIdx(i => (i + 2) % n)
  const prev = () => setIdx(i => (i - 2 + n) % n)

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current)
    autoRef.current = setInterval(next, 2500)
  }

  useEffect(() => {
    resetAuto()
    return () => { if (autoRef.current) clearInterval(autoRef.current) }
  }, [])

  const handlePrev = () => { prev(); resetAuto() }
  const handleNext = () => { next(); resetAuto() }

  const visible5 = Array.from({ length: 5 }, (_, i) => clientLogos[(idx + i) % n])
  const visible2 = Array.from({ length: 2 }, (_, i) => clientLogos[(idx + i) % n])

  return (
    <div className="relative rounded-2xl bg-gray-50 border border-gray-100 py-6 px-12 overflow-hidden">
      <button onClick={handlePrev}
        className="absolute left-2 bottom-2 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow border border-gray-200 flex items-center justify-center text-gray-500 hover:text-amber-500 hover:border-amber-300 transition-all">
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center justify-center gap-2">
        <div className="flex sm:hidden items-center justify-center gap-2">
          {visible2.map((logo, i) => <LogoItem key={i} logo={logo} />)}
        </div>
        <div className="hidden sm:flex items-center justify-center gap-2">
          {visible5.map((logo, i) => <LogoItem key={i} logo={logo} />)}
        </div>
      </div>

      <button onClick={handleNext}
        className="absolute right-2 bottom-2 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow border border-gray-200 flex items-center justify-center text-gray-500 hover:text-amber-500 hover:border-amber-300 transition-all">
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="flex justify-center gap-1.5 mt-4">
        {clientLogos.map((_, i) => (
          <button key={i} onClick={() => { setIdx(i); resetAuto() }}
            className={`rounded-full transition-all duration-300 ${i === idx ? 'w-4 h-1.5 bg-amber-500' : 'w-1.5 h-1.5 bg-gray-300 hover:bg-amber-300'}`} />
        ))}
      </div>
    </div>
  )
}

export default function Clients() {
  return (
    <div>
      <SEO title="Clientes - NOVA traduções | Tradução Simultânea em Eventos na Bahia" description="Congressos, seminários, reuniões e eventos internacionais com tradução simultânea em Salvador e Bahia. Conheça nossos clientes e cases de sucesso." path="/clientes" />
      <section className="pt-16 pb-0 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-28">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-10 lg:mb-20">
            <div>
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Tradução Simultânea em{' '}
                <span className="text-gray-900">Eventos</span>
              </h1>
              <p className="text-gray-500 leading-relaxed mb-6">
                Serviços de tradução simultânea em eventos nacionais e internacionais diversos, com equipes especializadas e equipamento de tradução simultânea digital:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Congressos, seminários e simpósios de atualização profissional em gestão, meio ambiente, medicina, políticas públicas e muitas outras áreas do conhecimento;',
                  'Reuniões, treinamentos, visitas técnicas e cursos nacionais e internacionais de desenvolvimento profissional em empresas e organizações públicas e privadas;',
                  'Tradução simultânea remota em eventos virtuais e de capacitação profissional com parceiros acadêmicos e de negócios, além de outros formatos de eventos.',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-gray-500 text-base leading-relaxed">
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-500 text-base leading-relaxed">
                Realizamos a tradução e legendagem de vídeos e materiais diversos para clientes das mais distintas áreas. Solicite nosso portfólio atualizado.
              </p>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img src="/img/clientestraducao.jpg" alt="Tradução simultânea em eventos"
                className="w-full h-64 lg:h-[450px] object-cover"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80'
                }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(245,166,35,0.3) 0%, transparent 60%)' }} />
            </div>
          </div>

          <h2 className="font-display text-3xl font-bold text-amber-500 text-center mb-10 italic">
            Alguns de nossos clientes
          </h2>

          <LogosCarousel />
        </div>
      </section>

      <section className="py-12 px-6 max-w-7xl mx-auto">
        <CTABanner keywords="TRADUÇÃO SIMULTÂNEA EM EVENTOS · EQUIPAMENTO DE TRADUÇÃO SIMULTÂNEA · TRADUÇÃO SIMULTÂNEA REMOTA" />
      </section>
    </div>
  )
}
