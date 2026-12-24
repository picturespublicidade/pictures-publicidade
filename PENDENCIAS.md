# Pendências

O ID é o valor de `data-midia` no HTML. Os vídeos do player usam o mesmo ID em `public/assets/js/midia.js`.

## Mídia que falta

Enquanto não chega, esses quadros mostram "Em breve" ou "em desenvolvimento".

| ID | O que entra | Onde |
|---|---|---|
| `idv-vaso-pronto-quadrado` | Quadrado para o Início | 1:1 |
| `idv-vaso-pronto-capa` | Imagem principal, com o assunto no centro | 3:2 (Identidade visual) e 16:9 (página do projeto) |
| `idv-vaso-pronto-logo` | Logo e símbolo | 16:9 |
| `idv-vaso-pronto-paleta` | Paleta e tipografia | 1:1 |
| `idv-vaso-pronto-aplicacao` | Uma aplicação | 1:1 |
| `idv-vaso-pronto-uso` | Aplicação em uso | 21:9 |
| `foto-bastidores` | Bastidores, em preto e branco | Fechamento do Início |
| `foto-set` | Set de filmagem, em preto e branco | Fechamento de Filmes |
| `foto-marca` | Marca aplicada, em preto e branco | Fechamento de Identidade visual |

## Provisório

- **Filme em destaque:** "25 anos de cuidado" ocupa o quadro grande do Início e de Filmes. Para trocar, mude o filme nesses dois quadros e devolva este para a lista.
- **Showreel:** 30 segundos de cortes dos próprios filmes, sem som. Quando houver o definitivo, substitua `showreel-2-1080p.mp4`, os seis arquivos `showreel-loop-2*` e os pôsteres por arquivos com nome novo (o navegador guarda os antigos por 30 dias). Atualize a duração "30 s" em `index.html` (`aria-label` e texto do botão) e em `midia.js`.

## Publicação

- **Endereço:** passar `pictures-publicidade.vercel.app` para este projeto na Vercel. Até a troca, ele abre o site anterior, e a imagem de compartilhamento e o sitemap, que já usam esse endereço, não funcionam.

## Textos que faltam

- **Vaso Pronto:** o desafio e a solução (`identidade-visual/vaso-pronto.html`). Hoje há um aviso de projeto em desenvolvimento; o modelo do bloco está em `the-golden-grill.html`.
- **Terceiro projeto:** aparece como "Novo projeto" (`index.html`, `identidade-visual.html`).

## A confirmar

- Títulos dos 10 filmes: mantidos por enquanto. Foram tirados das claquetes e dos letreiros, exceto "25 anos de cuidado", que vem do protótipo (na claquete é "Prontovet 25 anos").
- Textos da página The Golden Grill, resumidos do case publicado, e o ano (2025).
- Contraste do laranja vivo (`--laranja-vivo`, #E8603F): sobre o fundo creme dá 2,99:1, e o mínimo recomendado para texto grande é 3:1. Sobre a areia é menor. Foi mantido como no protótipo aprovado.
