import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const photos = [
  'clientesum','clientesdois','clientestres','clientesquatro','clientescinco',
  'clientesseis','clientessete','clientesoito','clientesnove','clientesdez',
  'clientesonze','clientesdoze','clientestreze','clientesquatorze','clientesquinze',
  'clientesdezesseis','clientesdezessete','clientesdezoito',
].map((name, i) => ({ src: `/img/${name}.png`, alt: `Casamento ${i + 1}` }))

const fallbacks = [
  '/img/clientesum.webp',
  '/img/clientesdois.webp',
  '/img/clientestres.webp',
  '/img/clientesquatro.webp',
  '/img/clientescinco.webp',
  '/img/clientesseis.webp',
  '/img/clientessete.webp',
  '/img/clientesoito.webp',
  '/img/clientesnove.webp',
  '/img/clientesdez.webp',
  '/img/clientesonze.webp',
  '/img/clientesdoze.webp',
  '/img/clientestreze.webp',
  '/img/clientesquatorze.webp',
  '/img/clientesquinze.webp',
  '/img/clientesdezesseis.webp',
  '/img/clientesdezessete.webp',
  '/img/clientesdezoito.webp',
]

function Slide({ photo, index }: { photo: typeof photos[0]; index: number }) {
  const [src, setSrc] = useState(photo.src)
  return <img src={src} alt={photo.alt} className="w-full h-full object-cover" draggable={false}
    onError={() => setSrc(fallbacks[index] ?? fallbacks[0])} />
}

function LightboxSlide({ photo, index }: { photo: typeof photos[0]; index: number }) {
  const [src, setSrc] = useState(photo.src)
  return <img src={src} alt={photo.alt} className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
    onClick={e => e.stopPropagation()} onError={() => setSrc(fallbacks[index] ?? fallbacks[0])} />
}

export default function More() {
  const [current, setCurrent] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const n = photos.length
  const navigate = useNavigate()

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current)
    autoRef.current = setInterval(() => setCurrent(c => (c + 1) % n), 4500)
  }
  useEffect(() => { resetAuto(); return () => { if (autoRef.current) clearInterval(autoRef.current) } }, [])

  const handlePrev = () => { setCurrent(c => (c - 1 + n) % n); resetAuto() }
  const handleNext = () => { setCurrent(c => (c + 1) % n); resetAuto() }

  const getPrev = () => (current - 1 + n) % n
  const getNext = () => (current + 1) % n

  return (
    <div>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-semibold text-sm tracking-widest uppercase">Mais</span>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
              Tradução Simultânea em{' '}
              <span className="text-amber-500 italic">Casamentos</span>
            </h1>
          </div>

          {/* Carousel */}
          <div className="relative mb-8 select-none">
            <div className="flex items-center justify-center gap-4 overflow-hidden">
              {/* Prev */}
              <div className="flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl transition-all duration-700 ease-in-out opacity-40 hover:opacity-60"
                style={{ width: '22%', height: '320px' }} onClick={handlePrev}>
                <Slide photo={photos[getPrev()]} index={getPrev()} />
              </div>
              {/* Center */}
              <div className="flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl shadow-2xl shadow-black/15 transition-all duration-700 ease-in-out"
                style={{ width: '52%', height: '460px' }} onClick={() => setLightbox(current)}>
                <Slide photo={photos[current]} index={current} />
              </div>
              {/* Next */}
              <div className="flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl transition-all duration-700 ease-in-out opacity-40 hover:opacity-60"
                style={{ width: '22%', height: '320px' }} onClick={handleNext}>
                <Slide photo={photos[getNext()]} index={getNext()} />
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
              <button key={i} onClick={() => { setCurrent(i); resetAuto() }}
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
            <p className="text-gray-500 leading-relaxed mb-4">
              Nossos agradecimentos e felicitações aos noivos e parceiros que têm nos proporcionado o prazer de traduzir belíssimas cerimônias nos mais diversos locais.
            </p>
            <p className="text-xs text-gray-400 italic mb-8">
              (Tradução simultânea em casamentos · Tradução de casamentos · Tradução simultânea em Salvador · Tradução simultânea na Bahia)
            </p>
            <button onClick={() => { navigate('/contato'); window.scrollTo({ top: 0 }) }}
              className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-10 py-4 rounded-full transition-all hover:shadow-lg hover:shadow-amber-200">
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
          <LightboxSlide photo={photos[lightbox]} index={lightbox} />
          <button onClick={e => { e.stopPropagation(); setLightbox(l => l !== null ? (l + 1) % n : null) }} className="absolute right-4 text-white/70 hover:text-white"><ChevronRight className="w-12 h-12" /></button>
          <div className="absolute bottom-4 text-white/50 text-sm">{lightbox + 1} / {n}</div>
        </div>
      )}
    </div>
  )
}
