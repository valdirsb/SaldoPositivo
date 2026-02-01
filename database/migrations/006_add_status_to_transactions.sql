-- Migration: Adicionar campo status nas transações
-- Data: 2026-01-31

ALTER TABLE transactions
ADD COLUMN status ENUM('pending', 'paid') NOT NULL DEFAULT 'pending'
COMMENT 'Status da transação: pending (pendente) ou paid (pago)' AFTER date;

-- Adicionar índice para otimizar consultas por status
ALTER TABLE transactions
ADD INDEX idx_status (status);

-- Adicionar índice composto para consultas por usuário e status
ALTER TABLE transactions
ADD INDEX idx_user_status (user_id, status);
