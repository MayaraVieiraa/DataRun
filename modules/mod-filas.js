// =============================================================
// modules/mod-filas.js — Módulo 3: Filas (O Centro de Distribuição)
// -------------------------------------------------------------
// Roteiro de 6 fases. Constrói o conceito de frente/final e só
// nomeia FIFO ao final. Atividades por clique (enqueue/dequeue,
// identificar frente/final, simulação de atendimento por tempo).
// =============================================================

import { esteiraFila, animarFila, ilustracaoQuiz } from "./visual.js";
import { getProgressoTodos } from "../js/progresso.js";
import { somEmpilhar, somDesempilhar } from "../js/som.js";

export function roteiroFilas() {
  return {
    moduleId: "queues",
    nome: "FILAS — O Centro de Distribuição",
    fases: [fase1(), fase2(), fase3(), fase4(), fase5(), fase6()],
  };
}

// -------------------------------------------------------------
// FASE 1 — O que é uma Fila?
// -------------------------------------------------------------
function fase1() {
  return {
    numero: 1,
    titulo: "O que é uma Fila?",
    narrativa: "Último setor! No refeitório, quem chega primeiro é servido primeiro. Ninguém fura a fila. Essa estrutura é a <b>Fila</b>.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Numa <b>Fila</b>, os elementos entram por uma ponta e saem pela outra. Quem entra primeiro, sai primeiro — como numa fila de banco.",
        render: (palco, api) => {
          // Fila se formando: pessoas chegando uma a uma pelo FINAL
          const seq = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"},{rotulo:"E"}];
          let n = 0;
          esteiraFila(palco, [], { vazioTexto: "fila vazia" });
          api.intervalo(() => {
            n++;
            if (n > seq.length) return false; // encerra a animação
            esteiraFila(palco, seq.slice(0, n), { entrando: true });
          });
        },
      },
      {
        tipo: "explicacao",
        fala: "As operações da Fila são <b>entrar na fila</b> (enqueue) e <b>atender</b> (dequeue). A frente é quem será atendido primeiro.",
        render: (palco, api) => {
          // Fluxo FIFO: o da frente é atendido e sai, um novo entra atrás.
          // Deixa claro o movimento contínuo, diferente da pilha.
          let fila = ["A","B","C","D","E"];
          let prox = 70; // 'F' em diante
          let passo = 0;
          esteiraFila(palco, fila.map(r=>({rotulo:r})), {});
          api.intervalo(() => {
            passo++;
            if (passo > 8) return false;
            if (passo % 2 === 1) {
              // atende: destaca a saída do primeiro
              esteiraFila(palco, fila.map(r=>({rotulo:r})), { saindo: true });
              fila.shift();
            } else {
              // entra um novo no final
              fila.push(String.fromCharCode(prox++));
              esteiraFila(palco, fila.map(r=>({rotulo:r})), { entrando: true });
            }
          });
        },
      },
      {
        tipo: "quiz",
        fala: "Observe a fila: a frente fica à esquerda e é quem sai primeiro.",
        // Visual: fila com a frente piscando, tornando a resposta evidente
        render: (palco, api) => {
          const fila = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}];
          let t = 0;
          esteiraFila(palco, fila, {});
          api.intervalo(() => {
            t++;
            if (t > 4) return false;
            esteiraFila(palco, fila, { destacarFrente: t % 2 === 1 });
          }, 1100);
        },
        pergunta: "Numa fila de atendimento, quem é atendido primeiro?",
        opcoes: [
          "A última pessoa que chegou",
          "A primeira pessoa que chegou",
          "Qualquer uma das pessoas",
          "A pessoa mais próxima do caixa",
        ],
        correta: 1,
        acerto: "Isso! Quem chega primeiro é atendido primeiro.",
        erro: "Numa fila, a ordem de chegada é respeitada: o primeiro sai primeiro.",
      },
      {
        tipo: "quiz",
        fala: "Compare as quatro situações abaixo:",
        // Visual: três filas e uma pilha, para o aluno identificar a diferente
        render: (palco) => ilustracaoQuiz(palco, [
          { tipo: "fila-ilustra", titulo: "A) fila de banco", qtd: 4 },
          { tipo: "fila-ilustra", titulo: "B) caixa do mercado", qtd: 3 },
          { tipo: "empilhado", titulo: "C) pilha de pratos", qtd: 4 },
          { tipo: "sequencia", titulo: "D) fila de impressão", qtd: 3 },
        ]),
        pergunta: "Qual destas NÃO é uma Fila?",
        opcoes: [
          "Uma fila de banco",
          "Um caixa de supermercado",
          "Uma pilha de pratos",
          "A fila de impressão",
        ],
        correta: 2,
        acerto: "Exato! A pilha de pratos é o oposto — sai o de cima (último).",
        erro: "Três dessas respeitam a ordem de chegada. Uma não.",
      },
      {
        tipo: "atividade",
        instrucao: "Pratique: clique em <b>ENTRAR NA FILA</b> três vezes e depois em <b>ATENDER</b> até esvaziar. Veja que saem na mesma ordem em que entraram.",
        iniciar: (palco, api) => atividadeEnqDeq(palco, api, ["A", "B", "C"]),
      },
      {
        tipo: "explicacao",
        fala: "Parabéns, todos foram atendidos na ordem certa! Siga adiante para conhecer as <b>duas pontas</b> da fila.",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], {}),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 2 — Início e final
