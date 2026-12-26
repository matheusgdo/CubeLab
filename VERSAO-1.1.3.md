# CubeLab 1.1.3 · arquitetura e validação

O simulador é compartilhado. O navegador e o aplicativo guardam as preferências locais por instalação. O Supabase autentica via Google e armazena o perfil e o progresso sincronizado. A combinação pede confirmação, inclui convidados e guarda uma cópia inicial por conta. Fechar a sessão mantém o histórico no dispositivo. Use o backup JSON antes de migrar.

## Como gerar as versões

Com Python 3 em UTF-8 e Node.js, comece em `android/`. Os textos em `textos/` alimentam o aplicativo e as páginas públicas. Altere o simulador em `android/index.html` e os módulos em `android/auth/`. Rode `python integrar.py` para gerar o HTML local e o recurso Android. Copie o HTML local para a raiz. Use `python empacotar.py` para o iniciador Windows.

Em `web/`, rode `python gerar.py` e `python conferir.py`. O site estático usa o conteúdo de `web/dist/` na raiz da hospedagem. A versão publicada tem endereço de retorno OAuth próprio. Preserve o arquivo de verificação do Google e a meta tag do cabeçalho. Ao mudar páginas, atualize o identificador de cache em sw.js. O cache de arquivos estáticos exclui as requisições autenticadas. Não publique arquivos de assinatura, credenciais administrativas ou backups pessoais.

## Testes de 26/12/2026

| Área | Como foi verificada | Resultado |
| --- | --- | --- |
| Simulador | Node.js no HTML local e no recurso Android | Passou |
| Conta e perfil | Chromium com sete dimensões de tela no teste de perfil | Passou |
| Termos e privacidade | Abertura e retorno offline no HTML local e no recurso Android em 320×640, 360×740, 800×390 e 1366×768 | Passou |
| Login, restauração, sincronização e exclusão | Respostas simuladas, incluindo cancelamento, duplicatas e conflito | Passou |
| Dados | PGlite com contas fictícias e políticas de isolamento | Passou |
| Janela do notebook | Servidor, retorno e encerramento com janela simulada | Passou |
| Publicação | Scripts, links, política de segurança de conteúdo, lista de cache e arquivo do Google | Passou |

Em android/ use os comandos do README local e execute também `python teste-documentos.py`. Para escolher um Chromium instalado, defina CHROME_BIN. Os testes de dados usam apenas a instância local de teste.

## Validação manual e Android

Confira os links no site instalado após uma abertura online. Em um perfil de teste, confira a conta e os totais, cancele a combinação e depois confirme. Verifique o histórico nos dois aparelhos. Não use uma conta real para ensaiar exclusão.

O APK 1.1.3 de prévia (11007) é anterior aos textos. A atualização nativa precisa de assinatura com a chave original e de um versionCode maior. O certificado do APK distribuído tem SHA-256 `D4:F6:9A:AA:29:E8:55:8A:EB:33:81:95:91:CF:B1:F7:EE:67:B8:E7:75:AC:8C:DF:A6:21:70:5F:7A:02:1C:6A`. Mantenha a chave fora do Git. A revisão ainda depende de teste em Windows e Galaxy A16 reais.
