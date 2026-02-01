-- Migration: Adicionar campo day_of_month para transações recorrentes mensais
-- Data: 2026-01-31

ALTER TABLE recurring_templates
ADD COLUMN day_of_month TINYINT UNSIGNED NULL
COMMENT 'Dia do mês para recorrências mensais (1-31)' AFTER frequency;

-- Adicionar índice para otimizar consultas
ALTER TABLE recurring_templates
ADD INDEX idx_day_of_month (day_of_month);
