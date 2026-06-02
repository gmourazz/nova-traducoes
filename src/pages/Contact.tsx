import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, Download } from 'lucide-react'

interface FormData { nome: string; telefone: string; email: string; mensagem: string }

// Em dev aponta para localhost:3001, em produção usa o mesmo domínio
const API = import.meta.env.DEV ? 'http://localhost:3001' : ''

export default function Contact() {
  const [form, setForm]       = useState<FormData>({ nome: '', telefone: '', email: '', mensagem: '' })
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async () => {
    if (!form.nome || !form.email || !form.telefone || !form.mensagem) {
      setError('Por favor, preencha todos os campos.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`${API}/api/contato`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Erro ao enviar.')
      }
      setSent(true)
      setForm({ nome: '', telefone: '', email: '', mensagem: '' })
    } catch (err: any) {
      setError(err.message || 'Erro ao enviar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const exportExcel = async () => {
    try {
      const res = await fetch(`${API}/api/exportar`)
      if (!res.ok) { alert('Nenhum envio registrado ainda.'); return }
      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href = url; a.download = 'nova_traducoes_contatos.xlsx'; a.click()
      URL.revokeObjectURL(url)
    } catch {
      alert('Erro ao exportar.')
    }
  }

  return (
    <div>
      <section className="pt-24 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold text-base tracking-widest uppercase">Fale Conosco</span>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
              Tradução, Interpretação Simultânea{' '}
              <span className="text-amber-500 italic">e Serviços</span>
            </h1>
            <p className="text-gray-500 mt-4 text-lg">Solicite um orçamento sem compromisso</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <div>
              <p className="text-gray-500 leading-relaxed mb-8">
                Trabalhamos com serviços de tradução simultânea remota e presencial, tradução consecutiva, tradução e legendagem de vídeos, tradução de textos técnicos, científicos e acadêmicos, equipamento digital para tradução simultânea, palestras silenciosas, visitas guiadas, audiodescrição e demais serviços especializados.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { icon: Mail,   label: 'Email',    value: 'contato@novatraducoes.com',    href: 'mailto:contato@novatraducoes.com' },
                  { icon: Phone,  label: 'WhatsApp', value: 'WhatsApp +55 (71) 98875-6300', href: 'https://wa.me/5571988756300' },
                  { icon: MapPin, label: 'Endereço', value: 'Av. Tancredo Neves, 274-B, Sala 734, Salvador, Bahia, Brasil',
                    href: 'https://www.google.com/maps?daddr=Av.+Tancredo+Neves,+274-B,+Sala+734,+Salvador,+Bahia,+Brasil' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-colors">
                      <Icon className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{label}</div>
                      <div className="text-gray-700 font-medium text-sm mt-0.5">{value}</div>
                    </div>
                  </a>
                ))}
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-56">
                <iframe src="https://maps.google.com/maps?q=Av.+Tancredo+Neves,+274-B,+Sala+734,+Salvador,+Bahia,+Brasil&output=embed"
                  width="100%" height="100%" style={{ border: 0 }} loading="lazy" title="Localização NOVA traduções" />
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
                      { name: 'nome',     label: 'Nome*',     type: 'text',  placeholder: 'Seu nome completo' },
                      { name: 'telefone', label: 'WhatsApp*', type: 'tel',   placeholder: '+55 (71) 99999-9999' },
                      { name: 'email',    label: 'Email*',    type: 'email', placeholder: 'seu@email.com' },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">{f.label}</label>
                        <input type={f.type} name={f.name} value={(form as any)[f.name]} onChange={handleChange}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-sm text-gray-700 placeholder-gray-300" />
                      </div>
                    ))}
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
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button onClick={exportExcel}
                  className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-amber-600 text-sm font-medium transition-colors py-2">
                  <Download className="w-4 h-4" />Exportar respostas (.xlsx)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}