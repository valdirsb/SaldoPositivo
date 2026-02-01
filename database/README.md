# Database Setup

Este diretório contém as migrations e seeds para o banco de dados MySQL.

## Estrutura

```
database/
├── migrations/          # Arquivos de migração SQL
├── seeds/              # Dados iniciais
├── setup.sql           # Script completo de setup
└── README.md           # Este arquivo
```

## Setup Rápido

### Opção 1: Usando o script setup.sql (Recomendado)

```bash
mysql -u root -p < database/setup.sql
```

### Opção 2: Manual

```bash
# 1. Criar o banco
mysql -u root -p -e "CREATE DATABASE plano_despesas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 2. Executar migrations em ordem
mysql -u root -p plano_despesas < database/migrations/001_create_users.sql
mysql -u root -p plano_despesas < database/migrations/002_create_categories.sql
mysql -u root -p plano_despesas < database/migrations/003_create_transactions.sql
mysql -u root -p plano_despesas < database/migrations/004_create_recurring_templates.sql
```

## Migrations

As migrations devem ser executadas em ordem numérica:

1. **001_create_users.sql** - Tabela de usuários
2. **002_create_categories.sql** - Tabela de categorias
3. **003_create_transactions.sql** - Tabela de transações
4. **004_create_recurring_templates.sql** - Tabela de templates recorrentes

## Seeds

As categorias padrão são criadas automaticamente quando um novo usuário se registra.
O arquivo `seeds/default_categories.sql` serve como referência.

## Verificar Setup

```sql
USE plano_despesas;
SHOW TABLES;
DESCRIBE users;
DESCRIBE categories;
DESCRIBE transactions;
DESCRIBE recurring_templates;
```

## Reset do Banco (CUIDADO)

```bash
mysql -u root -p -e "DROP DATABASE IF EXISTS plano_despesas;"
mysql -u root -p < database/setup.sql
```

## Backup

```bash
# Criar backup
mysqldump -u root -p plano_despesas > backup_$(date +%Y%m%d).sql

# Restaurar backup
mysql -u root -p plano_despesas < backup_20260131.sql
```
