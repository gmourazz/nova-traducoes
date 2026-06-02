# 🚀 Deploy — novatraducoes.com (VPS)

## Estrutura final no servidor
```
/var/www/nova-traducoes/
├── dist/          ← build do React (frontend)
├── server/        ← Node.js backend
├── .env           ← variáveis de ambiente
└── ecosystem.config.js ← PM2 (mantém o Node rodando)
```
Nginx recebe tudo na porta 80/443 e roteia:
- `novatraducoes.com/*`        → arquivos do `dist/`
- `novatraducoes.com/api/*`    → Node.js na porta 3001

---

## Passo 1 — Acessar o VPS

```bash
ssh root@IP_DO_SEU_VPS
```

---

## Passo 2 — Instalar dependências no VPS

```bash
# Atualiza o sistema
apt update && apt upgrade -y

# Instala Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Instala Nginx
apt install -y nginx

# Instala PM2 (mantém o Node rodando em background)
npm install -g pm2

# Instala Certbot (SSL grátis via Let's Encrypt)
apt install -y certbot python3-certbot-nginx
```

---

## Passo 3 — Subir os arquivos pro VPS

No seu computador (onde está o projeto), rode:

```bash
# Build do frontend
npm run build

# Envia tudo pro VPS (substitua IP_DO_VPS)
scp -r dist/ root@IP_DO_VPS:/var/www/nova-traducoes/
scp -r server/ root@IP_DO_VPS:/var/www/nova-traducoes/
scp .env root@IP_DO_VPS:/var/www/nova-traducoes/
scp ecosystem.config.js root@IP_DO_VPS:/var/www/nova-traducoes/
```

Ou use Git:
```bash
# No VPS
mkdir -p /var/www/nova-traducoes
cd /var/www/nova-traducoes
git clone https://github.com/seu-usuario/nova-traducoes.git .
npm run build
```

---

## Passo 4 — Instalar dependências do servidor

```bash
cd /var/www/nova-traducoes/server
npm install
```

---

## Passo 5 — Configurar o .env no VPS

```bash
nano /var/www/nova-traducoes/.env
```
Cole o conteúdo do seu .env local com as credenciais reais:
```env
AZURE_TENANT_ID=...
AZURE_CLIENT_ID=...
AZURE_CLIENT_SECRET=...
ONEDRIVE_USER_ID=...
EXCEL_FILE_ID=...
FRONTEND_URL=https://novatraducoes.com
PORT=3001
```

---

## Passo 6 — Iniciar o servidor com PM2

```bash
cd /var/www/nova-traducoes
pm2 start ecosystem.config.js
pm2 save
pm2 startup  # faz o Node reiniciar automaticamente se o VPS reiniciar
```

Verificar se está rodando:
```bash
pm2 status
pm2 logs nova-traducoes
```

---

## Passo 7 — Configurar o Nginx

```bash
nano /etc/nginx/sites-available/novatraducoes.com
```

Cole o conteúdo do arquivo `nginx.conf` deste projeto.

```bash
# Ativa o site
ln -s /etc/nginx/sites-available/novatraducoes.com /etc/nginx/sites-enabled/
nginx -t          # testa se está correto
systemctl reload nginx
```

---

## Passo 8 — SSL grátis (HTTPS)

```bash
certbot --nginx -d novatraducoes.com -d www.novatraducoes.com
```
Siga as instruções — ele configura o HTTPS automaticamente e renova sozinho.

---

## Passo 9 — Apontar o domínio

No painel do seu registrador de domínio (Registro.br, GoDaddy etc), crie os registros DNS:

| Tipo | Nome | Valor |
|------|------|-------|
| A    | @    | IP_DO_SEU_VPS |
| A    | www  | IP_DO_SEU_VPS |

Aguarde até 24h para propagar (geralmente menos de 1h).

---

## Atualizar o site no futuro

```bash
# No seu computador
npm run build
scp -r dist/ root@IP_DO_VPS:/var/www/nova-traducoes/

# Se mudou o servidor
scp -r server/ root@IP_DO_VPS:/var/www/nova-traducoes/
ssh root@IP_DO_VPS "cd /var/www/nova-traducoes/server && npm install && pm2 restart nova-traducoes"
```