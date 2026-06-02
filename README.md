# NOVA Traduções — Guia de Uso

Site institucional da NOVA Traduções, desenvolvido em **React + TypeScript** (frontend) e **Node.js + Express** (backend), com envio de formulário de contato via **Resend**.

---

## Estrutura do Projeto

```
nova-traducoes/
├── frontend/          ← Aplicação React (interface do site)
│   ├── src/
│   │   ├── pages/     ← Páginas: Home, Sobre, Serviços, Clientes, Contato...
│   │   └── components/← Navbar, Hero, Footer, etc.
│   └── dist/          ← Build gerado (o que vai pro ar)
├── backend/           ← Servidor Node.js (API de contato)
│   └── index.js
├── .env               ← Variáveis de ambiente (NÃO compartilhar)
└── .env.example       ← Modelo das variáveis necessárias
```

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado na sua máquina:

- [Node.js](https://nodejs.org/) versão **18 ou superior**
- **npm** (já vem junto com o Node.js)

Para verificar se está instalado, abra o terminal e rode:

```bash
node -v
npm -v
```

---

## 1. Configurar as Variáveis de Ambiente

Na raiz do projeto, crie um arquivo chamado `.env` com o seguinte conteúdo:

```env
# Chave de API do Resend (serviço de envio de e-mail)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx

# E-mail que vai RECEBER as mensagens do formulário de contato
CONTACT_EMAIL=seu-email@exemplo.com

# URL do frontend (em desenvolvimento: http://localhost:5174)
FRONTEND_URL=http://localhost:5174

# Porta do servidor backend (padrão: 3001)
PORT=3001
```

> **Onde obter a RESEND_API_KEY?**
> Acesse [resend.com](https://resend.com), crie uma conta gratuita e gere uma API Key no painel.

---

## 2. Instalar as Dependências

É necessário instalar as dependências em **dois lugares**: frontend e backend.

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

---

## 3. Rodar em Desenvolvimento (modo local)

Abra **dois terminais** separados.

**Terminal 1 — Backend:**

```bash
cd backend
npm run dev
```

Saída esperada:
```
✅ Servidor em http://localhost:3001
```

**Terminal 2 — Frontend:**

```bash
cd frontend
npm run dev
```

Saída esperada:
```
  VITE v5.x.x  ready in ...ms
  ➜  Local:   http://localhost:5174/
```

Acesse o site em: **http://localhost:5174**

---

## 4. Gerar o Build para Produção

Quando quiser publicar o site, gere o build otimizado do frontend:

```bash
cd frontend
npm run build
```

Os arquivos prontos para o ar ficam em `frontend/dist/`.

---

## 5. Rodar em Produção (servidor)

Com o build gerado, inicie apenas o backend — ele já serve o frontend automaticamente:

```bash
cd backend
NODE_ENV=production npm start
```

O site completo ficará disponível em **http://localhost:3001** (ou na porta configurada no `.env`).

---

## Comandos Resumidos

| O que fazer | Onde rodar | Comando |
|---|---|---|
| Instalar dependências do backend | `cd backend` | `npm install` |
| Instalar dependências do frontend | `cd frontend` | `npm install` |
| Iniciar backend (dev) | `cd backend` | `npm run dev` |
| Iniciar frontend (dev) | `cd frontend` | `npm run dev` |
| Gerar build para produção | `cd frontend` | `npm run build` |
| Iniciar em produção | `cd backend` | `npm start` |

---

## Funcionalidades

- Páginas: Home, Sobre, Serviços, Clientes, Mais e Contato
- Formulário de contato com envio de e-mail automático
- Design responsivo (mobile e desktop)
- Animações com Framer Motion
- SEO configurado com meta tags

---

## Problemas Comuns

**"Cannot find module" ao iniciar o servidor**
Execute `npm install` dentro da pasta `backend/`.

**Formulário de contato não envia e-mail**
Verifique se `RESEND_API_KEY` e `CONTACT_EMAIL` estão corretos no arquivo `.env`.

**Porta já em uso**
Mude o valor de `PORT` no `.env` para outra porta (ex: `3002`).

**Frontend não conecta com o backend**
Confirme que `FRONTEND_URL` no `.env` bate com a URL onde o frontend está rodando (ex: `http://localhost:5174`).
