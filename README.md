# SaldoPositivo ➕💰

Sistema web completo para controle financeiro pessoal, permitindo gerenciar receitas, despesas, categorias e transações recorrentes com visualizações mensais e gráficos.

## 🎨 Identidade Visual

O **SaldoPositivo** possui uma identidade visual moderna e profissional:

- 🎯 **5 variações de logo** em formato SVG (vetorial, escalável)
- 🎨 **Paleta de cores** azul/índigo + verde (confiança + crescimento)
- 📱 **Otimizado para PWA** com favicon personalizado
- 🖼️ **Preview interativo** dos logos disponível

Para visualizar todos os logos, inicie o frontend e acesse:
👉 `http://localhost:5173/logos-preview.html`

Documentação completa: [LOGO_GUIDE.md](LOGO_GUIDE.md)

## 🚀 Tecnologias

### Frontend
- **Vue 3** com Composition API
- **TypeScript** para tipagem forte
- **Vite** como bundler
- **Tailwind CSS** para estilização
- **Pinia** para gerenciamento de estado
- **Vue Router** para navegação
- **Chart.js** para gráficos
- **Axios** para requisições HTTP

### Backend
- **Node.js** + **TypeScript**
- **Express.js** como framework
- **MySQL** como banco de dados
- **JWT** para autenticação
- **Bcrypt** para hash de senhas

## ✨ Funcionalidades

- ✅ **Autenticação**: Sistema completo de registro e login
- ✅ **Transações**: CRUD completo de receitas e despesas
- ✅ **Categorias**: Gerenciamento de categorias personalizadas
- ✅ **Dashboard**: Visualização mensal com gráficos
- ✅ **Recorrentes**: Transações fixas mensais/semanais/anuais
- ✅ **Filtros**: Visualização por período
- ✅ **Resumos**: Totais de receitas, despesas e saldo
- ✅ **Gráficos**: Visualização por categoria
- ✅ **Interface Mobile**: Tab Bar nativo, FAB e otimizações touch
- ✅ **PWA**: Instalável, funciona offline e atualização automática

## 📱 Interface Mobile

A aplicação foi otimizada para oferecer uma experiência **mobile nativa**:

- **Tab Bar Inferior**: Navegação rápida entre Dashboard, Transações e Fixas
- **Floating Action Button (FAB)**: Acesso rápido a ações principais
- **Header Simplificado**: Layout otimizado para telas pequenas
- **Gestos Touch**: Animações e feedback visual
- **Safe Area**: Suporte a dispositivos com notch (iPhone X+)
- **PWA Ready**: Meta tags para adicionar à tela inicial

Para mais detalhes, veja:
- 📖 [Guia Completo Mobile UI](MOBILE_UI_GUIDE.md)
- 📝 [Resumo da Implementação](MOBILE_IMPLEMENTATION_SUMMARY.md)

## 📱 PWA (Progressive Web App)

A aplicação é uma **PWA completa** com:

- **Instalável**: Adicione à tela inicial como um app nativo
- **Offline First**: Funciona sem conexão com internet
- **Atualizações automáticas**: Sempre na última versão
- **Cache inteligente**: Assets e APIs cacheados para performance
- **Notificações**: Sistema de notificações para instalação e atualizações
- **Multiplataforma**: Android, iOS, Windows, Mac, Linux

Para mais detalhes, veja:
- 📱 [Guia Completo PWA](PWA_GUIDE.md)

## 💻 Interface Desktop

O header desktop foi redesenhado com visual moderno e profissional:

- **Gradiente Elegante**: Design premium com degradê azul/índigo
- **Breadcrumb Visual**: Navegação hierárquica com ícones
- **Navegação Rápida**: Acesso direto a todas as seções
- **Avatar Personalizado**: Iniciais do usuário com dropdown
- **Menu Contextual**: Informações do usuário e logout
- **Sticky Header**: Fixo durante scroll para fácil acesso

Para mais detalhes, veja:
- 💻 [Melhorias do Header Desktop](DESKTOP_HEADER_IMPROVEMENTS.md)

## 📋 Pré-requisitos

