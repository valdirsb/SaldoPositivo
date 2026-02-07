# Guia de Logos - SaldoPositivo

## 🎨 Logos Criados

Foram criados 5 variações de logo em formato SVG para o **SaldoPositivo**:

### 1. Logo Principal (`logo-principal.svg`)
- **Tamanho:** 200x200px
- **Estilo:** Moderno com gradiente
- **Uso:** Tela inicial, splash screen, ícone principal
- **Características:**
  - Círculo com gradiente azul/roxo
  - Símbolo ➕ em verde (representando saldo positivo)
  - Elementos decorativos (moedas)
  - Efeito de brilho

### 2. Logo Simples (`logo-simples.svg`)
- **Tamanho:** 200x200px
- **Estilo:** Flat design, limpo
- **Uso:** Botões, cards, elementos menores
- **Características:**
  - Quadrado arredondado com gradiente
  - Símbolo ➕ em verde
  - Indicador "R$" na parte inferior

### 3. Logo Horizontal (`logo-horizontal.svg`)
- **Tamanho:** 400x120px
- **Estilo:** Logo + texto
- **Uso:** Header desktop, landing page, apresentações
- **Características:**
  - Ícone circular à esquerda
  - Texto "SaldoPositivo" (Positivo em verde)
  - Tagline abaixo

### 4. Logo Minimalista (`logo-minimalista.svg`)
- **Tamanho:** 200x200px
- **Estilo:** Ultra minimalista, apenas traços
- **Uso:** Versões monocromáticas, impressão
- **Características:**
  - Círculo outline
  - Símbolo ➕ com gradiente verde
  - Pontos de acento nas extremidades

### 5. Favicon (`favicon.svg`)
- **Tamanho:** 32x32px
- **Estilo:** Otimizado para tamanhos pequenos
- **Uso:** Ícone do navegador, PWA
- **Características:**
  - Simplificado para legibilidade em 32px
  - Cantos arredondados
  - Contraste alto

## 🎨 Paleta de Cores

### Cores Principais
```css
/* Azul/Índigo - Confiança e profissionalismo */
--primary-blue: #4F46E5;
--primary-indigo: #7C3AED;
--primary-light: #6366F1;

/* Verde - Saldo positivo, crescimento */
--success-green: #10B981;
--success-light: #34D399;

/* Neutros */
--text-dark: #1F2937;
--text-light: #6B7280;
```

### Significado das Cores
- **Azul/Índigo:** Confiança, segurança, profissionalismo
- **Verde:** Crescimento, positivo, sucesso financeiro
- **Branco:** Clareza, simplicidade

## 📐 Uso Recomendado

### Logo Principal
```html
<!-- Tela inicial / Hero section -->
<img src="/logo-principal.svg" alt="SaldoPositivo" width="200" height="200" />
```

### Logo Horizontal
```html
<!-- Header desktop -->
<img src="/logo-horizontal.svg" alt="SaldoPositivo" width="300" height="90" />
```

### Favicon
```html
<!-- No <head> do HTML -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

## 🔄 Atualizar Favicon no Projeto

Edite o `frontend/index.html`:

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

## 🎯 Diretrizes de Uso

### ✅ Permitido
- Usar em qualquer tamanho (SVG é vetorial)
- Alterar cores mantendo o conceito
- Usar em fundos claros ou escuros
- Criar variações para contextos específicos

### ❌ Não Recomendado
- Distorcer proporções
- Alterar significativamente o design
- Usar cores muito diferentes do brand
- Adicionar elementos extras que poluem

## 🖼️ Tamanhos Recomendados

### Web
- **Favicon:** 32x32px, 48x48px
- **PWA Icons:** 192x192px, 512x512px
- **Open Graph:** 1200x630px
- **Header:** 120-150px altura
- **Hero Section:** 300-500px

### Mobile
- **iOS Icon:** 180x180px
- **Android Icon:** 192x192px
- **Splash Screen:** 512x512px ou maior

## 🚀 Próximos Passos

### 1. Atualizar o HTML
```bash
# Edite frontend/index.html
# Substitua a linha do favicon:
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

### 2. Gerar Ícones PWA
Se quiser versões PNG para melhor compatibilidade:

```bash
cd frontend
npm run generate:icons
```

Ou use ferramentas online:
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Favicon.io](https://favicon.io/)

### 3. Usar no Componente

Em `frontend/src/App.vue` ou componentes:

```vue
<template>
  <div class="app">
    <img src="/logo-horizontal.svg" alt="SaldoPositivo" class="logo" />
  </div>
</template>
```

## 🎨 Personalização

Todos os logos são SVG, então você pode editá-los diretamente:

1. Abra o arquivo `.svg` em um editor de texto
2. Modifique cores alterando os valores hexadecimais
3. Ajuste tamanhos alterando `width`, `height`, `viewBox`
4. Salve e teste no navegador

### Exemplo de Alteração de Cor

```svg
<!-- De -->
<stop offset="0%" style="stop-color:#4F46E5;stop-opacity:1" />

<!-- Para (azul mais claro) -->
<stop offset="0%" style="stop-color:#60A5FA;stop-opacity:1" />
```

## 📱 Preview dos Logos

Para visualizar todos os logos:

```bash
cd frontend
npm run dev
```

Acesse no navegador:
- `http://localhost:5173/logo-principal.svg`
- `http://localhost:5173/logo-simples.svg`
- `http://localhost:5173/logo-horizontal.svg`
- `http://localhost:5173/logo-minimalista.svg`
- `http://localhost:5173/favicon.svg`

## 💡 Dicas de Design

1. **Consistência:** Use sempre os mesmos logos em contextos similares
2. **Espaçamento:** Deixe espaço ao redor do logo (clear space)
3. **Contraste:** Teste em fundos claros e escuros
4. **Simplicidade:** Menos é mais - logos simples funcionam melhor
5. **Escalabilidade:** Teste em vários tamanhos antes de usar

## 🔧 Ferramentas Sugeridas

Para editar/criar mais variações:
- **Figma** (online, gratuito)
- **Inkscape** (desktop, gratuito)
- **Adobe Illustrator** (pago)
- **Canva** (online, gratuito com limitações)

---

**Criado com ❤️ para o SaldoPositivo** ➕💰
