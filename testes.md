# Como verificar uma versão

Para a v1.1.3, consulte também [a matriz de validação por plataforma](VERSAO-1.1.3.md).

Execute `node test.cjs` na raiz do repositório. O teste lê o script do HTML e simula elementos da página, eventos e quadros de animação. Uma asserção com falha interrompe o processo. Para conferir o resultado de uma versão anterior sem mudar a pasta atual, use uma segunda árvore de trabalho.

## Prévia Android · v1.0.1-preview.2

Na pasta android, execute `node test-android.cjs` para o HTML do APK e `node test.cjs` para a versão de notebook. O autor aprovou o ícone e o modo imersivo no Galaxy A16 5G. A transferência de dados foi verificada entre sessões do navegador. Consulte o [roteiro de teste no celular](android/README.md).

## Distribuição v1.0.0

O autor confirmou o funcionamento da prévia v0.14.0-beta.1 no Galaxy A16 5G após o roteiro de T, Aa, Ga e Na. O HTML desta distribuição preserva o código testado, com alteração apenas do número da versão no título. A suíte foi executada com Node.js 24.24.0 após a extração do ZIP.

Para repetir a verificação, execute `node test.cjs` na pasta extraída. Confira a mensagem final `Cosmos OK`. O teste usa o motor da própria distribuição. Os testes de navegador são separados dessa suíte.

## Full PLL · v0.14.0-beta.1

Execute a suíte para verificar a identidade dos casos, os 21 diagramas, a reprodução e a resolução guiada. O navegador foi testado com telas simuladas de 320×650, 360×740, 385×830, 800×390 e 1366×768.

### Teste curto no celular

1. Em Full PLL, escolha Troca adjacente e reproduza T. O cubo deve terminar resolvido. Em Permutação · PLL, o T deve continuar para Ua.
2. Em Só cantos, treine Aa com o guia. Verifique se os giros da face de trás são confortáveis.
3. Em Ciclos duplos, escolha Testar no cartão Ga. Peça uma dica, confira as laterais e conclua. Ao voltar, o grupo deve manter os quatro casos.
4. Opcionalmente, confira se o nível de Ua aparece nas duas bibliotecas e se o de T é independente. Anote os níveis anteriores antes de alterá-los.

## Verificação da v0.13.0

A suíte cobre a identificação dos 57 casos, as 215 máscaras distintas e 12.768 comparações do duelo. O usuário aprovou os filtros e o duelo no Galaxy A16. A revisão de erros foi testada por simulação de navegador. Para reproduzir, siga o roteiro abaixo.

## Revisão de erros · beta 3

A suíte exercita 57 × 56 × 4 comparações, verifica a maior sobreposição e conta os destaques. Faça um duelo com 43 e 44 respondendo sempre 43. Confira os três erros e retorne ao placar. Com seis acertos, a opção de revisão deve desaparecer.

## Duelo visual · beta 2

O teste automático percorre 57 duplas e verifica a distribuição dos casos e dos ângulos. No navegador, tente escolher o mesmo número duas vezes. O botão de início deve ficar desativado. Depois escolha 43 e 44 e responda sempre 43. Espere três acertos, todos do caso 43. Repita a dupla, feche o duelo e confira se o filtro original continua selecionado.

## Full OLL · v0.13.0-beta.1

A suíte compara os 57 números com máscaras fixas. Cada máscara de referência é o menor inteiro obtido ao marcar os bits dos adesivos nas quatro posições. São 228 verificações de identificação e 215 desenhos distintos. A suíte também executa as soluções pelo guia e exige topo orientado e F2L preservado.

Para conferir no celular, abra Full OLL, escolha Forma P e Até 8, compare 43 e 44 e treine um deles. Limpe os filtros. Marque o 26 como dominado e confira o mesmo progresso na biblioteca em duas etapas. Restaure o nível anterior. Teste uma revisão do caso 1 e confira o retorno à biblioteca completa.

```sh
git worktree add --detach ../CubeLab-v03 v0.3
cd ../CubeLab-v03
node test.cjs
```

## Verificação da v0.12.0

A suíte em Node.js passou no pacote extraído. O teste de busca em largura confirmou as quantidades por distância descritas em [motor.md](motor.md) e percorreu as 102 posições de nível 8. Os testes complementares de navegador exercitaram a inspeção, o histórico, a recuperação de desafios e os gestos. Essas verificações em Chromium são separadas do comando de Node.js.

