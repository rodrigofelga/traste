# Orientações para Claude Code

Este é o código funcional do Traste, versão com braço claro e suporte PWA. Leia README.md. Trabalhe na pasta que contém docs/index.html e test.cjs. Preserve o português, o braço de madeira clara, tônicas vermelhas, outras notas azuis, diagramas, som e treinos. Não recrie o projeto do zero.

- Confira git status, remotos e a conta autenticada. Não sobrescreva repositórios existentes. Não publique tokens nem arquivos de configuração pessoais.
- Execute node test.cjs, node test-audio.cjs, node test-quiet.cjs, node test-lesson.cjs, node test-paths.cjs, node test-open.cjs, node test-flip.cjs, node test-frets.cjs e node test-shapes.cjs. Teste em localhost as quatro telas, rolagem horizontal e alinhamento em 390 px, som e permissões. Confira a instalação do service worker, os recursos em cache e a recarga offline. Diferencie testes simulados do uso de microfone real.
- A pasta docs é o site estático. Mantenha caminhos relativos ao publicar em /traste/. Sem etapa de build. Ao mudar recursos, atualize a lista e incremente a versão em docs/sw.js.
- Publique no repositório existente rodrigofelga/traste, branch main, GitHub Pages em /docs, quando autorizado. Preserve o histórico e as alterações locais. Não faça force push.
- Confira o resultado do deploy e o funcionamento do HTML, manifesto, textura, ícones e service worker no endereço final. Informe links do repositório e do app, testes executados e pendências.
- Versionamento semântico a partir de 1.0.0. Registre toda mudança em CHANGELOG.md e mantenha a mesma versão na ajuda (docs/index.html) e no cache (docs/sw.js). Custo mensal zero, sem APIs pagas e sem cadastro obrigatório.
Em cada publicação, atualize também a meta traste-version, a mensagem de novidades e release em docs/sw.js. Preserve id, scope, start_url, o caminho sw.js e as chaves locais. Execute todos os test*.cjs.
