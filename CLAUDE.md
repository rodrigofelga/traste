# Orientações para Claude Code

Este é o código funcional do Traste, versão com braço claro e suporte PWA. Leia README.md. Trabalhe na pasta que contém docs/index.html e test.cjs. Preserve o português, o braço de madeira clara, tônicas vermelhas, outras notas azuis, diagramas, som e treinos. Não recrie o projeto do zero.

- Confira git status, remotos e a conta autenticada. Não sobrescreva repositórios existentes. Não publique tokens nem arquivos de configuração pessoais.
- Execute node test.cjs, node test-audio.cjs, node test-quiet.cjs e node test-lesson.cjs. Teste em localhost as quatro telas, rolagem horizontal e alinhamento em 390 px, som e permissões. Confira a instalação do service worker, os recursos em cache e a recarga offline. Diferencie testes simulados do uso de microfone real.
- A pasta docs é o site estático. Mantenha caminhos relativos ao publicar em /traste/. Sem etapa de build. Ao mudar recursos, atualize a lista e incremente a versão em docs/sw.js.
- Quando o proprietário autorizar a publicação pública e a licença MIT, crie um repositório novo traste na conta indicada, branch main, envie os arquivos e configure GitHub Pages em main, /docs. Se já existir um repositório de mesmo nome, consulte o usuário antes de usá-lo. Não faça force push.
- Confira o resultado do deploy e o funcionamento do HTML, manifesto, textura, ícones e service worker no endereço final. Informe links do repositório e do app, testes executados e pendências.
- Versionamento semântico a partir de 1.0.0. Registre toda mudança em CHANGELOG.md e mantenha a mesma versão na ajuda (docs/index.html) e no cache (docs/sw.js). Custo mensal zero, sem APIs pagas e sem cadastro obrigatório.
