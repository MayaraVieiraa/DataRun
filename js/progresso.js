// =============================================================
// progresso.js
// -------------------------------------------------------------
// Guarda apenas o PROGRESSO das fases concluídas, em memória
// (mock/cache da sessão). Sem Firebase, sem coleta de dados.
//
// O jogo não persiste nada entre recarregamentos — o progresso
// vale para a sessão atual, o suficiente para a experiência do
// aluno (ver o quanto avançou no Data Archives) e para liberar
// a navegação entre fases/módulos.
//
// Estrutura:
//   progresso = {
//     lists:  { fasesConcluidas: 3, total: 6, completo: false },
//     stacks: { ... },
//     queues: { ... },
//   }
// =============================================================

// Total de fases por módulo (todas com 6 fases no roteiro).
const TOTAL_FASES = 6;

// Estado em memória
const progresso = {
  lists:  { fasesConcluidas: 0, total: TOTAL_FASES, completo: false },
  stacks: { fasesConcluidas: 0, total: TOTAL_FASES, completo: false },
  queues: { fasesConcluidas: 0, total: TOTAL_FASES, completo: false },
};

// Marca uma fase como concluída. Guarda o maior índice alcançado
// (fase 1..6). Não regride se o aluno rejogar uma fase anterior.
export function marcarFaseConcluida(moduleId, numeroFase) {
  const m = progresso[moduleId];
  if (!m) return;
  if (numeroFase > m.fasesConcluidas) m.fasesConcluidas = numeroFase;
  m.completo = m.fasesConcluidas >= m.total;
}

// Retorna o progresso de um módulo específico.
export function getProgressoModulo(moduleId) {
  return progresso[moduleId] || { fasesConcluidas: 0, total: TOTAL_FASES, completo: false };
}

// Retorna cópia do progresso de todos os módulos.
export function getProgressoTodos() {
  return JSON.parse(JSON.stringify(progresso));
}

// Indica se todos os três módulos foram concluídos (para exibir
// o Forms final como fechamento natural).
export function jogoCompleto() {
  return Object.values(progresso).every((m) => m.completo);
}
