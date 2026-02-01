# Guia de Transações Recorrentes

## Visão Geral

O sistema de transações recorrentes permite criar templates que geram automaticamente transações em intervalos regulares (diário, semanal, mensal ou anual).

## Funcionalidades Implementadas

### 1. Templates de Recorrência

Cada template contém:
- **Tipo**: Receita ou Despesa
- **Valor**: Quantia da transação
- **Descrição**: Nome/descrição da transação
- **Frequência**: Diário, Semanal, Mensal ou Anual
- **Dia do Mês**: Para recorrências mensais, especifica o dia (1-31)
- **Data de Início**: Quando começar a gerar transações
- **Data de Término** (opcional): Quando parar de gerar
- **Categoria** (opcional): Categoria da transação
- **Status**: Ativo/Inativo

### 2. Geração de Transações

#### Geração Manual Única
Gera uma única transação a partir do template para a data atual.

**Endpoint**: `POST /api/recurring/:id/generate`

**Frontend**: Botão "+" na lista de templates

#### Geração Automática de Transações Futuras
Gera múltiplas transações futuras de uma vez, respeitando a frequência e o dia do mês configurados.

**Endpoint**: `POST /api/recurring/:id/generate-future`

**Body**:
```json
{
  "monthsAhead": 12
}
```

**Frontend**: Botão de calendário na lista de templates

**Exemplo**:
- Template: "Conta de Internet" - R$ 150,00 - Dia 10 de cada mês
- Ação: Gerar 12 meses à frente
- Resultado: Cria transações para 10/02/2026, 10/03/2026, 10/04/2026... até 10/01/2027

### 3. Processamento em Lote

Processa todos os templates ativos de todos os usuários e gera transações futuras.

**Endpoint**: `POST /api/recurring/process-all`

**Uso**: Ideal para executar via cron job diariamente

## Exemplo de Uso

### Criar Template de Conta Recorrente

1. Acesse a página "Transações Recorrentes"
2. Clique em "+ Novo Template"
3. Preencha:
   - Tipo: Despesa
   - Valor: 150.00
   - Descrição: Conta de Internet
   - Frequência: Mensal
   - Dia do mês: 10
   - Data de início: 10/01/2026
   - Categoria: Contas
4. Clique em "Criar"

### Gerar Transações Futuras

1. Na lista de templates, localize "Conta de Internet"
2. Clique no ícone de calendário (gerar futuras)
3. Digite quantos meses deseja gerar (ex: 12)
4. O sistema criará 12 transações:
   - 10/02/2026 - R$ 150,00
   - 10/03/2026 - R$ 150,00
   - 10/04/2026 - R$ 150,00
   - ... até 10/01/2027

## Lógica de Geração

### Recorrência Mensal

Para recorrências mensais, o sistema:
1. Usa o campo `day_of_month` para determinar o dia
2. Ajusta automaticamente para meses com menos dias (ex: dia 31 em fevereiro vira dia 28/29)
3. Respeita a data de início e término do template

### Validações

- Para frequência mensal, o `day_of_month` é obrigatório (1-31)
- Data de término deve ser posterior à data de início
- Template deve estar ativo para gerar transações

## Migração do Banco de Dados

Execute a migration para adicionar o campo `day_of_month`:

```bash
mysql -u root -p plano_despesas < database/migrations/005_add_day_of_month_to_recurring.sql
```

## API Endpoints

### Listar Templates
```
GET /api/recurring
```

### Criar Template
```
POST /api/recurring
Body: {
  "type": "expense",
  "amount": 150.00,
  "description": "Conta de Internet",
  "frequency": "monthly",
  "day_of_month": 10,
  "start_date": "2026-01-10",
  "category_id": 1
}
```

### Atualizar Template
```
PUT /api/recurring/:id
Body: { campos a atualizar }
```

### Deletar Template
```
DELETE /api/recurring/:id
```

### Gerar Transação Única
```
POST /api/recurring/:id/generate
Body: { "date": "2026-02-10" } // opcional
```

### Gerar Transações Futuras
```
POST /api/recurring/:id/generate-future
Body: { "monthsAhead": 12 }
```

### Processar Todos os Templates (Cron)
```
POST /api/recurring/process-all
```

## Configuração de Cron Job (Opcional)

Para automatizar a geração de transações, configure um cron job:

```bash
# Executar todo dia às 00:00
0 0 * * * curl -X POST http://localhost:3000/api/recurring/process-all \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json"
```

## Casos de Uso Comuns

### 1. Contas Fixas Mensais
- Aluguel
- Internet
- Energia
- Água
- Planos de assinatura

### 2. Receitas Fixas
- Salário
- Aluguéis recebidos
- Pensões

### 3. Despesas Anuais
- IPTU
- IPVA
- Seguros

### 4. Despesas Semanais
- Feira
- Combustível

## Dicas

1. **Gere com Antecedência**: Gere transações futuras para ter visibilidade do fluxo de caixa
2. **Revise Mensalmente**: Verifique se as transações geradas estão corretas
3. **Use Categorias**: Facilita a análise de gastos
4. **Desative Temporariamente**: Em vez de deletar, desative templates que não estão em uso
5. **Data de Término**: Use para contratos com prazo definido

## Troubleshooting

### Transações não estão sendo geradas
- Verifique se o template está ativo
- Confirme que a data de início não é futura
- Verifique se não ultrapassou a data de término

### Dia do mês incorreto
- Para recorrência mensal, certifique-se de preencher o campo "Dia do mês"
- O sistema ajusta automaticamente para meses com menos dias

### Transações duplicadas
- Evite clicar múltiplas vezes no botão de gerar
- Use o endpoint de geração futura apenas quando necessário
