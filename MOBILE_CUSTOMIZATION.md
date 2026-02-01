# 🎨 Guia de Customização Mobile

Este guia mostra como customizar a aparência e comportamento da interface mobile da aplicação.

## 🎨 Cores e Tema

### Alterar Cor Principal

Edite o `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',  // Cor principal - ALTERE AQUI
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
      },
    },
  },
};
```

### Alterar Cor do Tab Bar

No arquivo `src/components/ui/TabBar.vue`:

```css
.tab-item.active {
  @apply text-primary-600; /* Altere para sua cor */
}

.tab-item.active::before {
  @apply bg-primary-600; /* Altere para sua cor */
}
```

### Alterar Cor do FAB

No arquivo `src/components/ui/FloatingActionButton.vue`:

```css
.fab {
  @apply bg-primary-600; /* Cor de fundo */
  @apply text-white;     /* Cor do ícone */
}

.fab:hover {
  @apply bg-primary-700; /* Cor ao hover */
}
```

### Tema Escuro (Dark Mode)

Para implementar tema escuro:

1. Adicione a classe `dark` no HTML condicionalmente
2. Use as variantes `dark:` do Tailwind:

```css
/* Exemplo no TabBar */
.tab-bar {
  @apply bg-white dark:bg-gray-900;
  @apply border-gray-200 dark:border-gray-700;
}

.tab-item {
  @apply text-gray-500 dark:text-gray-400;
}

.tab-item.active {
  @apply text-primary-600 dark:text-primary-400;
}
```

## 📐 Layout e Posicionamento

### Altura do Tab Bar

No `src/components/ui/TabBar.vue`:

```css
.tab-bar {
  @apply h-16; /* Altura padrão - 64px */
}

/* Para aumentar: */
.tab-bar {
  @apply h-20; /* 80px */
}
```

### Posição do FAB

No `src/components/ui/FloatingActionButton.vue`:

```css
.fab {
  /* Posição padrão */
  @apply bottom-20 right-4;

  /* Alternativas: */
  /* Mais alto */
  @apply bottom-24 right-4;

  /* Centralizado */
  @apply bottom-20 left-1/2 transform -translate-x-1/2;

  /* Esquerda */
  @apply bottom-20 left-4;
}
```

### Tamanho do FAB

```css
.fab {
  /* Tamanho padrão */
  @apply w-14 h-14;

  /* Maior */
  @apply w-16 h-16;

  /* Menor */
  @apply w-12 h-12;
}

.fab-icon {
  /* Ajuste o ícone também */
  @apply w-7 h-7; /* ou w-8 h-8 para maior */
}
```

### Espaçamento Inferior das Views

Nos arquivos de views (`Dashboard.vue`, `Transactions.vue`, etc.):

```css
.main-content {
  /* Padrão */
  @apply pb-20;

  /* Mais espaço */
  @apply pb-24;

  /* Menos espaço */
  @apply pb-16;
}
```

## 🎯 Ícones do Tab Bar

### Alterar Ícones

No `src/components/ui/TabBar.vue`, você pode trocar os SVGs:

```vue
<!-- Exemplo: Trocar ícone de Dashboard por outro -->
<svg
  v-if="tab.icon === 'home'"
  class="tab-icon"
  fill="none"
  stroke="currentColor"
  viewBox="0 0 24 24"
>
  <!-- Cole aqui o path SVG do novo ícone -->
  <path d="..." />
</svg>
```

