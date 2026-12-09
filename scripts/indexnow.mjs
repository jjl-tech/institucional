// Envia todas as URLs do sitemap publicado ao IndexNow (Bing, Yandex, Seznam e Naver; o Google não usa).
// Rode depois de um deploy que mude conteúdo:
//   npm run indexnow             (envia)
//   npm run indexnow -- --dry-run (só mostra o que seria enviado)
// A GitHub Action .github/workflows/indexnow.yml roda isto sozinha a cada deploy de produção que dá certo.
import { readdir, readFile } from 'node:fs/promises';

const SITE_URL = (process.env.INDEXNOW_SITE_URL ?? 'https://www.takeizi.com.br').replace(/\/$/, '');
const ROOT_DIR = new URL('../', import.meta.url);
const KEY_FILE = /^([a-f0-9]{32})\.txt$/;

async function findKey() {
  for (const file of await readdir(ROOT_DIR)) {
    const match = KEY_FILE.exec(file);
    if (match && (await readFile(new URL(file, ROOT_DIR), 'utf8')).trim() === match[1]) {
      return match[1];
    }
  }
  throw new Error('Arquivo de chave do IndexNow não encontrado (<32 hex>.txt na raiz, contendo o próprio nome).');
}

const key = await findKey();
const keyLocation = `${SITE_URL}/${key}.txt`;

// O IndexNow responde 403 se a chave não estiver publicada, então confere antes de enviar.
const keyResponse = await fetch(keyLocation);
if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) {
  throw new Error(`A chave não está publicada em ${keyLocation}. Faça o deploy (e confira o domínio) antes.`);
}

const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
if (urlList.length === 0) {
  throw new Error('O sitemap não tem nenhuma <loc>.');
}

const payload = { host: new URL(SITE_URL).host, key, keyLocation, urlList };
if (process.argv.includes('--dry-run')) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
// 200: aceito. 202: aceito, validação da chave pendente.
console.log(`IndexNow: ${response.status} ${response.statusText} para ${urlList.length} URLs`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
