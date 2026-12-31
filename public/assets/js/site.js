(() => {
  "use strict";

  /* ---------- Contatos: preenche os links a partir de config.js ---------- */
  const usuarioInstagram = new URL(INSTAGRAM).pathname.replaceAll("/", "");
  const contatos = {
    email: { href: `mailto:${EMAIL}`, texto: EMAIL },
    instagram: { href: INSTAGRAM, texto: `@${usuarioInstagram}` },
    linkedin: { href: LINKEDIN, texto: "LinkedIn" },
  };
  document.querySelectorAll("[data-contato]").forEach((link) => {
    const contato = contatos[link.dataset.contato];
    link.href = contato.href;
    if (!link.textContent.trim()) link.textContent = contato.texto;
  });

  // Os perfis entram nos dados estruturados do Início sem repetir os endereços no HTML.
  const dadosEmpresa = document.getElementById("dados-empresa");
  if (dadosEmpresa) {
    const dados = JSON.parse(dadosEmpresa.textContent);
    dados.sameAs = [INSTAGRAM, LINKEDIN];
    dadosEmpresa.textContent = JSON.stringify(dados);
  }

  /* ---------- Vídeo mudo na página ----------
     A capa do Início e a animação de projeto. Só o pôster carrega com a página. O vídeo toca
     enquanto está na tela e o player está fechado; com economia de dados ou movimento reduzido,
     fica só o pôster. Sem `loop`, ele espera metade do quadro aparecer e toca uma vez por visita. */
  const loop = document.querySelector("[data-loop]");
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
  let capaVisivel = false;

  function atualizarLoop() {
    if (!loop) return;
    const parado = semMovimento.matches || Boolean(navigator.connection?.saveData);
    // Sem movimento automático, a animação de projeto ganha controles para quem quiser assistir.
    if (!loop.loop) loop.controls = parado;
    const livre = capaVisivel && !document.querySelector(".player[open]");
    if (livre && !parado) loop.play().catch(() => {});
    else if (!livre || loop.loop) loop.pause();
  }

  if (loop) {
    const minimo = loop.loop ? 0 : 0.5;
    new IntersectionObserver((registros) => {
      const { isIntersecting, intersectionRatio } = registros.at(-1);
      capaVisivel = isIntersecting && intersectionRatio >= minimo;
      atualizarLoop();
    }, { threshold: minimo }).observe(loop);
    semMovimento.addEventListener("change", () => {
      loop.pause();
      atualizarLoop();
    });
    // A animação começa vazia: o pôster fica atrás e se dissolve, em vez de sumir de repente.
    if (!loop.loop) {
      loop.parentElement.style.background = `url("${loop.poster}") center / cover`;
      loop.addEventListener("playing", () => {
        if (!loop.controls) loop.animate([{ opacity: 0 }, { opacity: 1 }], 500);
      }, { once: true });
    }
  }

  /* ---------- Player ---------- */
  const botoesDeVideo = document.querySelectorAll("[data-video]");
  if (botoesDeVideo.length) iniciarPlayer(botoesDeVideo);

  function iniciarPlayer(botoes) {
    const player = document.createElement("dialog");
    player.className = "player";
    // Os dois [data-volta] prendem o foco: ao chegar neles, o foco volta para dentro.
    player.innerHTML = `
      <span tabindex="0" data-volta="fim"></span>
      <div class="player__fundo" data-fechar></div>
      <div class="player__caixa">
        <div class="player__tela"></div>
        <div class="player__barra">
          <span class="player__credito"></span>
          <button type="button" class="botao botao--contorno player__fechar" data-fechar>Fechar
            <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg>
          </button>
        </div>
      </div>
      <span tabindex="0" data-volta="inicio"></span>`;
    document.body.append(player);

    const tela = player.querySelector(".player__tela");
    const credito = player.querySelector(".player__credito");
    const fechar = player.querySelector(".player__fechar");
    let botaoDeOrigem = null;

    // Tirar o vídeo da página não interrompe o download; esvaziar e recarregar, sim.
    function esvaziar() {
      const filme = tela.querySelector("video");
      if (filme) {
        filme.pause();
        filme.replaceChildren();
        filme.load();
      }
      tela.replaceChildren();
    }

    function abrir(botao) {
      const video = MIDIA[botao.dataset.video];
      if (!video) return;
      botaoDeOrigem = botao;
      tela.classList.toggle("player__tela--vertical", video.formato === "9:16");
      esvaziar();
      tela.append(criarConteudo(video));
      credito.textContent = video.credito;
      player.setAttribute("aria-label", video.titulo);
      player.showModal();
      atualizarLoop();
      fechar.focus();
    }

    botoes.forEach((botao) => botao.addEventListener("click", () => abrir(botao)));
    player.querySelectorAll("[data-fechar]").forEach((item) => {
      item.addEventListener("click", () => player.close());
    });
    player.querySelectorAll("[data-volta]").forEach((borda) => {
      borda.addEventListener("focus", () => {
        const primeiro = tela.querySelector("video, iframe") || fechar;
        (borda.dataset.volta === "inicio" ? primeiro : fechar).focus();
      });
    });
    // A tecla ESC também passa por aqui: o <dialog> fecha sozinho e dispara "close".
    player.addEventListener("close", () => {
      // O aviso chega depois do fechamento: se outro filme já abriu, não mexe nele.
      if (player.open) return;
      esvaziar();
      botaoDeOrigem?.focus();
      atualizarLoop();
    });
  }

  function criarConteudo(video) {
    if (video.youtube) {
      const quadro = document.createElement("iframe");
      quadro.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtube)}?autoplay=1&rel=0`;
      quadro.title = video.titulo;
      quadro.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      quadro.referrerPolicy = "strict-origin-when-cross-origin";
      return quadro;
    }
    if (video.mp4) {
      const filme = document.createElement("video");
      filme.controls = true;
      filme.autoplay = true;
      filme.playsInline = true;
      if (video.poster) filme.poster = video.poster;
      const formatos = [
        [video.av1, 'video/mp4; codecs="av01.0.08M.10, mp4a.40.2"'],
        [video.hevc, 'video/mp4; codecs="hvc1.1.6.L120.90, mp4a.40.2"'],
        [video.mp4, "video/mp4"],
      ];
      for (const [endereco, tipo] of formatos) {
        if (!endereco) continue;
        const fonte = document.createElement("source");
        fonte.src = endereco;
        fonte.type = tipo;
        filme.append(fonte);
      }
      return filme;
    }
    const vazio = document.createElement("p");
    vazio.className = "player__vazio";
    vazio.append(criarTexto("player__aviso", "vídeo em breve"), criarTexto("player__titulo", video.titulo));
    return vazio;
  }

  function criarTexto(classe, texto) {
    const elemento = document.createElement("span");
    elemento.className = classe;
    elemento.textContent = texto;
    return elemento;
  }

  /* ---------- Formulário de contato: monta a mensagem do WhatsApp ---------- */
  const formulario = document.getElementById("formulario");
  if (formulario) iniciarFormulario(formulario);

  function iniciarFormulario(form) {
    const balao = document.getElementById("mensagem");
    const enviar = document.getElementById("enviar");
    const falta = document.getElementById("falta");

    const valor = (campo) => form.elements[campo].value.trim();

    function camposVazios() {
      const nomes = { nome: "nome", tipo: "projeto", investimento: "investimento", descricao: "descrição" };
      return Object.keys(nomes).filter((campo) => !valor(campo)).map((campo) => nomes[campo]);
    }

    function montarMensagem() {
      return [
        `Olá, Pictures! Meu nome é ${valor("nome") || "[seu nome]"}.`,
        `Quero conversar sobre: ${valor("tipo") || "[tipo de projeto]"}.`,
        `Investimento previsto: ${valor("investimento") || "[faixa de investimento]"}.`,
        `Sobre o projeto: ${valor("descricao") || "[o que você precisa]"}`,
      ].join("\n");
    }

    function mostrarFalta() {
      const vazios = camposVazios();
      falta.textContent = vazios.length ? `Falta preencher: ${vazios.join(", ")}.` : "";
    }

    function atualizar() {
      const mensagem = montarMensagem();
      balao.textContent = mensagem;
      enviar.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
      // Depois do primeiro aviso, a lista do que falta diminui conforme a pessoa preenche.
      if (falta.textContent) mostrarFalta();
    }

    form.addEventListener("input", atualizar);
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      enviar.click();
    });
    enviar.addEventListener("click", (evento) => {
      atualizar();
      if (!camposVazios().length) return;
      evento.preventDefault();
      mostrarFalta();
    });
    atualizar();
    // Ao voltar pelo histórico, o navegador pode repor os campos depois deste script.
    window.addEventListener("pageshow", () => setTimeout(atualizar));
  }

  /* ---------- Medição: visitas (Web Analytics) e velocidade (Speed Insights) ----------
     Os dois scripts são da própria Vercel e só existem no site publicado, que é https. */
  if (location.protocol === "https:") {
    ["insights", "speed-insights"].forEach((servico) => {
      const script = document.createElement("script");
      script.src = `/_vercel/${servico}/script.js`;
      document.head.append(script);
    });
  }
})();
