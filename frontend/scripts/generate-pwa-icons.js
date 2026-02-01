/**
 * Script para gerar ícones PWA em diferentes tamanhos
 *
 * Uso: node scripts/generate-pwa-icons.js
 *
 * Requer: sharp (npm install -D sharp)
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuração dos ícones
const sizes = [
  { name: 'pwa-192x192.png', size: 192 },
  { name: 'pwa-512x512.png', size: 512 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-16x16.png', size: 16 },
];

async function generateIcons() {
  try {
    // Tenta importar sharp
    const sharp = (await import('sharp')).default;

    const svgPath = resolve(__dirname, '../public/icon.svg');
    const svgBuffer = readFileSync(svgPath);

    console.log('🎨 Gerando ícones PWA...\n');

    for (const { name, size } of sizes) {
      const outputPath = resolve(__dirname, '../public', name);

      await sharp(svgBuffer)
        .resize(size, size)
        .png()
        .toFile(outputPath);

      console.log(`✅ Gerado: ${name} (${size}x${size})`);
    }

    console.log('\n🎉 Todos os ícones foram gerados com sucesso!');
    console.log('\n📝 Próximos passos:');
    console.log('1. Para gerar favicon.ico, use uma ferramenta online ou:');
    console.log('   https://realfavicongenerator.net/');
    console.log('2. Para screenshots, tire prints da aplicação e salve como:');
    console.log('   - screenshot-desktop.png (1280x720)');
    console.log('   - screenshot-mobile.png (750x1334)');

  } catch (error) {
    if (error.code === 'ERR_MODULE_NOT_FOUND') {
      console.error('❌ Sharp não está instalado.');
      console.error('\n📦 Instale com: npm install -D sharp\n');
      console.error('Alternativamente, você pode:');
      console.error('1. Usar https://realfavicongenerator.net/ para gerar os ícones');
      console.error('2. Ou converter manualmente o icon.svg para PNG nos tamanhos:');
      sizes.forEach(({ name, size }) => {
        console.error(`   - ${name}: ${size}x${size}`);
      });
    } else {
      console.error('❌ Erro ao gerar ícones:', error);
    }
    process.exit(1);
  }
}

generateIcons();
