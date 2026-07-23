// =============================================================
// modules/visual.js — Kit de visualizações reutilizável
// -------------------------------------------------------------
// Funções que desenham as estruturas no palco e oferecem
// interação por CLIQUE (nunca arrastar). Usadas pelas atividades
// dos três módulos, mantendo o visual consistente com os mockups.
// =============================================================

const CORES = ["verde", "amarelo", "ciano", "roxo"];
export const corPorIndice = (i) => CORES[i % CORES.length];

// -------------------------------------------------------------
// listaHorizontal(palco, itens, opts)
// Desenha nós/caixas em sequência horizontal. Cada item pode ser
// clicável (opts.aoClicar recebe o índice). opts.marcarPos mostra
// os números de posição; opts.cursor destaca um índice.
// itens: array de { rotulo, cor? }
// -------------------------------------------------------------
export function listaHorizontal(palco, itens, opts = {}) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "lista-wrap";

  if (itens.length === 0) {
    wrap.innerHTML = `<span class="estrutura-vazia">${opts.vazioTexto || "vazio"}</span>`;
    palco.appendChild(wrap);
    return;
  }

  const nos = document.createElement("div");
  nos.className = "lista-nos";

  itens.forEach((item, i) => {
    const no = document.createElement("div");
    no.className = "no";
    if (opts.cursor === i) no.classList.add("no--cursor");
    // Posição alvo piscando suavemente (usado na inserção)
    if (opts.destaque === i) no.classList.add("no--alvo");
    // Item recém-inserido entra com destaque
    if (opts.entrandoIdx === i || item.entrando) no.classList.add("no--entrando");
    // Item encontrado numa busca
    if (opts.encontrado === i) no.classList.add("no--encontrado");

    const caixa = document.createElement("div");
    caixa.className = `no-caixa bloco--${item.cor || corPorIndice(i)}`;
    caixa.textContent = item.rotulo ?? "";
    if (opts.aoClicar) {
      caixa.classList.add("clicavel");
      caixa.addEventListener("click", () => opts.aoClicar(i, item));
    }
    no.appendChild(caixa);

    // Número da posição, SEMPRE logo abaixo da caixa e alinhado a ela
    if (opts.marcarPos) {
      const marca = document.createElement("span");
      marca.className = "no-marca";
      marca.textContent = i;
      no.appendChild(marca);
    }

    // Botão de posição (slot) abaixo do número, alinhado à caixa
    if (opts.slots && opts.aoClicarSlot) {
      const slot = document.createElement("button");
      slot.className = "slot slot--alinhado";
      slot.textContent = String(i);
      slot.setAttribute("aria-label", `Inserir na posição ${i}`);
      if (opts.slotAlvo === i) slot.classList.add("slot--piscando");
      slot.addEventListener("click", () => opts.aoClicarSlot(i));
      no.appendChild(slot);
    }

    nos.appendChild(no);

    if (opts.setas && i < itens.length - 1) {
      const seta = document.createElement("span");
      seta.className = "no-seta";
      seta.textContent = "→";
      nos.appendChild(seta);
    }
  });

  // Slot extra no FIM (posição depois do último item), com marcador
  // tracejado para deixar claro que existe uma posição ali.
  if (opts.slots && opts.aoClicarSlot) {
    const noFim = document.createElement("div");
    noFim.className = "no no--fim";
    const vazio = document.createElement("div");
    vazio.className = "no-caixa no-caixa--fantasma";
    noFim.appendChild(vazio);
    const marca = document.createElement("span");
    marca.className = "no-marca";
    marca.textContent = itens.length;
    noFim.appendChild(marca);
    const slot = document.createElement("button");
    slot.className = "slot slot--alinhado";
    slot.textContent = String(itens.length);
    slot.setAttribute("aria-label", `Inserir na posição ${itens.length} (no final)`);
    if (opts.slotAlvo === itens.length) slot.classList.add("slot--piscando");
    slot.addEventListener("click", () => opts.aoClicarSlot(itens.length));
    noFim.appendChild(slot);
    nos.appendChild(noFim);
  }

  wrap.appendChild(nos);
  palco.appendChild(wrap);
}

