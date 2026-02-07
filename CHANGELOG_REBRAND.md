# Changelog - Rebranding para SaldoPositivo

Data: 06/02/2026

## 🎨 Mudança de Nome

A aplicação foi renomeada de **"Plano de Despesas"** para **"SaldoPositivo"**.

### ➕ Novo Nome e Tagline
- **Nome:** SaldoPositivo
- **Tagline:** "Mantenha suas finanças sempre no azul"
- **Emoji:** ➕💰

## 📝 Arquivos Atualizados

### Configuração da Aplicação
- ✅ `frontend/package.json` - Nome e descrição atualizados
- ✅ `backend/package.json` - Nome e descrição atualizados
- ✅ `frontend/index.html` - Title, meta tags e PWA configs
- ✅ `frontend/vite.config.ts` - Manifesto PWA (name, short_name, description)

### Documentação
- ✅ `README.md` - Título e todas as referências ao banco de dados
- ✅ `PWA_GUIDE.md` - Nome da aplicação e referências
- ✅ `QUICKSTART.md` - Nome do banco de dados em todos os comandos
- ✅ `DOCKER.md` - Nome do banco de dados em todos os exemplos
- ✅ `database/README.md` - Comandos SQL atualizados
- ✅ `database/setup.sql` - Script de criação do banco
- ✅ `RECURRING_GUIDE.md` - Comandos de migração
- ✅ `RECURRING_IMPLEMENTATION_SUMMARY.md` - Exemplos Docker

### Novos Arquivos
- ✨ `MIGRATION_GUIDE.md` - Guia completo de migração do banco de dados
- ✨ `CHANGELOG_REBRAND.md` - Este arquivo

## 🗄️ Banco de Dados

O nome do banco de dados foi atualizado de:
- **Antigo:** `plano_despesas`
- **Novo:** `saldopositivo`

### ⚠️ Ação Necessária

Se você já tem dados no banco antigo, siga o guia de migração:
👉 Consulte `MIGRATION_GUIDE.md` para instruções detalhadas

## 🔧 Configuração Necessária

### Atualizar `.env` do Backend

```env
# Antes
DB_NAME=plano_despesas

# Depois
DB_NAME=saldopositivo
```

### Criar Novo Banco de Dados

```bash
# MySQL Local
mysql -u root -p < database/setup.sql

# Ou com Docker
docker exec -i <container> mysql -u root -p < database/setup.sql
```

## 📱 PWA - Mudanças no Manifesto

O manifesto PWA foi atualizado com o novo nome:
- **Nome completo:** SaldoPositivo
- **Nome curto:** SaldoPositivo
- **Descrição:** Mantenha suas finanças sempre no azul

Usuários que já instalaram o PWA verão o novo nome após a próxima atualização automática.

## 🎯 Benefícios do Novo Nome

1. **Aspiracional:** Transmite o objetivo de manter saldo positivo
2. **Memorável:** Fácil de lembrar e comunicar
3. **Motivacional:** Incentiva uso contínuo
4. **Brandável:** Único e adequado para expansão futura
5. **SEO-Friendly:** Bom para buscas em português

## 🚀 Próximos Passos Sugeridos

Após a atualização do nome, considere:

- [ ] Atualizar ícones PWA com nova identidade visual (opcional)
- [ ] Criar logo personalizado para o SaldoPositivo (opcional)
- [ ] Atualizar prints/screenshots na documentação (opcional)
- [ ] Migrar banco de dados (se já em uso)
- [ ] Testar todas as funcionalidades após migração

## ℹ️ Compatibilidade

Todas as funcionalidades permanecem idênticas. Apenas o nome da aplicação e do banco de dados foram alterados. O código fonte e APIs não foram modificados.

## 📞 Suporte

Em caso de dúvidas ou problemas durante a migração:
1. Consulte `MIGRATION_GUIDE.md`
2. Verifique o `README.md` atualizado
3. Confirme que o `.env` está configurado corretamente

---

**Desenvolvido com ❤️ para manter suas finanças sempre no azul! ➕**
