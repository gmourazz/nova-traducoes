# NOVA Traduções — Site Institucional

Site da [NOVA Traduções](https://novatraducoes.com), empresa especializada em tradução simultânea, consecutiva e escrita em Salvador (BA).

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS (frontend) · Node.js + Express + Resend (backend)

---

## Estrutura do projeto

```
nova-traducoes/
├── frontend/                  ← Aplicação React (SPA)
│   ├── src/
│   │   ├── pages/             ← Home, About, Services, Clients, Contact, More
│   │   ├── components/        ← Navbar, Hero, Footer, CTABanner, SEO
│   │   ├── App.tsx
│   │   └── index.css
│   ├── public/img/            ← Imagens e logos dos clientes
│   └── dist/                  ← Build de produção (gerado)
├── backend/
│   └── index.js               ← Servidor Express + envio de e-mail via Resend
├── ecosystem.config.js        ← Configuração PM2 (produção)
├── nginx.conf                 ← Configuração Nginx (produção)
└── .env                       ← Variáveis de ambiente (não versionar)
```

### Rotas

| Rota | Página |
|---|---|
| `/` | Home — hero + seção RSI |
| `/sobre-nos` | Sobre nós — pilares da empresa |
| `/servicos` | Serviços — tradução simultânea, consecutiva, escrita e especializada |
| `/clientes` | Clientes — carrossel de logos |
| `/mais` | Galeria de eventos |
| `/contato` | Formulário de contato + mapa |

---

## Pré-requisitos

- Node.js **18+**
- npm

---

## Configuração local

### 1. Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL=seu-email@exemplo.com
FRONTEND_URL=http://localhost:5174
PORT=3001
```

> A chave `RESEND_API_KEY` é obtida em [resend.com](https://resend.com) (plano gratuito disponível).

### 2. Instalar dependências

```bash
# Frontend
cd frontend && npm install

# Backend
cd backend && npm install
```

### 3. Rodar em desenvolvimento

Abra dois terminais:

```bash
# Terminal 1 — Backend (porta 3001)
cd backend && npm run dev

# Terminal 2 — Frontend (porta 5174)
cd frontend && npm run dev
```

Acesse em: **http://localhost:5174**

---

## Build e produção local

```bash
cd frontend
npm run build          # gera frontend/dist/
npm run preview        # prévia do build em http://localhost:4173
```

Em produção, o Express serve o build estático automaticamente:

```bash
cd backend
NODE_ENV=production npm start
```

O site fica disponível em **http://localhost:3001**.

---

## Deploy no VPS

### Estrutura no servidor

```
/var/www/nova-traducoes/
├── frontend/dist/         ← build do React
├── backend/               ← servidor Node.js
├── .env                   ← credenciais de produção
└── ecosystem.config.js    ← PM2
```

Nginx recebe requisições na porta 80/443 e roteia:
- `novatraducoes.com/*` → arquivos de `frontend/dist/`
- `novatraducoes.com/api/*` → Node.js na porta 3001

### Passo a passo

**1. Acessar o VPS**
```bash
ssh root@IP_DO_SEU_VPS
```

**2. Instalar dependências no servidor** *(apenas na primeira vez)*
```bash
apt update && apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs nginx certbot python3-certbot-nginx
npm install -g pm2
```

**3. Enviar arquivos**
```bash
# No seu computador — após gerar o build
cd frontend && npm run build

scp -r frontend/dist/ root@IP_DO_VPS:/var/www/nova-traducoes/frontend/
scp -r backend/       root@IP_DO_VPS:/var/www/nova-traducoes/
scp .env              root@IP_DO_VPS:/var/www/nova-traducoes/
scp ecosystem.config.js root@IP_DO_VPS:/var/www/nova-traducoes/
```

**4. Instalar dependências do backend no VPS**
```bash
cd /var/www/nova-traducoes/backend && npm install
```

**5. Configurar `.env` no VPS**
```bash
nano /var/www/nova-traducoes/.env
```

**6. Iniciar com PM2**
```bash
cd /var/www/nova-traducoes
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

**7. Configurar Nginx**
```bash
cp nginx.conf /etc/nginx/sites-available/novatraducoes.com
ln -s /etc/nginx/sites-available/novatraducoes.com /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

**8. Ativar HTTPS**
```bash
certbot --nginx -d novatraducoes.com -d www.novatraducoes.com
```

**9. Apontar DNS**

No painel do registrador de domínio:

| Tipo | Nome | Valor |
|---|---|---|
| A | @ | IP_DO_SEU_VPS |
| A | www | IP_DO_SEU_VPS |

### Atualizar o site

```bash
# No seu computador
cd frontend && npm run build
scp -r frontend/dist/ root@IP_DO_VPS:/var/www/nova-traducoes/frontend/

# Se houve mudanças no backend
scp -r backend/ root@IP_DO_VPS:/var/www/nova-traducoes/
ssh root@IP_DO_VPS "cd /var/www/nova-traducoes/backend && npm install && pm2 restart nova-traducoes"
```

### Comandos PM2 úteis

```bash
pm2 status               # lista processos
pm2 logs nova-traducoes  # ver logs em tempo real
pm2 reload nova-traducoes  # recarregar sem downtime
pm2 restart nova-traducoes # reiniciar
```

---

## API

### `POST /api/contato`

Recebe os dados do formulário e envia um e-mail via Resend.

**Body (JSON):**
```json
{
  "nome": "string",
  "email": "string",
  "telefone": "string",
  "mensagem": "string"
}
```

**Respostas:**
- `200 { success: true }` — e-mail enviado
- `400 { error: "Todos os campos são obrigatórios." }` — campo faltando
- `500 { error: "Erro ao enviar. Tente novamente." }` — falha no Resend

---

## Solução de problemas

**"Cannot find module" ao iniciar o backend**
```bash
cd backend && npm install
```

**Formulário não envia e-mail**
Verifique `RESEND_API_KEY` e `CONTACT_EMAIL` no `.env`.

**Porta já em uso**
Altere `PORT` no `.env` (ex: `3002`).

**Frontend não conecta com o backend**
Confirme que `FRONTEND_URL` no `.env` corresponde à URL do frontend (ex: `http://localhost:5174`).