// -------------------------------------------------------------
// slots(palco, quantidade, opts)
// Desenha "vagas" numeradas clicáveis (para escolher posição de
// inserção, por exemplo). opts.aoClicar recebe o índice do slot.
// -------------------------------------------------------------
export function slots(palco, quantidade, opts = {}) {
  const wrap = palco.querySelector(".lista-wrap") || palco;
  const linha = document.createElement("div");
  linha.className = "slots-linha";
  for (let i = 0; i < quantidade; i++) {
    const s = document.createElement("button");
    s.className = "slot";
    // Mostra o NÚMERO da posição, para ficar claro a que se refere
    s.textContent = opts.rotulos ? opts.rotulos[i] : String(i);
    s.setAttribute("aria-label", `Inserir na posição ${i}`);
    s.title = `Inserir na posição ${i}`;
    s.addEventListener("click", () => opts.aoClicar(i));
    linha.appendChild(s);
  }
  wrap.appendChild(linha);
}

// -------------------------------------------------------------
// torreVertical(palco, itens, opts)
// Pilha de caixas (topo no alto). itens: array de {rotulo, cor?}.
// opts.aoClicarTopo / opts.aoClicar(i). Marca o topo com seta.
// -------------------------------------------------------------
export function torreVertical(palco, itens, opts = {}) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "torre-wrap";

  if (itens.length === 0) {
    wrap.innerHTML = `<span class="estrutura-vazia">${opts.vazioTexto || "pilha vazia"}</span>`;
    palco.appendChild(wrap);
    return;
  }

  const topoLabel = document.createElement("span");
  topoLabel.className = "torre-topo-label";
  topoLabel.textContent = opts.rotuloTopo || "TOPO ▼";
  wrap.appendChild(topoLabel);

  const torre = document.createElement("div");
  torre.className = "torre";
  // topo = último item; desenha de cima (fim) para baixo (início)
  for (let i = itens.length - 1; i >= 0; i--) {
    const item = itens[i];
    const caixa = document.createElement("div");
    caixa.className = `caixa bloco--${item.cor || corPorIndice(i)}`;
    caixa.textContent = item.rotulo ?? "";
    if (opts.novoTopo && i === itens.length - 1) caixa.classList.add("caixa--caindo");
    // Destaca o topo (usado nos visuais de apoio dos quizzes)
    if (opts.destacarTopo && i === itens.length - 1) caixa.classList.add("caixa--destaque");
    if (opts.aoClicar) {
      caixa.classList.add("clicavel");
      caixa.addEventListener("click", () => opts.aoClicar(i, item));
    }
    torre.appendChild(caixa);
  }
  wrap.appendChild(torre);

  const base = document.createElement("div");
  base.className = "torre-base";
  wrap.appendChild(base);

  palco.appendChild(wrap);
}

// -------------------------------------------------------------
// esteiraFila(palco, itens, opts)
// Fila horizontal sobre esteira. Frente à esquerda (primeiro a
// sair). itens: array de {rotulo, cor?}. opts.aoClicar(i).
// opts.entrando anima o último; opts.saindo anima o primeiro.
// -------------------------------------------------------------
export function esteiraFila(palco, itens, opts = {}) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "esteira-wrap";

  // Indicador de fluxo: aponta para a ESQUERDA (sentido da saída),
  // com o texto junto para deixar claro quem sai primeiro.
  const indicador = document.createElement("div");
  indicador.className = "esteira-fluxo";
  indicador.innerHTML = `
    <span class="esteira-fluxo__seta">◄</span>
    <span class="esteira-fluxo__texto">SAÍDA: próximo a ser atendido</span>
    <span class="esteira-fluxo__entrada">entrada ►</span>`;
  wrap.appendChild(indicador);

  const trilho = document.createElement("div");
  trilho.className = "esteira-trilho";

  if (itens.length === 0) {
    trilho.innerHTML = `<span class="estrutura-vazia">${opts.vazioTexto || "fila vazia"}</span>`;
  } else {
    itens.forEach((item, i) => {
      const bloco = document.createElement("div");
      // .bloco já desenha os olhinhos via CSS (::before)
      bloco.className = `bloco bloco--${item.cor || corPorIndice(i)}`;
      if (item.rotulo) {
        const rot = document.createElement("span");
        rot.className = "bloco-rotulo";
        rot.textContent = item.rotulo;
        bloco.appendChild(rot);
      }
      if (opts.entrando && i === itens.length - 1) bloco.classList.add("bloco--entrando");
      if (opts.saindo && i === 0) bloco.classList.add("bloco--saindo");
      // Destaca quem está na frente (apoio visual dos quizzes)
      if (opts.destacarFrente && i === 0) bloco.classList.add("bloco--destaque");
      if (opts.aoClicar) {
        bloco.classList.add("clicavel");
        bloco.addEventListener("click", () => opts.aoClicar(i, item));
      }
      trilho.appendChild(bloco);
    });
  }
  wrap.appendChild(trilho);

  palco.appendChild(wrap);
}