// -------------------------------------------------------------
function fase2() {
  return {
    numero: 2,
    titulo: "Início e final",
    narrativa: "Na Fila tudo acontece nas pontas: entra pelo <b>final</b>, sai pela <b>frente</b>. Não confunda as duas!",
    etapas: [
      {
        tipo: "explicacao",
        fala: "A <b>frente</b> é de onde sai o próximo (Dequeue). O <b>final</b> é onde entra o novo (Enqueue).",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], {}),
      },
      {
        tipo: "atividade",
        instrucao: "<b>Clique em quem está na FRENTE</b> da fila, ou seja, o próximo a ser atendido.",
        iniciar: (palco, api) => atividadeClicarFrente(palco, api, ["A", "B", "C", "D"]),
      },
      {
        tipo: "quiz",
        fala: "Veja o E chegando na fila:",
        // Visual: anima o E entrando pelo final
        render: (palco, api) => {
          const base = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}];
          let t = 0;
          esteiraFila(palco, base, {});
          api.intervalo(() => {
            t++;
            if (t > 4) return false;
            if (t % 2 === 1) esteiraFila(palco, [...base, {rotulo:"E", cor:"roxo"}], { entrando: true });
            else esteiraFila(palco, base, {});
          }, 1200);
        },
        pergunta: "Na fila [A, B, C, D], se chega o E, onde ele entra?",
        opcoes: [
          "Na frente, antes do A",
          "No meio da fila",
          "No final, depois do D",
          "Ele não consegue entrar",
        ],
        correta: 2,
        acerto: "Certo! Novo elemento sempre entra no final.",
        erro: "O Enqueue sempre coloca o novo elemento no final da fila.",
      },
      {
        tipo: "explicacao",
        fala: "Obrigado pela ajuda! Você já sabe onde cada um entra e sai. Siga adiante: vamos praticar a <b>entrada</b> na fila.",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], {}),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 3 — Enqueue
