# Guia de Migração - SaldoPositivo

## 🔄 Migração do Nome do Banco de Dados

Este guia ajuda na migração dos dados do banco antigo `plano_despesas` para o novo nome `saldopositivo`.

## ⚠️ Importante

Se você já estava usando a aplicação com o banco `plano_despesas`, você tem duas opções:

### Opção 1: Renomear o Banco Existente (Recomendado)

Esta opção mantém todos os seus dados sem precisar fazer backup/restore.

```sql
-- Conectar ao MySQL
mysql -u root -p

-- Renomear o banco de dados
RENAME DATABASE plano_despesas TO saldopositivo;

-- OU se o comando acima não funcionar (algumas versões do MySQL):
-- Criar novo banco
CREATE DATABASE saldopositivo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Exportar e importar cada tabela
-- Para cada tabela, execute:
RENAME TABLE plano_despesas.users TO saldopositivo.users;
RENAME TABLE plano_despesas.categories TO saldopositivo.categories;
RENAME TABLE plano_despesas.transactions TO saldopositivo.transactions;
RENAME TABLE plano_despesas.recurring_templates TO saldopositivo.recurring_templates;

-- Remover banco antigo
DROP DATABASE plano_despesas;
```

### Opção 2: Backup e Restore

Esta opção cria um backup completo e restaura com o novo nome.

```bash
# 1. Fazer backup do banco antigo
mysqldump -u root -p plano_despesas > backup_plano_despesas.sql

# 2. Criar novo banco
mysql -u root -p -e "CREATE DATABASE saldopositivo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 3. Restaurar backup no novo banco
mysql -u root -p saldopositivo < backup_plano_despesas.sql

# 4. Verificar se dados foram migrados
mysql -u root -p saldopositivo -e "SHOW TABLES; SELECT COUNT(*) as total_users FROM users;"
```

#### Com Docker

```bash
# 1. Backup
docker exec mysql_container mysqldump -u root -p plano_despesas > backup_plano_despesas.sql

# 2. Criar novo banco
docker exec -it mysql_container mysql -u root -p -e "CREATE DATABASE saldopositivo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 3. Restaurar
docker exec -i mysql_container mysql -u root -p saldopositivo < backup_plano_despesas.sql

# 4. Verificar
docker exec -it mysql_container mysql -u root -p saldopositivo -e "SHOW TABLES;"
```

### Opção 3: Manter o Nome Antigo no Banco

Se preferir não renomear o banco de dados, você pode manter `plano_despesas` no MySQL e apenas atualizar o nome da aplicação no frontend/documentação.

**Neste caso, mantenha no arquivo `.env` do backend:**

```env
DB_NAME=plano_despesas
```

E reverta as alterações nos arquivos SQL e scripts de migração se necessário.

## 🔧 Atualizar Variáveis de Ambiente

Após a migração, atualize o arquivo `.env` do backend:

```env
# backend/.env
DB_NAME=saldopositivo
```

## ✅ Verificação Pós-Migração

1. **Teste a conexão:**
```bash
cd backend
npm run dev
```

2. **Verifique os logs:**
- Backend deve conectar sem erros
- Teste o login na aplicação
- Verifique se suas transações aparecem

3. **Teste funcionalidades:**
- [ ] Login/Registro
- [ ] Dashboard carrega
- [ ] Transações são listadas
- [ ] Criar nova transação
- [ ] Categorias funcionam
- [ ] Recorrentes funcionam

## 🗑️ Limpeza (Opcional)

Após confirmar que tudo funciona com o novo banco:

```sql
-- Remover banco antigo (CUIDADO: isso é permanente!)
DROP DATABASE IF EXISTS plano_despesas;
```

## 🚀 Instalação Nova

Se você está começando do zero (sem dados antigos), simplesmente:

1. Execute o setup:
```bash
mysql -u root -p < database/setup.sql
```

2. Configure o `.env`:
```env
DB_NAME=saldopositivo
```

3. Inicie a aplicação normalmente

## 📞 Problemas?

Se encontrar problemas durante a migração:

1. **Erro de permissão:** Verifique se o usuário MySQL tem permissões adequadas
2. **Banco não existe:** Verifique se executou a criação do novo banco
3. **Dados não aparecem:** Confirme que o backup foi restaurado corretamente
4. **Erro de conexão:** Verifique o `.env` e se o MySQL está rodando

---

**Dica:** Sempre faça backup antes de qualquer operação no banco de dados!