// -------------------------------------------------------------
// galeria(palco, cartoes, opts)
// Mostra várias mini-figuras clicáveis lado a lado (para quizzes
// visuais do tipo "qual destas é uma Lista?"). cartoes: array de
// { html, correto:bool }. opts.aoEscolher(indice, correto).
// -------------------------------------------------------------
export function galeria(palco, cartoes, opts = {}) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "galeria";
  cartoes.forEach((c, i) => {
    const card = document.createElement("button");
    card.className = "galeria-card";
    card.innerHTML = c.html;
    card.addEventListener("click", () => {
      if (opts.travarAposEscolha) {
        [...wrap.children].forEach((x) => (x.disabled = true));
        card.classList.add(c.correto ? "galeria-card--certa" : "galeria-card--errada");
      }
      opts.aoEscolher(i, c.correto, card);
    });
    wrap.appendChild(card);
  });
  palco.appendChild(wrap);
}

// Pequeno atraso utilitário para animações
export function esperar(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// =============================================================
// ANIMAÇÕES REUTILIZÁVEIS
// -------------------------------------------------------------
// Usadas pelas atividades e pelos visuais de apoio dos quizzes
// nos três módulos. Todas respeitam o padrão visual do jogo.
// =============================================================

// -------------------------------------------------------------
// animarInsercao(palco, itens, posAlvo, novoItem, aoTerminar)
// Mostra os itens deslizando para abrir espaço e o novo item
// entrando na posição escolhida. Usa transições CSS.
// -------------------------------------------------------------
export function animarInsercao(palco, itens, posAlvo, novoItem, aoTerminar) {
  // 1) desenha o estado atual com a posição alvo destacada
  listaHorizontal(palco, itens, { marcarPos: true, destaque: posAlvo });

  const nos = palco.querySelectorAll(".no");
  // 2) empurra visualmente os itens a partir da posição alvo
  nos.forEach((no, i) => {
    if (i >= posAlvo) {
      // Deslocamento mais lento, para dar tempo de acompanhar
      no.style.transition = "transform 0.9s ease";
      no.style.transform = "translateX(56px)";
    }
  });

  // 3) depois do deslocamento, redesenha já com o novo item no lugar
  setTimeout(() => {
    const novos = itens.map((x) => ({ ...x }));
    novos.splice(posAlvo, 0, { ...novoItem, entrando: true });
    listaHorizontal(palco, novos, { marcarPos: true, entrandoIdx: posAlvo });
    if (aoTerminar) aoTerminar(novos);
  }, 1000);
}

// -------------------------------------------------------------
// animarRemocao(palco, itens, idx, aoTerminar)
// O item some e os seguintes avançam para ocupar o espaço.
// -------------------------------------------------------------
export function animarRemocao(palco, itens, idx, aoTerminar) {
  listaHorizontal(palco, itens, { marcarPos: true });
  const nos = palco.querySelectorAll(".no");

  // 1) o item removido encolhe e some
  if (nos[idx]) {
    nos[idx].style.transition = "opacity 0.35s ease, transform 0.35s ease";
    nos[idx].style.opacity = "0";
    nos[idx].style.transform = "scale(0.5) translateY(-14px)";
  }
  // 2) os seguintes deslizam para a esquerda
  nos.forEach((no, i) => {
    if (i > idx) {
      no.style.transition = "transform 0.45s ease 0.15s";
      no.style.transform = "translateX(-56px)";
    }
  });

  setTimeout(() => {
    const restantes = itens.filter((_, i) => i !== idx);
    listaHorizontal(palco, restantes, { marcarPos: true });
    if (aoTerminar) aoTerminar(restantes);
  }, 620);
}

// -------------------------------------------------------------
// animarPercurso(palco, itens, ateIdx, aoTerminar)
// Um cursor percorre a lista item a item, do início até o alvo.
// Serve para ilustrar busca sequencial nos quizzes.
// -------------------------------------------------------------
export function animarPercurso(palco, itens, ateIdx, api, aoTerminar) {
  let atual = 0;
  listaHorizontal(palco, itens, { marcarPos: true, setas: true, cursor: 0 });
  const passo = () => {
    atual++;
    if (atual > ateIdx) {
      // pisca o encontrado e encerra
      listaHorizontal(palco, itens, { marcarPos: true, setas: true, cursor: ateIdx, encontrado: ateIdx });
      if (aoTerminar) aoTerminar();
      return false;
    }
    listaHorizontal(palco, itens, { marcarPos: true, setas: true, cursor: atual });
  };
  if (api && api.intervalo) api.intervalo(passo, 800);
  return passo;
}

// -------------------------------------------------------------
// animarPilha(palco, itens, modo, api)
// Demonstra empilhar (cresce para cima) ou desempilhar (sai do topo).
// modo: 'empilhar' | 'desempilhar'
// -------------------------------------------------------------
export function animarPilha(palco, itens, modo, api) {
  if (modo === "empilhar") {
    let n = 0;
    torreVertical(palco, [], { vazioTexto: "pilha vazia" });
    api.intervalo(() => {
      n++;
      if (n > itens.length) return false;
      torreVertical(palco, itens.slice(0, n), { novoTopo: true });
    });
  } else {
    let restante = [...itens];
    torreVertical(palco, restante, {});
    api.intervalo(() => {
      if (restante.length === 0) return false;
      restante = restante.slice(0, -1);
      torreVertical(palco, restante, { vazioTexto: "pilha vazia" });
    });
  }
}

// -------------------------------------------------------------
// animarFila(palco, itens, api)
// Demonstra o fluxo FIFO: o da frente sai, um novo entra atrás.
// -------------------------------------------------------------
export function animarFila(palco, itens, api, ciclos = 8) {
  let fila = itens.map((x) => (typeof x === "string" ? { rotulo: x } : x));
  let prox = 70; // 'F'
  let passo = 0;
  esteiraFila(palco, fila, {});
  api.intervalo(() => {
    passo++;
    if (passo > ciclos) return false;
    if (passo % 2 === 1) {
      esteiraFila(palco, fila, { saindo: true });
      fila = fila.slice(1);
    } else {
      fila = [...fila, { rotulo: String.fromCharCode(prox++) }];
      esteiraFila(palco, fila, { entrando: true });
    }
  });
}

// -------------------------------------------------------------
// ilustracaoQuiz(palco, casos)
// Painel comparativo para apoiar perguntas. Cada caso:
//   { titulo, tipo: 'lista'|'pilha'|'fila'|'espalhado', destaque }
// Serve para o aluno VER as alternativas em vez de só ler.
// -------------------------------------------------------------
export function ilustracaoQuiz(palco, casos) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "comparativo";

  casos.forEach((caso) => {
    const div = document.createElement("div");
    div.className = "comparativo-caso" + (caso.destaque ? " comparativo-caso--sim" : "");
    const visual = document.createElement("div");
    visual.className = "comparativo-visual comparativo-" + caso.tipo;

    const n = caso.qtd || 3;
    const cores = ["verde", "amarelo", "ciano", "roxo"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("div");
      c.className = `no-caixa bloco--${cores[i % 4]}`;
      if (caso.rotulos) c.textContent = caso.rotulos[i] || "";
      if (caso.tipo === "espalhado") {
        c.style.margin = `${[2, 14, 6][i % 3]}px ${[26, 4, 34][i % 3]}px`;
      }
      // Fila ilustrada: carinhas em vez de caixas, para diferenciar
      if (caso.tipo === "fila-ilustra") {
        c.className = "no-caixa fila-pessoa";
        c.textContent = "🙂";
      }
      visual.appendChild(c);
    }
    div.appendChild(visual);

    if (caso.titulo) {
      const rot = document.createElement("span");
      rot.className = "comparativo-rotulo";
      rot.textContent = caso.titulo;
      div.appendChild(rot);
    }
    wrap.appendChild(div);
  });
  palco.appendChild(wrap);
}
