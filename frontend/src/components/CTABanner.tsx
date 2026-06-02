import { useNavigate } from 'react-router-dom'

interface CTABannerProps {
  keywords: string
}

export default function CTABanner({ keywords }: CTABannerProps) {
  const navigate = useNavigate()
  return (
    <div className="rounded-3xl p-6 md:p-10 text-center" style={{ background: 'linear-gradient(135deg, #F5A623 0%, #D97706 100%)' }}>
      <p className="text-black/70 font-bold text-xs md:text-sm tracking-wide md:tracking-widest uppercase mb-4">{keywords}</p>
      <button
        onClick={() => { navigate('/contato'); window.scrollTo({ top: 0 }) }}
        className="bg-black text-amber-400 font-bold px-6 md:px-10 py-4 rounded-full hover:bg-gray-900 transition-colors shadow-lg text-sm md:text-base"
      >
        SOLICITE UM ORÇAMENTO SEM COMPROMISSO
      </button>
    </div>
  )
}
