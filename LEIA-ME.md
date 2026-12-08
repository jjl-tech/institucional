# Novo site Takeizi

Site estático (HTML, CSS e JS puros, sem dependências). Abra `index.html` no navegador ou publique a pasta inteira em qualquer hospedagem.

```
index.html
assets/css/styles.css   cores, tipografia e layout
assets/js/main.js       menu mobile, animações, fotos opcionais e formulário
assets/img/             logo e favicon (vindos do site atual)
assets/img/fotos/       fotos opcionais (ver abaixo)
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

## Fotos opcionais
Basta salvar o arquivo em `assets/img/fotos/` com o nome exato abaixo: ele aparece sozinho. Sem o arquivo, o espaço fica oculto.
As fotos atuais foram geradas no Google Flow em formato vertical (9:16) e otimizadas para 960 × 1720 px (130–190 KB cada).
Os originais em alta resolução estão em `../takeizi-fotos-originais/` (fora da pasta do site; não precisam ser publicados).
No computador as fotos ficam ao lado do conteúdo; no celular viram uma faixa horizontal. O ponto de foco de cada recorte
é definido em `data-pos` no `index.html` (ex.: `data-pos="53% 42%"` = horizontal, vertical).
Para trocar uma foto, use de preferência o mesmo formato vertical, com até ~300 KB.

| Arquivo | Onde aparece |
|---|---|
| `processo-reuniao.jpg` | Seção "Como funciona", ao lado das 4 etapas (acima delas no celular) |
| `exemplo-distribuidora.jpg` | Topo do card "Distribuidora" |
| `exemplo-escritorio.jpg` | Topo do card "Escritório de serviços" |
| `exemplo-loja-online.jpg` | Topo do card "Loja com vendas online" |
| `exemplo-servicos.jpg` | Topo do card "Prestador de serviços" |

Se decidir não usar alguma foto, apague o elemento com `data-photo` correspondente no `index.html`.

### Fotos dentro das telas da seção "Soluções" (`assets/img/mockups/`)
Mesmo funcionamento: sem o arquivo, a tela ilustrativa aparece sozinha, sem foto.

| Arquivo | Onde aparece | Formato |
|---|---|---|
| `diagnostico-mesa.jpg` | Atrás do relatório no bloco "Consultoria e diagnóstico" | 16:9 |
| `integracao-estoque.jpg` | Atrás das ferramentas no bloco "Integrações" | 16:9 |
| `loja-banner.jpg` | Banner da loja no bloco "Lojas virtuais" | 16:9 |
| `produto-1.jpg` a `produto-4.jpg` | Vitrine do bloco "Lojas virtuais" (frasco, kit presente, caneca, caderno) | 1:1 (ou 16:9) |

Para reduzir o peso, deixe cada uma com ~800 px de largura (miniaturas: ~300 px).

### Fotos da seção "Segmentos" (`assets/img/segmentos/`)
Mesmo funcionamento: sem o arquivo, o card aparece em azul com ícone. Nomes: `clinicas`, `distribuidoras`, `industrias`,
`imobiliarias`, `lojas`, `hospitais`, `contabilidade`, `advocacia`, `servicos`, `restaurantes`, `franquias` (todos `.jpg`, vertical).
Os prompts para o Google Flow estão em `../prompts-segmentos.md` (fora da pasta do site).

## O que falta fornecer ou confirmar
1. **Foto da equipe (opcional)**: a seção "Sobre" usa um cartão da marca (+7 anos e a trajetória). Se um dia tiver uma foto real da equipe ou do escritório, ela pode substituir o cartão. Não use foto gerada por IA para representar a equipe.
2. **Cases reais e depoimentos**: os exemplos estão marcados como cenários ilustrativos. Substitua quando houver projetos autorizados.
3. **Formatos**: se quiser, detalhe duração e entregáveis (ex.: "conversa de 30 minutos", "4 a 6 semanas"). Hoje o site não promete prazos.
4. **Formulário**: hoje ele abre o WhatsApp com a mensagem pronta. Para receber por e-mail/CRM, ligue a um serviço de formulários em `assets/js/main.js`.
5. **Política de Privacidade** e CNPJ: há comentários indicando onde colocar os links no formulário e no rodapé.
6. **Métricas**: Google Analytics (G-Z56WJ7XMXF) e Microsoft Clarity (fvwyfd58kq) já estão no `<head>` e só carregam após o "Aceitar" do aviso de cookies (não carregam em localhost). A Política de Privacidade está em `privacidade.html` (linkada no aviso, no formulário e no rodapé). Falta incluir razão social e CNPJ e pedir revisão de um advogado.
7. **Imagem de compartilhamento** (og:image 1200×630) atualizada com o novo posicionamento.
