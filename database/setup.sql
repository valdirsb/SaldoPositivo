-- Script de Setup completo do banco de dados
-- Data: 2026-01-31
-- Execute este script para criar o banco e todas as tabelas

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS plano_despesas
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE plano_despesas;

-- Executar migrations
SOURCE migrations/001_create_users.sql;
SOURCE migrations/002_create_categories.sql;
SOURCE migrations/003_create_transactions.sql;
SOURCE migrations/004_create_recurring_templates.sql;

-- Confirmar criação
SELECT 'Database setup completed successfully!' AS status;
SHOW TABLES;
