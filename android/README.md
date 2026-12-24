# CubeLab para Android e notebook · 1.0.1-preview.2

Prévia independente da v1.0.0. O APK inclui o simulador completo em uma WebView local, roda offline e solicita apenas vibração. O pacote de teste é `com.matheusgdo.cubelab.preview`. Não há login, acesso à internet nem envio de dados. Android 8 ou superior, com WebView atualizada. O aplicativo usa JavaScript e armazenamento local.

## Atualizar a prévia 1 no Galaxy A16

O APK distribuído tem o mesmo identificador e certificado da prévia 1, com código 10102. Antes de instalar, salve uma cópia JSON em Meu progresso. Abra o APK e escolha Atualizar. Se o telefone oferecer apenas uma desinstalação, cancele e confira se o arquivo anterior era o APK original da prévia 1.

A tela cheia oculta as barras do Android. Deslize da borda inferior para cima e aguarde o recolhimento automático. O Android também pode mostrar as barras por outros gestos do sistema. Confira o retorno do seletor de arquivos, a rotação e a volta após minimizar. Verifique o teclado em Algoritmos e a área da câmera frontal.

O ícone adaptável usa o cubo 3×3 e três relações do motor. Um quarto de volta vale π/2 radianos. No plano xy, um giro positivo de 90° em torno de z leva (x,y) a (−y,x). Seis repetições de R U R′ U′ restauram o estado inicial. A arte original está em CubeLab-Logo.png.

## Primeiro teste no Galaxy A16

1. Abra o APK desta prévia no gerenciador de arquivos. Se o Android bloquear a instalação, confira a origem e o nome antes de decidir se autoriza esse instalador. Não desative o Play Protect. Revogue a permissão do instalador após o teste.
2. Abra o aplicativo, gire o cubo e teste um caso. Na tela inicial, marque um cartão como dominado. Feche e reabra para verificar o nível.
3. Na engrenagem da tela inicial, escolha **Meu progresso → Salvar cópia** e selecione um destino privado para o JSON.
4. Abra o HTML da prévia no notebook. Transfira o JSON e escolha **Meu progresso → Restaurar cópia**. Confira o cartão. Repita o teste em modo avião.

A restauração pede confirmação e substitui os dados locais do CubeLab. Exporte primeiro os dados do destino se precisar preservá-los. A cópia contém níveis, histórico de cruz e F2L, agenda de revisão, dias de treino e preferências persistidas. Não inclui uma tentativa em andamento. O JSON não tem criptografia. Limite de 4 MB. Não publique backups pessoais no GitHub.

**Atenção ao atualizar.** O aplicativo e os HTMLs abertos em outros caminhos podem ter armazenamentos separados. O HTML v1.0.0 original não tem o botão de exportar. Guarde o original. A prévia não lê automaticamente os dados dele. Exporte antes de desinstalar a prévia ou limpar os dados do aplicativo.

## Código e assinatura

O arquivo `index.html` desta pasta é a versão para notebook. O simulador empacotado fica em `app/src/main/assets/index.html` e difere apenas pelo título da nova versão. Execute `node test.cjs` para o notebook e `node test-android.cjs` para o HTML do APK.

Abra a pasta de `settings.gradle` no Android Studio com SDK 35, JDK 17 e Gradle 8.9. O projeto não inclui o Gradle Wrapper. Se necessário, com Gradle 8.9 instalado, execute `gradle wrapper --gradle-version 8.9` e depois `gradlew.bat :app:assembleDebug` no Windows. A prévia foi montada diretamente com Android SDK Build Tools 35.0.0, ECJ e D8. O caminho via Gradle ainda não foi executado.

O APK foi assinado com chave temporária de teste, excluída da distribuição. Uma nova compilação com outra chave pode exigir a remoção desta prévia. Exporte antes. Para o lançamento, escolha o identificador definitivo e gere sua própria chave de assinatura com cópia de segurança privada. Não envie chaves, senhas ou arquivos de assinatura ao repositório. Não distribua este APK como versão definitiva.

O APK teve assinatura, alinhamento, manifesto e conteúdo conferidos. A transferência de dados foi exercitada no Chromium. O autor testou a atualização no Galaxy A16 5G e aprovou o modo imersivo e o novo ícone.
