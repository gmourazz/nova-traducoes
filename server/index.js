require('dotenv').config()
const express = require('express')
const cors    = require('cors')
const axios   = require('axios')
const path    = require('path')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5174' }))
app.use(express.json())

// ── Pega token OAuth2 via client_credentials ──────────────
async function getAccessToken() {
  const url = `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/oauth2/v2.0/token`
  const params = new URLSearchParams({
    grant_type:    'client_credentials',
    client_id:     process.env.AZURE_CLIENT_ID,
    client_secret: process.env.AZURE_CLIENT_SECRET,
    scope:         'https://graph.microsoft.com/.default',
  })
  const res = await axios.post(url, params.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  return res.data.access_token
}

// ── Garante que a aba "Contatos" existe com cabeçalho ─────
async function ensureSheet(token) {
  const base    = `https://graph.microsoft.com/v1.0/users/${process.env.ONEDRIVE_USER_ID}`
  const fileUrl = `${base}/drive/items/${process.env.EXCEL_FILE_ID}`
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  // Verifica se a worksheet "Contatos" existe
  try {
    await axios.get(`${fileUrl}/workbook/worksheets/Contatos`, { headers })
  } catch {
    // Cria a aba se não existir
    await axios.post(`${fileUrl}/workbook/worksheets`, { name: 'Contatos' }, { headers })
  }

  // Verifica se já tem cabeçalho na linha 1
  const rangeRes = await axios.get(
    `${fileUrl}/workbook/worksheets/Contatos/range(address='A1:G1')`, { headers }
  )
  const vals = rangeRes.data.values?.[0] || []
  if (!vals[0] || vals[0] !== 'ID') {
    await axios.patch(
      `${fileUrl}/workbook/worksheets/Contatos/range(address='A1:G1')`,
      { values: [['ID', 'Data', 'Hora', 'Nome', 'Email', 'Telefone', 'Mensagem']] },
      { headers }
    )
  }
}

// ── Encontra próxima linha vazia ──────────────────────────
async function getNextRow(token) {
  const base    = `https://graph.microsoft.com/v1.0/users/${process.env.ONEDRIVE_USER_ID}`
  const fileUrl = `${base}/drive/items/${process.env.EXCEL_FILE_ID}`
  const headers = { Authorization: `Bearer ${token}` }

  const res = await axios.get(
    `${fileUrl}/workbook/worksheets/Contatos/usedRange`, { headers }
  )
  const rowCount = res.data.rowCount || 1
  return rowCount + 1  // próxima linha após os dados existentes
}

// ── POST /api/contato ─────────────────────────────────────
app.post('/api/contato', async (req, res) => {
  const { nome, email, telefone, mensagem } = req.body
  if (!nome || !email || !telefone || !mensagem)
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' })

  try {
    const token   = await getAccessToken()
    await ensureSheet(token)
    const nextRow = await getNextRow(token)

    const base    = `https://graph.microsoft.com/v1.0/users/${process.env.ONEDRIVE_USER_ID}`
    const fileUrl = `${base}/drive/items/${process.env.EXCEL_FILE_ID}`
    const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

    const now  = new Date()
    const id   = Date.now()
    const data = now.toLocaleDateString('pt-BR')
    const hora = now.toLocaleTimeString('pt-BR')
    const addr = `A${nextRow}:G${nextRow}`

    await axios.patch(
      `${fileUrl}/workbook/worksheets/Contatos/range(address='${addr}')`,
      { values: [[id, data, hora, nome, email, telefone, mensagem]] },
      { headers }
    )

    res.json({ success: true })
  } catch (err) {
    console.error('Erro Microsoft Graph:', err.response?.data || err.message)
    res.status(500).json({ error: 'Erro ao salvar. Verifique as credenciais.' })
  }
})

// ── Serve React build em produção ─────────────────────────
app.use(express.static(path.join(__dirname, '../dist')))
app.get('*', (_, res) => res.sendFile(path.join(__dirname, '../dist/index.html')))

app.listen(PORT, () => console.log(`✅ Servidor em http://localhost:${PORT}`))