// =============================================================
// modules/motor-fases.js — Motor de fases (revisado)
// -------------------------------------------------------------
// CORREÇÕES desta versão:
//  1. Após acertar um quiz/atividade, avança AUTOMATICAMENTE para
//     a próxima etapa (não mostra mais um "Continuar" redundante).
//  2. O botão de avanço nunca fica preso: só é escondido quando
//     realmente há uma nova etapa sendo montada.
//  3. Barra de progresso considera as ETAPAS dentro da fase, então
//     avança continuamente durante o módulo.
//  4. Animações mais lentas (VEL_ANIM), para não parecerem bug.
// =============================================================

import { somAcerto, somErro, somFase, somVitoria, somClique } from "../js/som.js";

// Tempo (ms) que o feedback de acerto fica na tela antes de avançar
// Pode ser reduzido para testes com ?rapido=1 na URL.
const RAPIDO = typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("rapido") === "1";
const PAUSA_ACERTO = RAPIDO ? 60 : 2600;
// Tempo entre passos das animações de demonstração
export const VEL_ANIM = RAPIDO ? 60 : 1300;

export function iniciarModulo(roteiro, ctx) {
  let idxFase = 0;
  let idxEtapa = 0;
  let intervalos = [];
  let timeouts = [];

  // Registra um setInterval que se cancela sozinho quando a função
  // retorna false. Sem isso, a animação de uma explicação continuava
  // rodando e apagava os botões da etapa seguinte.
  function registrarIntervalo(fn, ms) {
    const id = setInterval(() => {
      if (fn() === false) {
        clearInterval(id);
        intervalos = intervalos.filter((x) => x !== id);
      }
    }, ms || VEL_ANIM);
    intervalos.push(id);
    return id;
  }
  function agendar(fn, ms) {
    const id = setTimeout(fn, ms);
    timeouts.push(id);
    return id;
  }
  function limparAnimacoes() {
    intervalos.forEach(clearInterval);
    timeouts.forEach(clearTimeout);
    intervalos = [];
    timeouts = [];
  }

  carregarFase();

  // -----------------------------------------------------------
  function carregarFase() {
    const fase = roteiro.fases[idxFase];
    idxEtapa = 0;
    ctx.faseEl.textContent = `Fase ${fase.numero}/${roteiro.fases.length}`;
    ctx.moduloNomeEl.textContent = roteiro.nome;
    ctx.roboBalaoEl.innerHTML = fase.narrativa || "";
    limparPalco();
    limparInteracao();
    esconderFeedback();
    atualizarBarra();
    rodarEtapa();
  }

  // -----------------------------------------------------------
  function rodarEtapa() {
    const fase = roteiro.fases[idxFase];
    const etapa = fase.etapas[idxEtapa];

    limparAnimacoes();
    esconderFeedback();
    ctx.interacaoEl.innerHTML = "";
    ctx.palcoEl.innerHTML = ""; // limpa resíduo visual da etapa anterior
    esconderBotao();
    atualizarBarra();

    if (!etapa) { concluirFase(); return; }

    if (etapa.tipo === "explicacao") rodarExplicacao(etapa);
    else if (etapa.tipo === "quiz") rodarQuiz(etapa);
    else if (etapa.tipo === "atividade") rodarAtividade(etapa);
    else avancarEtapa();
  }

  // ---- Explicação: passiva, exige um clique para seguir ----
  function rodarExplicacao(etapa) {
    // O balão SEMPRE recebe o texto desta etapa (nunca herda o anterior)
    ctx.roboBalaoEl.innerHTML = etapa.fala || roteiro.fases[idxFase].narrativa || "";
    if (typeof etapa.render === "function") {
      limparPalco();
      etapa.render(ctx.palcoEl, { intervalo: registrarIntervalo, agendar });
    }
    mostrarBotao("Continuar ▶", () => avancarEtapa());
  }

  // ---- Quiz: ao acertar, avança sozinho ----
  function rodarQuiz(etapa) {
    // A pergunta vai para o balão do robô. Se a etapa tiver uma fala
    // introdutória, ela precede a pergunta no mesmo balão.
    ctx.roboBalaoEl.innerHTML = etapa.fala
      ? `${etapa.fala}<br><br><b>${etapa.pergunta}</b>`
      : `<b>${etapa.pergunta}</b>`;

    // Visual de apoio da pergunta (quando a etapa define um)
    if (typeof etapa.render === "function") {
      limparPalco();
      etapa.render(ctx.palcoEl, { intervalo: registrarIntervalo, agendar });
    }

    const wrap = document.createElement("div");
    wrap.className = "quiz";
    const opts = document.createElement("div");
    opts.className = "quiz-opcoes";
    etapa.opcoes.forEach((op, i) => {
      const b = document.createElement("button");
      b.className = "quiz-opcao";
      b.innerHTML = op;
      b.addEventListener("click", () => responderQuiz(etapa, i, opts));
      opts.appendChild(b);
    });
    wrap.appendChild(opts);
    ctx.interacaoEl.appendChild(wrap);
  }

  function responderQuiz(etapa, escolha, opts) {
    const acertou = escolha === etapa.correta;
    [...opts.children].forEach((b, i) => {
      b.disabled = true;
      if (i === etapa.correta) b.classList.add("quiz-opcao--certa");
      else if (i === escolha) b.classList.add("quiz-opcao--errada");
    });

    if (acertou) {
      somAcerto();
      mostrarFeedback(true, etapa.acerto || "Correto!");
      agendar(() => avancarEtapa(), PAUSA_ACERTO);
    } else {
      somErro();
      mostrarFeedback(false, etapa.erro || "Não é essa. Leia a explicação e tente de novo.");
      // Após um instante, reabilita as opções automaticamente para
      // nova tentativa. Sem botão extra, sem tela travada.
      agendar(() => {
        esconderFeedback();
        [...opts.children].forEach((b) => {
          b.disabled = false;
          b.classList.remove("quiz-opcao--certa", "quiz-opcao--errada");
        });
      }, PAUSA_ACERTO);
    }
  }

  // ---- Atividade: ao concluir, avança sozinho ----
  function rodarAtividade(etapa) {
    // O balão SEMPRE recebe a instrução desta atividade
    ctx.roboBalaoEl.innerHTML = etapa.instrucao || roteiro.fases[idxFase].narrativa || "";
    limparPalco();
    const api = {
      palco: ctx.palcoEl,
      interacao: ctx.interacaoEl,
      agendar,
      concluir: (msg) => {
        somAcerto();
        mostrarFeedback(true, msg || "Muito bem!");
        agendar(() => avancarEtapa(), PAUSA_ACERTO);
      },
      errar: (msg) => { somErro(); mostrarFeedback(false, msg || "Não foi dessa vez."); },
      limparFeedback: () => esconderFeedback(),
    };
    etapa.iniciar(ctx.palcoEl, api);
  }

  // -----------------------------------------------------------
  function avancarEtapa() {
    idxEtapa++;
    rodarEtapa();
  }

  function concluirFase() {
    const fase = roteiro.fases[idxFase];
    ctx.marcarFaseConcluida(roteiro.moduleId, fase.numero);
    atualizarBarra(true);
    limparAnimacoes();

    if (idxFase < roteiro.fases.length - 1) {
      somFase();
      mostrarBotao("Próxima fase ▶", () => { idxFase++; carregarFase(); });
    } else {
      somVitoria();
      mostrarBotao("Concluir módulo ✓", () => {
        roteiro.aoConcluirModulo({ moduleId: roteiro.moduleId, nome: roteiro.nome });
      });
    }
  }

  // ---------- Helpers de UI ----------
  function mostrarBotao(texto, onClick, extraClasse = "") {
    const btn = ctx.avancarEl;
    btn.textContent = texto;
    btn.className = `btn btn--primario ${extraClasse}`;
    btn.classList.remove("oculto");
    // Um único clique basta: escondemos o botão na hora e limpamos o
    // handler, evitando o duplo clique que existia antes.
    btn.onclick = () => {
      btn.onclick = null;
      btn.classList.add("oculto");
      somClique();
      onClick();
    };
  }
  function esconderBotao() {
    ctx.avancarEl.classList.add("oculto");
    ctx.avancarEl.onclick = null;
  }

  function mostrarFeedback(ok, msg) {
    ctx.feedbackEl.className = `jogo-feedback ${ok ? "jogo-feedback--ok" : "jogo-feedback--erro"}`;
    ctx.feedbackEl.innerHTML = msg;
    ctx.feedbackEl.classList.remove("oculto");
    // Garante que o feedback fique visível mesmo se estiver no fim da página
    try { ctx.feedbackEl.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {}
  }
  function esconderFeedback() { ctx.feedbackEl.classList.add("oculto"); }
  function limparPalco() { ctx.palcoEl.innerHTML = ""; }
  function limparInteracao() { ctx.interacaoEl.innerHTML = ""; esconderBotao(); }

  // Barra considera fase + etapa, avançando continuamente.
  function atualizarBarra(faseCompleta = false) {
    const totalFases = roteiro.fases.length;
    const fase = roteiro.fases[idxFase];
    const totalEtapas = fase.etapas.length || 1;
    const fracEtapa = faseCompleta ? 1 : Math.min(idxEtapa / totalEtapas, 1);
    const frac = ((fase.numero - 1) + fracEtapa) / totalFases;
    ctx.barraEl.style.width = `${Math.round(frac * 100)}%`;
  }
}
