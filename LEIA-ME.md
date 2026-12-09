# Novo site Takeizi

Site estático (HTML, CSS e JS puros, sem dependências), publicado na Vercel a partir da branch `main`.
`npm run build` copia os arquivos públicos para `dist/`. Para ver localmente com os links funcionando
(`/privacidade`, fontes), sirva a pasta: `npm run build && npx serve dist`.

```
index.html              página inicial (inclui os dados estruturados JSON-LD no <head>)
privacidade.html        política de privacidade (publicada em /privacidade)
assets/css/styles.css   cores, tipografia e layout
assets/js/main.js       menu mobile, animações, carrosséis, aviso de cookies e formulário
assets/fonts/           Inter e Quicksand servidas pelo próprio site (WOFF2)
assets/img/             logo, favicon, imagem de compartilhamento e fotos (WebP)
llms.txt                resumo do site para assistentes de IA
<32 hex>.txt            chave do IndexNow (não renomear)
scripts/indexnow.mjs    avisa o Bing das URLs do sitemap
```

## Estrutura da página
Início (diagrama do fluxo) · O problema (01/02/03) · Soluções (blocos com telas ilustrativas) · Como funciona · Exemplos ·
Segmentos · Formatos (diagnóstico gratuito, consultoria, piloto, projeto completo) · Sobre · Perguntas frequentes · Contato.

## Identidade preservada (extraída de takeizi.com.br)
- Logo original em SVG (`assets/img/logo-takeizi.svg`) e favicon "T".
- Azul `#006dfe` + índigo `#1407b3` em degradê 45°, fundos `#f5f8ff` / `#edf2ff`, bordas `#d8e3fe`.
- Fonte Quicksand nos títulos (Inter no texto corrido, para facilitar a leitura).
- Faixas em degradê, como no site atual.
- Padrão das seções: etiqueta com traço azul, título grande alinhado à esquerda e números grandes preenchidos em azul (01, 02, 03...).

## Fotos
As fotos ficam no HTML como `<img loading="lazy">` em WebP, com largura e altura declaradas (o navegador só baixa
quando a foto está perto de aparecer). Para trocar uma foto, gere o WebP com o mesmo nome e substitua o arquivo:

```bash
# fotos verticais (assets/img/fotos/): versão grande e versão de 480 px
cwebp -q 74 -m 6 -sharp_yuv -resize 960 0 original.jpg -o assets/img/fotos/NOME.webp
cwebp -q 74 -m 6 -sharp_yuv -resize 480 0 original.jpg -o assets/img/fotos/NOME-480.webp
# segmentos (600 px) e produtos (400 px)
cwebp -q 72 -m 6 -sharp_yuv -resize 600 0 original.jpg -o assets/img/segmentos/NOME.webp
```

Para uma foto nova, copie um `<img>` vizinho no `index.html` e ajuste `src`, `srcset`, `width`, `height` e `alt`.
O ponto de foco do recorte fica em `style="object-position: X% Y%"`.
Os originais em alta resolução estão em `../takeizi-fotos-originais/` (fora do site).

## SEO, GEO e IndexNow
- **Título, descrição e compartilhamento**: no `<head>` de cada página. A imagem de compartilhamento é `assets/img/og-takeizi.jpg` (1200×630).
- **Dados estruturados**: o bloco JSON-LD no `<head>` do `index.html` descreve a empresa, o site e as perguntas frequentes.
  Ao mudar uma pergunta ou resposta na seção `#duvidas`, mude também no JSON-LD (precisam ser iguais) e no `llms.txt`.
- **llms.txt**: resumo em texto para assistentes de IA. Atualize quando mudar serviços, formatos ou contato.
- **Sitemap**: `sitemap.xml`; atualize o `<lastmod>` quando o conteúdo mudar.
- **IndexNow (Bing)**: a GitHub Action `.github/workflows/indexnow.yml` roda `npm run indexnow` a cada deploy de produção
  que dá certo. Para rodar à mão: `npm run indexnow` (ou `npm run indexnow -- --dry-run` para só ver o envio).

## O que falta fornecer ou confirmar
1. **Foto da equipe (opcional)**: a seção "Sobre" usa um cartão da marca (+7 anos e a trajetória). Se um dia tiver uma foto real da equipe ou do escritório, ela pode substituir o cartão. Não use foto gerada por IA para representar a equipe.
2. **Cases reais e depoimentos**: os exemplos estão marcados como cenários ilustrativos. Substitua quando houver projetos autorizados.
3. **Formatos**: se quiser, detalhe duração e entregáveis (ex.: "conversa de 30 minutos", "4 a 6 semanas"). Hoje o site não promete prazos.
4. **Formulário**: hoje ele abre o WhatsApp com a mensagem pronta. Para receber por e-mail/CRM, ligue a um serviço de formulários em `assets/js/main.js`.
5. **Política de Privacidade** e CNPJ: há comentários indicando onde colocar os links no formulário e no rodapé.
6. **Métricas**: Google Analytics (G-Z56WJ7XMXF) e Microsoft Clarity (fvwyfd58kq) já estão no `<head>` e só carregam após o "Aceitar" do aviso de cookies (não carregam em localhost). A Política de Privacidade está em `privacidade.html` (linkada no aviso, no formulário e no rodapé). Falta incluir razão social e CNPJ e pedir revisão de um advogado.
7. **Imagem de compartilhamento**: feita em `assets/img/og-takeizi.jpg`. Troque se quiser uma versão com foto ou outra arte.
