# Configuração da API Remota

Este guia explica como conectar o frontend ao backend remoto em `https://sp-api.tgoo.eu`.

## 📋 Resumo

O projeto já está configurado para usar variáveis de ambiente. Basta definir a URL da API nos arquivos `.env` apropriados.

## 🎯 Frontend

### Arquivos Criados

1. **`.env`** - Configuração padrão (produção)
   ```env
   VITE_API_URL=https://sp-api.tgoo.eu/api
   ```

2. **`.env.local`** - Configuração local (desenvolvimento)
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

3. **`.env.example`** - Template para outros desenvolvedores
   ```env
   VITE_API_URL=
   ```

### Como Funciona

O Vite carrega os arquivos `.env` na seguinte ordem de prioridade:
1. `.env.local` (maior prioridade, não é comitado no git)
2. `.env` (comitado no git)

**Para desenvolvimento local:**
- Use `.env.local` com `http://localhost:3000/api`
- Este arquivo já está no `.gitignore` (padrão `*.local`)

**Para produção:**
- Use `.env` com `https://sp-api.tgoo.eu/api`
- Ou defina a variável de ambiente `VITE_API_URL` no seu servidor/CI

### Código de Configuração

O arquivo `frontend/src/services/api.ts` já está configurado:

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## 🔧 Backend

### Configuração CORS

O backend precisa permitir requisições do domínio do frontend. Adicione no arquivo `.env` do backend:

```env
# CORS - Origens permitidas (separadas por vírgula)
CORS_ORIGIN=https://seu-dominio-frontend.com,http://localhost:5173
```

**Exemplo para produção:**
```env
NODE_ENV=production
CORS_ORIGIN=https://saldopositivo.com,https://www.saldopositivo.com
```

**Exemplo para desenvolvimento:**
```env
NODE_ENV=development
# Em desenvolvimento, qualquer origem é permitida automaticamente
```

### Como o CORS Funciona

O arquivo `backend/src/server.ts` já tem a lógica implementada:

```typescript
const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    // Permitir requisições sem origin (mobile apps, curl)
    if (!origin) return callback(null, true);

    // Em desenvolvimento, permitir qualquer origem
    if (process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }

    // Em produção, verificar lista de origens permitidas
    const allowedOrigins = process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(',').map(o => o.trim())
      : [];

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origin ${origin} not allowed by CORS`));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};
```

## 🚀 Deploy

### Frontend

1. **Build de produção:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Configurar variável de ambiente:**
   - Certifique-se de que `.env` tem a URL correta
   - Ou defina `VITE_API_URL` no seu serviço de hospedagem

3. **Deploy:**
   - O diretório `dist/` contém os arquivos estáticos
   - Faça upload para seu servidor/CDN

### Backend

1. **No servidor remoto (https://sp-api.tgoo.eu):**

   ```bash
   cd backend

   # Editar .env com as configurações de produção
   nano .env
   ```

2. **Configurações importantes no `.env` do servidor:**
   ```env
   PORT=3000
   NODE_ENV=production

   # Database
   DB_HOST=seu-host-mysql
   DB_PORT=3306
   DB_USER=seu-usuario
   DB_PASSWORD=sua-senha-segura
   DB_NAME=plano_despesas

   # JWT
   JWT_SECRET=uma-chave-muito-segura-e-aleatoria-aqui
   JWT_EXPIRES_IN=7d

   # CORS
   CORS_ORIGIN=https://seu-dominio-frontend.com
   ```

3. **Instalar dependências e iniciar:**
   ```bash
   npm install --production
   npm run build
   npm start
   ```

4. **Usar PM2 para manter o servidor rodando:**
   ```bash
   npm install -g pm2
   pm2 start dist/server.js --name saldopositivo-api
   pm2 save
   pm2 startup
   ```

## 🧪 Testar a Conexão

### 1. Testar o Backend

```bash
# Health check
curl https://sp-api.tgoo.eu/health

# Deve retornar:
# {"status":"ok","timestamp":"..."}
```

### 2. Testar do Frontend

```bash
cd frontend
npm run dev
```

Abra o navegador em `http://localhost:5173` e:
1. Abra o DevTools (F12)
2. Vá para a aba Network
3. Tente fazer login ou qualquer ação que chame a API
4. Verifique se as requisições estão indo para `https://sp-api.tgoo.eu/api`

