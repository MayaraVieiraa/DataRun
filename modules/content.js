// =============================================================
// modules/content.js
// -------------------------------------------------------------
// Metadados dos três módulos (nome, ícone, descrição, conquista)
// usados na tela de seleção e no Data Archives. O conteúdo das
// fases vive em mod-listas.js, mod-pilhas.js e mod-filas.js.
// =============================================================

export const MODULOS = [
  {
    id: "lists",
    nome: "LISTAS",
    icone: "\u25A4",
    descricao: "Organize o Inventário",
    conquista: { id: "master-lists", nome: "MESTRE DAS LISTAS", medalha: "\uD83E\uDD47" },
  },
  {
    id: "stacks",
    nome: "PILHAS",
    icone: "\u2B13",
    descricao: "Monte a Torre de Caixas",
    conquista: { id: "lifo-legend", nome: "LENDA DO LIFO", medalha: "\uD83E\uDD48" },
  },
  {
    id: "queues",
    nome: "FILAS",
    icone: "\u25A6",
    descricao: "Gerencie o Restaurante Digital",
    conquista: { id: "fifo-expert", nome: "MESTRE DO FIFO", medalha: "\uD83E\uDD49" },
  },
];

export function getModulo(id) {
  return MODULOS.find((m) => m.id === id);
}