// -------------------------------------------------------------
function fase3() {
  return {
    numero: 3,
    titulo: "Entrando na Fila (Enqueue)",
    narrativa: "Um novo lote de pedidos chegou! Colocar alguém no <b>final</b> da fila se chama <b>entrar na fila</b> (em inglês, <i>enqueue</i>).",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Ao <b>entrar na fila</b>, o item é adicionado ao final. Ele passa a ser o novo último da fila.",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"}], {}),
      },
      {
        tipo: "atividade",
        instrucao: "Clique em <b>ENTRAR NA FILA</b> para adicionar o C e depois o D. Repare: eles sempre entram <b>no final</b>.",
        iniciar: (palco, api) => atividadeEnqueueGuiado(palco, api, ["A", "B"], ["C", "D"]),
      },
      {
        tipo: "quiz",
        fala: "Acompanhe o C e o D entrando, um de cada vez:",
        // Visual: anima as duas entradas pelo final (faltava animação)
        render: (palco, api) => {
          const base = [{rotulo:"A"},{rotulo:"B"}];
          const novos = [{rotulo:"C"},{rotulo:"D"}];
          let n = 0;
          esteiraFila(palco, base, {});
          api.intervalo(() => {
            n++;
            if (n > novos.length) return false;
            esteiraFila(palco, [...base, ...novos.slice(0, n)], { entrando: true });
          }, 1200);
        },
        pergunta: "Após o C e o D entrarem na fila [A, B], como ela fica (da frente para o final)?",
        opcoes: [
          "D, C, B, A",
          "A, B, C, D",
          "C, D, A, B",
          "B, A, D, C",
        ],
        correta: 1,
        acerto: "Isso! A na frente, D no final.",
        erro: "Os novos entram no final: A, B, C, D.",
      },
      {
        tipo: "explicacao",
        fala: "Excelente! A fila cresce pelo final com sua ajuda. Siga adiante: agora vamos <b>atender</b> os clientes.",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], {}),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 4 — Dequeue