### 3. Verificar CORS

Se houver erro de CORS, você verá no console:

```
Access to XMLHttpRequest at 'https://sp-api.tgoo.eu/api/...'
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Solução:**
- Adicione `http://localhost:5173` ao `CORS_ORIGIN` do backend durante desenvolvimento
- Em produção, adicione o domínio real do frontend

## 🔒 Segurança

### Checklist de Segurança

- [ ] `JWT_SECRET` é uma string aleatória e segura
- [ ] `NODE_ENV=production` no servidor
- [ ] `CORS_ORIGIN` lista apenas domínios confiáveis
- [ ] Banco de dados usa senha forte
- [ ] HTTPS está configurado (certificado SSL válido)
- [ ] Variáveis de ambiente não estão expostas no frontend
- [ ] `.env` não está comitado no git

### Variáveis de Ambiente no Frontend

⚠️ **IMPORTANTE:** No Vite, apenas variáveis que começam com `VITE_` são expostas ao frontend.

```env
# ✅ Exposto ao frontend
VITE_API_URL=https://sp-api.tgoo.eu/api

# ❌ NÃO exposto (seguro para secrets)
API_SECRET=minha-chave-secreta
```

## 📝 Troubleshooting

### Erro: "Network Error"

**Causa:** Backend não está acessível ou URL incorreta.

**Solução:**
1. Verifique se o backend está rodando: `curl https://sp-api.tgoo.eu/health`
2. Verifique a variável `VITE_API_URL` no console: `console.log(import.meta.env.VITE_API_URL)`
3. Verifique se há firewall bloqueando a porta

### Erro: "CORS policy"

**Causa:** Backend não está permitindo requisições do frontend.

**Solução:**
1. Adicione o domínio do frontend ao `CORS_ORIGIN` do backend
2. Reinicie o backend após alterar `.env`
3. Em desenvolvimento, certifique-se de que `NODE_ENV` não está como `production`

### Erro: "401 Unauthorized"

**Causa:** Token JWT inválido ou expirado.

**Solução:**
1. Faça logout e login novamente
2. Verifique se o `JWT_SECRET` é o mesmo no backend
3. Limpe o localStorage: `localStorage.clear()`

### Frontend não está usando a URL correta

**Causa:** Arquivo `.env` não foi carregado ou build não foi refeito.

**Solução:**
1. Pare o servidor de desenvolvimento (Ctrl+C)
2. Reinicie: `npm run dev`
3. Para build de produção, reconstrua: `npm run build`
4. Limpe o cache do navegador (Ctrl+Shift+R)

## 🔄 Mudando Entre Ambientes

### Desenvolvimento Local (Backend Local)

```bash
# frontend/.env.local
VITE_API_URL=http://localhost:3000/api
```

### Desenvolvimento com Backend Remoto

```bash
# frontend/.env.local
VITE_API_URL=https://sp-api.tgoo.eu/api
```

### Produção

```bash
# frontend/.env
VITE_API_URL=https://sp-api.tgoo.eu/api
```

## 📚 Referências

- [Vite - Env Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Axios - Config](https://axios-http.com/docs/config_defaults)
- [Express CORS](https://expressjs.com/en/resources/middleware/cors.html)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)

## ✅ Checklist de Deploy

### Backend (https://sp-api.tgoo.eu)

- [ ] Código atualizado no servidor
- [ ] `.env` configurado com variáveis de produção
- [ ] `NODE_ENV=production`
- [ ] `CORS_ORIGIN` com domínio do frontend
- [ ] Banco de dados criado e acessível
- [ ] `npm install` executado
- [ ] `npm run build` executado
- [ ] Servidor rodando (PM2 ou similar)
- [ ] Health check funcionando: `curl https://sp-api.tgoo.eu/health`
- [ ] HTTPS configurado (certificado SSL)

### Frontend

- [ ] `.env` com `VITE_API_URL=https://sp-api.tgoo.eu/api`
- [ ] `npm run build` executado
- [ ] Arquivos do `dist/` enviados para servidor
- [ ] Teste de login funcionando
- [ ] DevTools sem erros de CORS
- [ ] Service Worker registrado (PWA)

---

**Última atualização:** 2026-02-07
