import { Headphones, Users, FileText, Wrench } from 'lucide-react'
import CTABanner from '../components/CTABanner'

const services = [
  {
    key: 'simultanea',
    title: 'Tradução Simultânea',
    icon: Headphones,
    image: 'frontend/public/img/traducaosimultanea2.webp',
    desc: 'Interpretação simultânea presencial e remota em congressos, seminários, simpósios, conferências, reuniões de negócios, videoconferências e demais eventos em que a comunicação clara e precisa faz toda a diferença.',
    seo: '(Tradução simultânea para eventos - Tradução Simultânea Remota - Tradução e legendagem de vídeos)',
  },
  {
    key: 'consecutiva',
    title: 'Tradução Consecutiva',
    icon: Users,
    image: '/img/traducaoconsecutiva.webp',
    fallback: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80',
    desc: 'Serviços de tradução e interpretação consecutiva profissional: nosso objetivo é sempre facilitar a comunicação intercultural e de negócios entre os participantes, prezando pela precisão e confidencialidade das informações.',
    seo: '(Tradução simultânea para eventos - Tradução simultânea remota - Tradução e legendagem de vídeos)',
  },
  {
    key: 'escrita',
    title: 'Tradução Escrita',
    icon: FileText,
    image: '/img/traducaoescrita.webp',
    fallback: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&q=80',
    desc: 'Serviços de tradução de textos diversos: livros, artigos, relatórios e muitos outros. Nossas traduções passam por etapas de revisão e provas de leitura que asseguram a precisão, coerência e naturalidade dos textos traduzidos.',
    seo: '(Tradução simultânea para eventos - Tradução simultânea remota - Tradução e legendagem de vídeos)',
  },
  {
    key: 'especializados',
    title: 'Serviços Especializados',
    icon: Wrench,
    image: '/img/servicosespecializados.webp',
    fallback: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=700&q=80',
    desc: 'Equipes e equipamentos para tradução simultânea, palestras silenciosas, visitas guiadas e audiodescrição: cabines compactas, transmissores e receptores digitais, centrais de interpretação, além de serviços de tradução e legendagem de vídeos.',
    seo: '(Tradução simultânea para eventos - Tradução simultânea remota - Tradução e legendagem de vídeos)',
    note: 'Não trabalhamos com tradução juramentada.',
  },
]

export default function Services() {
  return (
    <div>
      <section className="pt-24 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold text-base tracking-widest uppercase">O que oferecemos</span>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
              Tradução Simultânea para{' '}
              <span className="text-amber-500 italic">Eventos e Serviços</span>{' '}
              Especializados
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map(({ key, title, icon: Icon, image, fallback, desc, seo, note }) => (
              <div key={key} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border border-gray-100">
                <div className="relative overflow-hidden h-60">
                  <img src={image} alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => { e.currentTarget.src = fallback }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h2 className="font-bold text-gray-900 text-lg mb-3 tracking-wide uppercase">{title}</h2>
                  <p className="text-gray-500 text-base leading-relaxed mb-2">{desc}</p>
                  {note && <p className="text-amber-600 text-sm font-medium mb-2 underline">{note}</p>}
                  <p className="text-gray-300 text-xs italic">{seo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-2 pb-8 px-6 max-w-7xl mx-auto">
        <CTABanner keywords="TRADUÇÃO SIMULTÂNEA PARA EVENTOS · TRADUÇÃO SIMULTÂNEA REMOTA · TRADUÇÃO E LEGENDAGEM DE VÍDEOS" />
      </section>
    </div>
  )
}
