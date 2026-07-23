// =============================================================
// modules/mod-listas.js — Módulo 1: Listas (O Inventário)
// -------------------------------------------------------------
// Revisado: enunciados padronizados, posições numeradas visíveis,
// termos em português (com o termo técnico entre parênteses).
// =============================================================

import { listaHorizontal, animarInsercao, animarRemocao, animarPercurso, ilustracaoQuiz } from "./visual.js";

const ITENS = ["A", "B", "C", "D", "E"];

export function roteiroListas() {
  return {
    moduleId: "lists",
    nome: "LISTAS — O Inventário",
    fases: [fase1(), fase2(), fase3(), fase4(), fase5(), fase6()],
  };
}

// -------------------------------------------------------------
// FASE 1 — O que é uma Lista?
// -------------------------------------------------------------
function fase1() {
  return {
    numero: 1,
    titulo: "O que é uma Lista?",
    narrativa: "Bem-vindo à Fábrica de Algoritmos! Uma falha bagunçou nosso inventário. Antes de arrumar, precisamos aprender a estrutura mais importante: a <b>Lista</b>.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Uma <b>Lista</b> guarda vários elementos organizados em <b>sequência</b>. Cada elemento ocupa uma posição e pode ser localizado quando preciso.",
        render: (palco, api) => {
          // Itens aparecendo um a um, LADO A LADO, formando a sequência
          const seq = [{rotulo:"1"},{rotulo:"2"},{rotulo:"3"},{rotulo:"4"},{rotulo:"5"}];
          let n = 1;
          listaHorizontal(palco, seq.slice(0, 1), {});
          api.intervalo(() => {
            n++;
            if (n > seq.length) return false; // encerra a animação
            listaHorizontal(palco, seq.slice(0, n), {});
          }, 1600); // mais devagar, dá tempo de acompanhar
        },
      },
      {
        tipo: "explicacao",
        fala: "Repare a diferença: espalhado e empilhado <b>não são</b> Listas. Numa Lista os itens ficam <b>lado a lado</b>, em sequência.",
        render: (palco) => comparativoListas(palco),
      },
      {
        tipo: "quiz",
        fala: "Vamos testar seu olhar. Veja as quatro organizações abaixo:",
        // Visual: mostra as 4 opções lado a lado para o aluno comparar
        render: (palco) => ilustracaoQuiz(palco, [
          { tipo: "fila-ilustra", titulo: "A) pessoas na fila", qtd: 4 },
          { tipo: "sequencia", titulo: "B) lado a lado", qtd: 4 },
          { tipo: "empilhado", titulo: "C) empilhadas", qtd: 3 },
          { tipo: "espalhado", titulo: "D) espalhadas", qtd: 3 },
        ]),
        pergunta: "Qual das opções representa uma Lista?",
        opcoes: [
          "A) Pessoas aguardando atendimento",
          "B) Caixas lado a lado, em sequência",
          "C) Caixas empilhadas uma sobre a outra",
          "D) Caixas espalhadas pelo chão",
        ],
        correta: 1,
        acerto: "Isso! Elementos em sequência organizada formam uma Lista.",
        erro: "Numa Lista os elementos ficam lado a lado, formando uma sequência.",
      },
      {
        tipo: "quiz",
        fala: "Agora pense no seu dia a dia.",
        // Visual: exemplos reais representados por ícones em sequência
        render: (palco) => exemplosCotidiano(palco),
        pergunta: "Qual destes é um exemplo de Lista no dia a dia?",
        opcoes: [
          "Uma lista de compras",
          "Objetos espalhados pelo quarto",
          "Uma pilha de pratos",
          "Uma fila de clientes",
        ],
        correta: 0,
        acerto: "Exato! A lista de compras organiza itens em sequência.",
        erro: "Pilhas e filas seguem outras regras. Pense em algo em sequência.",
      },
      {
        tipo: "atividade",
        instrucao: "Agora é sua vez! O depósito está bagunçado. <b>Clique nas caixas na ordem A, B, C, D</b> para formar uma Lista organizada.",
        iniciar: (palco, api) => atividadeOrdenar(palco, api, ["A","B","C","D"]),
      },
      // Tela de encerramento da fase (evita que o botão "Próxima fase"
      // apareça junto com a instrução da atividade)
      {
        tipo: "explicacao",
        fala: "Parabéns, o depósito está organizado! Siga para o próximo desafio.",
        render: (palco) => listaHorizontal(palco,
          [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], { marcarPos: true }),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 2 — Posição dos elementos
// -------------------------------------------------------------
function fase2() {
  return {
    numero: 2,
    titulo: "Posição dos elementos",
    narrativa: "Organizar não basta. Precisamos saber <b>onde</b> cada item está. Em uma Lista, cada elemento ocupa uma <b>posição</b>.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Veja o número abaixo de cada caixa: é a <b>posição</b> dela na Lista. A contagem começa em <b>0</b>, como na maioria das linguagens de programação.",
        render: (palco) => listaHorizontal(palco,
          ITENS.slice(0,4).map((r)=>({rotulo:r})), { marcarPos: true }),
      },
      {
        tipo: "atividade",
        instrucao: "O robô pede: <b>clique na caixa da posição 0</b> (a primeira da Lista).",
        iniciar: (palco, api) => atividadeClicarPosicao(palco, api, 0),
      },
      {
        tipo: "atividade",
        instrucao: "Agora <b>clique na caixa da posição 2</b>. Confira o número abaixo de cada caixa.",
        iniciar: (palco, api) => atividadeClicarPosicao(palco, api, 2),
      },
      {
        tipo: "atividade",
        instrucao: "Por fim, <b>clique na última caixa da Lista</b> (a posição 3).",
        iniciar: (palco, api) => atividadeClicarPosicao(palco, api, 3, true),
      },
      {
        tipo: "explicacao",
        fala: "Obrigado pela ajuda! Agora você localiza qualquer item pela posição. Siga adiante: novos produtos estão chegando ao depósito.",
        // Visual: prévia de um item novo chegando
        render: (palco, api) => {
          const base = [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}];
          let alterna = 0;
          listaHorizontal(palco, base, { marcarPos: true });
          api.intervalo(() => {
            alterna++;
            if (alterna > 4) return false;
            if (alterna % 2 === 1) {
              listaHorizontal(palco, [...base, {rotulo:"?", cor:"roxo"}], { marcarPos: true, entrandoIdx: 3 });
            } else {
              listaHorizontal(palco, base, { marcarPos: true });
            }
          }, 1200);
        },
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 3 — Inserção
// -------------------------------------------------------------
function fase3() {
  return {
    numero: 3,
    titulo: "Inserindo elementos",
    narrativa: "Novos produtos chegam o tempo todo! <b>Inserir</b> é colocar um elemento em uma posição da Lista.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Quando inserimos um item antes dos outros, os seguintes <b>andam uma posição</b> para abrir espaço. Assim a sequência continua correta.",
        render: (palco) => listaHorizontal(palco,
          [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}], { marcarPos: true }),
      },
      {
        tipo: "atividade",
        instrucao: "Chegou o item <b>X</b>. <b>Clique no botão da posição 0</b> para inseri-lo no início. Veja os outros se deslocarem.",
        iniciar: (palco, api) => atividadeInserir(palco, api, ["A","B","C"], "X", 0),
      },
      {
        tipo: "atividade",
        instrucao: "Chegou o item <b>Y</b>. <b>Clique no botão da posição 4</b> para inseri-lo no final da Lista.",
        iniciar: (palco, api) => atividadeInserir(palco, api, ["X","A","B","C"], "Y", 4),
      },
      {
        tipo: "explicacao",
        fala: "Excelente trabalho! O inventário cresceu com sua ajuda. Siga adiante: encontramos alguns itens com defeito.",
        // Visual: prévia de um item com defeito piscando
        render: (palco, api) => {
          const base = [{rotulo:"X"},{rotulo:"A"},{rotulo:"B"},{rotulo:"C"}];
          let t = 0;
          listaHorizontal(palco, base, { marcarPos: true });
          api.intervalo(() => {
            t++;
            if (t > 4) return false;
            listaHorizontal(palco, base, { marcarPos: true, destaque: t % 2 === 1 ? 2 : undefined });
          }, 1100);
        },
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 4 — Remoção
// -------------------------------------------------------------
function fase4() {
  return {
    numero: 4,
    titulo: "Removendo elementos",
    narrativa: "Alguns produtos têm defeito e saem do inventário. Ao <b>remover</b>, os elementos seguintes avançam para ocupar o espaço vazio.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Removeu um item? Quem estava depois dele avança uma posição. A sequência nunca fica com buracos.",
        render: (palco) => listaHorizontal(palco,
          [{rotulo:"A"},{rotulo:"B"},{rotulo:"C"},{rotulo:"D"}], { marcarPos: true }),
      },
      {
        tipo: "atividade",
        instrucao: "O item <b>B</b> está com defeito. <b>Clique nele</b> para removê-lo e veja a Lista se reorganizar.",
        iniciar: (palco, api) => atividadeRemover(palco, api, ["A","B","C","D"], "B"),
      },
      {
        tipo: "atividade",
        instrucao: "Agora <b>clique no item da posição 0</b> para removê-lo.",
        iniciar: (palco, api) => atividadeRemover(palco, api, ["A","C","D"], "A"),
      },
      {
        tipo: "quiz",
        fala: "Veja um exemplo com outros itens: o que acontece ao remover o primeiro?",
        // Visual: usa D, E, F (letras diferentes da pergunta) para o aluno
        // entender o conceito sem receber a resposta pronta
        render: (palco, api) => {
          const itens = [{rotulo:"D"},{rotulo:"E"},{rotulo:"F"}];
          let estado = 0;
          listaHorizontal(palco, itens, { marcarPos: true, destaque: 0 });
          api.intervalo(() => {
            estado++;
            if (estado > 3) return false;
            if (estado === 1) {
              listaHorizontal(palco, itens, { marcarPos: true, destaque: 0 });
            } else if (estado === 2) {
              // mostra o A saindo
              listaHorizontal(palco, itens, { marcarPos: true, cursor: 0 });
            } else {
              // resultado: o segundo item avança para a posição 0
              listaHorizontal(palco, [{rotulo:"E"},{rotulo:"F"}], { marcarPos: true, entrandoIdx: 0 });
            }
          }, 1200);
        },
        pergunta: "Na Lista [A, C, D], se removermos o item da posição 0, quem passa a ocupar essa posição?",
        opcoes: [
          "O item A",
          "O item C",
          "O item D",
          "A posição fica vazia",
        ],
        correta: 1,
        acerto: "Isso! O C avança e passa a ser o primeiro.",
        erro: "Quando removemos o primeiro, o próximo avança para a posição 0.",
      },
      {
        tipo: "explicacao",
        fala: "Obrigado pela ajuda! Os itens com defeito já saíram do inventário. Siga adiante: agora vamos aprender a <b>encontrar</b> um item específico.",
        render: (palco) => listaHorizontal(palco,
          [{rotulo:"C"},{rotulo:"D"}], { marcarPos: true }),
      },
    ],
  };
}

// -------------------------------------------------------------
// FASE 5 — Percorrer e localizar
// -------------------------------------------------------------
function fase5() {
  return {
    numero: 5,
    titulo: "Percorrendo a Lista",
    narrativa: "Quando não sabemos onde um item está, <b>percorremos</b> a Lista: olhamos uma posição por vez, do início ao fim, até encontrá-lo.",
    etapas: [
      {
        tipo: "explicacao",
        fala: "Cada item que olhamos conta como uma <b>verificação</b>. Quanto maior a Lista, mais verificações podem ser necessárias.",
        render: (palco) => listaHorizontal(palco,
          ["A","B","C","D","E"].map((r)=>({rotulo:r})), { marcarPos: true, setas: true }),
      },
      {
        tipo: "atividade",
        instrucao: "Procuramos o item <b>D</b>. <b>Clique nos itens em ordem</b>, começando pela posição 0, até encontrá-lo.",
        iniciar: (palco, api) => atividadePercorrer(palco, api, ["A","B","C","D","E"], "D"),
      },
      {
        tipo: "quiz",
        fala: "Veja o cursor percorrendo a Lista até encontrar o D:",
        // Visual: cursor percorre a lista, tornando a contagem evidente
        render: (palco, api) => {
          const itens = ["A","B","C","D","E"].map((r)=>({rotulo:r}));
          animarPercurso(palco, itens, 3, api);
        },
        pergunta: "Na Lista [A, B, C, D, E], quantos itens você precisa <b>verificar</b> para encontrar o D, começando da posição 0 e contando o próprio D?",
        opcoes: [
          "1 item",
          "2 itens",
          "4 itens",
          "5 itens",
        ],
        correta: 2,
        acerto: "Exato! Você verifica A, B, C e o próprio D: 4 verificações no total.",
        erro: "Conte cada item que você olha: A (1), B (2), C (3) e o próprio D (4).",
      },
      {
        tipo: "explicacao",
        fala: "Muito bem! Você já sabe organizar, inserir, remover e encontrar itens. Siga adiante para o <b>desafio final</b>!",
        render: (palco) => listaHorizontal(palco,
          ["A","B","C","D","E"].map((r)=>({rotulo:r})), { marcarPos: true, setas: true }),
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
    narrativa: "O vilão Bagunçador atacou de novo! Hora de usar tudo que você aprendeu: organizar, inserir, remover e percorrer.",
    etapas: [
      {
        tipo: "atividade",
        instrucao: "Missão 1: <b>clique nas caixas na ordem A, B, C</b> para reorganizar a base do inventário.",
        iniciar: (palco, api) => atividadeOrdenar(palco, api, ["A","B","C"]),
      },
      {
        tipo: "atividade",
        instrucao: "Missão 2: chegou o item <b>Z</b>. <b>Clique no botão da posição 3</b> para inseri-lo no final.",
        iniciar: (palco, api) => atividadeInserir(palco, api, ["A","B","C"], "Z", 3),
      },
      {
        tipo: "atividade",
        instrucao: "Missão 3: o item <b>B</b> deu defeito. <b>Clique nele</b> para removê-lo.",
        iniciar: (palco, api) => atividadeRemover(palco, api, ["A","B","C","Z"], "B"),
      },
      {
        tipo: "atividade",
        instrucao: "Missão 4: encontre o item <b>Z</b>. <b>Clique nos itens em ordem</b> até chegar nele.",
        iniciar: (palco, api) => atividadePercorrer(palco, api, ["A","C","Z"], "Z"),
      },
      {
        tipo: "explicacao",
        fala: "Parabéns! Você restaurou o inventário da Fábrica de Algoritmos e domina as <b>Listas</b>. O próximo setor usa outra estrutura: as <b>Pilhas</b>. Boa sorte, Organizador Digital!",
        // Visual: inventário completo e organizado, celebrando
        render: (palco, api) => {
          const finais = ["A","C","Z"].map((r)=>({rotulo:r}));
          let t = 0;
          listaHorizontal(palco, finais, { marcarPos: true, setas: true });
          api.intervalo(() => {
            t++;
            if (t > 6) return false;
            listaHorizontal(palco, finais, {
              marcarPos: true, setas: true,
              encontrado: t % finais.length,
            });
          }, 900);
        },
      },
    ],
  };
}

// =============================================================
// ATIVIDADES (clicar na ordem certa)
// =============================================================

// Ordenar: clicar nas caixas soltas (embaixo) para montar a Lista (em cima).
// Layout inspirado no Duolingo: área de montagem no topo, banco de peças
// embaixo, e as peças já usadas ficam bem apagadas.
function atividadeOrdenar(palco, api, ordemAlvo) {
  const embaralhado = [...ordemAlvo].sort(() => Math.random() - 0.5);
  let proximo = 0;
  const colocados = [];

  function desenhar() {
    palco.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "ordenar-wrap";

    // ---- Área de montagem (em cima) ----
    const destino = document.createElement("div");
    destino.className = "ordenar-destino";
    const rotulo = document.createElement("span");
    rotulo.className = "ordenar-rotulo";
    rotulo.textContent = "Sua Lista:";
    destino.appendChild(rotulo);

    const nos = document.createElement("div");
    nos.className = "ordenar-slots";
    // Mostra um espaço por posição: preenchido ou vazio
    ordemAlvo.forEach((_, i) => {
      const slot = document.createElement("div");
      slot.className = "ordenar-slot";
      if (colocados[i]) {
        slot.innerHTML = `<div class="no-caixa bloco--${corIdx(i)}">${colocados[i]}</div>`;
        slot.classList.add("ordenar-slot--cheio");
      } else {
        slot.innerHTML = `<div class="ordenar-vazio"></div>`;
      }
      const marca = document.createElement("span");
      marca.className = "no-marca";
      marca.textContent = i;
      slot.appendChild(marca);
      nos.appendChild(slot);
    });
    destino.appendChild(nos);
    wrap.appendChild(destino);

    // ---- Linha divisória ----
    const divisor = document.createElement("div");
    divisor.className = "ordenar-divisor";
    wrap.appendChild(divisor);

    // ---- Banco de peças (embaixo) ----
    const fonte = document.createElement("div");
    fonte.className = "ordenar-fonte";
    const rot2 = document.createElement("span");
    rot2.className = "ordenar-rotulo";
    rot2.textContent = "Caixas soltas:";
    fonte.appendChild(rot2);

    const pecas = document.createElement("div");
    pecas.className = "ordenar-pecas";
    embaralhado.forEach((rot) => {
      const usada = colocados.includes(rot);
      const b = document.createElement("button");
      b.className = "bloco-btn" + (usada ? " bloco-btn--usada" : "");
      b.textContent = rot;
      b.disabled = usada;
      b.addEventListener("click", () => escolher(rot));
      pecas.appendChild(b);
    });
    fonte.appendChild(pecas);
    wrap.appendChild(fonte);

    palco.appendChild(wrap);
  }

  function escolher(rot) {
    if (rot === ordemAlvo[proximo]) {
      colocados.push(rot);
      proximo++;
      api.limparFeedback();
      desenhar();
      if (proximo >= ordemAlvo.length) {
        api.concluir("Lista organizada com sucesso!");
      }
    } else {
      api.errar(`Ainda não é a vez da caixa "${rot}". A ordem correta é: ${ordemAlvo.join(", ")}.`);
    }
  }
  desenhar();
}

// Clicar na caixa de uma posição específica.
function atividadeClicarPosicao(palco, api, posAlvo, ehUltimo = false) {
  const itens = ITENS.slice(0, 4).map((r) => ({ rotulo: r }));
  // Os números ficam visíveis e as caixas clicáveis; ao acertar,
  // a caixa escolhida pisca em verde antes de avançar.
  listaHorizontal(palco, itens, {
    marcarPos: true,
    aoClicar: (i) => {
      if (i === posAlvo) {
        // destaca a caixa correta antes de seguir
        listaHorizontal(palco, itens, { marcarPos: true, encontrado: i });
        api.concluir(ehUltimo
          ? `Isso! A caixa "${itens[i].rotulo}" é a última, na posição ${posAlvo}.`
          : `Correto! A caixa "${itens[i].rotulo}" está na posição ${posAlvo}.`);
      } else {
        api.errar(`Essa caixa está na posição ${i}. Procure a posição ${posAlvo}.`);
      }
    },
  });
}

// Inserir: clicar no botão da posição correta, com slots alinhados
// sob cada caixa e animação de deslocamento ao inserir.
function atividadeInserir(palco, api, base, novo, posAlvo) {
  const itens = base.map((r) => ({ rotulo: r }));

  function desenhar() {
    listaHorizontal(palco, itens, {
      marcarPos: true,
      slots: true,
      slotAlvo: posAlvo,      // a posição correta pisca suavemente
      aoClicarSlot: (pos) => {
        if (pos === posAlvo) {
          animarInsercao(palco, itens, posAlvo, { rotulo: novo, cor: "roxo" }, () => {
            api.concluir(`Item "${novo}" inserido na posição ${posAlvo}! Os demais se deslocaram.`);
          });
        } else {
          api.errar(`Essa é a posição ${pos}. O item "${novo}" deve entrar na posição ${posAlvo}.`);
        }
      },
    });
  }
  desenhar();
}

// Remover: clicar no item alvo.
function atividadeRemover(palco, api, base, alvo) {
  const itens = base.map((r) => ({ rotulo: r }));
  listaHorizontal(palco, itens, {
    marcarPos: true,
    aoClicar: (i, item) => {
      if (item.rotulo === alvo) {
        // Animação: o item some e os seguintes avançam
        animarRemocao(palco, itens, i, () => {
          api.concluir(`Item "${alvo}" removido! Os seguintes avançaram uma posição.`);
        });
      } else {
        api.errar(`Essa é a caixa "${item.rotulo}". Precisamos remover a caixa "${alvo}".`);
      }
    },
  });
}

// Percorrer: clicar em ordem do início até o alvo.
function atividadePercorrer(palco, api, base, alvo) {
  const itens = base.map((r) => ({ rotulo: r }));
  const alvoIdx = base.indexOf(alvo);
  let esperado = 0;

  function desenhar() {
    listaHorizontal(palco, itens, {
      marcarPos: true,
      setas: true,
      cursor: esperado - 1,
      aoClicar: onClique,
    });
  }
  function onClique(i) {
    if (i === esperado) {
      if (i === alvoIdx) {
        listaHorizontal(palco, itens, { marcarPos: true, setas: true, cursor: i, encontrado: i });
        api.concluir(`Encontrado! O item "${alvo}" estava na posição ${alvoIdx}. Você verificou ${alvoIdx + 1} itens.`);
      } else {
        esperado++;
        api.limparFeedback();
        desenhar();
      }
    } else {
      api.errar(`Percorra em ordem! Agora você deve verificar a posição ${esperado}.`);
    }
  }
  desenhar();
}

function corIdx(i) { return ["verde","amarelo","ciano","roxo"][i % 4]; }

// -------------------------------------------------------------
// comparativoListas(palco)
// Mostra os três casos lado a lado: espalhado (não é Lista),
// empilhado (não é Lista) e em sequência (é Lista). Assim o texto
// "não estão espalhados nem empilhados" tem apoio visual real.
// -------------------------------------------------------------
function comparativoListas(palco) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "comparativo";

  // Caso 1: espalhado
  const c1 = document.createElement("div");
  c1.className = "comparativo-caso comparativo-caso--nao";
  c1.innerHTML = `
    <div class="comparativo-visual comparativo-espalhado">
      <div class="no-caixa bloco--verde" style="margin:2px 26px"></div>
      <div class="no-caixa bloco--amarelo" style="margin:14px 4px"></div>
      <div class="no-caixa bloco--ciano" style="margin:6px 34px"></div>
    </div>
    <span class="comparativo-rotulo">✗ Espalhado</span>`;

  // Caso 2: empilhado
  const c2 = document.createElement("div");
  c2.className = "comparativo-caso comparativo-caso--nao";
  c2.innerHTML = `
    <div class="comparativo-visual comparativo-empilhado">
      <div class="no-caixa bloco--ciano"></div>
      <div class="no-caixa bloco--amarelo"></div>
      <div class="no-caixa bloco--verde"></div>
    </div>
    <span class="comparativo-rotulo">✗ Empilhado</span>`;

  // Caso 3: em sequência (a Lista)
  const c3 = document.createElement("div");
  c3.className = "comparativo-caso comparativo-caso--sim";
  c3.innerHTML = `
    <div class="comparativo-visual comparativo-sequencia">
      <div class="no-caixa bloco--verde"></div>
      <div class="no-caixa bloco--amarelo"></div>
      <div class="no-caixa bloco--ciano"></div>
      <div class="no-caixa bloco--roxo"></div>
    </div>
    <span class="comparativo-rotulo">✓ Lado a lado = Lista</span>`;

  wrap.appendChild(c1);
  wrap.appendChild(c2);
  wrap.appendChild(c3);
  palco.appendChild(wrap);
}

// -------------------------------------------------------------
// exemplosCotidiano(palco)
// Ilustra exemplos reais de Lista (compras, contatos, playlist)
// para apoiar a pergunta sobre o dia a dia.
// -------------------------------------------------------------
function exemplosCotidiano(palco) {
  palco.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "comparativo";

  const exemplos = [
    { icone: "🛒", titulo: "Lista de compras", itens: ["Arroz", "Feijão", "Leite"], lista: true },
    { icone: "🧺", titulo: "Objetos espalhados", itens: [], lista: false },
    { icone: "🍽️", titulo: "Pilha de pratos", itens: [], lista: false },
    { icone: "🚶", titulo: "Fila de clientes", itens: [], lista: false },
  ];

  exemplos.forEach((ex) => {
    const div = document.createElement("div");
    // Todos os casos ficam neutros: o visual não entrega a resposta
    div.className = "comparativo-caso";

    const visual = document.createElement("div");
    visual.className = "exemplo-visual";
    visual.innerHTML = `<span class="exemplo-icone">${ex.icone}</span>`;
    if (ex.itens.length) {
      const ul = document.createElement("div");
      ul.className = "exemplo-itens exemplo-itens--linha";
      ex.itens.forEach((t, i) => {
        const li = document.createElement("span");
        li.className = "exemplo-item";
        li.textContent = `${i}. ${t}`;
        ul.appendChild(li);
      });
      visual.appendChild(ul);
    }
    div.appendChild(visual);

    const rot = document.createElement("span");
    rot.className = "comparativo-rotulo";
    rot.textContent = ex.titulo;
    div.appendChild(rot);
    wrap.appendChild(div);
  });
  palco.appendChild(wrap);
}
