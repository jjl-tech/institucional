// Copia só os arquivos públicos do site para dist/ (o que a Vercel publica).
// Assim arquivos internos, como o LEIA-ME.md, não ficam acessíveis no site.
import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const publicos = ['index.html', 'privacidade.html', 'assets', 'robots.txt', 'sitemap.xml'];

function copiar(origem, destino) {
  if (statSync(origem).isDirectory()) {
    mkdirSync(destino, { recursive: true });
    for (const nome of readdirSync(origem)) copiar(join(origem, nome), join(destino, nome));
  } else {
    copyFileSync(origem, destino);
  }
}

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const item of publicos) copiar(item, join('dist', item));
console.log('Site copiado para dist/:', publicos.join(', '));