**Fonte de ícones recomendada:** [Heroicons](https://heroicons.com/)

### Adicionar Nova Aba

No `src/components/ui/TabBar.vue`:

```typescript
const tabs: TabItem[] = [
  {
    name: 'Dashboard',
    path: '/',
    icon: 'home',
    label: 'Início',
  },
  {
    name: 'Transactions',
    path: '/transactions',
    icon: 'transactions',
    label: 'Transações',
  },
  {
    name: 'Recurring',
    path: '/recurring',
    icon: 'recurring',
    label: 'Fixas',
  },
  // Nova aba
  {
    name: 'Profile',
    path: '/profile',
    icon: 'profile', // Adicione o SVG correspondente
    label: 'Perfil',
  },
];
```

## ✨ Animações

### Velocidade das Transições

No `src/App.vue`:

```css
.page-enter-active,
.page-leave-active {
  /* Padrão: 300ms */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  /* Mais rápido */
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  /* Mais lento */
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Animação do FAB

No `src/components/ui/FloatingActionButton.vue`:

```css
@keyframes fab-enter {
  from {
    opacity: 0;
    transform: scale(0) rotate(-180deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

.fab {
  /* Ajuste a duração */
  animation: fab-enter 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Sem animação de entrada */
  /* animation: none; */
}
```

### Efeito Hover no Tab Bar

```css
.tab-item:hover {
  @apply bg-gray-50; /* Adiciona fundo ao hover */
}

.tab-item:hover .tab-icon {
  @apply transform scale-110; /* Aumenta o ícone */
}
```

## 📝 Textos e Labels

### Labels do Tab Bar

No `src/components/ui/TabBar.vue`:

```typescript
const tabs: TabItem[] = [
  {
    name: 'Dashboard',
    path: '/',
    icon: 'home',
    label: 'Casa', // Altere o texto aqui
  },
  // ...
];
```

### Tamanho dos Labels

```css
.tab-label {
  @apply text-xs; /* Padrão */

  /* Maior */
  @apply text-sm;

  /* Menor */
  @apply text-[10px];
}
```

### Esconder Labels (Apenas Ícones)

```css
.tab-label {
  @apply hidden; /* Esconde completamente */
}

/* Ajuste o padding do ícone */
.tab-icon {
  @apply mb-0; /* Remove margem inferior */
}
```

## 🔘 Botões e Interações

### Área de Toque Mínima

No `src/style.css`:

```css
@media (max-width: 768px) {
  .btn {
    /* Padrão: 44px (recomendado Apple/Google) */
    min-height: 44px;

    /* Maior para melhor acessibilidade */
    min-height: 48px;
  }
}
```

### Feedback Tátil Visual

Adicione classes para feedback:

```css
/* Em qualquer botão/elemento interativo */
.interactive-element {
  @apply active:scale-95; /* Reduz ao clicar */
  @apply active:opacity-75; /* Opacity ao clicar */
  @apply transition-all duration-150; /* Suaviza */
}
```

## 📱 Responsividade

### Breakpoint Mobile/Desktop

Altere o breakpoint no CSS se necessário:

```css
/* Padrão: 768px */
@media (max-width: 768px) {
  /* Mobile */
}

/* Para tablets maiores: */
@media (max-width: 1024px) {
  /* Considera tablet como mobile */
}
```

### Padding Mobile

```css
.main-content {
  /* Padrão */
  @apply px-4;

  /* Mais largo (menos padding) */
  @apply px-2;

  /* Mais estreito (mais padding) */
  @apply px-6;
}
```

## 🎭 Header Mobile

### Altura do Header

No `src/components/ui/MobileHeader.vue`:

```css
.mobile-header-content {
  /* Padrão */
  @apply py-3;

  /* Maior */
  @apply py-4;

  /* Menor */
  @apply py-2;
}
```

### Esconder Subtítulo

```vue
<template>
  <header class="mobile-header">
    <div class="mobile-header-content">
      <div class="mobile-header-left">
        <h1 class="mobile-header-title">{{ title }}</h1>
        <!-- Comente ou remova esta linha -->
        <!-- <p v-if="subtitle" class="mobile-header-subtitle">{{ subtitle }}</p> -->
      </div>
    </div>
  </header>
</template>
```

## 🌈 Gradientes e Efeitos

### Adicionar Gradiente ao Tab Bar

```css
.tab-bar {
  background: linear-gradient(to top, white, #f9fafb);
}
```

### Adicionar Blur ao Header

```css
.mobile-header {
  @apply backdrop-blur-md bg-white/90;
}
```

### Sombras Personalizadas

```css
.tab-bar {
  /* Shadow padrão */
  @apply shadow-lg;

  /* Shadow mais sutil */
  @apply shadow-md;

  /* Shadow customizada */
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}
```

## 🔧 Configurações Avançadas

### Desabilitar Transições de Página

No `src/App.vue`:

```vue
<!-- Remova o Transition wrapper -->
<RouterView v-slot="{ Component }">
  <component :is="Component" />
</RouterView>
```

### Mudar Direção da Animação

```css
/* Slide da direita para esquerda */
.page-enter-from {
  transform: translateX(100%);
}

.page-leave-to {
  transform: translateX(-100%);
}

/* Slide de cima para baixo */
.page-enter-from {
  transform: translateY(-100%);
}

.page-leave-to {
  transform: translateY(100%);
}
```

### Adicionar Haptic Feedback (PWA)

```typescript
// Em qualquer método de clique
const handleClick = () => {
  // Vibração simples
  if ('vibrate' in navigator) {
    navigator.vibrate(10); // 10ms
  }

  // Sua lógica aqui
};
```

## 📋 Checklist de Customização

- [ ] Alterar cores do tema
- [ ] Ajustar altura do Tab Bar
- [ ] Posicionar FAB conforme preferência
- [ ] Customizar ícones
- [ ] Ajustar velocidade de animações
- [ ] Configurar labels do Tab Bar
- [ ] Ajustar espaçamentos
- [ ] Testar em diferentes tamanhos de tela
- [ ] Verificar acessibilidade (área de toque)
- [ ] Testar performance

## 🎯 Exemplos Práticos

### Tema "Minimalista"

```css
/* Tab Bar sem linha superior */
.tab-item.active::before {
  @apply hidden;
}

/* Labels maiores */
.tab-label {
  @apply text-sm font-semibold;
}

/* FAB menor e discreto */
.fab {
  @apply w-12 h-12 bg-gray-700;
}
```

### Tema "Vibrante"

```css
/* Cores chamativas */
.tab-item.active {
  @apply text-pink-600;
}

/* Gradiente no FAB */
.fab {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Animações mais dramáticas */
.tab-item.active .tab-icon {
  @apply transform scale-125 rotate-12;
}
```

### Tema "Corporativo"

```css
/* Cores neutras */
.tab-item.active {
  @apply text-blue-800;
}

/* FAB discreto */
.fab {
  @apply bg-blue-800 shadow-md;
}

/* Sem animações elaboradas */
.fab {
  animation: none;
}
```

## 📚 Recursos Úteis

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Heroicons](https://heroicons.com/) - Ícones SVG
- [Color Hunt](https://colorhunt.co/) - Paletas de cores
- [Coolors](https://coolors.co/) - Gerador de paletas
- [CSS Tricks](https://css-tricks.com/) - Tutoriais CSS

## 💡 Dicas Finais

1. **Teste sempre em dispositivos reais** após customizações
2. **Mantenha áreas de toque ≥ 44px** para boa acessibilidade
3. **Use cores com bom contraste** (WCAG AA ou superior)
4. **Evite animações muito lentas** (< 300ms é ideal)
5. **Mantenha consistência visual** em toda a aplicação

---

Divirta-se customizando! 🎨