- Node.js 18+
- MySQL 8+ (local ou via Docker)
- npm ou yarn

**Nota**: Se você usa MySQL via Docker, consulte [DOCKER.md](DOCKER.md) para instruções específicas.

## 🔧 Instalação

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd saldopositivo
```

### 2. Configurar o banco de dados

#### Opção A: MySQL via Docker (Recomendado)

```bash
# Se já tem MySQL rodando no Docker na porta 3306, use:
docker exec -i <nome-do-container> mysql -u root -p < database/setup.sql

# Ou copie e execute manualmente:
docker exec -it <nome-do-container> mysql -u root -p
```

```sql
CREATE DATABASE saldopositivo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit
```

```bash
# Executar migrations
docker exec -i <nome-do-container> mysql -u root -p saldopositivo < database/migrations/001_create_users.sql
docker exec -i <nome-do-container> mysql -u root -p saldopositivo < database/migrations/002_create_categories.sql
docker exec -i <nome-do-container> mysql -u root -p saldopositivo < database/migrations/003_create_transactions.sql
docker exec -i <nome-do-container> mysql -u root -p saldopositivo < database/migrations/004_create_recurring_templates.sql
```

**Dica**: Para descobrir o nome do container: `docker ps`

#### Opção B: MySQL local

```bash
# Criar banco de dados e executar migrations
mysql -u root -p < database/setup.sql

# Ou manualmente
mysql -u root -p
```

```sql
CREATE DATABASE saldopositivo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE saldopositivo;
SOURCE database/migrations/001_create_users.sql;
SOURCE database/migrations/002_create_categories.sql;
SOURCE database/migrations/003_create_transactions.sql;
SOURCE database/migrations/004_create_recurring_templates.sql;
```

### 3. Configurar Backend

```bash
cd backend

# Instalar dependências
npm install

# Criar arquivo .env
cp .env.example .env

# Editar .env com suas configurações
nano .env
```

Arquivo `.env`:

```env
PORT=3000
NODE_ENV=development

# MySQL via Docker
DB_HOST=localhost
# Se o backend também estiver em Docker, use o nome do container ou IP do container MySQL
# DB_HOST=mysql  (se estiverem na mesma rede Docker)
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=saldopositivo

JWT_SECRET=sua_chave_secreta_aqui_mude_em_producao
JWT_EXPIRES_IN=7d
```

**Nota**: Se o backend também rodar em Docker, ajuste `DB_HOST` para o nome do serviço MySQL no docker-compose ou o IP do container.

### 4. Configurar Frontend

```bash
cd ../frontend

# Instalar dependências
npm install
```

### 5. Executar o projeto

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Acesse: `http://localhost:5173`

## 📚 Estrutura do Projeto

```
saldopositivo/
├── backend/
│   ├── src/
│   │   ├── config/          # Configurações (DB, JWT)
│   │   ├── controllers/     # Controllers REST
│   │   ├── middlewares/     # Middlewares (auth, errors)
│   │   ├── models/          # Interfaces TypeScript
│   │   ├── repositories/    # Camada de dados
│   │   ├── routes/          # Rotas da API
│   │   ├── services/        # Lógica de negócio
│   │   ├── utils/           # Utilitários
│   │   └── server.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/          # Arquivos estáticos
│   │   ├── components/
│   │   │   ├── ui/          # Componentes base
│   │   │   └── features/    # Componentes específicos
│   │   ├── composables/     # Composition functions
│   │   ├── router/          # Configuração rotas
│   │   ├── services/        # API clients
│   │   ├── stores/          # Pinia stores
│   │   ├── types/           # Tipos TypeScript
│   │   ├── views/           # Páginas
│   │   ├── App.vue
│   │   └── main.ts
│   ├── package.json
│   └── vite.config.ts
│
├── database/
│   ├── migrations/          # Scripts SQL
│   ├── seeds/               # Dados iniciais
│   └── setup.sql            # Setup completo
│
└── README.md
```

## 🔌 API Endpoints

### Autenticação

- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Fazer login
- `GET /api/auth/me` - Dados do usuário (requer token)

### Transações

