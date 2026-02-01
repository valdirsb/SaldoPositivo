# Guia PWA - Plano de Despesas

## 📱 O que é PWA?

Progressive Web App (PWA) é uma aplicação web que oferece uma experiência similar a aplicativos nativos, com recursos como:

- ✅ **Instalação no dispositivo** - Adicione à tela inicial
- ✅ **Uso offline** - Funciona mesmo sem internet
- ✅ **Atualizações automáticas** - Sempre na última versão
- ✅ **Notificações** - Receba alertas importantes (futuro)
- ✅ **Performance** - Carregamento rápido com cache inteligente
- ✅ **Multiplataforma** - Funciona em Android, iOS, Windows, Mac, Linux

## 🚀 Recursos Implementados

### 1. Service Worker
- **Cache inteligente** de assets estáticos (JS, CSS, HTML)
- **Cache de API** com estratégia NetworkFirst
- **Atualizações automáticas** em background
- **Limpeza automática** de caches antigos

### 2. Manifest
- **Ícones** em múltiplos tamanhos (192x192, 512x512)
- **Nome** e descrição da aplicação
- **Cores** de tema e background
- **Modo de exibição** standalone (fullscreen)
- **Orientação** portrait preferencial

### 3. Componentes
- **PWAPrompt** - Notifica sobre instalação e atualizações
- **usePWA** - Composable para gerenciar funcionalidades PWA

## 📦 Instalação no Dispositivo

### Android (Chrome/Edge)
1. Abra o app no navegador
2. Toque no menu (⋮) → "Instalar app" ou "Adicionar à tela inicial"
3. Confirme a instalação
4. O ícone aparecerá na tela inicial

### iOS (Safari)
1. Abra o app no Safari
2. Toque no ícone de compartilhar (□↑)
3. Role para baixo e toque em "Adicionar à Tela de Início"
4. Confirme o nome e toque em "Adicionar"

### Desktop (Chrome/Edge)
1. Abra o app no navegador
2. Clique no ícone de instalação (⊕) na barra de endereços
3. Ou vá em Menu → "Instalar Plano de Despesas"
4. O app será adicionado às suas aplicações

## 🔧 Desenvolvimento

### Scripts NPM

```bash
# Gerar ícones PWA a partir do icon.svg
npm run generate:icons

# Desenvolvimento com PWA habilitado
npm run dev

# Build de produção
npm run build

# Preview do build (com PWA)
npm run preview
```

### Estrutura de Arquivos

```
frontend/
├── public/
│   ├── icon.svg                    # Ícone fonte (editável)
│   ├── pwa-192x192.png            # Ícone 192x192 (gerado)
│   ├── pwa-512x512.png            # Ícone 512x512 (gerado)
│   ├── apple-touch-icon.png       # Ícone iOS (gerado)
│   ├── favicon-32x32.png          # Favicon 32x32 (gerado)
│   ├── favicon-16x16.png          # Favicon 16x16 (gerado)
│   ├── favicon.ico                # Favicon (manual)
│   ├── mask-icon.svg              # Ícone Safari pinned tabs
│   ├── screenshot-desktop.png     # Screenshot desktop
│   └── screenshot-mobile.png      # Screenshot mobile
├── scripts/
│   └── generate-pwa-icons.js      # Script para gerar ícones
├── src/
│   ├── components/ui/
│   │   └── PWAPrompt.vue          # Componente de notificações PWA
│   └── composables/
│       └── usePWA.ts              # Composable PWA
└── vite.config.ts                 # Configuração PWA
```

### Personalizar Ícones

1. **Edite o SVG fonte:**
```bash
# Abra e edite
frontend/public/icon.svg
```

2. **Gere os PNGs:**
```bash
cd frontend
npm run generate:icons
```

3. **Gere o favicon.ico (opcional):**
   - Use: https://realfavicongenerator.net/
   - Ou: https://favicon.io/

### Configuração do Service Worker

A configuração está em `vite.config.ts`:

```typescript
VitePWA({
  registerType: 'autoUpdate',  // Atualização automática
  workbox: {
    globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
    runtimeCaching: [
      // Cache de fontes
      {
        urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
        handler: 'CacheFirst',
        options: { /* ... */ }
      },
      // Cache de API
      {
        urlPattern: /\/api\/.*/i,
        handler: 'NetworkFirst',  // Rede primeiro, cache como fallback
        options: {
          cacheName: 'api-cache',
          networkTimeoutSeconds: 10,
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 300,  // 5 minutos
          }
        }
      }
    ]
  }
})
```

## 🎨 Estratégias de Cache

### CacheFirst (Fontes)
```
1. Busca no cache
2. Se não encontrar, busca na rede
3. Salva no cache para próximas vezes
✅ Ideal para: recursos que não mudam (fontes, imagens)
```

### NetworkFirst (API)
```
1. Tenta buscar na rede (timeout 10s)
2. Se falhar, busca no cache
3. Atualiza o cache com a resposta da rede
✅ Ideal para: dados que mudam frequentemente
```

