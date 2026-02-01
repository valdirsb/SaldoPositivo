# PWA - Guia Rápido 🚀

## ✅ O que foi implementado?

Seu app agora é uma **PWA completa** com:

- 📱 **Instalável** em qualquer dispositivo
- 🔌 **Funciona offline**
- 🔄 **Atualizações automáticas**
- ⚡ **Performance otimizada**
- 🎨 **Ícones personalizados**

## 🎯 Como testar?

### 1. Desenvolvimento

```bash
cd frontend
npm run dev
```

Acesse: http://localhost:5173

**Nota**: O PWA funciona mesmo em desenvolvimento!

### 2. Produção (recomendado para teste completo)

```bash
cd frontend
npm run build
npm run preview
```

Acesse: http://localhost:4173

### 3. Instalar no Dispositivo

#### Chrome/Edge (Desktop/Android)
1. Abra o app no navegador
2. Procure o ícone de instalação (⊕) na barra de endereços
3. Ou clique no banner de instalação que aparece
4. Clique em "Instalar"

#### Safari (iOS/Mac)
1. Abra o app no Safari
2. Toque em Compartilhar (□↑)
3. "Adicionar à Tela de Início"
4. Confirme

### 4. Testar Offline

1. Abra o app (instalado ou no navegador)
2. Chrome DevTools → Network → Offline
3. Recarregue a página
4. ✅ O app deve continuar funcionando!

## 🔍 Verificar Instalação

### Chrome DevTools

1. **F12** → **Application**
2. Verifique:
   - **Manifest**: Deve mostrar todas as informações
   - **Service Workers**: Deve estar "activated and running"
   - **Cache Storage**: Deve ter entries cacheados

### Lighthouse

1. **F12** → **Lighthouse**
2. Selecione **Progressive Web App**
3. **Generate report**
4. Score deve ser **> 90**

## 📱 Recursos PWA

### Banners Automáticos

O app mostra automaticamente:

- 💡 **Banner de instalação** - Quando pode ser instalado
- 🔄 **Banner de atualização** - Quando há nova versão
- ✅ **Banner offline** - Quando está pronto para uso offline

### Composable `usePWA()`

Use em qualquer componente:

```vue
<script setup lang="ts">
import { usePWA } from '@/composables/usePWA';

const {
  // Estado
  isInstalled,      // App está instalado?
  isStandalone,     // Rodando como PWA?
  canInstall,       // Pode instalar?
  needRefresh,      // Tem atualização?
  offlineReady,     // Pronto para offline?

  // Métodos
  promptInstall,    // Mostrar prompt de instalação
  updateApp,        // Atualizar app
} = usePWA();
</script>

<template>
  <div>
    <p v-if="isStandalone">Rodando como PWA! 🎉</p>
    <button v-if="canInstall" @click="promptInstall">
      Instalar App
    </button>
    <button v-if="needRefresh" @click="updateApp">
      Atualizar App
    </button>
  </div>
</template>
```

## 🎨 Personalizar Ícones

### Método 1: Editar SVG e Gerar

```bash
# 1. Edite o ícone
nano frontend/public/icon.svg

# 2. Gere os PNGs
cd frontend
npm run generate:icons
```

### Método 2: Usar Ferramenta Online

1. Acesse: https://realfavicongenerator.net/
2. Upload do seu logo/ícone
3. Configure as opções
4. Download e substitua os arquivos em `frontend/public/`

## 🚀 Deploy em Produção

### ⚠️ Importante: HTTPS Obrigatório!

PWA **só funciona com HTTPS** (exceto localhost).

### Opção 1: Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

**Configuração automática:**
- ✅ HTTPS
- ✅ CDN global
- ✅ Deploy automático no git push

### Opção 2: Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod
```

### Opção 3: GitHub Pages

1. Habilite GitHub Pages no repositório
2. Configure para deploy da pasta `dist`
3. Adicione domínio customizado (para HTTPS)

## 🐛 Problemas Comuns

### "Não consigo instalar o app"

✅ **Solução**:
- Verifique se está em HTTPS (ou localhost)
- Verifique o manifest no DevTools → Application
- Limpe o cache e recarregue

### "Service Worker não registra"

✅ **Solução**:
- Verifique o console por erros
- DevTools → Application → Service Workers
- Clique em "Unregister" e recarregue

### "App não funciona offline"

✅ **Solução**:
- Verifique se o SW está ativo
- DevTools → Application → Cache Storage
- Verifique se os assets estão cacheados

### "Ícones não aparecem"

✅ **Solução**:
```bash
cd frontend
npm run generate:icons
```

## 📚 Próximos Passos

1. ✅ **Screenshots**: Tire prints e adicione em `frontend/public/`
   - `screenshot-desktop.png` (1280x720)
   - `screenshot-mobile.png` (750x1334)

2. ✅ **Favicon.ico**: Gere em https://favicon.io/

3. ✅ **Testes**: Teste em diferentes dispositivos

4. ✅ **Deploy**: Faça deploy em HTTPS

5. 📖 **Documentação Completa**: Veja [PWA_GUIDE.md](./PWA_GUIDE.md)

## 🎉 Pronto!

Seu app agora é uma PWA completa e moderna!

**Teste agora:**
```bash
cd frontend
npm run dev
```

Depois abra http://localhost:5173 e veja o banner de instalação! 🚀
