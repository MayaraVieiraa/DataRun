// =============================================================
// main.js — ponto de entrada do DataRun (versão reestruturada)
// -------------------------------------------------------------
// Sem TCLE, sem questionário no jogo, sem coleta de dados.
// Fluxo: Menu → Seleção → Fases do módulo → (Forms final).
// Progresso guardado só em memória (progresso.js).
// =============================================================

import { initRouter, onEntrar, irPara } from "./router.js";
import { GOOGLE_FORMS_URL } from "./config.js";
import * as progresso from "./progresso.js";
import * as som from "./som.js";
import { MODULOS, getModulo } from "../modules/content.js";
import { iniciarModulo } from "../modules/motor-fases.js";
import { roteiroListas } from "../modules/mod-listas.js";
import { roteiroPilhas } from "../modules/mod-pilhas.js";
import { roteiroFilas } from "../modules/mod-filas.js";

// -------------------------------------------------------------
// Bootstrap
// -------------------------------------------------------------
(function start() {
  initRouter();
  montarMenu();
  montarBotaoSom();
  registrarTelas();

  // Modo de teste rápido: ?dev=lists|stacks|queues|selecao|archives
  const dev = new URLSearchParams(window.location.search).get("dev");
  if (dev) {
    if (dev === "selecao") irPara("selecao");
    else if (dev === "archives") irPara("archives");
    else if (["lists", "stacks", "queues"].includes(dev)) abrirModulo(dev);
  }
})();

// =============================================================
// BOTÃO DE SOM (liga/desliga áudio a qualquer momento)
// =============================================================
function montarBotaoSom() {
  const btn = document.getElementById("btn-som");
  const icone = document.getElementById("btn-som-icone");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const mudo = som.alternarMudo();
    icone.textContent = mudo ? "🔇" : "🔊";
    btn.classList.toggle("btn-som--mudo", mudo);
    btn.setAttribute("aria-label", mudo ? "Ligar o som" : "Desligar o som");
  });

  // Navegadores só liberam áudio após uma interação do usuário,
  // então a trilha começa no primeiro clique em qualquer lugar.
  const iniciar = () => {
    if (!som.estaMudo()) som.iniciarTrilha();
    document.removeEventListener("click", iniciar);
  };
  document.addEventListener("click", iniciar);
}

// =============================================================
// MENU PRINCIPAL
// =============================================================
function montarMenu() {
  // Link do Forms (menu)
  const linkMenu = document.getElementById("link-forms-menu");
  if (linkMenu) linkMenu.href = GOOGLE_FORMS_URL;

  // Som de clique nos botões principais
  document.querySelectorAll(".btn--menu, .btn--voltar").forEach((b) =>
    b.addEventListener("click", () => som.somClique()));

  document.getElementById("btn-orientacoes").addEventListener("click", () => {
    abrirModal("Como jogar", `
      <p>Você é o <b>Organizador Digital</b> da Fábrica de Algoritmos.</p>
      <p>Cada setor ensina uma estrutura de dados — <b>Listas, Pilhas e Filas</b> — em 6 fases guiadas.</p>
      <p>O robô assistente explica cada conceito. Depois você responde perguntas e pratica clicando na ordem certa.</p>
      <p>Errou? Sem problema: o robô explica e você tenta de novo.</p>
      <p>Ao terminar, responda o <b>questionário da pesquisa</b> no menu. Bom trabalho!</p>
    `);
  });

  document.getElementById("btn-sair").addEventListener("click", () => {
    abrirModal("Até logo!", `
      <p>Obrigada por participar da pesquisa do DataRun.</p>
      <p>Não esqueça de responder o <b>questionário da pesquisa</b>, disponível no menu.</p>
      <p>Você pode fechar esta aba quando quiser.</p>
    `);
  });

  document.getElementById("modal-fechar").addEventListener("click", fecharModal);
}

// =============================================================
// Registro de telas no roteador
// =============================================================
function registrarTelas() {
  onEntrar("selecao", montarSelecao);
  onEntrar("archives", montarArchives);
  document.getElementById("btn-sair-modulo")
    .addEventListener("click", () => irPara("selecao"));
}

// =============================================================
// SELEÇÃO DE MÓDULO
// =============================================================
function montarSelecao() {
  const cont = document.getElementById("cards-modulos");
  const prog = progresso.getProgressoTodos();

  cont.innerHTML = MODULOS.map((m) => {
    const p = prog[m.id];
    const feitas = p ? p.fasesConcluidas : 0;
    const total = p ? p.total : 6;
    return `
      <article class="card-modulo" data-modulo="${m.id}" role="button" tabindex="0">
        <div class="card-modulo__icone">${m.icone}</div>
        <h3 class="card-modulo__nome">${m.nome}</h3>
        <p class="card-modulo__desc">${m.descricao}</p>
        <div class="barra-progresso">
          <div class="barra-progresso__fill" style="width:${(feitas/total)*100}%"></div>
        </div>
        <p class="card-modulo__missoes">${feitas}/${total} FASES</p>
      </article>
    `;
  }).join("");

  cont.querySelectorAll(".card-modulo").forEach((card) => {
    const abrir = () => { som.somClique(); abrirModulo(card.dataset.modulo); };
    card.addEventListener("click", abrir);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter") abrir(); });
  });
}

