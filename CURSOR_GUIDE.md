# Guia Completo do Cursor

Bem-vindo ao seu guia de referência rápida para maximizar sua produtividade no Cursor!

## Índice
- [Atalhos Essenciais](#atalhos-essenciais)
- [Recursos de IA](#recursos-de-ia)
- [Navegação e Edição](#navegação-e-edição)
- [Refatoração](#refatoração)
- [Debug](#debug)
- [Git Integrado](#git-integrado)
- [Terminal](#terminal)
- [Extensões Instaladas](#extensões-instaladas)
- [Dicas de Produtividade](#dicas-de-produtividade)
- [Workflow Recomendado](#workflow-recomendado)

---

## Atalhos Essenciais

### IA e Autocompletar

| Atalho | Ação | Descrição |
|--------|------|-----------|
| `Ctrl + K` | Edição inline com IA | Selecione código e peça para IA editar/melhorar |
| `Ctrl + L` | Chat com IA | Abra o chat para perguntar sobre código |
| `Ctrl + I` | Composer (Multi-arquivo) | Faça mudanças em múltiplos arquivos com IA |
| `Tab` | Aceitar sugestão | Aceite sugestão de autocompletar |
| `Esc` | Rejeitar sugestão | Rejeite sugestão de autocompletar |
| `Alt + [` | Sugestão anterior | Veja a sugestão anterior |
| `Alt + ]` | Próxima sugestão | Veja a próxima sugestão |

### Navegação

| Atalho | Ação |
|--------|------|
| `Ctrl + P` | Quick Open (abrir arquivo) |
| `Ctrl + Shift + P` | Command Palette |
| `Ctrl + Tab` | Alternar entre arquivos abertos |
| `Ctrl + B` | Toggle sidebar |
| `Ctrl + J` | Toggle terminal |
| `Ctrl + \` | Split editor |
| `Ctrl + 1/2/3` | Focar no grupo de editor |
| `Alt + ←/→` | Voltar/Avançar navegação |
| `Ctrl + G` | Ir para linha |
| `Ctrl + Shift + O` | Ir para símbolo no arquivo |
| `Ctrl + T` | Ir para símbolo no workspace |
| `F12` | Ir para definição |
| `Ctrl + Click` | Ir para definição |
| `Alt + F12` | Peek Definition |
| `Shift + F12` | Mostrar referências |

### Edição

| Atalho | Ação |
|--------|------|
| `Ctrl + D` | Selecionar próxima ocorrência |
| `Ctrl + Shift + L` | Selecionar todas ocorrências |
| `Alt + Click` | Adicionar cursor |
| `Ctrl + Alt + ↑/↓` | Adicionar cursor acima/abaixo |
| `Ctrl + /` | Toggle comentário linha |
| `Ctrl + Shift + /` | Toggle comentário bloco |
| `Alt + ↑/↓` | Mover linha para cima/baixo |
| `Shift + Alt + ↑/↓` | Copiar linha acima/baixo |
| `Ctrl + Shift + K` | Deletar linha |
| `Ctrl + Enter` | Inserir linha abaixo |
| `Ctrl + Shift + Enter` | Inserir linha acima |
| `Ctrl + ]` | Indentar linha |
| `Ctrl + [` | Desindentar linha |
| `Ctrl + Shift + \` | Ir para bracket correspondente |
| `Ctrl + Space` | Trigger IntelliSense |
| `Ctrl + .` | Quick Fix (sugestões) |

### Busca e Substituição

| Atalho | Ação |
|--------|------|
| `Ctrl + F` | Buscar |
| `Ctrl + H` | Substituir |
| `Ctrl + Shift + F` | Buscar em todos arquivos |
| `Ctrl + Shift + H` | Substituir em todos arquivos |
| `F3` / `Shift + F3` | Próxima/Anterior ocorrência |

---

## Recursos de IA

### 1. Edição Inline (`Ctrl + K`)

Use para:
- Refatorar código selecionado
- Adicionar funcionalidades
- Corrigir bugs
- Melhorar performance
- Adicionar tipos TypeScript

**Exemplo de uso:**
```typescript
// Selecione a função e pressione Ctrl+K
function calcular(a, b) {
  return a + b;
}

// Digite: "adicionar tipagem TypeScript e documentação"
```

### 2. Chat com IA (`Ctrl + L`)

Use para:
- Fazer perguntas sobre o código
- Entender bibliotecas/frameworks
- Depurar problemas
- Obter sugestões de arquitetura
- Gerar testes

**Comandos úteis no chat:**
- `@workspace` - Incluir contexto do workspace inteiro
- `@file` - Referenciar arquivo específico
- `@code` - Referenciar código selecionado

### 3. Composer (`Ctrl + I`)

Use para:
- Criar múltiplos arquivos de uma vez
- Refatorar código em vários arquivos
- Implementar features completas
- Migrar código entre tecnologias

**Exemplo:**
```
"Crie um componente Vue.js de formulário de login com:
- Validação de email e senha
- TypeScript
- Composables para lógica de autenticação
- Testes com Vitest"
```

### 4. Autocompletar Inteligente

O Cursor aprende com seu código e sugere:
- Completar funções baseado no contexto
- Gerar testes automaticamente
- Sugerir imports necessários
- Completar código repetitivo

**Dicas:**
- Escreva comentários descritivos antes da função
- Use nomes descritivos de variáveis
- O autocompletar funciona melhor com código bem estruturado

---

## Navegação e Edição

### Breadcrumbs
Use breadcrumbs no topo do editor para:
- Ver a estrutura do arquivo
- Navegar rapidamente entre símbolos
- Entender a hierarquia do código

### Multi-cursor
Edite múltiplos locais simultaneamente:
1. `Ctrl + D` - Selecionar próxima ocorrência
2. `Ctrl + Shift + L` - Selecionar todas ocorrências
3. `Alt + Click` - Adicionar cursor manualmente
4. `Ctrl + Alt + ↑/↓` - Cursores em linhas adjacentes

### IntelliSense
- `Ctrl + Space` - Forçar sugestões
- Sugestões automáticas enquanto digita
- Documentação inline ao passar o mouse

---

## Refatoração

### Comandos de Refatoração (`Ctrl + .`)

Selecione código e use `Ctrl + .` para:
- **Extract Function** - Extrair código para função
- **Extract Variable** - Extrair valor para variável
- **Rename Symbol** - Renomear em todos os lugares
- **Add missing imports** - Adicionar imports faltando
- **Organize imports** - Organizar e remover imports não usados
- **Convert to arrow function** - Converter função tradicional
- **Add type annotation** - Adicionar tipagem TypeScript

### Rename Symbol (`F2`)
- Renomeia símbolo em todo o projeto
- Atualiza imports automaticamente
- Preview de mudanças antes de aplicar

### Organize Imports
Configurado para executar automaticamente ao salvar:
- Remove imports não utilizados
- Ordena imports alfabeticamente
- Agrupa imports por tipo

---

## Debug

### Iniciar Debug
1. Pressione `F5` - Iniciar debug
2. `Ctrl + Shift + D` - Abrir painel de debug
3. Selecione configuração no dropdown

### Configurações Disponíveis
- **Vue.js: Chrome** - Debug frontend no Chrome
- **Node.js: Launch** - Debug backend Node.js
- **Go: Launch Package** - Debug aplicações Go
- **PHP: Listen for Xdebug** - Debug PHP com Xdebug
- **Full Stack** - Debug frontend + backend simultaneamente

### Controles de Debug
| Atalho | Ação |
|--------|------|
| `F5` | Continuar/Iniciar |
| `F9` | Toggle breakpoint |
| `F10` | Step over |
| `F11` | Step into |
| `Shift + F11` | Step out |
| `Ctrl + Shift + F5` | Restart |
| `Shift + F5` | Stop |

### Breakpoints Avançados
- **Breakpoints condicionais** - Clique direito no breakpoint
- **Logpoints** - Log sem parar execução
- **Function breakpoints** - Parar em qualquer call da função

### Debug Console
- Execute código no contexto pausado
- Inspecione variáveis
- Teste expressões

---

## Git Integrado

### Comandos Git

| Atalho | Ação |
|--------|------|
| `Ctrl + Shift + G` | Abrir painel Git |
| `Ctrl + Enter` | Commit |

### GitLens (Extensão)
Superpoderes do Git no editor:
- Ver autor de cada linha (blame)
- Histórico de mudanças inline
- Comparar com commits anteriores
- Visualizar branches e tags

### Git Graph
Visualize histórico do repositório:
1. Pressione `Ctrl + Shift + P`
2. Digite "Git Graph: View Git Graph"
3. Veja branches, merges e histórico visual

### Workflow Git Recomendado
```bash
# No terminal integrado (Ctrl+J)
git checkout -b feature/nova-feature
# ... faça mudanças ...
git add .
git commit -m "feat: adicionar nova feature"
git push origin feature/nova-feature
```

---

## Terminal

### Atalhos do Terminal
| Atalho | Ação |
|--------|------|
| `Ctrl + J` | Toggle terminal |
| `Ctrl + Shift + \`` | Novo terminal |
| `Ctrl + Shift + 5` | Split terminal |
| `Ctrl + PageUp/PageDown` | Alternar entre terminais |

### Terminal Integrado
Configurado com:
- Bash como shell padrão
- Fira Code como fonte
- Cursor piscante
- Multi-line paste warning

---

## Extensões Instaladas

### Vue.js
- **Volar** - IntelliSense, sintaxe, autocompletar
- **TypeScript Vue Plugin** - Suporte TS em .vue

### Desenvolvimento
- **ESLint** - Linting de código
- **Prettier** - Formatação automática
- **Error Lens** - Erros inline no código
- **GitLens** - Recursos avançados de Git
- **Path Intellisense** - Autocompletar paths

### Go
- **Go** - Suporte oficial para Go
  - Autocompletar, navegação, refatoração
  - Integração com ferramentas Go (gofmt, golint)

### PHP
- **Intelephense** - IntelliSense para PHP
- **PHP Debug** - Debug com Xdebug

### SQL
- **SQLTools** - Gerenciar bancos de dados
  - Conectar a PostgreSQL, MySQL
  - Executar queries
  - Visualizar tabelas

### Produtividade
- **Todo Tree** - Visualizar TODOs no código
- **Auto Close/Rename Tag** - Trabalhar com HTML/XML
- **REST Client** - Testar APIs no editor

---

## Dicas de Produtividade

### 1. Command Palette (`Ctrl + Shift + P`)
Acesse qualquer comando:
- "Format Document" - Formatar arquivo
- "Organize Imports" - Organizar imports
- "Sort Lines" - Ordenar linhas
- "Transform to Uppercase/Lowercase"

### 2. Snippets
Digite o prefixo e pressione `Tab`:

**Vue.js:**
- `vbase` - Template base Vue
- `vimport` - Import de componente
- `vprops` - defineProps
- `vemit` - defineEmits

**TypeScript:**
- `interface` - Criar interface
- `class` - Criar classe
- `arrow` - Arrow function

### 3. Zen Mode (`Ctrl + K Z`)
Modo de foco sem distrações:
- Esconde sidebar, terminal, status bar
- Centraliza editor
- Pressione `Esc Esc` para sair

### 4. Fold/Unfold Código
- `Ctrl + Shift + [` - Fold região
- `Ctrl + Shift + ]` - Unfold região
- `Ctrl + K Ctrl + 0` - Fold tudo
- `Ctrl + K Ctrl + J` - Unfold tudo

### 5. Múltiplas Seleções
Edite vários lugares ao mesmo tempo:
1. Selecione texto
2. `Ctrl + D` para cada ocorrência que quer editar
3. Digite e mudanças aplicam a todos

### 6. Peek Definition (`Alt + F12`)
Veja definição sem sair do arquivo atual
- Útil para ver implementação rápida
- Edite no peek window

### 7. Problems Panel (`Ctrl + Shift + M`)
Veja todos erros e warnings do projeto
- Navegue entre problemas com F8/Shift+F8
- Filtre por tipo (erro, warning, info)

### 8. Sticky Scroll
Veja contexto da função/classe no topo
- Sempre saiba em que escopo está
- Ativado automaticamente nas configurações

---

## Workflow Recomendado

### Iniciando um Novo Feature

1. **Criar branch**
   ```bash
   git checkout -b feature/nome-feature
   ```

2. **Planejar com IA** (`Ctrl + L`)
   ```
   "Preciso criar um sistema de autenticação.
   Quais arquivos devo criar e qual a estrutura?"
   ```

3. **Usar Composer** (`Ctrl + I`)
   ```
   "Crie os seguintes arquivos:
   - Componente de login Vue
   - Service de autenticação
   - Store Pinia para auth
   - Testes"
   ```

4. **Desenvolver com Autocompletar**
   - Deixe a IA sugerir implementações
   - Escreva comentários descritivos

5. **Refatorar** (`Ctrl + .` ou `Ctrl + K`)
   - Extraia funções grandes
   - Melhore tipagem
   - Adicione documentação

6. **Testar e Debug** (`F5`)
   - Use breakpoints estratégicos
   - Inspecione variáveis
   - Console de debug para testar

7. **Review com IA** (`Ctrl + L`)
   ```
   "Revise este código e sugira melhorias:
   @file caminho/do/arquivo.ts"
   ```

8. **Commit**
   ```bash
   git add .
   git commit -m "feat(auth): adicionar sistema de autenticação"
   ```

### Debugging de Problema

1. **Reproduzir erro**
2. **Usar IA para entender** (`Ctrl + L`)
   ```
   "Por que este código está gerando este erro?"
   [Cole o código e erro]
   ```
3. **Adicionar breakpoints** (`F9`)
4. **Iniciar debug** (`F5`)
5. **Inspecionar variáveis**
6. **Corrigir com IA** (`Ctrl + K` no código)

### Refatoração de Código Legado

1. **Entender o código** (`Ctrl + L`)
   ```
   "Explique o que este código faz:
   @file arquivo-legado.js"
   ```
2. **Adicionar testes primeiro**
3. **Refatorar em passos pequenos**
4. **Usar IA para modernizar** (`Ctrl + K`)
   ```
   "Converta para TypeScript e Vue 3 Composition API"
   ```
5. **Testar após cada mudança**

---

## Recursos Adicionais

### Documentação
- [Documentação Oficial do Cursor](https://cursor.sh/docs)
- [Vue 3 Docs](https://vuejs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Go Documentation](https://go.dev/doc/)

### Atalhos Personalizados
Personalize atalhos em: `File > Preferences > Keyboard Shortcuts` ou `Ctrl + K Ctrl + S`

### Configurações do Editor
Todas as configurações em: `.vscode/settings.json`
Regras de IA em: `.cursorrules`

### Atualizações
- Mantenha extensões atualizadas
- Cursor atualiza automaticamente
- Revise release notes para novos recursos

---

## Dicas Finais

1. **Use IA como Par de Programação**
   - Pergunte antes de implementar
   - Peça sugestões de arquitetura
   - Use para aprender novos conceitos

2. **Mantenha Código Limpo**
   - Formatação automática ao salvar (configurado)
   - ESLint mostra problemas em tempo real
   - Refatore regularmente

3. **Aprenda Gradualmente**
   - Não precisa memorizar todos atalhos
   - Comece com os mais usados
   - Use Command Palette quando esquecer

4. **Personalize Seu Ambiente**
   - Ajuste tema e ícones ao seu gosto
   - Crie snippets personalizados
   - Configure atalhos que façam sentido para você

5. **Pratique**
   - Quanto mais usar, mais produtivo será
   - Experimente diferentes recursos
   - Encontre seu próprio workflow

---

**Lembre-se:** O Cursor é uma ferramenta poderosa. Use a IA para aumentar sua produtividade, mas sempre entenda o código que está sendo gerado. Você é o desenvolvedor, a IA é seu assistente!

Bom código! 🚀
