// =============================================================
// modules/mod-pilhas.js — Módulo 2: Pilhas (O Empilhamento)
// -------------------------------------------------------------
// Roteiro de 6 fases. Constrói o conceito de acesso pelo topo e
// só nomeia LIFO ao final. Atividades por clique (push/pop e a
// aplicação de verificação de parênteses).
// =============================================================

import { torreVertical, animarPilha, ilustracaoQuiz } from "./visual.js";
import { somEmpilhar, somDesempilhar } from "../js/som.js";

export function roteiroPilhas() {
  return {
    moduleId: "stacks",
    nome: "PILHAS — O Empilhamento",
    fases: [fase1(), fase2(), fase3(), fase4(), fase5(), fase6()],
  };
}

// -------------------------------------------------------------
// FASE 1 — O que é uma Pilha?
// -------------------------------------------------------------
function fase1() {
  return {
    numero: 1,
    titulo: "O que é uma Pilha?",
    narrativa: "Novo setor! Aqui os robôs empilham caixas. Repare: só dá para pegar a caixa <b>de cima</b>. Essa estrutura é a <b>Pilha</b>.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Numa <b>Pilha</b>, os elementos ficam empilhados. Você só mexe no que está no <b>topo</b>. Pense numa pilha de pratos ou de livros.",
        render: (palco, api) => {
          const seq = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}];
          let n = 0;
          torreVertical(palco, [], { vazioTexto: "pilha vazia" });
          api.intervalo(() => {
            n++;
            if (n > seq.length) return false; // encerra a animação
            torreVertical(palco, seq.slice(0, n), { novoTopo: true });
          });
        },
      },
      {
        tipo: "explicacao",
        fala: "Para chegar ao prato de baixo, primeiro retiramos os de cima. A caixa que entrou <b>por último</b> é a primeira que conseguimos pegar.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], {}),
      },
      {
        tipo: "quiz",
        fala: "Observe a pilha: só o item do topo está ao alcance.",
        // Visual: pilha com o topo destacado, para a resposta ficar evidente
        render: (palco, api) => {
          const itens = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}];
          let t = 0;
          torreVertical(palco, itens, {});
          api.intervalo(() => {
            t++;
            if (t > 4) return false;
            torreVertical(palco, itens, { destacarTopo: t % 2 === 1 });
          }, 1100);
        },
        pergunta: "Numa pilha, qual elemento é removido primeiro?",
        opcoes: [
          "O primeiro que foi colocado",
          "O último que foi colocado",
          "O que está no meio",
          "Qualquer um deles",
        ],
        correta: 1,
        acerto: "Isso! O último a entrar é o primeiro a sair.",
        erro: "Lembre: só dá para pegar o topo, que é o último que entrou.",
      },
      {
        tipo: "quiz",
        fala: "Compare as quatro situações abaixo:",
        // Visual: comparativo entre fila, lista, pilha e playlist
        render: (palco) => ilustracaoQuiz(palco, [
          { tipo: "fila-ilustra", titulo: "A) fila de banco", qtd: 4 },
          { tipo: "sequencia", titulo: "B) lista de compras", qtd: 4 },
          { tipo: "empilhado", titulo: "C) pilha de pratos", qtd: 4 },
          { tipo: "sequencia", titulo: "D) playlist", qtd: 3 },
        ]),
        pergunta: "Qual destas situações é uma Pilha?",
        opcoes: [
          "Uma fila de banco",
          "Uma lista de compras",
          "Uma pilha de pratos",
          "Uma playlist de músicas",
        ],
        correta: 2,
        acerto: "Exato! A pilha de pratos só deixa pegar o de cima.",
        erro: "Pense em algo onde só o topo fica acessível.",
      },
      {
        tipo: "atividade",
        instrucao: "Vamos praticar. Clique em <b>EMPILHAR</b> três vezes para colocar A, B e C na pilha. Observe: cada item novo fica <b>por cima</b>.",
        iniciar: (palco, api) => atividadePush(palco, api, ["A", "B", "C"]),
      },
      {
        tipo: "explicacao",
        fala: "Parabéns, sua primeira pilha está montada! Siga adiante para entender melhor o <b>topo</b>.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], { destacarTopo: true }),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 2 — O topo da Pilha
// -------------------------------------------------------------
function fase2() {
  return {
    numero: 2,
    titulo: "O topo da Pilha",
    narrativa: "O robô processador só alcança o <b>topo</b>. Diferente da Lista, aqui não dá para acessar o meio nem a base diretamente.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "O único elemento acessível é o <b>topo</b>. É ele que será processado primeiro. Essa restrição é o que dá o comportamento da Pilha.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], {}),
      },
      {
        tipo: "atividade",
        instrucao: "<b>Clique na caixa que está no TOPO</b> da torre.",
        iniciar: (palco, api) => atividadeClicarTopo(palco, api, ["A", "B", "C", "D"]),
      },
      {
        tipo: "quiz",
        fala: "Veja o E sendo empilhado sobre a torre:",
        // Visual: anima o E chegando por cima
        render: (palco, api) => {
          const base = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}];
          let t = 0;
          torreVertical(palco, base, {});
          api.intervalo(() => {
            t++;
            if (t > 4) return false;
            if (t % 2 === 1) torreVertical(palco, [...base, {rotulo:"E", cor:"roxo"}], { novoTopo: true });
            else torreVertical(palco, base, {});
          }, 1200);
        },
        pergunta: "Se empilharmos E sobre [A, B, C, D], quem passa a ser o topo?",
        opcoes: [
          "O item A",
          "O item D",
          "O item E",
          "O item C",
        ],
        correta: 2,
        acerto: "Certo! O novo elemento sempre vira o topo.",
        erro: "O último a ser empilhado é sempre o novo topo.",
      },
      {
        tipo: "explicacao",
        fala: "Obrigado pela ajuda! Você já identifica o topo com facilidade. Siga adiante: vamos praticar a operação de <b>empilhar</b>.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], { destacarTopo: true }),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 3 — Empilhando (Push)
// -------------------------------------------------------------
function fase3() {
  return {
    numero: 3,
    titulo: "Empilhando (Push)",
    narrativa: "Novos dados chegam para processar. Adicionar um item à pilha se chama <b>empilhar</b> (em inglês, <i>push</i>). Ele vai sempre para o topo.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Ao <b>empilhar</b>, o item é colocado <b>acima</b> de todos. A pilha cresce para cima.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"}], {}),
      },
      {
        tipo: "atividade",
        instrucao: "Clique em <b>EMPILHAR</b> quatro vezes para colocar A, B, C e D na pilha.",
        iniciar: (palco, api) => atividadePush(palco, api, ["A", "B", "C", "D"]),
      },
      {
        tipo: "quiz",
        fala: "Acompanhe os três itens sendo empilhados, um de cada vez:",
        // Visual: anima a construção da pilha A -> B -> C
        render: (palco, api) => {
          animarPilha(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], "empilhar", api);
        },
        pergunta: "Depois de empilhar A, depois B, depois C, em que ordem eles ficam (da base ao topo)?",
        opcoes: [
          "C, B, A",
          "A, B, C",
          "B, A, C",
          "Em ordem aleatória",
        ],
        correta: 1,
        acerto: "Isso! Base A, depois B, e C no topo.",
        erro: "Cada push vai para cima: A na base, C no topo.",
      },
      {
        tipo: "explicacao",
        fala: "Excelente! A pilha cresce para cima com sua ajuda. Siga adiante: agora vamos <b>desempilhar</b>.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], {}),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 4 — Desempilhando (Pop)
// -------------------------------------------------------------
function fase4() {
  return {
    numero: 4,
    titulo: "Desempilhando (Pop)",
    narrativa: "O robô precisa do próximo componente. Ele só pode pegar o do topo. Remover o item do topo se chama <b>desempilhar</b> (em inglês, <i>pop</i>).",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Ao <b>desempilhar</b>, removemos o item do topo. Depois dele, o que estava logo abaixo vira o novo topo. Não dá para tirar do meio.",
        render: (palco) => torreVertical(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], {}),
      },
      {
        tipo: "atividade",
        instrucao: "Clique em <b>DESEMPILHAR</b> até a pilha esvaziar. Observe a <b>ordem de saída</b>: sempre o de cima primeiro.",
        iniciar: (palco, api) => atividadePop(palco, api, ["A", "B", "C"]),
      },
      {
        tipo: "quiz",
        fala: "Veja a pilha sendo esvaziada, um item por vez:",
        // Visual: anima o desempilhamento completo (faltava animação aqui)
        render: (palco, api) => {
          animarPilha(palco, [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], "desempilhar", api);
        },
        pergunta: "Numa pilha [A, B, C] com o C no topo, o primeiro <b>desempilhar</b> remove quem?",
        opcoes: [
          "O item A",
          "O item B",
          "O item C",
          "Todos de uma vez",
        ],
        correta: 2,
        acerto: "Correto! O topo (C) sai primeiro.",
        erro: "O Pop sempre remove o topo, que é o C.",
      },
      {
        tipo: "explicacao",
        fala: "Muito bem! Você domina empilhar e desempilhar. Siga adiante: vamos ver um uso <b>real</b> das pilhas na programação.",
        render: (palco) => torreVertical(palco, [], { vazioTexto: "pilha vazia" }),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 5 — Aplicação: verificador de parênteses
// -------------------------------------------------------------
function fase5() {
  return {
    numero: 5,
    titulo: "Aplicação: parênteses",
    narrativa: "Um uso real! Pilhas verificam se parênteses estão balanceados. A cada <b>(</b> fazemos Push; a cada <b>)</b> fazemos Pop.",
    etapas: [
      // TELA 1 da regra: o que fazer com cada símbolo
      {
        tipo: "explicacao",
        fala: "A regra é simples: ao ver <b>(</b> você <b>empilha</b>. Ao ver <b>)</b> você <b>desempilha</b>.",
        render: (palco, api) => regraParenteses(palco, api, "simbolos"),
      },
      // TELA 2 da regra: como saber se está balanceado
      {
        tipo: "explicacao",
        fala: "No fim, olhe a pilha: se estiver <b>vazia</b>, os parênteses estão balanceados. Se sobrar algum <b>(</b>, faltou fechar.",
        render: (palco, api) => regraParenteses(palco, api, "resultado"),
      },
      {
        tipo: "atividade",
        instrucao: "Sua vez! Processe a expressão símbolo por símbolo. A pilha deve terminar vazia.",
        iniciar: (palco, api) => atividadeParenteses(palco, api, "(())"),
      },
      {
        tipo: "quiz",
        fala: "Acompanhe o processamento de <b>( ( )</b> e veja o que sobra:",
        // Visual: mostra a expressão sendo processada, sobrando um '('
        render: (palco, api) => demoParenteses(palco, api, "(()"),
        pergunta: "Na expressão \"( ( )\", ao terminar de processar, a pilha estará:",
        opcoes: [
          "Vazia, ou seja, balanceada",
          "Com 1 elemento, faltou fechar",
          "Com 2 elementos",
          "Não é possível saber",
        ],
        correta: 1,
        acerto: "Isso! Sobra um '(' sem fechar — não está balanceada.",
        erro: "Conte os Push e Pop: sobra um '(' aberto.",
      },
      {
        tipo: "explicacao",
        fala: "Obrigado pela ajuda! Você aplicou pilhas em um problema real. Siga adiante para o <b>desafio final</b>!",
        render: (palco) => torreVertical(palco, [{rotulo:"("},{rotulo:"("}], {}),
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
    narrativa: "O sistema travou! Execute a sequência de comandos exatamente na ordem para restaurar o processamento.",
    etapas: [
      {
        tipo: "atividade",
        instrucao: "Execute os comandos do painel <b>na ordem</b>. O comando atual fica destacado em ciano.",
        iniciar: (palco, api) => atividadeComandos(palco, api,
          [["push","5"],["pop",null],["push","9"],["pop",null],["push","7"]]),
      },
      {
        tipo: "explicacao",
        fala: "Você percebeu? A última caixa colocada é sempre a primeira a sair. Na Computação, essa regra se chama <b>LIFO — Last In, First Out</b> (último a entrar, primeiro a sair).",
        // Visual: entra A,B,C e sai C,B,A, evidenciando o LIFO
        render: (palco, api) => demoLIFO(palco, api),
      },
      {
        tipo: "explicacao",
        fala: "Parabéns! Você dominou a estrutura <b>LIFO</b> e restaurou o setor de processamento. O próximo setor cuida da ordem de atendimento: as <b>Filas</b>!",
        // Visual: torre estável comemorando
        render: (palco, api) => {
          const t = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}];
          let k = 0;
          torreVertical(palco, t, {});
          api.intervalo(() => {
            k++;
            if (k > 5) return false;
            torreVertical(palco, t, { destacarTopo: k % 2 === 1 });
          }, 900);
        },
      },
    ],
  };
}

// =============================================================
// ATIVIDADES (por clique)
// =============================================================

// Push guiado: botão PUSH empilha a próxima cor da sequência.
function atividadePush(palco, api, seq) {
  const pilha = [];
  let i = 0;
  desenhar();

  function desenhar(novoTopo) {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-pilha";
    const torreDiv = document.createElement("div");
    cont.appendChild(torreDiv);
    torreVertical(torreDiv, pilha.map((r) => ({ rotulo: r })), { novoTopo });
    // botão de operação
    const btn = document.createElement("button");
    btn.className = "btn-op";
    btn.textContent = "EMPILHAR (push)";
    btn.disabled = i >= seq.length;
    btn.addEventListener("click", () => {
      if (i >= seq.length) return; // ignora cliques após terminar
      somEmpilhar();
      pilha.push(seq[i]); i++;
      desenhar(true);
      if (i >= seq.length) api.concluir("Pilha montada! Topo = " + pilha[pilha.length - 1] + ".");
    });
    cont.appendChild(btn);
    palco.appendChild(cont);
  }
}

// Pop guiado: botão POP remove o topo até esvaziar.
function atividadePop(palco, api, inicial) {
  const pilha = [...inicial];
  desenhar();
  function desenhar() {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-pilha";
    const torreDiv = document.createElement("div");
    cont.appendChild(torreDiv);
    torreVertical(torreDiv, pilha.map((r) => ({ rotulo: r })), {});
    const btn = document.createElement("button");
    btn.className = "btn-op btn-op--roxo";
    btn.textContent = "DESEMPILHAR (pop)";
    btn.disabled = pilha.length === 0;
    btn.addEventListener("click", () => {
      somDesempilhar();
      const removido = pilha.pop();
      desenhar();
      if (pilha.length === 0) api.concluir(`Saiu ${removido}. Pilha vazia! Ordem de saída seguiu o topo.`);
    });
    cont.appendChild(btn);
    palco.appendChild(cont);
  }
}

// Clicar na caixa do topo.
function atividadeClicarTopo(palco, api, itens) {
  const topoIdx = itens.length - 1;
  torreVertical(palco, itens.map((r) => ({ rotulo: r })), {
    aoClicar: (i) => {
      if (i === topoIdx) api.concluir(`Isso! ${itens[topoIdx]} é o topo (entrou por último).`);
      else api.errar(`Esse é o ${itens[i]}. O topo é o último que entrou.`);
    },
  });
}

// Verificador de parênteses: sequência de ( e ), clicando Push/Pop.
function atividadeParenteses(palco, api, expr) {
  const simbolos = expr.split("");
  const pilha = [];
  let i = 0;
  desenhar();

  function desenhar(erro) {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-paren";

    // Mostra a expressão com o símbolo atual destacado
    const linha = document.createElement("div");
    linha.className = "paren-expr";
    linha.innerHTML = simbolos.map((s, idx) =>
      `<span class="paren-simb ${idx === i ? "paren-simb--atual" : ""} ${idx < i ? "paren-simb--feito" : ""}">${s}</span>`
    ).join("");
    cont.appendChild(linha);

    // Pilha atual
    const torreDiv = document.createElement("div");
    torreVertical(torreDiv, pilha.map(() => ({ rotulo: "(" , cor: "ciano"})), { vazioTexto: "pilha vazia" });
    cont.appendChild(torreDiv);

    // Botões
    const controles = document.createElement("div");
    controles.className = "jogo-controles";
    const bPush = document.createElement("button");
    bPush.className = "btn-op"; bPush.textContent = "EMPILHAR (";
    bPush.addEventListener("click", () => processar("push"));
    const bPop = document.createElement("button");
    bPop.className = "btn-op btn-op--roxo"; bPop.textContent = "DESEMPILHAR )";
    bPop.addEventListener("click", () => processar("pop"));
    controles.appendChild(bPush); controles.appendChild(bPop);
    cont.appendChild(controles);

    palco.appendChild(cont);
  }

  function processar(op) {
    if (i >= simbolos.length) return; // já terminou a expressão
    const atual = simbolos[i];
    const esperado = atual === "(" ? "push" : "pop";
    if (op !== esperado) {
      api.errar(atual === "(" ? "Este símbolo é '(' — clique em EMPILHAR." : "Este símbolo é ')' — clique em DESEMPILHAR.");
      return;
    }
    if (op === "push") { somEmpilhar(); pilha.push("("); }
    else {
      if (pilha.length === 0) { api.errar("Não há '(' para casar com este ')'. Expressão inválida."); return; }
      somDesempilhar();
      pilha.pop();
    }
    i++;
    api.limparFeedback();
    desenhar(); // redesenha SEMPRE, para o visual refletir a pilha real
    if (i >= simbolos.length) {
      if (pilha.length === 0) api.concluir("Expressão balanceada! A pilha terminou vazia.");
      else api.errar("Terminou, mas sobrou '(' na pilha — não está balanceada.");
    }
  }
}

// Sequência de comandos push(x)/pop() executada por clique.
function atividadeComandos(palco, api, comandos) {
  const pilha = [];
  let i = 0;
  desenhar();

  function desenhar(novoTopo) {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-pilha";

    // Painel de comandos
    const painel = document.createElement("div");
    painel.className = "comandos-painel";
    painel.innerHTML = comandos.map((c, idx) => {
      const txt = c[0] === "push" ? `Empilhar(${c[1]})` : "Desempilhar()";
      const cls = idx === i ? "comando--atual" : (idx < i ? "comando--feito" : "");
      return `<span class="comando ${cls}">${txt}</span>`;
    }).join(" → ");
    cont.appendChild(painel);

    const torreDiv = document.createElement("div");
    torreVertical(torreDiv, pilha.map((r) => ({ rotulo: r })), { novoTopo });
    cont.appendChild(torreDiv);

    const controles = document.createElement("div");
    controles.className = "jogo-controles";
    const bPush = document.createElement("button");
    bPush.className = "btn-op"; bPush.textContent = "EMPILHAR (push)";
    bPush.addEventListener("click", () => executar("push"));
    const bPop = document.createElement("button");
    bPop.className = "btn-op btn-op--roxo"; bPop.textContent = "DESEMPILHAR (pop)";
    bPop.addEventListener("click", () => executar("pop"));
    controles.appendChild(bPush); controles.appendChild(bPop);
    cont.appendChild(controles);

    palco.appendChild(cont);
  }

  function executar(op) {
    // Proteção: se a sequência já terminou, ignora cliques extras
    // (evita erro e travamento se o jogador clicar de novo).
    if (i >= comandos.length) return;
    const [tipo, val] = comandos[i];
    if (op !== tipo) {
      api.errar(`O próximo comando é ${tipo === "push" ? "Empilhar(" + val + ")" : "Desempilhar()"}.`);
      return;
    }
    if (tipo === "push") { somEmpilhar(); pilha.push(val); }
    else {
      if (pilha.length === 0) { api.errar("Pilha vazia — não há o que remover."); return; }
      somDesempilhar();
      pilha.pop();
    }
    i++;
    api.limparFeedback();
    if (i >= comandos.length) {
      desenhar();
      api.concluir("Comandos executados! Pilha final: [" + pilha.join(", ") + "].");
      return;
    }
    desenhar(op === "push");
  }
}

// =============================================================
// VISUAIS DE APOIO (Bloco 3)
// =============================================================

// -------------------------------------------------------------
// regraParenteses(palco, api, parte)
// Explica a regra em duas telas: 'simbolos' mostra o que cada
// símbolo faz; 'resultado' mostra como interpretar a pilha final.
// -------------------------------------------------------------
function regraParenteses(palco, api, parte) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "regra-wrap";

  if (parte === "simbolos") {
    wrap.innerHTML = `
      <div class="regra-linha">
        <span class="regra-simbolo">(</span>
        <span class="regra-seta">➜</span>
        <span class="regra-acao regra-acao--empilhar">EMPILHAR</span>
      </div>
      <div class="divisor-secao"></div>
      <div class="regra-linha">
        <span class="regra-simbolo">)</span>
        <span class="regra-seta">➜</span>
        <span class="regra-acao regra-acao--desempilhar">DESEMPILHAR</span>
      </div>`;
  } else {
    wrap.innerHTML = `
      <div class="regra-linha">
        <span class="regra-caso regra-caso--ok">pilha vazia</span>
        <span class="regra-seta">➜</span>
        <span class="regra-acao regra-acao--empilhar">✓ balanceado</span>
      </div>
      <div class="divisor-secao"></div>
      <div class="regra-linha">
        <span class="regra-caso regra-caso--erro">sobrou (</span>
        <span class="regra-seta">➜</span>
        <span class="regra-acao regra-acao--desempilhar">✗ faltou fechar</span>
      </div>`;
  }
  palco.appendChild(wrap);
}

// -------------------------------------------------------------
// demoParenteses(palco, api, expr)
// Processa a expressão automaticamente, mostrando a pilha crescer
// e diminuir. Serve de apoio visual ao quiz da Fase 5.
// -------------------------------------------------------------
function demoParenteses(palco, api, expr) {
  const simbolos = expr.split("");
  let i = 0;
  const pilha = [];

  function desenhar() {
    palco.innerHTML = "";
    const cont = document.createElement("div");
    cont.className = "atividade-paren";
    const linha = document.createElement("div");
    linha.className = "paren-expr";
    linha.innerHTML = simbolos.map((sm, idx) =>
      `<span class="paren-simb ${idx === i ? "paren-simb--atual" : ""} ${idx < i ? "paren-simb--feito" : ""}">${sm}</span>`
    ).join("");
    cont.appendChild(linha);
    const torreDiv = document.createElement("div");
    torreVertical(torreDiv, pilha.map(() => ({ rotulo: "(", cor: "ciano" })), { vazioTexto: "pilha vazia" });
    cont.appendChild(torreDiv);
    palco.appendChild(cont);
  }

  desenhar();
  api.intervalo(() => {
    if (i >= simbolos.length) return false;
    if (simbolos[i] === "(") pilha.push("(");
    else pilha.pop();
    i++;
    desenhar();
  }, 1200);
}

// -------------------------------------------------------------
// demoLIFO(palco, api)
// Entra A, B, C e sai C, B, A — deixa o LIFO visualmente óbvio.
// -------------------------------------------------------------
function demoLIFO(palco, api) {
  const seq = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}];
  let passo = 0;
  torreVertical(palco, [], { vazioTexto: "pilha vazia" });
  api.intervalo(() => {
    passo++;
    if (passo <= 3) {
      // empilhando
      torreVertical(palco, seq.slice(0, passo), { novoTopo: true });
    } else if (passo <= 6) {
      // desempilhando
      const restante = 6 - passo;
      torreVertical(palco, seq.slice(0, restante), { vazioTexto: "pilha vazia" });
    } else {
      return false;
    }
  }, 1100);
}
