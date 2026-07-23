# DataRun — A Fábrica de Algoritmos

Jogo educativo para o ensino de estruturas de dados (listas, pilhas e filas), no formato de jornada pedagógica guiada de 6 fases por módulo. PIBITI/FAP-DF — IFB Campus Brasília.

Stack: HTML5 + CSS3 + JavaScript ES6 puro. Sem framework, sem backend, sem coleta de dados no jogo.

## Desenho atual

- Sem TCLE e sem questionário dentro do jogo.
- Abre direto no menu principal.
- Cada módulo é uma sequência de 6 fases: narrativa do robô assistente, explicação, quiz e atividade prática de "clicar na ordem certa" (sem arrastar).
- A terminologia técnica (LIFO/FIFO) só aparece depois que o conceito é construído.
- Coleta de dados: apenas o Google Forms final, linkado no menu e ao concluir os módulos.
- Progresso das fases guardado só em memória (sem persistência).

## Status

Pronto (jogo completo):
- Base limpa (sem TCLE, sem Firebase, sem coleta de dados).
- Motor de fases genérico + kit de visualizações reutilizável.
- Os três módulos completos, cada um com 6 fases pedagógicas:
  - LISTAS — o que é, posição, inserção, remoção, percorrer, desafio final.
  - PILHAS — o que é, topo, push, pop, aplicação de parênteses, desafio final.
  - FILAS — o que é, início/final, enqueue, dequeue, simulação de atendimento, desafio final.
- Terminologia (LIFO/FIFO) apresentada só ao final de cada módulo.
- Menu, seleção, Data Archives (progresso das fases) e link do Forms.

Pendências (não são código do jogo):
- Conferência visual no navegador (animações, mobile a 360px).
- Testes de compatibilidade cross-browser.


## Como rodar

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

Modo de teste rápido: `?dev=lists` abre direto o módulo Listas; `?dev=stacks`, `?dev=queues`, `?dev=selecao` e `?dev=archives` vão às respectivas telas.

Para acelerar as animações durante testes, acrescente `&rapido=1` (ex.: `?dev=lists&rapido=1`).

## Som

O jogo tem efeitos sonoros e trilha de fundo, gerados por código (Web Audio API), sem arquivos externos. O botão no canto inferior direito liga e desliga o áudio a qualquer momento. Se o navegador não suportar Web Audio, o jogo funciona normalmente em silêncio.

Os sons ficam em `js/som.js`. Para ajustar volume, altere `ganhoMestre.gain.value` (padrão 0.5).

## Ajuste de velocidade

As animações e a pausa do feedback ficam em `modules/motor-fases.js`:
- `PAUSA_ACERTO` — tempo que o acerto fica na tela antes de avançar (padrão 1500ms)
- `VEL_ANIM` — intervalo entre passos das animações (padrão 900ms)

## Estrutura

```
index.html            telas: menu, seleção, fase, archives
css/                  base, layout, screens, modules, fases
js/
  config.js           link do Google Forms
  progresso.js        progresso das fases (em memória)
  router.js           navegação entre telas
  main.js             orquestra tudo
modules/
  content.js          metadados dos módulos
  motor-fases.js      motor genérico de fases
  visual.js           kit de visualizações (lista, torre, esteira, galeria)
  mod-listas.js       Módulo 1 — Listas (6 fases)
  mod-pilhas.js       Módulo 2 — Pilhas (6 fases)
  mod-filas.js        Módulo 3 — Filas (6 fases)
```

## Google Forms

Link configurado em `js/config.js`: https://forms.gle/F9Vd4uUL7HHdCNzG7
