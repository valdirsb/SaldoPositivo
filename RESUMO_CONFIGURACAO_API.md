# ✅ Configuração da API Remota - Resumo Rápido

## 🎯 Situação Atual

Seu projeto **já está configurado** para usar a API remota em `https://sp-api.tgoo.eu`!

## 📁 Arquivos Configurados

### Frontend

```
frontend/
├── .env                    → Produção: https://sp-api.tgoo.eu/api
├── .env.local              → Desenvolvimento: http://localhost:3000/api
├── .env.development        → Desenvolvimento: http://localhost:3000/api
├── .env.production         → Produção: https://sp-api.tgoo.eu/api
└── .env.example            → Template
```

### Backend

O arquivo `.env` do backend foi atualizado com a variável `CORS_ORIGIN` para permitir requisições do frontend.

## 🚀 Como Usar

### Desenvolvimento Local (Backend Local)

```bash
cd frontend
npm run dev
# Usa automaticamente .env.local ou .env.development
# URL da API: http://localhost:3000/api
```

### Desenvolvimento com Backend Remoto

Edite o arquivo `frontend/.env.local`:

```env
VITE_API_URL=https://sp-api.tgoo.eu/api
```

Depois:

```bash
cd frontend
npm run dev
```

### Build de Produção

```bash
cd frontend
npm run build
# Usa automaticamente .env.production
# URL da API: https://sp-api.tgoo.eu/api
```

## ⚙️ Configuração do Backend

No servidor `https://sp-api.tgoo.eu`, edite o arquivo `.env`:

```env
PORT=3000
NODE_ENV=production

# Database
DB_HOST=seu-host-mysql
DB_PORT=3306
DB_USER=seu-usuario
DB_PASSWORD=sua-senha
DB_NAME=plano_despesas

# JWT
JWT_SECRET=sua-chave-secreta-segura
JWT_EXPIRES_IN=7d

# CORS - Adicione o domínio do seu frontend
CORS_ORIGIN=https://seu-dominio-frontend.com,http://localhost:5173
```

**Importante:** Adicione o domínio do frontend ao `CORS_ORIGIN` para permitir requisições.

## 🧪 Testar

### 1. Verificar se o backend está online

```bash
curl https://sp-api.tgoo.eu/health
# Deve retornar: {"status":"ok","timestamp":"..."}
```

### 2. Testar do frontend

```bash
cd frontend
npm run dev
```

Abra `http://localhost:5173` e:
- Abra o DevTools (F12) → Network
- Tente fazer login
- Verifique se as requisições vão para `https://sp-api.tgoo.eu/api`

## 🔧 Troubleshooting

### Erro de CORS

Se aparecer erro de CORS no console do navegador:

1. **Adicione o domínio do frontend ao backend:**

   No servidor, edite `.env`:
   ```env
   CORS_ORIGIN=http://localhost:5173,https://seu-dominio.com
   ```

2. **Reinicie o backend:**
   ```bash
   pm2 restart saldopositivo-api
   # ou
   npm start
   ```

### Frontend não conecta

1. **Verifique a variável de ambiente:**

   No console do navegador (F12):
   ```javascript
   console.log(import.meta.env.VITE_API_URL)
   // Deve mostrar: https://sp-api.tgoo.eu/api
   ```

2. **Se estiver errado, reinicie o servidor:**
   ```bash
   # Pare (Ctrl+C) e reinicie
   npm run dev
   ```

### Erro 401 (Unauthorized)

Faça logout e login novamente, ou limpe o localStorage:

```javascript
// No console do navegador (F12)
localStorage.clear()
location.reload()
```

## 📚 Documentação Completa

Para mais detalhes, consulte: `CONFIGURACAO_API_REMOTA.md`

---

**Última atualização:** 2026-02-07
