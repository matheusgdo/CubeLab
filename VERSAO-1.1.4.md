# CubeLab v1.1.4 · Android

Esta versão inaugura o pacote Android de distribuição `com.matheusgdo.cubelab` (código 11009). O aplicativo pode coexistir com a prévia. A versão web e o pacote Windows continuam na v1.1.3.

## Como trazer seus treinos

1. Na prévia, sincronize os treinos e salve uma cópia JSON fora do aparelho.
2. Instale `CubeLab-1.1.4.apk`. Se o Android oferecer substituir a prévia, cancele e confira o arquivo.
3. Entre com a mesma conta Google. Em **Conta → Combinar treinos**, confira os totais e confirme.
4. Compare o histórico e os níveis de aprendizado. Mantenha a prévia até confirmar a recuperação. Use o JSON se precisar restaurar dados. A foto local e algumas preferências podem exigir nova configuração.

## Validação em 27/12/2026

O responsável pelo projeto aprovou os dez testes manuais no Galaxy A16.

| Área | Verificações aprovadas |
|---|---|
| Treino | Abertura do app, desempenho do cubo 3D e modo imersivo |
| Conta | Login Google, retorno automático e persistência da sessão |
| Progresso | Recuperação pela sincronização e interface de combinação de treinos |
| Documentos | Exibição dos termos de uso e da política de privacidade |
| Offline | Funcionamento sem conexão |

## Conferência da distribuição

O registro local da compilação com JDK 21 e Gradle 8.9 indica que o Lint e a verificação da assinatura passaram. Confira o download no PowerShell com `Get-FileHash .\CubeLab-1.1.4.apk -Algorithm SHA256`.

- SHA-256 do APK registrado na geração — `20dc491651d66db59739924d649999ddb57ea65371aa9993f8ef9cacb2332655`
- SHA-256 do certificado de assinatura — `7c229b9e969a0d2cc0baae347917fcd0e1674f8230bc984c71de8348129f1419`
