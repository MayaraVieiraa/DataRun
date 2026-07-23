// =============================================================
// js/som.js — Efeitos sonoros e trilha do DataRun
// -------------------------------------------------------------
// Todos os sons são GERADOS por código (Web Audio API), sem
// arquivos externos. Isso mantém o jogo leve e evita depender
// de downloads, importante para alunos com internet limitada.
//
// O estado de mudo é guardado em memória e respeitado por todas
// as funções. O jogo começa COM som, mas o botão no canto da
// tela permite desligar a qualquer momento.
// =============================================================

let ctx = null;          // AudioContext (criado no primeiro toque)
let mudo = false;        // efeitos sonoros
let trilhaLigada = true; // música de fundo
let trilhaTimer = null;  // laço da trilha
let ganhoMestre = null;

// -------------------------------------------------------------
// Inicializa o contexto de áudio. Navegadores exigem que isso
// aconteça após uma interação do usuário, por isso chamamos no
// primeiro clique.
// -------------------------------------------------------------
function garantirContexto() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    ganhoMestre = ctx.createGain();
    ganhoMestre.gain.value = 0.5;
    ganhoMestre.connect(ctx.destination);
  } catch (e) {
    console.warn("[DataRun] Áudio indisponível:", e);
    ctx = null;
  }
  return ctx;
}

// -------------------------------------------------------------
// tocarNota(freq, duracao, tipo, volume, atraso)
// Toca uma nota simples. É o tijolo de todos os efeitos.
// -------------------------------------------------------------
function tocarNota(freq, duracao = 0.12, tipo = "square", volume = 0.18, atraso = 0) {
  if (mudo) return;
  const c = garantirContexto();
  if (!c) return;

  const inicio = c.currentTime + atraso;
  const osc = c.createOscillator();
  const ganho = c.createGain();

  osc.type = tipo;              // 'square' dá o timbre retrô de 8 bits
  osc.frequency.value = freq;

  // Envelope simples (ataque rápido, decaimento suave) para não
  // estalar no início nem cortar seco no fim.
  ganho.gain.setValueAtTime(0, inicio);
  ganho.gain.linearRampToValueAtTime(volume, inicio + 0.01);
  ganho.gain.exponentialRampToValueAtTime(0.001, inicio + duracao);

  osc.connect(ganho);
  ganho.connect(ganhoMestre);
  osc.start(inicio);
  osc.stop(inicio + duracao + 0.02);
}

// =============================================================
// EFEITOS DO JOGO
// =============================================================

// Clique genérico em botões
export function somClique() {
  tocarNota(420, 0.06, "square", 0.10);
}

// Acerto: dois tons ascendentes, alegre
export function somAcerto() {
  tocarNota(523, 0.10, "square", 0.16, 0);      // dó
  tocarNota(784, 0.16, "square", 0.16, 0.09);   // sol
}

// Erro: dois tons descendentes, sem ser agressivo
export function somErro() {
  tocarNota(240, 0.12, "sawtooth", 0.12, 0);
  tocarNota(170, 0.18, "sawtooth", 0.12, 0.10);
}

// Empilhar / inserir: som curto subindo
export function somEmpilhar() {
  tocarNota(330, 0.07, "square", 0.13, 0);
  tocarNota(495, 0.09, "square", 0.11, 0.05);
}

// Desempilhar / remover: som curto descendo
export function somDesempilhar() {
  tocarNota(495, 0.07, "square", 0.13, 0);
  tocarNota(330, 0.09, "square", 0.11, 0.05);
}

// Conclusão de fase: arpejo curto
export function somFase() {
  const notas = [523, 659, 784];
  notas.forEach((f, i) => tocarNota(f, 0.14, "square", 0.15, i * 0.10));
}

// Conclusão de módulo: fanfarra
export function somVitoria() {
  const notas = [523, 659, 784, 1047];
  notas.forEach((f, i) => tocarNota(f, 0.20, "square", 0.17, i * 0.13));
  tocarNota(1047, 0.45, "triangle", 0.14, 0.55);
}

// =============================================================
// TRILHA SONORA DE FUNDO
// -------------------------------------------------------------
// Melodia simples em laço, com timbre suave e volume baixo para
// não competir com a leitura. É propositalmente discreta.
// =============================================================
const MELODIA = [
  // [frequência, duração em batidas]
  [262, 1], [330, 1], [392, 1], [330, 1],
  [294, 1], [370, 1], [440, 1], [370, 1],
  [262, 1], [330, 1], [392, 2],
  [349, 1], [330, 1], [294, 2],
];
const BATIDA = 0.42; // segundos por batida

function tocarTrilhaUmaVez() {
  if (mudo || !trilhaLigada) return 0;
  const c = garantirContexto();
  if (!c) return 0;

  let t = 0;
  MELODIA.forEach(([freq, dur]) => {
    // Volume bem baixo: a trilha é fundo, não protagonista
    tocarNota(freq, dur * BATIDA * 0.85, "triangle", 0.045, t);
    // Baixo uma oitava abaixo, mais discreto ainda
    tocarNota(freq / 2, dur * BATIDA * 0.9, "sine", 0.030, t);
    t += dur * BATIDA;
  });
  return t;
}

export function iniciarTrilha() {
  if (trilhaTimer) return;
  const dur = tocarTrilhaUmaVez();
  if (!dur) return;
  trilhaTimer = setInterval(() => {
    if (mudo || !trilhaLigada) return;
    tocarTrilhaUmaVez();
  }, dur * 1000);
}

export function pararTrilha() {
  if (trilhaTimer) { clearInterval(trilhaTimer); trilhaTimer = null; }
}

// =============================================================
// CONTROLE DE MUDO
// =============================================================
export function estaMudo() { return mudo; }

export function alternarMudo() {
  mudo = !mudo;
  if (mudo) {
    pararTrilha();
  } else {
    // Ao religar, toca um clique de confirmação e retoma a trilha
    somClique();
    iniciarTrilha();
  }
  return mudo;
}

export function definirMudo(valor) {
  mudo = !!valor;
  if (mudo) pararTrilha();
  else iniciarTrilha();
}
