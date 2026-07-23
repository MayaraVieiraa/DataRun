// =============================================================
// router.js
// -------------------------------------------------------------
// Roteador simples do SPA. Controla qual <section class="tela">
// está visível e dispara um callback de "entrada" para a tela,
// permitindo que cada tela se monte/atualize ao aparecer.
// =============================================================

// Mapa de id-da-tela -> elemento DOM
const telas = {};
// Mapa de nome-curto -> id do elemento (usado nos data-nav)
const apelidos = {
  menu: "tela-menu",
  selecao: "tela-selecao",
  fase: "tela-fase",
  archives: "tela-archives",
};
// Callbacks executados ao entrar em cada tela
const aoEntrar = {};

// Registra todas as telas presentes no DOM
export function initRouter() {
  document.querySelectorAll(".tela").forEach((el) => {
    telas[el.id] = el;
  });

  // Liga todos os botões com [data-nav] à navegação
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => irPara(btn.dataset.nav));
  });
}

// Define um callback para quando uma tela entrar em cena.
// nome pode ser apelido (ex.: 'menu') ou id completo.
export function onEntrar(nome, callback) {
  const id = apelidos[nome] || nome;
  aoEntrar[id] = callback;
}

// Navega para uma tela. Aceita apelido ('menu') ou id ('tela-menu').
// 'args' é repassado ao callback de entrada (ex.: qual módulo abrir).
export function irPara(nome, args) {
  const id = apelidos[nome] || nome;
  const alvo = telas[id];
  if (!alvo) {
    console.warn("[router] tela não encontrada:", nome);
    return;
  }

  Object.values(telas).forEach((t) => t.classList.remove("tela--ativa"));
  alvo.classList.add("tela--ativa");

  // As esteiras animadas de fundo aparecem só no menu principal,
  // como nos mockups. Nas demais telas ficam só as engrenagens.
  if (id === "tela-menu") document.body.classList.add("tela-inicial");
  else document.body.classList.remove("tela-inicial");

  // Rola para o topo ao trocar de tela (importante no mobile)
  window.scrollTo(0, 0);

  if (typeof aoEntrar[id] === "function") {
    aoEntrar[id](args);
  }
}
