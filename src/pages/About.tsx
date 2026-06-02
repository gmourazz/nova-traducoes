import { Star, Shield, Heart } from 'lucide-react'
import CTABanner from '../components/CTABanner'

const pillars = [
  {
    icon: Star,
    title: 'Experiência',
    desc: 'Somos tradutores e intérpretes apaixonados pelo ofício. Profissionais especializados nas mais diversas áreas, com pelo menos quinze anos de experiência em tradução e legendagem de vídeos, tradução de textos e interpretação para eventos.',
    seo: '(Tradução simultânea na Bahia - Tradução simultânea em Salvador - Equipamento de tradução simultânea)',
  },
  {
    icon: Shield,
    title: 'Atenção ao que importa',
    desc: 'Equipes e serviços de tradução e interpretação sob medida, de acordo com suas necessidades. Equipamento de tradução simultânea digital e cabines compactas que oferecem melhor qualidade e excelente custo-benefício.',
    seo: '(Tradução simultânea na Bahia - Tradução simultânea em Salvador)',
  },
  {
    icon: Heart,
    title: 'Tranquilidade',
    desc: 'Conte com nossos serviços de tradução e interpretação para derrubar as barreiras linguísticas em seus eventos e comunicações. Somos profissionais especializados em tradução e legendagem de vídeos, tradução escrita e interpretação simultânea presencial e remota.',
    seo: '(Tradução simultânea na Bahia - Tradução Simultânea em Salvador - Equipamento de tradução simultânea)',
  },
]

export default function About() {
  return (
    <div>
      <section className="pt-24 pb-4 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="/img/sobrenos.png" alt="Profissionais NOVA traduções"
                  className="w-full h-[550px] object-cover"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&q=80'
                  }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(245,166,35,0.2) 0%, transparent 60%)' }} />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-3xl -z-10"
                style={{ background: 'linear-gradient(135deg, #F5A623, #D97706)' }} />
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-2xl border-4 border-amber-400 opacity-40" />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <span className="text-amber-500 font-semibold text-base tracking-widest uppercase">Sobre Nós</span>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-8 leading-tight">
                Profissionais e Equipamento de{' '}
                <span className="text-amber-500 italic">Tradução Simultânea</span>
              </h1>

              <div className="space-y-8">
                {pillars.map(({ icon: Icon, title, desc, seo }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                      <p className="text-gray-500 leading-relaxed text-base">{desc}</p>
                      <p className="text-gray-300 text-xs mt-1 italic">{seo}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-2 pb-8 px-6 max-w-7xl mx-auto">
        <CTABanner keywords="EQUIPAMENTO DE TRADUÇÃO SIMULTÂNEA · TRADUÇÃO SIMULTÂNEA EM SALVADOR · TRADUÇÃO SIMULTÂNEA NA BAHIA" />
      </section>
    </div>
  )
}