O autor relatou testes no PC e no celular durante as prévias e aprovou o fluxo de Meu plano na Beta 3. A versão estável preserva o código executável dessa beta.

### Inspeção da cruz · Beta 3

O relógio simulado verifica o limite exato, o tempo excedente, as quatro opções de inspeção e a separação dos tempos. Também foram testados os giros duplos, o primeiro desvio do plano e o reinício da tentativa.

Em Chromium, o teste abre Meu plano, edita uma sequência, simula uma inspeção acima de 15 segundos, conclui pelo motor e verifica o histórico após recarregar. Outro teste simula toques, giro externo, bloqueio da camada central e Desfazer. Foram usadas janelas de 320 × 650, 360 × 740, 385 × 830, 1366 × 768 e 800 × 390.

No telefone, confirme se o teclado de movimentos é confortável e se a leitura da contagem regressiva fica clara durante a inspeção.

### Histórico da cruz · Beta 2

A suíte Node.js percorre as 102 posições de distância oito, testa repetição, ausência de duplicatas no contador, separação do histórico de F2L e descarte de tentativas incompletas. No Chromium em cinco tamanhos de tela, foram testados os filtros, a persistência após recarregar e o retorno ao estado e às cores originais.

No aparelho, conclua uma tentativa sem dica e outra com dica. Reabra o mesmo arquivo, alterne os filtros e confira a comparação dos giros. Ao refazer uma posição já concluída, o contador de posições distintas deve permanecer igual.

### Cruz inicial · v0.12.0-beta.1

A suíte verifica 190.080 estados alcançáveis, oito níveis, seis cores, a contagem de giros duplos e uma cruz desalinhada após D. Testa os caminhos calculados contra o motor, a repetição e a restauração da sessão. No Chromium, os testes simulam um gesto sobre a camada central, um giro externo, o cronômetro e Desfazer. A sequência de resolução é aplicada pelo motor. As telas testadas são 320 × 650, 360 × 740, 385 × 830, 800 × 390 e 1366 × 768.

No aparelho real, confira o tempo para abrir o primeiro desafio, a leitura das cores no modo Foco e o registro de dois giros iguais como um movimento. Saia do módulo e confira a orientação anterior.

## Verificação da v0.11.0

A suíte de Node.js passou no pacote extraído. Os testes complementares em Chromium verificaram o treino de PLL, a transição de OLL, os cartões de cantos, a fila de revisão e o guia com solução alternativa de F2L. A simulação aplicou giros pelo motor. Os testes abaixo detalham a cobertura das prévias.

O autor relatou aprovação da Beta 4 no Samsung Galaxy A16 5G, incluindo a verificação solicitada de F2L e OLL 24. A versão estável mantém o código executável dessa beta. O título identifica a v0.11.0.

### Guia de F2L e OLL · Beta 4

A suíte percorreu as 82 soluções de F2L e dez lições de OLL, verificando os blocos e o objetivo final. Foram testados giros duplos, giros largos e ajustes de U. No Chromium em 320 × 650, 360 × 740, 385 × 830, 800 × 390 e 1366 × 768, o teste abriu a alternativa do primeiro par, recolheu e restaurou o guia, entrou e saiu de Só o cubo, simulou R no OLL 24, verificou a indicação de M' e usou Desfazer. A revisão permaneceu sem o guia.

### Controles de treino · Beta 3

Em Chromium com simulação de toque, o guia foi recolhido e reaberto no meio de M2. A pista do segundo giro foi preservada. No modo Só o cubo, foram verificados os três botões visíveis, os gestos de câmera e pinça, a saída por toque longo e Esc, a preferência de movimento reduzido e o retorno à tela inicial. Tamanhos verificados em retrato e paisagem, de 320 × 650 a 1366 × 768, incluindo 568 × 320.

No aparelho real, avalie o encaixe da animação e a duração do toque para sair. Gire uma camada com o guia recolhido e abra o livro para conferir o próximo passo.

### Guia de PLL · Beta 2