// =============================================================
// Abre um módulo: monta o ctx e entrega o roteiro ao motor
// =============================================================
function abrirModulo(moduleId) {
  irPara("fase");

  const ctx = {
    // callbacks de progresso
    marcarFaseConcluida: progresso.marcarFaseConcluida,
    // referências de DOM da tela de fase
    faseEl: document.getElementById("jogo-fase"),
    moduloNomeEl: document.getElementById("jogo-modulo-nome"),
    barraEl: document.getElementById("barra-fase-fill"),
    roboBalaoEl: document.getElementById("robo-balao"),
    palcoEl: document.getElementById("fase-palco"),
    interacaoEl: document.getElementById("fase-interacao"),
    feedbackEl: document.getElementById("fase-feedback"),
    avancarEl: document.getElementById("btn-fase-avancar"),
  };

  // Reset visual
  ctx.barraEl.style.width = "0%";

  let roteiro;
  if (moduleId === "lists") {
    roteiro = roteiroListas();
  } else if (moduleId === "stacks") {
    roteiro = roteiroPilhas();
  } else if (moduleId === "queues") {
    roteiro = roteiroFilas();
  } else {
    ctx.moduloNomeEl.textContent = getModulo(moduleId).nome;
    ctx.faseEl.textContent = "";
    ctx.roboBalaoEl.innerHTML = "Setor desconhecido.";
    ctx.palcoEl.innerHTML = `<span class="estrutura-vazia">em construção</span>`;
    ctx.interacaoEl.innerHTML = "";
    ctx.avancarEl.classList.add("oculto");
    return;
  }

  roteiro.aoConcluirModulo = mostrarConclusao;
  iniciarModulo(roteiro, ctx);
}

// Conclusão de módulo: modal + oferece Forms se jogo completo
function mostrarConclusao(res) {
  const m = getModulo(res.moduleId);
  const completo = progresso.jogoCompleto();
  let extra = "";
  if (completo) {
    extra = `<p>Você concluiu todos os setores! 🎉</p>
      <p><a href="${GOOGLE_FORMS_URL}" target="_blank" rel="noopener" class="link-forms-inline">Responder o questionário da pesquisa ▶</a></p>`;
  }
  abrirModal(`${m.nome} concluído!`, `
    <p>Setor restaurado com sucesso, Organizador Digital!</p>
    <p>Conquista: <b>${m.conquista.medalha} ${m.conquista.nome}</b></p>
    ${extra}
  `);
  const fechar = document.getElementById("modal-fechar");
  fechar.textContent = "Voltar aos setores";
  fechar.onclick = () => { fechar.textContent = "Entendi"; fechar.onclick = fecharModal; fecharModal(); irPara("selecao"); };
}

// =============================================================
// DATA ARCHIVES — só progresso das fases
// =============================================================
function montarArchives() {
  const cont = document.getElementById("archives-corpo");
  const prog = progresso.getProgressoTodos();

  const linhas = MODULOS.map((m) => {
    const p = prog[m.id];
    const feitas = p ? p.fasesConcluidas : 0;
    const total = p ? p.total : 6;
    return `
      <div class="archives-modulo">
        <div class="archives-modulo__icone">${m.icone}</div>
        <div class="archives-modulo__info">
          <div class="archives-modulo__nome">${m.nome}</div>
          <div class="barra-progresso"><div class="barra-progresso__fill" style="width:${(feitas/total)*100}%"></div></div>
        </div>
        <div class="archives-modulo__missoes">${feitas}/${total}</div>
      </div>
    `;
  }).join("");

  const conquistas = MODULOS.map((m) => {
    const p = prog[m.id];
    const desbloqueada = p && p.completo;
    return `
      <div class="conquista ${desbloqueada ? "" : "conquista--bloqueada"}">
        <div class="conquista__medalha">${m.conquista.medalha}</div>
        <div class="conquista__nome">${m.conquista.nome}</div>
      </div>
    `;
  }).join("");

  cont.innerHTML = `
    <h3 class="archives-secao-titulo">PROGRESSO POR SETOR</h3>
    ${linhas}
    <h3 class="archives-secao-titulo">CONQUISTAS</h3>
    <div class="archives-conquistas">${conquistas}</div>
    <a class="archives-forms" href="${GOOGLE_FORMS_URL}" target="_blank" rel="noopener">
      RESPONDER O QUESTIONÁRIO DA PESQUISA
    </a>
  `;
}

// =============================================================
// Modal genérico
// =============================================================
function abrirModal(titulo, htmlConteudo) {
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-conteudo").innerHTML = htmlConteudo;
  document.getElementById("modal").classList.remove("oculto");
}
function fecharModal() {
  document.getElementById("modal").classList.add("oculto");
}
