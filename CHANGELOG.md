# Changelog

Todas as mudanças relevantes do Traste são registradas aqui.
O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e o projeto usa [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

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

[Não lançado]: https://github.com/rodrigofelga/traste/compare/v1.0.2...HEAD
[1.0.2]: https://github.com/rodrigofelga/traste/compare/v1.0.0...v1.0.2
[1.0.0]: https://github.com/rodrigofelga/traste/releases/tag/v1.0.0
