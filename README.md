# Traste | Violão e guitarra

App: https://rodrigofelga.github.io/traste/ · Código: https://github.com/rodrigofelga/traste · Versão 1.1.0

Dicionário de acordes, escalas, lições guiadas no braço, treino progressivo e afinador em português. O projeto usa HTML, CSS, JavaScript e Web Audio, sem servidor de dados ou pacotes externos. A pasta docs contém todo o aplicativo.

## Testar no Windows

Abra esta pasta no VS Code. Para uma prévia simples, abra docs/index.html no navegador. Para testar instalação, microfone e cache, use um servidor local. Se tiver Python, execute no PowerShell:

    py -m http.server 8080 --bind 127.0.0.1 --directory docs

Abra http://localhost:8080/ e use Ctrl+C para encerrar. Outra opção é usar o Live Server do VS Code em docs/index.html. Com Node.js, execute também na raiz node test.cjs, node test-audio.cjs, node test-quiet.cjs e node test-lesson.cjs. Não é necessário npm install.

## Publicar pelo GitHub Desktop

1. Extraia a pasta Traste. Para começar sem Git no terminal, crie um repositório novo chamado traste em outra pasta vazia no GitHub Desktop. Copie o conteúdo da pasta extraída para a raiz do repositório, incluindo docs e os arquivos ocultos. Evite criar uma segunda pasta Traste dentro dele.
2. Revise os arquivos e a licença MIT. Faça o commit na main. Em Publish repository, desmarque Keep this code private apenas se quiser tornar o código público. Se Claude já criou e enviou o repositório, pule esses passos.
3. No site do GitHub abra o repositório, Settings → Pages → Build and deployment → Source → Deploy from a branch. Selecione main e /docs, depois Save.
4. Aguarde o deploy e use Visit site. O endereço habitual é https://SEU-USUARIO.github.io/traste/ . O link github.com/... exibe o código.
5. Nas próximas alterações, incremente a versão em docs/sw.js, faça commit e push na main. Aguarde a publicação, abra online, feche todas as instâncias e reabra para ativar a atualização.

## No celular

Abra o endereço HTTPS do Pages. No iPhone, use Safari → Compartilhar → Adicionar à Tela de Início e ative Abrir como App da Web se disponível. No Android, use o menu do Chrome → Adicionar à tela inicial → Instalar. Abra pelo ícone com internet uma vez, aguarde o carregamento, feche e reabra em modo avião para testar o cache.

O som começa desligado: ative Som na barra superior para ouvir notas e acordes. O afinador precisa da permissão do microfone e funciona com o som desligado. O áudio é processado localmente. Os acertos ficam no armazenamento local do navegador. O novo endereço começa sem o histórico do site anterior e não há sincronização entre dispositivos. Limpar os dados do site pode remover os acertos e o cache.

## Versões

O projeto usa versionamento semântico (MAJOR.MINOR.PATCH) e registra as mudanças em CHANGELOG.md. A cada lançamento, atualize o CHANGELOG, a versão no rodapé da ajuda em docs/index.html e a versão do cache em docs/sw.js, e crie a tag vX.Y.Z.

## Licença

MIT. Consulte LICENSE antes de publicar. Não inclua credenciais nem informações pessoais no repositório.
