# Traste | Violão e guitarra

App: https://rodrigofelga.github.io/traste/ · Código: https://github.com/rodrigofelga/traste · Versão 1.12.0

Dicionário de acordes, escalas, lições guiadas no braço, treino progressivo, afinador e identificação de acordes em português. O projeto usa HTML, CSS, JavaScript e Web Audio, sem servidor de dados ou pacotes externos. A pasta docs contém todo o aplicativo.

## Testar no Windows

Abra esta pasta no VS Code. Para uma prévia simples, abra docs/index.html no navegador. Para testar instalação, microfone e cache, use um servidor local. Se tiver Python, execute no PowerShell:

    py -m http.server 8080 --bind 127.0.0.1 --directory docs

Abra http://localhost:8080/ e use Ctrl+C para encerrar. Outra opção é usar o Live Server do VS Code em docs/index.html. Com Node.js, execute também na raiz todos os arquivos test*.cjs (21 suítes, incluindo test-microfone.cjs do treino com microfone, test-finder.cjs e test-audit.cjs do Identificar e test-onboarding.cjs da apresentação), por exemplo no PowerShell: Get-ChildItem -Filter test*.cjs | ForEach-Object { node $_.FullName }. Não é necessário npm install.

## Publicar pelo GitHub Desktop

1. Extraia a pasta Traste. Para começar sem Git no terminal, crie um repositório novo chamado traste em outra pasta vazia no GitHub Desktop. Copie o conteúdo da pasta extraída para a raiz do repositório, incluindo docs e os arquivos ocultos. Evite criar uma segunda pasta Traste dentro dele.
2. Revise os arquivos e a licença MIT. Faça o commit na main. Em Publish repository, desmarque Keep this code private apenas se quiser tornar o código público. Se Claude já criou e enviou o repositório, pule esses passos.
3. No site do GitHub abra o repositório, Settings → Pages → Build and deployment → Source → Deploy from a branch. Selecione main e /docs, depois Save.
4. Aguarde o deploy e use Visit site. O endereço habitual é https://SEU-USUARIO.github.io/traste/ . O link github.com/... exibe o código.
5. Nas próximas alterações, incremente a versão em docs/sw.js, faça commit e push na main. Aguarde a publicação, abra online, feche todas as instâncias e reabra para ativar a atualização.

## No celular

Abra o endereço HTTPS do Pages. No iPhone, use Safari → Compartilhar → Adicionar à Tela de Início e ative Abrir como App da Web se disponível. No Android, use o menu do Chrome → Adicionar à tela inicial → Instalar. Abra pelo ícone com internet uma vez, aguarde o carregamento, feche e reabra em modo avião para testar o cache.

O som começa desligado: ative Som na barra superior para ouvir notas e acordes. O afinador e o treino com microfone (beta, em Escalas) precisam da permissão do microfone e funcionam com o som desligado. O áudio é processado localmente. Os acertos ficam no armazenamento local do navegador. O novo endereço começa sem o histórico do site anterior e não há sincronização entre dispositivos. Limpar os dados do site pode remover os acertos e o cache.

## Versões

O projeto usa versionamento semântico (MAJOR.MINOR.PATCH) e registra as mudanças em CHANGELOG.md. A cada lançamento, atualize o CHANGELOG, a versão no rodapé da ajuda em docs/index.html e a versão do cache em docs/sw.js, e crie a tag vX.Y.Z.

## Licença

MIT. Consulte LICENSE antes de publicar. Não inclua credenciais nem informações pessoais no repositório.

## Primeira visita

Quem abre o Traste pela primeira vez vê uma apresentação de seis telas. Ela aparece uma vez só. Quem já usa o app não é interrompido. Para rever, abra a ajuda (?) e toque em Rever apresentação.

## Identificar acordes

Em Identificar, toque uma nota para ver os acordes possíveis e siga a nota tracejada. O nome em vermelho indica que as notas formam o acorde. Antes disso, aparece como sugestão. Link direto: https://rodrigofelga.github.io/traste/?view=identificar

## Áudio do violão
Amostras da University of Iowa, disponibilizadas por nbrosowsky em [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments/tree/master/samples/guitar-acoustic) sob [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). O Traste recortou, filtrou, ajustou o volume, mediu a afinação e comprimiu 20 amostras em 24 kHz. A licença MIT do código não substitui a licença dessas gravações. Preserve os créditos em qualquer redistribuição.

Em Treino → Improviso → Sequência, toque em cada acorde para editar a nota, o tipo e a escala. A sequência fica salva neste navegador. Teste com `node test-sequence.cjs`.

### Atualizações do aplicativo instalado

Abra o Traste conectado à internet. Se estiver em uma versão antiga, aguarde o download, feche e abra o app novamente. Confira a versão em **?**. A partir de 1.9.1, use **Verificar atualizações** e escolha **Atualizar agora** quando terminar o treino. Não é necessário apagar dados nem reinstalar. Mantenha o mesmo aparelho, navegador e endereço para conservar o progresso.