- `GET /api/transactions` - Listar transações
- `GET /api/transactions/:id` - Buscar por ID
- `POST /api/transactions` - Criar transação
- `PUT /api/transactions/:id` - Atualizar
- `DELETE /api/transactions/:id` - Excluir
- `GET /api/transactions/summary` - Resumo mensal

### Categorias

- `GET /api/categories` - Listar categorias
- `GET /api/categories/:id` - Buscar por ID
- `POST /api/categories` - Criar categoria
- `PUT /api/categories/:id` - Atualizar
- `DELETE /api/categories/:id` - Excluir

### Recorrentes

- `GET /api/recurring` - Listar templates
- `GET /api/recurring/:id` - Buscar por ID
- `POST /api/recurring` - Criar template
- `PUT /api/recurring/:id` - Atualizar
- `DELETE /api/recurring/:id` - Excluir
- `POST /api/recurring/:id/generate` - Gerar transação

## 🎯 Como Usar

### 1. Criar Conta

- Acesse a aplicação
- Clique em "Cadastre-se"
- Preencha nome, email e senha
- Categorias padrão serão criadas automaticamente

### 2. Adicionar Transações

- Vá em "Transações" ou clique em "Nova Transação"
- Escolha o tipo (Receita ou Despesa)
- Preencha valor, descrição, data
- Selecione uma categoria (opcional)
- Salve

### 3. Visualizar Dashboard

- No Dashboard você verá:
  - Total de receitas do mês
  - Total de despesas do mês
  - Saldo mensal
  - Gráficos por categoria
  - Últimas transações
- Use o seletor de mês para navegar

### 4. Criar Transações Recorrentes

- Acesse "Transações Recorrentes"
- Clique em "Novo Template"
- Configure frequência (diário, semanal, mensal, anual)
- Defina data de início e término (opcional)
- Para gerar uma transação, clique no botão "+"

### 5. Gerenciar Categorias

- As categorias padrão são criadas automaticamente
- Você pode criar categorias personalizadas via API
- Cada categoria tem nome, cor e ícone

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Autenticação via JWT
- Proteção contra SQL Injection (prepared statements)
- CORS configurado
- Validação de dados no backend

## 🐛 Troubleshooting

### Erro de conexão com banco

**MySQL via Docker:**

```bash
# Verifique se o container está rodando
docker ps | grep mysql

# Teste a conexão
docker exec -it <nome-do-container> mysql -u root -p -e "SHOW DATABASES;"

# Ver logs do container
docker logs <nome-do-container>
```

**MySQL local:**

```bash
# Verifique se o MySQL está rodando
sudo systemctl status mysql

# Teste a conexão
mysql -u root -p -e "SHOW DATABASES;"
```

### Porta já em uso

```bash
# Backend (porta 3000)
lsof -ti:3000 | xargs kill -9

# Frontend (porta 5173)
lsof -ti:5173 | xargs kill -9
```

### Erro ao instalar dependências

```bash
# Limpar cache do npm
npm cache clean --force

# Reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📝 Scripts Disponíveis

### Backend

```bash
npm run dev      # Executar em desenvolvimento (hot reload)
npm run build    # Compilar TypeScript
npm start        # Executar versão compilada
npm run lint     # Verificar código com ESLint
npm run format   # Formatar código com Prettier
```

### Frontend

```bash
npm run dev             # Executar em desenvolvimento
npm run build           # Build para produção
npm run preview         # Preview da build
npm run lint            # Verificar código
npm run generate:icons  # Gerar ícones PWA
```

## 🚀 Deploy

### Backend

1. Configure variáveis de ambiente em produção
2. Use `NODE_ENV=production`
3. Configure JWT_SECRET forte e único
4. Use HTTPS
5. Configure CORS para seu domínio

### Frontend

```bash
npm run build
```

Faça upload da pasta `dist/` para seu servidor web.

## 📄 Licença

Este projeto é de uso pessoal.

## 👨‍💻 Autor

Desenvolvido seguindo as melhores práticas de desenvolvimento web full-stack.

---

**Dúvidas?** Consulte o código ou a documentação das tecnologias utilizadas.