Node.js verificou os blocos dos seis casos, ajustes de U, desvios e giros duplos nos dois sentidos. Em Chromium a 360 × 740, 385 × 830 e 1366 × 768, o teste abriu H, ocultou e exibiu o guia, simulou M e um desvio de U pelo motor, acionou Desfazer e confirmou a retomada. Verificou também que o guia fica oculto na revisão.

### PLL · v0.11.0-beta.1

A suíte Node.js verifica seis preparações, orientação preservada, passagem dos cantos às arestas, ajustes iniciais e finais de U, resolução completa e invalidação por giro D. No Chromium em 360 × 740, 385 × 830 e 1366 × 768 foram percorridos os seis casos, a troca de etapa e a revisão com recarga. Os giros foram aplicados pelo motor. Os fluxos de OLL também foram repetidos.

No telefone, resolva T, gire U, continue para as arestas e confira se as cores permanecem na mesma posição. Teste H e Z com os gestos da camada central. Confira se o cronômetro termina ao alinhar todas as faces.

## Cobertura acumulada

| Desde | Evidência automatizada |
| --- | --- |
| v0.1 | Quatro quartos de volta restauram o estado em cada camada. Em 100 embaralhamentos, desfazer e reiniciar recuperam o estado esperado e a inversa desfaz a mistura. Testes dos três bloqueios. |
| v0.2 | Mais de um evento pode compartilhar um quadro. Dois giros opostos rápidos se anulam. Cancelamento e pinça preservam o estado. |
| v0.3 | Nos quatro modos visuais, a geometria projetada usando contornos reaproveitados coincide com o recálculo nas condições simuladas. O modo leve dispensa gradientes nas peças. |
| v0.4 | Verificação das letras das nove camadas, histórico recente, desfazer e reiniciar. Seis repetições de quatro giros totalizam 24 entradas e resolvem o cubo. |
| v0.5.0 | Interpretador, inversa, giros largos, rotações, pausa, repetição e retorno à sessão anterior. |
| v0.6.0 | 41 casos distintos, peças preservadas e 82 soluções de F2L. |
| v0.6.1 | Repetição, troca durante a reprodução, cancelamento e substituição da tentativa. |
| v0.7.0 | Reconhecimento, dicas, tempo, revisão, histórico e restauração da sessão. |
| v0.8.0 | Preparação física dos 41 casos, acionamento do cronômetro e registros separados. |
| v0.8.1 | 24 orientações válidas, combinações inválidas e 27 adesivos da referência do Caso 10. |
| v0.9.0 | Atividade, revisão, retomada de caso e isolamento do cubo da tela inicial. |
| v0.10.0-beta.1 | Sune e Anti-Sune, reprodução, restauração, rotações e distinção entre topo orientado e F2L preservado. |
| v0.10.0-beta.2 | Sete casos, quatro posições de U por caso, contagem inicial, progresso e consulta da preparação. |
| v0.10.0-beta.3 | Revisões, repetição, prazos e isolamento das estatísticas de F2L. |
| v0.10.0-beta.4 | Três padrões de cruz e transição para os cantos nas quatro posições de U. |
| v0.10.0 | Validação de dados salvos, ordem de vencimentos e regras de revisão independentes da interface. |
| v0.11.0 | Seis lições de PLL, ajustes de U, preservação das peças e guia para 98 sequências. |
| v0.12.0 | Cruz inicial, busca em largura, 102 posições de nível 8, inspeção, histórico e comparação do plano. |

## Verificação da v0.10.0

A suíte passou em Node.js 24.24.0. No Chromium, os três fluxos abaixo passaram em 360 × 740, 385 × 830 e 1366 × 768. Os testes de navegador foram executados separadamente. O comando `node test.cjs` executa a suíte do motor e a simulação da interface.

1. Abrir os sete casos de cantos, filtrar o progresso, recarregar, retomar o treino e voltar ao executor livre.
2. Revisar Pi e Anti-Sune, usar ajuda, repetir, sair e conferir as datas após recarregar.
3. Formar as três cruzes, girar U, comparar as peças antes e depois de continuar para os cantos, orientar o topo e testar a revisão de uma cruz.

Os giros automatizados usam o motor. O autor relatou testes no celular durante as betas. Não foram coletadas medições de latência ou de quadros por segundo no aparelho para esta versão.

## Registro das betas

### Validação da Beta 4

