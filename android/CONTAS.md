# Contas e sincronização

O CubeLab v1.1.0 oferece login Google opcional, combinação de treinos, revisão sincronizada, uso offline e exclusão da conta. Consulte o [guia da versão atual](CONFIGURAR.md) ou os [detalhes da implementação](README.md).

## Arquivo da proposta inicial

O texto abaixo documenta o planejamento anterior à v1.1.0. As decisões de implementação estão nos guias acima.

A prévia local continua funcional sem cadastro. Esta proposta não cria contas nem configura infraestrutura.

### 1. Uso offline e identidade

Manter o perfil local como padrão. Em uma versão futura, oferecer **Entrar com Google** com Supabase Auth. O notebook pode continuar abrindo o HTML offline. Para o login web, hospedar uma cópia do mesmo aplicativo em HTTPS, com origem estável e redirecionamentos cadastrados. No Android, fazer o login no navegador do sistema com retorno verificado ao aplicativo. Não coletar a senha Google no CubeLab. Configurar separadamente os clientes de cada plataforma. Definir antes o domínio, o identificador do pacote e o certificado de produção.

### 2. Dados e privacidade

Usar o identificador da conta como dono dos registros. Aplicar Row Level Security para que apenas o dono leia, crie, altere ou exclua cada registro. Testar com duas contas diferentes. Só a chave pública de cliente pode fazer parte do aplicativo. Manter chaves privilegiadas e segredos OAuth no servidor. Separar dados locais por conta e permitir desconectar, exportar e excluir dados.

### 3. Sincronização

No primeiro acesso, mostrar os totais locais e remotos e pedir confirmação antes de associar qualquer histórico. Preservar cópia de segurança. Atribuir um identificador único a cada tentativa e combinar sem duplicar registros ao reenviar. Para nível de um caso e agenda de revisão, manter uma versão por registro. Se as duas cópias mudaram, apresentar a escolha ao usuário. Manter o modo leve no próprio aparelho. Exibir a última sincronização, alterações pendentes e falhas. Gravar offline e enviar ao reconectar.

### Critérios de aceite

- O perfil convidado funciona sem internet. Entrar e sair não mistura o progresso de duas pessoas.
- Uma tentativa offline aparece no outro aparelho uma única vez após reconectar.
- Um nível alterado nos dois aparelhos gera uma escolha sem perda silenciosa.
- Uma conta não pode consultar os dados de outra. Remoção de registros e exclusão da conta têm confirmação e propagação.

Referências oficiais [Supabase Auth](https://supabase.com/docs/guides/auth/social-sign-in/auth-google), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) e [assinatura Android](https://developer.android.com/studio/publish/app-signing).

