# Site da Pictures Publicidade e Produções

Site da Pictures, produtora de Curitiba: filmes e identidade visual. HTML, CSS e JavaScript estáticos, sem framework e sem etapa de build.

## Ver localmente

```
npx serve public
```

Abra o endereço que aparecer no terminal. Abrir o arquivo HTML direto no navegador não funciona, porque os caminhos começam em `/`.

## Pastas

```
public/                      o que vai para o ar
  index.html · filmes.html · identidade-visual.html · contato.html · 404.html
  identidade-visual/         uma página por projeto
  assets/css/tokens.css      cores, fontes e medidas (toda cor sai daqui)
  assets/css/site.css        o visual do site
  assets/js/config.js        WhatsApp, e-mail, Instagram e LinkedIn
  assets/js/midia.js         vídeos do player, por ID
  assets/js/site.js          contatos, player, formulário e medição da Vercel
  assets/img/                logo, favicons, capas dos filmes e imagens dos projetos
  assets/video/              showreel, filmes do player e animações dos projetos (até 20 MB cada)
  assets/fonts/              Fraunces e Archivo (licença livre OFL, nos arquivos LICENSE)
docs/prototipo-site-pictures.html   protótipo aprovado, referência visual
vercel.json                  URLs limpas, cache e redirecionamentos
PENDENCIAS.md                o que é provisório e o que falta confirmar
```

## Como editar

- **Contato:** mude em `config.js`; os links das páginas são preenchidos a partir dele. O WhatsApp e o e-mail também estão no `<noscript>` de `contato.html`, para quem está sem JavaScript.
- **Vídeo:** preencha `mp4` ou `youtube` no ID certo em `midia.js`. Converta sempre a partir do original de TV em 1080p, nunca de uma cópia já comprimida. Filme com mais de 45 segundos leva também `av1` e `hevc`, que mantêm a nitidez dentro dos 20 MB. O som fica em torno de -16 LUFS, para o volume não mudar de um filme para outro. O título e o crédito aparecem em três lugares: em `midia.js` (player), na legenda e no `aria-label` do botão de play. Mude nos três, e também no Início quando o filme estiver lá.
- **Imagem:** dentro de um `.quadro`, que define a proporção e o encaixe, use um `<img>` em WebP com duas ou três larguras, com `srcset`, `sizes`, `width`, `height` e `alt`, como em `the-golden-grill.html`. Fundo em degradê leva também AVIF, e prancha com texto miúdo leva um recorte quadrado para o celular; os dois casos estão em `vaso-pronto.html`.
- **Animação de projeto:** `<video data-loop>` sem o atributo `loop`, com pôster e `aria-label`, uma por página, como em `vaso-pronto.html`. Ela toca uma vez quando aparece na tela.
- **Troca de vídeo ou imagem que já está no ar:** use um nome de arquivo novo (ex.: `showreel-3-1080p.mp4`) e atualize o endereço no HTML e em `midia.js`. O navegador guarda o antigo por 30 dias.
- **Ícone e nome no Google:** o ícone é o `favicon-192.png` (o Google pede PNG ou ICO acima de 48 px e não lê SVG), com `favicon.ico` na raiz para programas antigos. O nome vem do bloco `WebSite` em `index.html`. Não mude o endereço do ícone sem necessidade: o Google leva de dias a semanas para trocar.
- **Cabeçalho e rodapé:** são iguais em todas as páginas. Mudou em uma, mude em todas; a única diferença é o link da página atual no menu, que leva `aria-current` e fica sem a classe `traco`.
- **CSS ou JS:** depois de alterar, aumente o número em `?v=10` nos links de todas as páginas. O navegador guarda esses arquivos por 30 dias e só busca os novos quando o número muda.
- **Projeto novo de identidade:** copie `identidade-visual/the-golden-grill.html` e troque os textos, as imagens com seus `alt`, as metas, o `canonical` e o `og:url`. Depois acrescente o cartão no Início e em Identidade visual, o atalho no topo de Identidade visual e o link "Próximo projeto" no fim da página do projeto anterior (o último leva ao contato), e atualize `sitemap.xml`.

## Publicação

Vercel, com o preset "Other" e sem comando de build: ela serve a pasta `public/`.

As visitas (Web Analytics) e a velocidade (Speed Insights) aparecem no painel da Vercel. Os dois precisam estar ativados no projeto, e quem os carrega é `site.js`, só no site publicado. Como o site é HTML puro, não há pacote npm para instalar.

© Pictures Publicidade e Produções, todos os direitos reservados.
