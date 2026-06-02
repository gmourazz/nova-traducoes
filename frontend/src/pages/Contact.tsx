import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import SEO from '../components/SEO'

interface FormData { nome: string; telefone: string; email: string; mensagem: string }

const WEB3FORMS_KEY = 'f00f79be-3f17-4df0-acda-a2e247dfc793'

export default function Contact() {
  const [form, setForm]       = useState<FormData>({ nome: '', telefone: '', email: '', mensagem: '' })
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 13)
    let masked = ''
    if (digits.length > 0)  masked = '+' + digits.slice(0, 2)
    if (digits.length > 2)  masked += ' (' + digits.slice(2, 4)
    if (digits.length > 4)  masked += ') ' + digits.slice(4, 9)
    if (digits.length > 9)  masked += '-' + digits.slice(9, 13)
    setForm(f => ({ ...f, telefone: masked }))
    setError('')
  }

  const handleSubmit = async () => {
    if (!form.nome || !form.email || !form.telefone || !form.mensagem) {
      setError('Por favor, preencha todos os campos.')
      return
    }
    const digits = form.telefone.replace(/\D/g, '')
    if (digits.length < 13) {
      setError('Telefone inválido. Use o formato +55 (XX) XXXXX-XXXX.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          to: 'contato@novatraducoes.com',
          name: form.nome,
          email: form.email,
          phone: form.telefone,
          message: form.mensagem,
          subject: `Novo contato: ${form.nome}`,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error('Erro ao enviar.')
      setSent(true)
      setForm({ nome: '', telefone: '', email: '', mensagem: '' })
    } catch (err: any) {
      setError(err.message || 'Erro ao enviar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <SEO title="Contato - NOVA traduções | Solicite Tradução Simultânea em Salvador" description="Entre em contato com a NOVA traduções para solicitar orçamento de tradução simultânea, interpretação e legendagem de vídeos em Salvador, Bahia." path="/contato" />
      <section className="pt-16 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-28">
          <div className="text-center mb-10 lg:mb-16">
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">
              Tradução, Interpretação Simultânea{' '}
              <span className="text-gray-900">e Serviços</span>
            </h1>
            <p className="text-gray-500 mt-4 text-lg">Solicite um orçamento sem compromisso</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Info */}
            <div className="flex flex-col justify-between">
              <p className="text-gray-500 leading-relaxed mb-10">
                Trabalhamos com serviços de tradução simultânea remota e presencial, tradução consecutiva, tradução e legendagem de vídeos, tradução de textos técnicos, científicos e acadêmicos, equipamento digital para tradução simultânea, palestras silenciosas, visitas guiadas, audiodescrição e demais serviços especializados.
              </p>
              <div className="flex flex-col justify-between flex-1 gap-6">
                {[
                  { icon: Mail,   label: 'Email',    value: 'contato@novatraducoes.com',    href: 'mailto:contato@novatraducoes.com' },
                  { icon: Phone,  label: 'WhatsApp', value: 'WhatsApp +55 (71) 98875-6300', href: 'https://wa.me/5571988756300' },
                  { icon: MapPin, label: 'Endereço', value: 'Av. Tancredo Neves, 274-B, Sala 734, Salvador, Bahia, Brasil', href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  href
                    ? <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all group">
                        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-colors">
                          <Icon className="w-5 h-5 text-amber-500" />
                        </div>
                        <div>
                          <div className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{label}</div>
                          <div className="text-gray-700 font-medium text-sm mt-0.5">{value}</div>
                        </div>
                      </a>
                    : <div key={label} className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-amber-500" />
                        </div>
                        <div>
                          <div className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{label}</div>
                          <div className="text-gray-700 font-medium text-sm mt-0.5">{value}</div>
                        </div>
                      </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">Mensagem Enviada!</h3>
                  <p className="text-gray-500 mb-6">Em breve entraremos em contato.</p>
                  <button onClick={() => setSent(false)} className="text-amber-500 font-semibold hover:underline">
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-bold text-gray-900 text-lg mb-6 text-center tracking-wide uppercase">
                    Solicite Nosso Contato
                  </h3>
                  <div className="space-y-4">
                    {[
                      { name: 'nome',  label: 'Nome*',  type: 'text',  placeholder: 'Seu nome completo' },
                      { name: 'email', label: 'Email*', type: 'email', placeholder: 'seu@email.com' },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">{f.label}</label>
                        <input type={f.type} name={f.name} value={(form as any)[f.name]} onChange={handleChange}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-sm text-gray-700 placeholder-gray-300" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">WhatsApp*</label>
                      <input type="tel" name="telefone" value={form.telefone} onChange={handlePhoneChange}
                        placeholder="+55 (71) 99999-9999"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-sm text-gray-700 placeholder-gray-300" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">Como podemos ajudar?*</label>
                      <textarea name="mensagem" value={form.mensagem} onChange={handleChange}
                        placeholder="Descreva seu evento ou necessidade..." rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-sm text-gray-700 placeholder-gray-300 resize-none" />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <button onClick={handleSubmit} disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-black font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-amber-200">
                      {loading
                        ? <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        : <><Send className="w-4 h-4" />SOLICITAR CONTATO</>}
                    </button>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}