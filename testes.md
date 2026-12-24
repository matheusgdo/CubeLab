# Como verificar uma versão

Execute `node test.cjs` na raiz do repositório. O teste lê o script do HTML e simula elementos da página, eventos e quadros de animação. Uma asserção com falha interrompe o processo. Para conferir o resultado de uma versão anterior sem mudar a pasta atual, use uma segunda árvore de trabalho.

```sh
git worktree add --detach ../CubeLab-v03 v0.3
cd ../CubeLab-v03
node test.cjs
```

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