// -------------------------------------------------------------
function fase4() {
  return {
    numero: 4,
    titulo: "Saindo da Fila (Dequeue)",
    narrativa: "O primeiro pedido foi processado. Remover quem está na frente se chama <b>atender</b> (em inglês, <i>dequeue</i>). Só sai quem está na frente.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Ao <b>atender</b>, removemos quem está na frente. Depois, o próximo assume a frente da fila.",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], {}),
      },
      {
        tipo: "atividade",
        instrucao: "Clique em <b>ATENDER</b> até a fila esvaziar. Observe a <b>ordem de saída</b>: sempre o da frente primeiro.",
        iniciar: (palco, api) => atividadeDequeueGuiado(palco, api, ["A", "B", "C"]),
      },
      {
        tipo: "quiz",
        fala: "Veja a fila sendo atendida, um por vez:",
        // Visual: anima o esvaziamento pela frente (faltava animação)
        render: (palco, api) => {
          let fila = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}];
          let t = 0;
          esteiraFila(palco, fila, {});
          api.intervalo(() => {
            t++;
            if (t > 3) return false;
            esteiraFila(palco, fila, { saindo: true });
            fila = fila.slice(1);
            if (fila.length === 0) {
              setTimeout(() => esteiraFila(palco, [], { vazioTexto: "fila vazia" }), 500);
            }
          }, 1200);
        },
        pergunta: "Na fila [A, B, C], o primeiro <b>atendimento</b> remove quem?",
        opcoes: [
          "O item C",
          "O item B",
          "O item A",
          "Todos de uma vez",
        ],
        correta: 2,
        acerto: "Correto! A frente (A) sai primeiro.",
        erro: "O Dequeue remove a frente, que é o A.",
      },
      {
        tipo: "explicacao",
        fala: "Muito bem! Você domina a entrada e a saída da fila. Siga adiante: vamos <b>simular</b> um atendimento real.",
        render: (palco) => esteiraFila(palco, [], { vazioTexto: "fila vazia" }),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 5 — Aplicação: simulação de atendimento
// -------------------------------------------------------------
function fase5() {
  return {
    numero: 5,
    titulo: "Aplicação: simulação",
    narrativa: "Vamos simular o atendimento! A cada avanço do tempo, um cliente pode chegar (Enqueue) e um pode ser atendido (Dequeue).",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Filas simulam processos reais. A cada <b>passo de tempo</b>, alguém chega e alguém é atendido, sempre respeitando a ordem.",
        // Visual: relógio avançando com a fila reagindo a cada tique
        render: (palco, api) => demoTempo(palco, api),
      },
      {
        tipo: "atividade",
        instrucao: "Clique em <b>AVANÇAR O TEMPO</b>. A cada passo, um cliente novo chega e o da frente é atendido.",
        iniciar: (palco, api) => atividadeSimulacao(palco, api),
      },
      {
        tipo: "quiz",
        fala: "Veja quanto tempo cada um espera na fila:",
        // Visual: mostra o tempo de espera de cada posição
        render: (palco) => tempoDeEspera(palco),
        pergunta: "Numa fila de atendimento, se A, B e C estão esperando, quem espera menos tempo?",
        opcoes: [
          "A pessoa C",
          "A pessoa B",
          "A pessoa A",
          "Todas esperam o mesmo tempo",
        ],
        correta: 2,
        acerto: "Isso! A chegou primeiro e é atendido primeiro, esperando menos.",
        erro: "Quem chega primeiro é atendido primeiro, então espera menos.",
      },
      {
        tipo: "explicacao",
        fala: "Obrigado pela ajuda! O Centro de Distribuição está fluindo bem. Siga adiante para o <b>desafio final</b>!",
        render: (palco) => esteiraFila(palco, [{rotulo:"A"},{rotulo:"B"}], {}),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 6 — Desafio final
// -------------------------------------------------------------
function fase6() {
  return {
    numero: 6,
    titulo: "Desafio final",
    narrativa: "Alerta no Centro de Distribuição! Execute a sequência de eventos na ordem correta para organizar as entregas.",
    etapas: [
      {
        tipo: "atividade",
        instrucao: "Execute os eventos do painel <b>na ordem</b>. O evento atual fica destacado em ciano.",
        iniciar: (palco, api) => atividadeComandosFila(palco, api,
          [["enqueue","A"],["enqueue","B"],["dequeue",null],["enqueue","C"],["dequeue",null]]),
      },
      {
        tipo: "explicacao",
        fala: "Você reparou? O primeiro a entrar é sempre o primeiro a sair. Na Computação, essa regra se chama <b>FIFO — First In, First Out</b> (primeiro a entrar, primeiro a sair).",
        // Visual: entra A,B,C e sai A,B,C — evidencia o FIFO
        render: (palco, api) => demoFIFO(palco, api),
      },
      {
        tipo: "explicacao",
        // A fala é montada em tempo real: só celebra a fábrica inteira se o
        // jogador realmente concluiu os três setores (em qualquer ordem).
        fala: mensagemFinalFilas(),
        // Visual: fila fluindo tranquila, setor restaurado
        render: (palco, api) => animarFila(palco, ["A","B","C","D"], api, 8),
      },
    ],
  };
}

// =============================================================
// ATIVIDADES (por clique)
// =============================================================

// Enqueue/Dequeue livre: entra na sequência dada, depois esvazia.
function atividadeEnqDeq(palco, api, seq) {
  const fila = [];
  let entrados = 0;
  let fase = "entrar"; // entrar -> sair
  desenhar();

  function desenhar(opts = {}) {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-fila";
    const filaDiv = document.createElement("div");
    esteiraFila(filaDiv, fila.map((r) => ({ rotulo: r })), opts);
    cont.appendChild(filaDiv);

    const controles = document.createElement("div");
    controles.className = "jogo-controles";
    const bEnq = document.createElement("button");
    bEnq.className = "btn-op"; bEnq.textContent = "ENTRAR NA FILA (enqueue)";
    bEnq.disabled = entrados >= seq.length;
    bEnq.addEventListener("click", () => {
      somEmpilhar();
      fila.push(seq[entrados]); entrados++;
      if (entrados >= seq.length) { fase = "sair"; api.limparFeedback(); }
      desenhar({ entrando: true });
    });
    const bDeq = document.createElement("button");
    bDeq.className = "btn-op btn-op--roxo"; bDeq.textContent = "ATENDER (dequeue)";
    bDeq.disabled = fila.length === 0 || fase !== "sair";
    bDeq.addEventListener("click", () => {
      somDesempilhar();
      const saiu = fila.shift();
      desenhar({ saindo: false });
      if (fila.length === 0) api.concluir(`Todos atendidos na ordem de chegada! Último a sair: ${saiu}.`);
    });
    controles.appendChild(bEnq); controles.appendChild(bDeq);
    cont.appendChild(controles);
    palco.appendChild(cont);
  }
}

// Clicar em quem está na frente.
function atividadeClicarFrente(palco, api, itens) {
  esteiraFila(palco, itens.map((r) => ({ rotulo: r })), {
    aoClicar: (i) => {
      if (i === 0) api.concluir(`Isso! ${itens[0]} está na frente (chegou primeiro).`);
      else api.errar(`Esse é o ${itens[i]}. A frente é quem chegou primeiro.`);
    },
  });
}

// Enqueue guiado: adicionar elementos específicos no final.
function atividadeEnqueueGuiado(palco, api, base, novos) {
  const fila = [...base];
  let i = 0;
  desenhar();
  function desenhar(entrando) {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-fila";
    const filaDiv = document.createElement("div");
    esteiraFila(filaDiv, fila.map((r) => ({ rotulo: r })), { entrando });
    cont.appendChild(filaDiv);
    const btn = document.createElement("button");
    btn.className = "btn-op";
    btn.textContent = i < novos.length ? `ENTRAR NA FILA: ${novos[i]}` : "ENTRAR NA FILA";
    btn.disabled = i >= novos.length;
    btn.addEventListener("click", () => {
      if (i >= novos.length) return; // ignora cliques após terminar
      somEmpilhar();
      fila.push(novos[i]); i++;
      desenhar(true);
      if (i >= novos.length) api.concluir("Fila atualizada: " + fila.join(", ") + ".");
    });
    cont.appendChild(btn);
    palco.appendChild(cont);
  }
}

// Dequeue guiado: esvaziar pela frente.
function atividadeDequeueGuiado(palco, api, inicial) {
  const fila = [...inicial];
  const saida = [];
  desenhar();
  function desenhar() {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-fila";
    const filaDiv = document.createElement("div");
    esteiraFila(filaDiv, fila.map((r) => ({ rotulo: r })), {});
    cont.appendChild(filaDiv);
    const info = document.createElement("p");
    info.className = "fila-saida";
    info.textContent = "Saíram: " + (saida.join(", ") || "—");
    cont.appendChild(info);
    const btn = document.createElement("button");
    btn.className = "btn-op btn-op--roxo";
    btn.textContent = "ATENDER (dequeue)";
    btn.disabled = fila.length === 0;
    btn.addEventListener("click", () => {
      somDesempilhar();
      saida.push(fila.shift());
      desenhar();
      if (fila.length === 0) api.concluir("Fila escoada na ordem: " + saida.join(", ") + ".");
    });
    cont.appendChild(btn);
    palco.appendChild(cont);
  }
}

// Simulação de atendimento por tempo.
function atividadeSimulacao(palco, api) {
  // Chegadas pré-definidas por passo de tempo
  const chegadas = ["A", "B", "C", "D"];
  const fila = ["A"]; // começa com um esperando
  let t = 0;
  let prox = 1; // próximo a chegar
  const atendidos = [];
  desenhar();

  function desenhar() {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-fila";

    const tempo = document.createElement("p");
    tempo.className = "sim-tempo";
    tempo.textContent = `Tempo: ${t} | Atendidos: ${atendidos.join(", ") || "—"}`;
    cont.appendChild(tempo);

    const filaDiv = document.createElement("div");
    esteiraFila(filaDiv, fila.map((r) => ({ rotulo: r })), {});
    cont.appendChild(filaDiv);

    const btn = document.createElement("button");
    btn.className = "btn-op";
    btn.textContent = "AVANÇAR O TEMPO";
    btn.addEventListener("click", () => {
      t++;
      // atende a frente
      if (fila.length) { somDesempilhar(); atendidos.push(fila.shift()); }
      // chega um novo, se houver
      if (prox < chegadas.length) { fila.push(chegadas[prox]); prox++; }
      desenhar();
      if (fila.length === 0 && prox >= chegadas.length) {
        api.concluir("Todos atendidos na ordem de chegada: " + atendidos.join(", ") + "!");
      }
    });
    cont.appendChild(btn);
    palco.appendChild(cont);
  }
}

// Sequência de comandos enqueue(x)/dequeue() por clique.
function atividadeComandosFila(palco, api, comandos) {
  const fila = [];
  let i = 0;
  desenhar();
  function desenhar(entrando) {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-fila";
    const painel = document.createElement("div");
    painel.className = "comandos-painel";
    painel.innerHTML = comandos.map((c, idx) => {
      const txt = c[0] === "enqueue" ? `Entra(${c[1]})` : "Atende()";
      const cls = idx === i ? "comando--atual" : (idx < i ? "comando--feito" : "");
      return `<span class="comando ${cls}">${txt}</span>`;
    }).join(" → ");
    cont.appendChild(painel);

    const filaDiv = document.createElement("div");
    esteiraFila(filaDiv, fila.map((r) => ({ rotulo: r })), { entrando });
    cont.appendChild(filaDiv);

    const controles = document.createElement("div");
    controles.className = "jogo-controles";
    const bEnq = document.createElement("button");
    bEnq.className = "btn-op"; bEnq.textContent = "ENTRAR NA FILA (enqueue)";
    bEnq.addEventListener("click", () => executar("enqueue"));
    const bDeq = document.createElement("button");
    bDeq.className = "btn-op btn-op--roxo"; bDeq.textContent = "ATENDER (dequeue)";
    bDeq.addEventListener("click", () => executar("dequeue"));
    controles.appendChild(bEnq); controles.appendChild(bDeq);
    cont.appendChild(controles);
    palco.appendChild(cont);
  }

  function executar(op) {
    // Proteção: se a sequência já terminou, ignora cliques extras
    // (evita erro e travamento se o jogador clicar de novo).
    if (i >= comandos.length) return;
    const [tipo, val] = comandos[i];
    if (op !== tipo) {
      api.errar(`O próximo evento é ${tipo === "enqueue" ? "Entra(" + val + ")" : "Atende()"}.`);
      return;
    }
    if (tipo === "enqueue") { somEmpilhar(); fila.push(val); }
    else {
      if (fila.length === 0) { api.errar("Fila vazia — não há o que atender."); return; }
      somDesempilhar();
      fila.shift();
    }
    i++;
    api.limparFeedback();
    if (i >= comandos.length) {
      desenhar();
      api.concluir("Eventos processados! Fila final: [" + fila.join(", ") + "].");
      return;
    }
    desenhar(op === "enqueue");
  }
}

// =============================================================
// VISUAIS DE APOIO (Bloco 4)
// =============================================================

// -------------------------------------------------------------
// demoTempo(palco, api)
// Mostra o tempo avançando: a cada tique do relógio, o da frente
// é atendido e um novo cliente chega. Deixa claro o ciclo da
// simulação da Fase 5.
// -------------------------------------------------------------
function demoTempo(palco, api) {
  let fila = ["A", "B", "C"];
  let prox = 68; // 'D'
  let t = 0;
  const atendidos = [];

  function desenhar() {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "sim-wrap";

    // Relógio / contador de tempo
    const relogio = document.createElement("div");
    relogio.className = "sim-relogio";
    relogio.innerHTML = `<span class="sim-relogio__icone">⏱</span>
      <span class="sim-relogio__valor">tempo: ${t}</span>`;
    cont.appendChild(relogio);

    // Fila atual
    const filaDiv = document.createElement("div");
    esteiraFila(filaDiv, fila.map((r) => ({ rotulo: r })), { vazioTexto: "fila vazia" });
    cont.appendChild(filaDiv);

    // Painel de atendidos
    const painel = document.createElement("div");
    painel.className = "sim-atendidos";
    painel.innerHTML = `atendidos: <b>${atendidos.join(", ") || "—"}</b>`;
    cont.appendChild(painel);

    palco.appendChild(cont);
  }

  desenhar();
  api.intervalo(() => {
    t++;
    if (t > 4) return false;
    if (fila.length) atendidos.push(fila.shift());
    fila.push(String.fromCharCode(prox++));
    desenhar();
  }, 1400);
}

// -------------------------------------------------------------
// tempoDeEspera(palco)
// Mostra quanto cada posição espera: quem está na frente espera
// menos. Apoia o quiz sobre tempo de espera.
// -------------------------------------------------------------
function tempoDeEspera(palco) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "espera-wrap";

  const pessoas = [
    { nome: "A", espera: "0 min", posicao: "frente", curto: true },
    { nome: "B", espera: "5 min", posicao: "meio" },
    { nome: "C", espera: "10 min", posicao: "final" },
  ];

  pessoas.forEach((p) => {
    const linha = document.createElement("div");
    linha.className = "espera-linha" + (p.curto ? " espera-linha--curta" : "");
    linha.innerHTML = `
      <span class="espera-nome">${p.nome}</span>
      <span class="espera-barra"><span class="espera-barra__fill" style="width:${p.curto ? 15 : p.posicao === "meio" ? 55 : 100}%"></span></span>
      <span class="espera-valor">${p.espera}</span>`;
    wrap.appendChild(linha);
  });
  palco.appendChild(wrap);
}

// -------------------------------------------------------------
// demoFIFO(palco, api)
// Entra A, B, C e sai A, B, C — na mesma ordem. Contrasta com a
// pilha e deixa o FIFO visualmente óbvio.
// -------------------------------------------------------------
function demoFIFO(palco, api) {
  const seq = [{ rotulo: "A" }, { rotulo: "B" }, { rotulo: "C" }];
  let passo = 0;
  esteiraFila(palco, [], { vazioTexto: "fila vazia" });
  api.intervalo(() => {
    passo++;
    if (passo <= 3) {
      // entrando na fila
      esteiraFila(palco, seq.slice(0, passo), { entrando: true });
    } else if (passo <= 6) {
      // saindo pela frente, na mesma ordem em que entraram
      const restante = seq.slice(passo - 3);
      esteiraFila(palco, restante, { saindo: true, vazioTexto: "fila vazia" });
    } else {
      return false;
    }
  }, 1200);
}


// -------------------------------------------------------------
// mensagemFinalFilas()
// A fala final depende do progresso REAL do jogador. Se ele jogou
// Filas antes dos outros setores, não faz sentido dizer que
// restaurou a fábrica inteira — então convidamos a continuar.
// -------------------------------------------------------------
function mensagemFinalFilas() {
  const prog = getProgressoTodos();
  const listasOk = prog.lists && prog.lists.completo;
  const pilhasOk = prog.stacks && prog.stacks.completo;

  if (listasOk && pilhasOk) {
    return "Você é um verdadeiro mestre das Estruturas de Dados! Restaurou o inventário (Listas), o processamento (Pilhas) e o atendimento (Filas). A <b>Fábrica de Algoritmos está completa</b>. Parabéns, Organizador Digital!";
  }

  // Monta a lista de setores que ainda faltam
  const faltam = [];
  if (!listasOk) faltam.push("<b>Listas</b>");
  if (!pilhasOk) faltam.push("<b>Pilhas</b>");
  const texto = faltam.join(" e ");

  return `Excelente trabalho! O Centro de Distribuição voltou a funcionar. Mas a fábrica ainda não está completa: falta restaurar o setor de ${texto}. Volte aos setores e conclua a missão, Organizador Digital!`;
}
