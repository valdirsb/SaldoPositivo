# Guia Rápido de Início 🚀

Este guia te ajuda a colocar o projeto rodando em poucos minutos.

## Passo a Passo

### 1. Banco de Dados (2 minutos)

#### Se usar MySQL no Docker:

```bash
# Descobrir nome do container
docker ps

# Criar banco de dados (substitua <nome-do-container> pelo nome real)
docker exec -it <nome-do-container> mysql -u root -p
```

```sql
CREATE DATABASE plano_despesas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit
```

```bash
# Executar migrations
docker exec -i <nome-do-container> mysql -u root -p plano_despesas < database/migrations/001_create_users.sql
docker exec -i <nome-do-container> mysql -u root -p plano_despesas < database/migrations/002_create_categories.sql
docker exec -i <nome-do-container> mysql -u root -p plano_despesas < database/migrations/003_create_transactions.sql
docker exec -i <nome-do-container> mysql -u root -p plano_despesas < database/migrations/004_create_recurring_templates.sql
```

#### Se usar MySQL local:

```bash
# Criar banco e tabelas
mysql -u root -p < database/setup.sql

# Ou manualmente:
mysql -u root -p
```

```sql
CREATE DATABASE plano_despesas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit
```

```bash
mysql -u root -p plano_despesas < database/migrations/001_create_users.sql
mysql -u root -p plano_despesas < database/migrations/002_create_categories.sql
mysql -u root -p plano_despesas < database/migrations/003_create_transactions.sql
mysql -u root -p plano_despesas < database/migrations/004_create_recurring_templates.sql
```

### 2. Backend (2 minutos)

```bash
cd backend

# Instalar dependências
npm install

# Criar .env
cat > .env << EOF
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=plano_despesas

JWT_SECRET=$(openssl rand -base64 32)
JWT_EXPIRES_IN=7d
EOF

# Iniciar servidor
npm run dev
```

✅ Backend rodando em `http://localhost:3000`

### 3. Frontend (1 minuto)

```bash
# Em outro terminal
cd frontend

# Instalar dependências
npm install

# Iniciar aplicação
npm run dev
```

✅ Frontend rodando em `http://localhost:5173`

## Pronto! 🎉

Acesse `http://localhost:5173` e:

1. Clique em "Cadastre-se"
2. Crie sua conta
3. Comece a usar!

## Comandos Úteis

### Verificar se está tudo rodando

```bash
# Testar backend
curl http://localhost:3000/health

# Testar banco (Docker)
docker exec -it <nome-do-container> mysql -u root -p plano_despesas -e "SHOW TABLES;"

# Testar banco (local)
mysql -u root -p plano_despesas -e "SHOW TABLES;"
```

### Reiniciar tudo

```bash
# Parar tudo (Ctrl+C em cada terminal)

# Backend
cd backend && npm run dev

# Frontend
cd frontend && npm run dev
```

### Resetar banco de dados (CUIDADO!)

```bash
mysql -u root -p -e "DROP DATABASE plano_despesas;"
mysql -u root -p < database/setup.sql
```

## Problemas Comuns

### "Error: connect ECONNREFUSED"

O MySQL não está rodando ou o host está incorreto:

**MySQL via Docker:**
```bash
# Verificar se container está rodando
docker ps | grep mysql

# Se não estiver rodando
docker start <nome-do-container>

# Verificar se a porta está exposta
docker port <nome-do-container>

# No .env, use DB_HOST=localhost se o backend roda localmente
```

**MySQL local:**
```bash
# Linux
sudo systemctl start mysql

# macOS
brew services start mysql
```

### "Port 3000 already in use"

```bash
# Matar processo na porta 3000
lsof -ti:3000 | xargs kill -9

# Ou mudar a porta no .env
PORT=3001
```

### "Cannot find module"

```bash
# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

## Primeiros Passos na Aplicação

1. **Criar conta** → Categorias padrão serão criadas
2. **Adicionar transação** → Dashboard / Nova Transação
3. **Ver dashboard** → Gráficos e resumo mensal
4. **Criar recorrente** → Para despesas fixas mensais

## Recursos

- **Dashboard**: `/` - Visão geral mensal
- **Transações**: `/transactions` - Lista e gerenciamento
- **Recorrentes**: `/recurring` - Transações fixas

## Tecnologias

- **Frontend**: Vue 3 + TypeScript + Tailwind + Vite
- **Backend**: Node.js + Express + TypeScript
- **Banco**: MySQL

## Próximos Passos

Explore o [README.md](README.md) completo para mais detalhes sobre:
- Estrutura do projeto
- API endpoints
- Deploy
- Troubleshooting avançado

---

**Dica**: Use o Cursor AI para entender melhor o código! 😉
