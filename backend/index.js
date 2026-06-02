require('dotenv').config({ path: require('path').join(__dirname, '../.env') })
const express = require('express')
const cors    = require('cors')
const { Resend } = require('resend')
const path    = require('path')

const app    = express()
const PORT   = process.env.PORT || 3001
const resend = new Resend(process.env.RESEND_API_KEY)

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5174' }))
app.use(express.json())

// ── POST /api/contato ─────────────────────────────────────
app.post('/api/contato', async (req, res) => {
  const { nome, email, telefone, mensagem } = req.body
  if (!nome || !email || !telefone || !mensagem)
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' })

  try {
    await resend.emails.send({
      from: 'NOVA traduções <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL,
      subject: `Novo contato: ${nome}`,
      html: `
        <h2 style="color:#b45309">Novo contato pelo site</h2>
        <table style="border-collapse:collapse;width:100%;font-family:sans-serif">
          <tr><td style="padding:10px;border:1px solid #ddd;background:#fafafa"><b>Nome</b></td><td style="padding:10px;border:1px solid #ddd">${nome}</td></tr>
          <tr><td style="padding:10px;border:1px solid #ddd;background:#fafafa"><b>Email</b></td><td style="padding:10px;border:1px solid #ddd">${email}</td></tr>
          <tr><td style="padding:10px;border:1px solid #ddd;background:#fafafa"><b>Telefone</b></td><td style="padding:10px;border:1px solid #ddd">${telefone}</td></tr>
          <tr><td style="padding:10px;border:1px solid #ddd;background:#fafafa"><b>Mensagem</b></td><td style="padding:10px;border:1px solid #ddd">${mensagem}</td></tr>
        </table>
      `,
    })

    res.json({ success: true })
  } catch (err) {
    console.error('Erro Resend:', err.message)
    res.status(500).json({ error: 'Erro ao enviar. Tente novamente.' })
  }
})

// ── Serve React build em produção ─────────────────────────
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')))
  app.get('*', (_, res) => res.sendFile(path.join(__dirname, '../frontend/dist/index.html')))
}

app.listen(PORT, () => console.log(`✅ Servidor em http://localhost:${PORT}`))
