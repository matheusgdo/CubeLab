# CubeLab · 1.1.3

Consulte [CONFIGURAR.md](CONFIGURAR.md) para instalar a atualização e combinar os treinos. O login usa Google e Supabase Auth com PKCE. O modo convidado continua disponível offline.

## Arquitetura

- auth/sync.js converte o estado CubeLab-1 para as três tabelas de treino da Beta 2. As requisições usam a sessão autenticada e as políticas de acesso por usuário. Não há chave administrativa nem mudança de esquema.
- As tentativas usam um identificador determinístico derivado do modo e do registro completo com as propriedades ordenadas. Eventos idênticos até o milissegundo contam uma vez. Alterar campos de uma tentativa em um JSON pode produzir um registro distinto.
- A primeira combinação usa o maior nível e a revisão mais próxima. Nas seguintes, a última cópia comum diferencia alterações unilaterais de conflitos. Alterações simultâneas usam a regra inicial. A revisão da linha condiciona a atualização. Em caso de concorrência, a próxima leitura reconcilia os dados.
- A gravação é feita em lotes, sem uma transação única entre tabelas. Se houver interrupção, uma parte pode ter chegado à nuvem. Sincronize de novo para completar. A importação local valida o limite de 4 MiB. Não há exclusão de tentativas remotas nesta versão.
- A cópia anterior à primeira combinação fica no IndexedDB, separada por conta. Os backups JSON manuais não levam credenciais. O pacote usa a assinatura de prévia, exclusiva para testes.

## Verificações do código

- Execute `node test.cjs` e `node test-android.cjs`. Os arquivos HTML incluem o SDK e executam sem instalação de pacotes.
- Com Python, Playwright e Chromium instalados, execute `python teste-login.py` com a porta 8765 livre. O teste usa dados fictícios. Defina CHROME_BIN se usar um binário próprio. Para testar o perfil local, use `python teste-perfil.py`. Em seguida rode `python teste-sync.py` com a porta livre.
- Em auth, os fontes do módulo de conta estão em conta.js. Para reconstruir o SDK, execute `npm ci` e `npx esbuild sdk.js --bundle --platform=browser --format=iife --minify --target=es2020 --outfile=sdk.min.js`. Depois execute `python integrar.py` na raiz para gerar index.html e app/src/main/assets/index.html a partir da base web e dos arquivos em auth. A chave pública de cliente não é uma chave administrativa.
- O APK da prévia já distribuída usa o mesmo certificado do teste anterior e versionCode 11007. Os fontes reservam 11008 para a próxima compilação. As chaves privadas não estão nos fontes. O projeto Android usa SDK 35 e Android Gradle Plugin 8.7.3. O APK foi compilado diretamente com Build Tools 35.0.0, ECJ e D8. A compilação via Gradle não foi validada.

## Atualização da Beta 3

O Android usa um canal WebMessagePort destinado à origem local do app. A abertura do navegador, a exportação, a importação e o reinício após restaurar deixaram de usar prompt. O app continua com o pacote com.matheusgdo.cubelab.preview e a mesma origem de armazenamento. O HTML do notebook permanece na Beta 3.

A exportação envia o JSON já validado ao seletor de arquivos. A restauração aceita CubeLab-1 em UTF-8, com ou sem marca BOM, até 4 MiB. Confirme apenas se quiser substituir o progresso atual. O arquivo exclui dados de autenticação e perfil. Cancelar a confirmação mantém o progresso.

O teste de login usa um canal simulado no Chromium. A abertura do navegador, o retorno pelo Android e a gravação do documento precisam de validação no aparelho.
 
## Privacidade e instalação

A migração de exclusão está instalada no projeto CubeLab. Não reaplique as migrações nesse projeto. Em um projeto independente, revise os arquivos em supabase/migrations e aplique em ordem cronológica. Configure seu próprio projeto e chave pública em auth/conta.js e a lista de destinos em MainActivity.java. A chave privada de assinatura não acompanha o pacote.

A função pública usa os privilégios do chamador. A função interna valida o usuário autenticado, a sessão ativa criada nos últimos dez minutos, o identificador esperado e a confirmação antes de excluir o próprio usuário. Ao remover a conta, as chaves estrangeiras propagam a exclusão. O app usa login Google. O diagnóstico do projeto indicou proteção contra senhas vazadas desativada. Revise [a configuração de senhas](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection) se oferecer login por senha.

## Reprodução

Execute `python integrar.py` para atualizar as páginas e `python empacotar.py` para embutir o HTML no iniciador. Copie o index.html e test.cjs atualizados para a raiz do repositório ao publicar. A porta local é 8765. Rode os testes de navegador um por vez.

- Com Node.js, execute `npm ci --prefix tests`, `node tests/verify.mjs` e `node tests/delete.mjs`. Ambos os testes usam PGlite local com dados fictícios.
- Com Python, execute `python teste-privacidade.py` e `python teste-janela.py`. O primeiro usa respostas de rede simuladas e o segundo simula a interface gráfica com um servidor de verdade.
