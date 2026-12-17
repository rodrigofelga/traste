# Changelog

Todas as mudanças relevantes do Traste são registradas aqui.
O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e o projeto usa [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

## [1.1.0] - 2026-12-16

### Adicionado
- Seção “Entenda na prática” abaixo do braço em Acordes e Escalas, com explicações em português.
- Escalas mostram os intervalos (T e S) e um caminho de uma oitava com corda e casa de cada nota.
- “Praticar no braço”: guia que destaca a nota na tela e só avança com a posição correta, na subida e na volta, com opção de repetir e sair.
- Acordes mostram a função de cada nota (tônica, terça, quinta, sétima…) e como tocar a posição selecionada.
- Teste automatizado test-lesson.cjs (96 caminhos de escala e 144 lições de acordes).

### Alterado
- As cifras respeitam a grafia da tonalidade escolhida (por exemplo, E♯ em Fá♯ maior e A♭ em Mi♭ maior).
- As notas da escala ficam nos blocos da lição e tocam ao toque quando o Som está ativado, no lugar da antiga lista “Notas da escala”.
- Em tônicas de A a B, “Ouvir escala” toca uma oitava abaixo, igual ao caminho da lição.
- Versão do cache: 1.1.0. O progresso salvo no navegador é mantido na atualização.

## [1.0.2] - 2026-12-16

### Adicionado
- Interruptor Som na barra superior. O som começa desligado e nenhuma casa gera áudio até a ativação.
- Botão Testar som (Lá 440 Hz) na ajuda e aviso quando o navegador bloqueia o áudio.

### Alterado
- Reprodução de notas, acordes e escalas por clipes WAV gerados no aparelho, com fallback em Web Audio (inclui a correção de áudio 1.0.1, que não foi publicada separadamente).
- Botões Ouvir ficam ocultos enquanto o som está desligado.
- Desligar o som, trocar de tela ou desligar o microfone interrompe a reprodução.
- Cabeçalho ajustado para caber o interruptor em celular, tablet e desktop.

### Desempenho
- Posições de acordes calculadas uma vez por tônica e tipo e reaproveitadas.
- Cache dos últimos 16 clipes de áudio.

## [1.0.0] - 2026-12-16

### Adicionado
- Dicionário de acordes com 12 tônicas e 12 tipos, braço inteiro e posições com diagramas.
- Escalas (maior, menores, pentatônicas e blues) no braço até a 24ª casa.
- Braço interativo em madeira clara (maple), tônicas em vermelho e demais notas em azul, com som ao tocar.
- Treino de memória progressivo em três exercícios e três níveis, com progresso salvo no navegador.
- Afinador com microfone processado localmente e sons de referência.
- PWA instalável com funcionamento offline via service worker.
- Interface em português do Brasil, responsiva e pensada primeiro para celular.
- Licença MIT e publicação pelo GitHub Pages (main, /docs).

[Não lançado]: https://github.com/rodrigofelga/traste/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/rodrigofelga/traste/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/rodrigofelga/traste/compare/v1.0.0...v1.0.2
[1.0.0]: https://github.com/rodrigofelga/traste/releases/tag/v1.0.0
