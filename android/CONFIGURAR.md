# CubeLab 1.1.0 · Sincronização

## Atualização das versões de teste

1. Antes de atualizar, salve um JSON em Conta → Backup e restauração em cada dispositivo. Guarde os arquivos separadamente.
2. No Android, instale o APK como atualização. Se o sistema não oferecer Atualizar, cancele e mantenha a versão instalada.
3. No Windows, feche o servidor anterior com Ctrl+C. Extraia o ZIP em uma pasta nova, dê dois cliques em CubeLab-1.1.0.pyw e use o navegador e o perfil habituais em http://127.0.0.1:8765/. Recarregue a página se estiver aberta. O HTML avulso funciona como convidado, em outro armazenamento.
4. Se o aparelho já mostrar Em dia, use Sincronizar agora. Para configurar pela primeira vez, abra Conta no aparelho com seu histórico principal. Confira o e-mail e toque em Combinar treinos. Revise as quantidades e confirme. Espere aparecer Sincronizado. Repita no segundo aparelho com a mesma conta. De volta ao primeiro, toque em Sincronizar agora.
5. Marque um caso no celular, aguarde o envio e sincronize no notebook. Depois experimente o sentido inverso. Ao repetir a sincronização, a quantidade de tentativas deve permanecer igual.

## O que entra na nuvem

A combinação inclui níveis de F2L, OLL e PLL, datas de revisão, dias de treino e históricos de cruz, reconhecimento e treino físico. Os dois lados preservam as tentativas distintas. Estatísticas são recalculadas. Preferências visuais, perfil local, posição do cubo e sessões em andamento ficam no aparelho.

Na primeira combinação, o app guarda uma cópia no armazenamento local do navegador ou aplicativo antes do envio. Em Conta → Restaurar cópia inicial, é possível voltar ao primeiro estado deste aparelho para essa conta. Isso pausa a sincronização e mantém os dados da nuvem. A cópia inicial não é renovada a cada combinação. Limpar os dados do aplicativo, desinstalar ou apagar o armazenamento do site pode removê-la. Guarde também o JSON externo.

O progresso local permanece ao sair da conta. Só combine em aparelho de uso pessoal. Ao entrar com outra conta, a confirmação inclui todos os treinos locais. Pausar ou sair não apaga dados da nuvem. A restauração de JSON pausa a sincronização.

As alterações são enviadas após uma pausa de dois segundos nos registros. Offline, continue treinando e abra o aplicativo com conexão para concluir a sincronização. O app consulta a nuvem ao iniciar com a sincronização ativa, ao reconectar e periodicamente em primeiro plano. Para receber mudanças imediatamente, use Sincronizar agora. Evite abrir duas abas de treino no mesmo navegador.

## Inicialização no Windows

O iniciador inclui o HTML. Use Python 3 com Tcl/Tk e associação de arquivos .pyw. Se necessário, clique com o botão direito em CubeLab-1.1.0.pyw e escolha Abrir com → Python. Na janela do CubeLab, use Abrir no navegador para reabrir a página ou Encerrar servidor quando terminar. Se a porta 8765 estiver ocupada pela Beta 4, encerre o iniciador anterior. A alternativa no terminal da pasta extraída é `py CubeLab-1.1.0.pyw`.

## Privacidade

A seção Conta → Privacidade e exclusão da conta permite exportar o progresso. Para excluir, entre novamente se o login tiver mais de dez minutos, digite EXCLUIR e confirme a mensagem final. A ação é permanente. Ela apaga a conta do CubeLab, as quatro categorias de registros vinculados no banco, o perfil local, as preferências, os treinos deste aparelho (inclusive os de convidado) e a cópia inicial da conta neste aparelho. A conta Google, os arquivos exportados e as cópias locais dos outros aparelhos permanecem. Limpe esses dados separadamente se desejar. Para simplesmente desconectar, use Sair desta conta.

## Configuração inicial de desenvolvimento

Quem já usa o login da Beta 3 pode ignorar esta seção. As URLs e as tabelas permanecem as mesmas.

## 1. Configurar o retorno no Supabase

Abra [URL Configuration](https://supabase.com/dashboard/project/gkavcpiberiwixcqhyec/auth/url-configuration). Adicione estes dois endereços em Redirect URLs, um por vez. Inclua a barra final.

- `http://127.0.0.1:8765/`
- `com.matheusgdo.cubelab.preview://login-callback/`

Para o projeto de desenvolvimento, use `http://127.0.0.1:8765/` em Site URL se ainda estiver com o endereço de exemplo. Mantenha outros retornos legítimos. Não use curingas.

## 2. Configurar o Google

1. Abra [Google Auth Platform](https://console.cloud.google.com/auth/clients). Selecione ou crie um projeto dedicado ao CubeLab. O projeto Google é separado do Supabase. Não habilite faturamento para seguir este roteiro.
2. Se for o primeiro acesso, configure Branding com nome CubeLab e um e-mail de suporte. Em Audience, use público externo em teste e adicione seu próprio endereço Google aos usuários de teste. Limite o acesso a openid, e-mail e perfil.
3. Em Clients, crie um cliente OAuth do tipo Aplicativo da Web. Esta versão usa o fluxo web também no celular. Use `http://127.0.0.1:8765` como origem JavaScript de desenvolvimento, sem barra final.
4. Em URIs de redirecionamento autorizados, adicione o retorno do **Supabase** abaixo. Não cole nessa lista o esquema do aplicativo Android.

```
https://gkavcpiberiwixcqhyec.supabase.co/auth/v1/callback
```

5. Em [Sign In / Providers](https://supabase.com/dashboard/project/gkavcpiberiwixcqhyec/auth/providers), escolha Google, habilite o provedor e preencha o Client ID de Web e o Client Secret diretamente no painel. Confira se a URL de callback exibida coincide com a do passo 4. Salve. Mantenha a validação padrão. Nunca envie o segredo no chat, em prints ou no repositório.

## Validação

A Beta 4 teve sincronização bidirecional confirmada no Galaxy A16 e no notebook. A v1.1.0 passou pelos testes automatizados com login e sincronização simulados, sete tamanhos de tela no perfil, servidor HTTP com janela simulada e dois usuários fictícios no PostgreSQL local. Em 25/12/2026, o autor aprovou a v1.1.0 no Galaxy A16 e no notebook Windows, incluindo os indicadores de conexão, a sincronização após uso offline e a navegação na tela de privacidade. A exclusão foi testada com dados fictícios. Nenhuma conta real foi excluída.
