# CubeLab Android 1.1.4

Instalação independente da prévia. Identificador com.matheusgdo.cubelab, código 11009, SDK 35, Gradle 8.9 e plugin Android 8.7.3. Este projeto não contém uma chave privada. Não publique a chave nem as senhas.

Para instalar o APK publicado, consulte [a migração da versão de teste](../VERSAO-1.1.4.md).

## Abrir no Windows

1. Na prévia, sincronize e exporte o JSON em Conta → Backup e restauração. Guarde uma cópia fora do celular.
2. Extraia o ZIP. No Android Studio, clique em Open e selecione a pasta que contém settings.gradle, gradlew.bat e app. Abra apenas se reconhecer a origem. Aguarde o Gradle Sync. Para evitar incompatibilidades, use JDK 17 ou 21 em Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK. Instale a plataforma Android SDK 35 e Build Tools 34.0.0 se solicitados. Não aceite atualizar o plugin durante este primeiro teste.
3. No Supabase do CubeLab, abra Authentication → URL Configuration → Redirect URLs. Adicione exatamente com.matheusgdo.cubelab://login-callback/ e salve. Preserve a Site URL e os endereços antigos. Não altere o cliente Google.
4. Para atualizar uma distribuição existente, use a chave original em Choose existing. Os passos de criação de chave se aplicam apenas a uma distribuição independente. No menu Build, abra Generate Signed App Bundle or APK (ou Generate Signed Bundle / APK). Escolha APK, módulo app, e Create new em Key store path. Salve CubeLab-Release.jks fora do repositório. Sugestão de alias cubelab-release e validade de 50 anos. Guarde uma senha forte e exclusiva num gerenciador. Use a mesma para o arquivo e a chave. Use dados de certificado que aceite tornar públicos e evite dados pessoais opcionais.
5. Faça duas cópias protegidas da chave em locais separados, registre o alias e valide a abertura de uma cópia em Choose existing. Use sempre essa mesma chave para atualizar a distribuição. Se já criou a chave definitiva, use Choose existing desde o início.
6. Selecione release e conclua. Use Locate para localizar o APK assinado e transfira-o ao A16. Não use Run para instalar uma compilação debug antes da versão assinada, pois as assinaturas são diferentes.

## Validar no A16

Mantenha a prévia instalada. Se o Android oferecer substituir a prévia, cancele. Na nova instalação, abra Conta e procure CubeLab Android · 1.1.4. Entre com a conta Google da prévia, confira o retorno ao novo app, combine os treinos uma vez e confira os totais. Use o JSON somente se precisar recuperar dados. Confira os documentos, feche, reabra e teste offline. A foto do perfil local e algumas preferências podem precisar ser configuradas de novo. Não exclua a conta para remover um aplicativo.

Se o Gradle falhar, compartilhe apenas a primeira mensagem de erro de Build ou Sync, sem senhas, chaves ou tokens.
