import { useState } from 'react'
import CTABanner from '../components/CTABanner'

const clientLogos = [
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/img/cliente${i + 1}.webp`,
    alt: `Cliente ${i + 1}`,
    fallback: ['BAHIANA', 'CETEB', 'CLAC', 'FAIRTRADE', 'PLAN INTL', 'CIDACS', 'UFBA', 'FAPESB', 'SEBRAE', 'SENAI'][i],
  })),
  { src: '/img/logo-oabba.webp',   alt: 'OAB-BA',   fallback: 'OAB-BA' },
  { src: '/img/logo-ufrj.webp',    alt: 'UFRJ',     fallback: 'UFRJ' },
  { src: '/img/logo-fiocruz.webp', alt: 'Fiocruz',  fallback: 'FIOCRUZ' },
  { src: '/img/logo-fida.webp',    alt: 'FIDA',     fallback: 'FIDA' },
  { src: '/img/logo-bayer.webp',   alt: 'Bayer',    fallback: 'BAYER' },
  { src: '/img/logo-pgeba.webp',   alt: 'PGE-BA',   fallback: 'PGE-BA' },
  { src: '/img/logo-sbgm.webp',    alt: 'SBGM',     fallback: 'SBGM' },
  { src: '/img/logo-bid.webp',     alt: 'BID',      fallback: 'BID' },
  { src: '/img/logo-unicef.webp',  alt: 'UNICEF',   fallback: 'UNICEF' },
  { src: '/img/logo-braskem.webp', alt: 'Braskem',  fallback: 'BRASKEM' },
]

function LogoItem({ logo }: { logo: typeof clientLogos[0] }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="flex-shrink-0 w-44 h-24 flex items-center justify-center px-4 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300">
      {failed
        ? <span className="text-xs font-bold text-gray-400 text-center leading-tight">{logo.fallback}</span>
        : <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain" onError={() => setFailed(true)} />
      }
    </div>
  )
}

const doubled = [...clientLogos, ...clientLogos]

export default function Clients() {
  return (
    <div>
      <section className="pt-24 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <span className="text-amber-500 font-semibold text-base tracking-widest uppercase">Clientes</span>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-6 leading-tight">
                Tradução Simultânea em{' '}
                <span className="text-amber-500 italic">Eventos</span>
              </h1>
              <p className="text-gray-500 text-base leading-relaxed mb-6">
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
              <p className="text-gray-500 text-sm leading-relaxed">
                Realizamos a tradução e legendagem de vídeos e materiais diversos para clientes das mais distintas áreas. Solicite nosso portfólio atualizado.
              </p>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img src="/img/clientestraducao.png" alt="Tradução simultânea em eventos"
                className="w-full h-[450px] object-cover"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80'
                }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(245,166,35,0.3) 0%, transparent 60%)' }} />
            </div>
          </div>

          {/* Logo marquee */}
          <h2 className="font-display text-3xl font-bold text-amber-500 text-center mb-10 italic">
            Alguns de nossos clientes
          </h2>

          <div className="relative overflow-hidden rounded-2xl bg-gray-50 border border-gray-100 py-6">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, #f9fafb, transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, #f9fafb, transparent)' }} />
            <div className="animate-carousel flex">
              {doubled.map((logo, i) => <LogoItem key={i} logo={logo} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="pt-2 pb-8 px-6 max-w-7xl mx-auto">
        <CTABanner keywords="TRADUÇÃO SIMULTÂNEA EM EVENTOS · EQUIPAMENTO DE TRADUÇÃO SIMULTÂNEA · TRADUÇÃO SIMULTÂNEA REMOTA" />
      </section>
    </div>
  )
}