### StaleWhileRevalidate (Futuro)
```
1. Retorna do cache imediatamente
2. Busca na rede em background
3. Atualiza o cache para próxima vez
✅ Ideal para: conteúdo que pode estar um pouco desatualizado
```

## 📸 Screenshots

Para melhor listagem nas lojas de apps, adicione screenshots:

### Desktop (1280x720)
```bash
# Tire um print da aplicação em desktop
# Salve como: frontend/public/screenshot-desktop.png
```

### Mobile (750x1334)
```bash
# Tire um print da aplicação em mobile
# Salve como: frontend/public/screenshot-mobile.png
```

## 🧪 Testando PWA

### Localmente

1. **Build de produção:**
```bash
npm run build
npm run preview
```

2. **Teste instalação:**
   - Chrome DevTools → Application → Manifest
   - Verifique se todos os campos estão corretos
   - Clique em "Install"

3. **Teste Service Worker:**
   - Chrome DevTools → Application → Service Workers
   - Verifique se está "activated and running"
   - Teste offline: Network → Offline

### Lighthouse (Chrome DevTools)

1. Abra Chrome DevTools
2. Vá em "Lighthouse"
3. Selecione "Progressive Web App"
4. Execute a auditoria
5. Corrija problemas se houver

### Checklist PWA

- [ ] Manifest válido com todos os campos
- [ ] Ícones em todos os tamanhos necessários
- [ ] Service Worker registrado e ativo
- [ ] HTTPS em produção (obrigatório)
- [ ] Funciona offline (pelo menos página inicial)
- [ ] Meta tags de viewport
- [ ] Theme color configurado
- [ ] Lighthouse score > 90

## 🌐 Deploy (Importante!)

### ⚠️ HTTPS Obrigatório

PWA **só funciona em HTTPS** (exceto localhost). Certifique-se de:

1. **Usar HTTPS em produção**
2. **Redirecionar HTTP → HTTPS**
3. **Certificado SSL válido**

### Provedores Recomendados

Todos já incluem HTTPS gratuitamente:

- **Vercel** (recomendado para frontend)
- **Netlify** (alternativa excelente)
- **Cloudflare Pages**
- **GitHub Pages** (com domínio customizado)

### Configuração Nginx (se self-hosted)

```nginx
server {
    listen 80;
    server_name seudominio.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name seudominio.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    # Headers importantes para PWA
    add_header Cache-Control "public, max-age=31536000" always;

    location /sw.js {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    location / {
        root /var/www/plano-despesas;
        try_files $uri $uri/ /index.html;
    }
}
```

## 🔄 Atualizações

### Como Funciona

1. Service Worker verifica atualizações a cada 60 minutos
2. Se houver nova versão, baixa em background
3. PWAPrompt notifica o usuário
4. Usuário clica em "Atualizar agora"
5. App recarrega com nova versão

### Forçar Atualização

```typescript
import { usePWA } from '@/composables/usePWA';

const { updateApp } = usePWA();

// Em qualquer lugar do app
await updateApp();
```

## 🐛 Troubleshooting

### PWA não instala

1. Verifique se está em HTTPS
2. Verifique manifest no DevTools
3. Verifique se todos os ícones existem
4. Limpe o cache e recarregue

### Service Worker não registra

1. Verifique console por erros
2. DevTools → Application → Service Workers
3. Clique em "Unregister" e recarregue
4. Verifique se workbox está instalado

### App não funciona offline

1. Verifique estratégia de cache no vite.config.ts
2. DevTools → Application → Cache Storage
3. Verifique se os assets estão sendo cacheados
4. Teste com Network → Offline

### Ícones não aparecem

1. Execute `npm run generate:icons`
2. Verifique se os arquivos PNG foram gerados
3. Limpe o cache do navegador
4. Verifique caminhos no manifest

## 📚 Recursos Adicionais

### Documentação

- [web.dev - PWA](https://web.dev/progressive-web-apps/)
- [MDN - PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Vite Plugin PWA](https://vite-pwa-org.netlify.app/)
- [Workbox](https://developers.google.com/web/tools/workbox)

### Ferramentas

- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [PWA Builder](https://www.pwabuilder.com/)
- [Favicon Generator](https://realfavicongenerator.net/)
- [App Manifest Generator](https://app-manifest.firebaseapp.com/)

### Testes

- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)

## 🎯 Próximos Passos

### Funcionalidades Futuras

- [ ] **Push Notifications** - Notificar sobre vencimentos
- [ ] **Background Sync** - Sincronizar dados em background
- [ ] **Compartilhamento** - Share API para compartilhar relatórios
- [ ] **App Shortcuts** - Atalhos na tela inicial
- [ ] **Badge API** - Mostrar número de pendências
- [ ] **File System Access** - Exportar/importar dados

### Melhorias de Performance

- [ ] Pré-cache de rotas mais acessadas
- [ ] Lazy load de componentes pesados
- [ ] Otimização de imagens
- [ ] Code splitting por rota
- [ ] Compressão Brotli/Gzip

---

## 🤝 Contribuindo

Encontrou algum problema ou tem sugestões? Abra uma issue!

## 📄 Licença

Este projeto está sob a licença MIT.
