import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import SEO from '../components/SEO'

const photos = [
  'clientesum','clientesdois','clientestres','clientesquatro','clientescinco',
  'clientesseis','clientessete','clientesoito','clientesnove','clientesdez',
  'clientesonze','clientesdoze','clientestreze','clientesquatorze','clientesquinze',
  'clientesdezesseis','clientesdezessete','clientesdezoito',
].map((name, i) => ({ src: `/img/${name}.webp`, alt: `Casamento ${i + 1}` }))

export default function More() {
  const [current, setCurrent]     = useState(0)
  const [direction, setDirection] = useState<'left' | 'right' | null>(null)
  const [animating, setAnimating] = useState(false)
  const [lightbox, setLightbox]   = useState<number | null>(null)
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const n = photos.length
  const navigate = useNavigate()

  const go = (next: number, dir: 'left' | 'right') => {
    if (animating) return
    setDirection(dir)
    setAnimating(true)
    setTimeout(() => {
      setCurrent(next)
      setAnimating(false)
      setDirection(null)
    }, 420)
  }

  const handlePrev = () => { go((current - 1 + n) % n, 'right'); resetAuto() }
  const handleNext = () => { go((current + 1) % n, 'left'); resetAuto() }

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current)
    autoRef.current = setInterval(() => {
      setDirection('left')
      setAnimating(true)
      setTimeout(() => {
        setCurrent(c => (c + 1) % n)
        setAnimating(false)
        setDirection(null)
      }, 420)
    }, 4500)
  }

  useEffect(() => {
    resetAuto()
    return () => { if (autoRef.current) clearInterval(autoRef.current) }
  }, [])

  const getPrev = () => (current - 1 + n) % n
  const getNext = () => (current + 1) % n

  const slideStyle = animating && direction ? {
    animation: `slide-${direction} 0.42s ease forwards`,
  } : {}

  return (
    <div>
      <style>{`
        @keyframes slide-left {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(-60px); opacity: 0; }
        }
        @keyframes slide-right {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(60px); opacity: 0; }
        }
        @media (max-width: 767px) {
          .carousel-side { display: none !important; }
          .carousel-center { width: 90% !important; height: 280px !important; }
        }
      `}</style>

      <SEO title="Casamentos - NOVA traduções | Tradução Simultânea em Cerimônias na Bahia" description="Tradução simultânea em casamentos interculturais com intérpretes especializados e equipamento portátil digital em Salvador e Bahia." path="/mais" />
      <section className="pt-16 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">
              Tradução Simultânea em{' '}
              <span className="text-gray-900">Casamentos</span>
            </h1>
          </div>

          {/* Carousel */}
          <div className="relative mb-8 select-none px-16 lg:px-28">
            <div className="flex items-center justify-center gap-4 overflow-hidden">
              {/* Prev */}
              <div className="carousel-side flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl opacity-40 hover:opacity-60 transition-opacity"
                style={{ width: '18%', height: '340px' }} onClick={handlePrev}>
                <img src={photos[getPrev()].src} alt={photos[getPrev()].alt}
                  className="w-full h-full object-cover object-center" draggable={false} />
              </div>
              {/* Center */}
              <div className="carousel-center flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl shadow-2xl shadow-black/15"
                style={{ width: '44%', height: '460px' }} onClick={() => setLightbox(current)}>
                <div style={slideStyle} className="w-full h-full">
                  <img src={photos[current].src} alt={photos[current].alt}
                    className="w-full h-full object-cover object-center" draggable={false} />
                </div>
              </div>
              {/* Next */}
              <div className="carousel-side flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl opacity-40 hover:opacity-60 transition-opacity"
                style={{ width: '18%', height: '340px' }} onClick={handleNext}>
                <img src={photos[getNext()].src} alt={photos[getNext()].alt}
                  className="w-full h-full object-cover object-center" draggable={false} />
              </div>
            </div>

            <button onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 shadow-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:text-amber-500 hover:border-amber-300 transition-all">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 shadow-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:text-amber-500 hover:border-amber-300 transition-all">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mb-14">
            {photos.map((_, i) => (
              <button key={i} onClick={() => { go(i, i > current ? 'left' : 'right'); resetAuto() }}
                className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-amber-500' : 'w-2 h-2 bg-gray-300 hover:bg-amber-300'}`} />
            ))}
          </div>

          {/* Text */}
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
              Interpretação de Cerimônias de Casamento com Equipamento Portátil
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Participamos da tradução simultânea de diversos casamentos interculturais com intérpretes especializados e equipamento portátil digital, leve e discreto. Cuidamos de todos os detalhes para que seus convidados acompanhem todas as emoções da cerimônia em sua própria língua e em tempo real.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              Nossos agradecimentos e felicitações aos noivos e parceiros que têm nos proporcionado o prazer de traduzir belíssimas cerimônias nos mais diversos locais.
            </p>
<button onClick={() => { navigate('/contato'); window.scrollTo({ top: 0 }) }}
              className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 md:px-10 py-4 rounded-full transition-all hover:shadow-lg hover:shadow-amber-200 text-sm md:text-base w-full sm:w-auto">
              SOLICITE UM ORÇAMENTO SEM COMPROMISSO
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white"><X className="w-8 h-8" /></button>
          <button onClick={e => { e.stopPropagation(); setLightbox(l => l !== null ? (l - 1 + n) % n : null) }} className="absolute left-4 text-white/70 hover:text-white"><ChevronLeft className="w-12 h-12" /></button>
          <img src={photos[lightbox].src} alt={photos[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            onClick={e => e.stopPropagation()} />
          <button onClick={e => { e.stopPropagation(); setLightbox(l => l !== null ? (l + 1) % n : null) }} className="absolute right-4 text-white/70 hover:text-white"><ChevronRight className="w-12 h-12" /></button>
          <div className="absolute bottom-4 text-white/50 text-sm">{lightbox + 1} / {n}</div>
        </div>
      )}
    </div>
  )
}