O Node.js verificou os três padrões de arestas, as quatro posições de U para cada transição e a invalidação da cruz após um giro D. No Chromium em 360 × 740, 385 × 830 e 1366 × 768, a posição de todas as peças permaneceu idêntica ao abrir a segunda etapa e ao iniciar o treino. Os testes usaram o motor para aplicar os giros. A revisão de arestas e os fluxos anteriores passaram.

No celular, abra **Ponto**, treine a sequência e confirme a indicação de cruz pronta. Gire U uma vez e avance para os cantos. Confira o ajuste inicial da sequência de Pi, termine o caso e verifique o F2L. Repita em Linha e L. A resposta ao toque desta versão ainda precisa ser conferida no aparelho.

### Validação da Beta 3

Os testes de Node.js simulam a progressão até o limite de 30 dias, acertos antecipados, retorno ao primeiro intervalo e restauração da sessão. O fluxo automatizado no Chromium cobre a fila de Pi e Anti-Sune, repetição, ajuda, saída, esquecimento e recarga em 360 × 740, 385 × 830 e 1366 × 768. O motor aplica os algoritmos nos testes.

No aparelho, marque Pi e Anti-Sune como **Revisar**. Abra a fila. Resolva Pi sem ajuda e confira a data em três dias. Em Anti-Sune, toque em **Esqueci** e confira a indicação de amanhã. Reabra o mesmo arquivo no mesmo navegador e verifique as datas. A fluidez e a persistência no aparelho real ainda precisam de confirmação.

### Validação da Beta 2

O teste em Chromium percorreu os sete cartões em 360 × 740, 385 × 830 e 1366 × 768. Marcou Anti-Sune como dominado, recarregou a página, filtrou o caso, retomou H e verificou a mudança automática para Aprendendo após a solução pelo motor. O executor livre voltou a aceitar edição. Ainda falta testar a Beta 2 em aparelho real.

### Validação da Beta 1

A suíte passou no Node.js 24.24.0. No Chromium automatizado, em 360 × 740, 385 × 830 e 1366 × 768, foram verificados a abertura de Sune, o avanço de um passo, a troca para Anti-Sune, a retomada pela tela inicial e o retorno ao executor livre. A solução foi aplicada pelo motor. A resposta ao toque no aparelho real continua pendente.

## Roteiro no navegador

1. Em **Orientação · OLL**, abra Sune e avance um passo. Volte, abra Anti-Sune e escolha **Treinar caso**. O contador começa em 6 de 9, com F2L intacto.
2. Faça um giro, volte ao início e retome o caso pela opção de OLL. Confira o estado e reinicie. Execute `R U2 R' U' R U' R'`. Confira **TOPO ORIENTADO**. Um giro U mantém a orientação. Um giro D desalinha a base e deve retirar a conclusão.
3. Abra a biblioteca F2L, reproduza o Caso 10, troque de solução e treine o par. No reconhecimento, peça uma dica e confira o histórico. Registre uma tentativa física e verifique se ficou separada da virtual.
4. Na tela inicial, gire o cubo de demonstração. Verifique se a tentativa em andamento permaneceu igual. Confira a orientação escolhida após recarregar a página.
5. Abra **Treino livre** com o cubo montado. Faça `R U R' U'` seis vezes. Confira a solução e os 24 giros.
6. Embaralhe, anote as cores visíveis, faça um giro e use **Desfazer**. Confira a posição. Faça outros dois giros e selecione **Reiniciar**. O embaralhamento deve permanecer e o tempo deve zerar.
7. Comece um arraste curto e lento e solte antes de 45°. O contador deve permanecer igual. Faça dois giros rápidos em seguida e confira se ambos aparecem.
8. Em **Orientação fixa**, teste um arraste no fundo e outro em uma camada. Só a camada deve mudar. Em **Bloqueado**, nenhum dos dois deve mudar a posição.
9. Alterne entre os modos de visualização e confirme que o histórico permanece intacto.

## Comparação de desempenho

No mesmo aparelho e navegador, faça a mesma sequência com o modo leve ligado e desligado. Alterne a ordem, mantenha o zoom e a sensibilidade e registre ao menos cinco tentativas por modo. Compare as medianas e anote toques perdidos ou giros inesperados. Uma comparação entre resoluções com embaralhamentos distintos mistura desempenho do aparelho, dificuldade e prática do usuário.

