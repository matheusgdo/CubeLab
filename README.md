<img src="android/CubeLab-Logo.png" width="128" alt="Cubo 3×3 e fórmulas do motor">

# CubeLab · Treinador CFOP

**[Abrir CubeLab Web](https://cubelab.ablepaper512.chatgpt.site/)** · [Privacidade](https://cubelab.ablepaper512.chatgpt.site/privacidade.html) · [Termos de uso](https://cubelab.ablepaper512.chatgpt.site/termos.html)

<img src="CubeLab-QR.png" width="145" alt="QR Code do CubeLab Web">

Acesse pelo navegador ou instale a versão web em **Conta → Instalar CubeLab**, quando disponível. Abra o site com conexão na primeira vez e aguarde o indicador de treino offline. Login e sincronização exigem internet.

**v1.1.3 · Web, Windows e fontes Android** · [Arquitetura e validação](VERSAO-1.1.3.md) · [Instalação, privacidade e backup](android/CONFIGURAR.md) · [Código e testes](android/README.md)

Entre com Google e combine os históricos entre o celular e o computador. A sincronização é opcional. Abra o HTML avulso para treinar como convidado ou use o iniciador do notebook para acessar a conta.

Treinador de cubo mágico 3×3 para celular e computador. Planeje a cruz inicial, pratique os 41 casos de F2L e aprenda a orientar e permutar a última camada. O guia acompanha 82 soluções de F2L, 57 casos de Full OLL e 21 de Full PLL. Também há lições em duas etapas para OLL e PLL. O simulador funciona offline em um único arquivo HTML.

[Versões para download](https://github.com/matheusgdo/CubeLab/releases)

| Etapa | O que praticar |
| --- | --- |
| [Cruz](#cruz-inicial) | Inspeção e solução ótima em até oito movimentos |
| [F2L](#exemplo-de-f2l) | 41 casos e 82 soluções para os pares das duas primeiras camadas |
| [OLL](#full-oll-em-uma-etapa) | 57 casos de orientação e treino de reconhecimento |
| [PLL](#full-pll-em-uma-etapa) | 21 casos de permutação em cinco grupos |

**Antes de atualizar**, exporte uma cópia JSON em cada aparelho. Mantenha o APK atual. Os novos documentos estão na web, no notebook e nos fontes Android. A compilação anterior do APK 1.1.3 não inclui esses textos. No Windows, extraia o ZIP do notebook e abra `CubeLab-1.1.3.pyw` com Python 3. Use o mesmo perfil do navegador. Em Conta, confira o e-mail e selecione **Combinar treinos** se ainda não tiver ativado a sincronização.

## Como surgiu

Quando comecei a estudar F2L, queria repetir um encaixe difícil no cubo físico. Depois de resolvê-lo, como preparar a mesma situação outra vez? O CubeLab usa a sequência inversa da solução para recriar o caso. Assim, dá para observar as peças, repetir o movimento e voltar ao mesmo ponto de partida.

## Primeiro treino em um minuto

1. Abra a versão para Android ou para notebook. O arquivo `index.html` também permite o treino offline como convidado.
2. Na tela inicial, abra **Biblioteca** e escolha o primeiro caso de **Inserções básicas**.
3. Ative **Foco**, selecione **0,5×** e reproduza `R U R'`. Observe o canto e a aresta destacados na ilustração.
4. Selecione **Treinar caso** e tente encaixar o par. Repita com todas as cores visíveis.

O CubeLab aceita soluções alternativas. Para concluir o caso, a cruz e os quatro pares das duas primeiras camadas devem ficar resolvidos. A camada superior pode variar.

## Exemplo de F2L

![Caso 01 de F2L no CubeLab. O modo Foco destaca o canto branco, vermelho e verde e a aresta vermelha e verde. A sequência R U R' encaixa o par.](cubelab-f2l.svg)

## Escolha como praticar

| Objetivo | Onde começar | O que fazer |
| --- | --- | --- |
| Planejar a cruz | Cruz inicial | Escolha de 1 a 8 giros e compare seu plano com a execução. |
| Treinar uma resolução completa | Treino livre | Embaralhe o cubo, acompanhe o tempo e consulte os giros no contador. |
| Estudar uma sequência | Treino livre → Algoritmos | Digite os movimentos, controle a velocidade ou avance passo a passo. |
| Aprender um encaixe | Biblioteca F2L | Explore 41 casos em seis categorias, com duas soluções por caso. |
| Reconhecer as peças sem consultar o algoritmo | Reconhecimento | Resolva um caso sorteado, peça dicas ou revise dificuldades. |
| Orientar a última camada | Orientação · OLL | Forme a cruz e continue para os cantos na mesma posição. |
| Permutar a última camada | Permutação · PLL | Posicione os cantos e continue para as arestas. |
| Revisar OLL ou PLL de memória | Testar no cartão da lição | Resolva de memória ou peça uma dica. |
| Repetir o caso na mão | Cubo físico | Escolha a preparação assistida ou rápida, cronometre e confirme o resultado. |

### F2L com o cubo físico

Comece com as duas primeiras camadas resolvidas. Na orientação padrão, o centro **branco fica embaixo**, o **vermelho à frente** e o **verde à direita**. Se preferir outra posição, escolha a base e a frente em **Configurações → Orientação do cubo**. O aplicativo calcula as demais faces.

Siga a preparação e selecione **Conferir e cronometrar**. Mantenha o dedo no botão por 350 ms, aguarde o sinal verde e solte para iniciar. Toque para parar e registre o resultado. Se as duas primeiras camadas estiverem resolvidas, você já pode preparar o próximo caso.

### Controles do simulador

| Ação | Controle |
| --- | --- |
| Girar uma camada externa ou central | Arraste uma peça na direção da fileira ou coluna. |
| Mudar o ponto de vista | Arraste o fundo. |
| Aproximar ou afastar | Use a pinça ou a roda do mouse. |
| Restaurar a câmera | Toque duas vezes no fundo ou use o botão de centralização. |
| Fixar a orientação ou bloquear o cubo | Abra o menu **Livre**. |
| Ajustar a sensibilidade ou ativar o modo leve | Abra **Configurações**. |

### Acompanhe seu progresso

Na tela **Cosmos**, use **Continuar treino** para voltar ao caso estudado. A biblioteca conta os casos que você marcou como **Dominado**. Reconhecimento e Cubo físico contam casos distintos resolvidos em cada modalidade. Resolver o mesmo caso dez vezes gera dez resultados e acrescenta apenas um caso ao indicador.

Em **Estatísticas**, consulte os históricos físico e virtual separadamente. A média resume os tempos, a mediana ajuda a avaliar uma sessão com uma tentativa muito longa e o desvio padrão indica quanto os tempos variaram.

Os treinos e as preferências ficam armazenados no aparelho. Com a sincronização ativa, os níveis, revisões, dias e tentativas são combinados com os dados da conta. O app consulta a nuvem ao reconectar. Para conferir agora, use **Conta → Sincronizar agora**. [Veja como restaurar e excluir dados](android/CONFIGURAR.md).

## Guia recolhível e modo Só o cubo

Nos treinos de F2L, OLL e PLL, toque em **Ocultar** para recolher a barra de ajuda. O ícone de livro aparece ao lado do botão de restaurar a câmera. Toque no livro para consultar o mesmo bloco. O guia continua acompanhando os movimentos enquanto está recolhido.

Em **Configurações → Só o cubo**, ficam visíveis apenas o cubo e os botões **Desfazer**, **Embaralhar** e **Reiniciar**. Mantenha o dedo parado na área do cubo por um segundo ou pressione **Esc** para voltar. A câmera fica livre durante esse modo temporário. A tentativa e o cronômetro continuam ativos. Embaralhar inicia uma nova tentativa.

## Cruz inicial

Abra o `index.html` deste pacote. Na tela inicial, escolha **Cruz inicial**, a cor da base e uma distância de 1 a 8 giros. Comece com 2 ou 3. Gire a câmera para inspecionar as quatro arestas antes de mover uma face. O tempo começa com o primeiro giro aceito.

- **Foco** destaca os centros e as quatro arestas da cruz.
- **✓** indica as duas cores alinhadas. **↔** indica a cor da base voltada para baixo e a lateral incorreta. Um ponto indica que a cor da base ainda não está voltada para baixo.
- **Dica** mostra um próximo giro ótimo. **Solução** mostra um caminho mínimo a partir da posição atual. Ao terminar, compare sua contagem com a solução da posição inicial.
- **Trocar** sorteia outro desafio da mesma distância. **Repetir** recupera a preparação. **Sair** restaura a sessão anterior e suas cores.

A métrica considera somente as seis faces externas. Um giro de 90 ou 180 graus vale um movimento. Dois gestos consecutivos de 90 graus na mesma face e sentido contam como um giro duplo. Desfazer retira o último gesto da contagem e mantém o relógio rodando. A cor escolhida vale apenas para esta sessão.

### Inspeção e planejamento

Escolha **Livre** para medir o tempo de planejamento sem limite ou uma meta de **8, 15 ou 30 segundos**. O cronômetro da inspeção começa com o desafio. Ao passar da meta, o visor indica o tempo excedente. A tentativa continua sem penalidade. Girar a câmera não encerra a inspeção.

Antes de mover uma face, toque em **Meu plano**. Registre até oito giros usando a frente inicial como referência. Confirme para voltar ao cubo. A inspeção continua enquanto você anota e o aplicativo não executa o plano. Também é possível planejar mentalmente, sem preencher nada.

O primeiro giro válido encerra a inspeção e inicia o tempo de execução. **Desfazer** remove o último giro sem reiniciar os relógios. Ao concluir, confira os tempos separados e abra **Comparar giros**. O número de acertos do plano conta os movimentos consecutivos iguais desde o início até o primeiro desvio. Duas entradas R seguidas equivalem a R2. Uma solução diferente também pode ser ótima.

**Repetir** e **Refazer** começam uma nova inspeção sem revelar o plano anterior. O histórico de versões anteriores só aparece se o navegador compartilhar o mesmo armazenamento local. Registros antigos não ganham tempos de inspeção retroativos.

### Histórico da cruz

Abra **Cruz inicial → Histórico da cruz** ou **Estatísticas → Cruz inicial**. Apenas tentativas concluídas entram no histórico. Os dados ficam no armazenamento local do navegador, que pode variar conforme o endereço do arquivo. Mantenha o mesmo arquivo no mesmo navegador. Se o armazenamento falhar, o resultado fica disponível na sessão.

O filtro inicial mostra tentativas sem dica. Consultar Dica ou Solução marca a tentativa como assistida. O modo Foco apenas altera a visualização. Selecione um nível para ver o melhor tempo. A média de giros extras mede a diferença entre a contagem final e o mínimo de cada desafio.

Em **Comparar giros**, veja seus movimentos após desfazer eventuais erros e uma rota mínima. Dois giros iguais consecutivos podem aparecer como dois gestos na lista e contar como um movimento duplo. **Refazer** recupera a preparação e as cores. Trocar ou sair antes de concluir não cria registro.

O contador de nível 8 reúne as posições distintas concluídas com ou sem dica, independentemente da cor escolhida. O sorteio prioriza posições inéditas. Repetições entram no histórico de tempos e não aumentam o contador de posições.

## Guia de F2L e OLL

Em **Biblioteca F2L**, abra um par. Se quiser a segunda solução, toque em **Alternativa** antes de escolher **Treinar caso**. Reiniciar conserva a sequência selecionada. O treino livre, o reconhecimento e os testes de memória mantêm o guia escondido.

Em **Orientação · OLL**, experimente Pi. A sequência está organizada em três blocos. No caso T (OLL 24), o giro largo `r` pode ser executado com `R` e `M'`, em qualquer ordem. Para `r'`, faça `R'` e `M`. O guia informa qual giro falta.

## OLL em duas etapas

Em **Orientação · OLL**, escolha uma das três lições da cruz. Compare apenas o centro e as quatro arestas. Os cantos ficam escuros no diagrama porque não interferem na escolha do primeiro algoritmo.

| Forma inicial | Posição da face superior | Sequência | Cantos na preparação padrão |
| --- | --- | --- | --- |
| Linha | Horizontal | `F R U R' U' F'` | Sune |
| L | Arestas de trás e da esquerda | `F U R U' R' F'` | Anti-Sune |
| Ponto | Nenhuma aresta orientada | `F R U R' U' F' U2 F U R U' R' F'` | Pi |

Escolha **Treinar caso** e forme a cruz sem desfazer o F2L. Toque em **Continuar para os cantos**. O aplicativo identifica o padrão atual e inclui um giro inicial de U quando necessário. Toque em **Treinar caso** outra vez para praticar a segunda etapa a partir da posição que você deixou.

Em **Testar**, cada etapa é avaliada separadamente. As dez lições cobrem o método em duas etapas. Os três padrões de arestas agrupam várias orientações de cantos, por isso a contagem de lições não corresponde à contagem de casos do OLL completo.

### Revisão espaçada

Em **Orientação · OLL**, use **Testar** abaixo de um cartão para começar sem ver a sequência. Para revisar Pi e Anti-Sune juntos, selecione **Revisar** nos dois cartões e toque em **Revisar agora**. A fila reúne todos os casos vencidos, dos mais antigos aos mais recentes.

A primeira solução de um caso novo agenda o dia seguinte. Os intervalos avançam por 1, 3, 7, 15 e 30 dias e permanecem em 30 dias. Um acerto antecipado mantém o prazo. Concluir com ajuda ou tocar em **Esqueci** volta a um dia. Escolha **Repetir** para praticar sem mudar o resultado. **Sair** descarta a tentativa aberta e restaura o treino anterior.

O nível do cartão é separado da data. Selecionar **Novo** limpa o agendamento e **Revisar** antecipa a data para hoje. As datas usam o calendário local e aparecem no aplicativo, sem notificações externas. Abra sempre o mesmo arquivo no mesmo navegador. Ao trocar de versão, os dados locais podem ficar separados. Se necessário, marque os casos conhecidos como **Aprendendo** para começar amanhã.

### Como distinguir os sete casos de cantos

Abra `index.html` e escolha **Orientação · OLL**. A biblioteca cobre os sete casos com a cruz pronta, do OLL 21 ao 27. A numeração segue a [SpeedCubeDB](https://speedcubedb.com/a/3x3/OLL). Os diagramas mostram a face superior com a frente embaixo. As faixas indicam onde estão os adesivos da cor do topo nas laterais.

- H e Pi começam com 5 adesivos no topo. Compare os pares laterais.
- U, T e L começam com 7. Veja se os dois cantos orientados são vizinhos ou diagonais.
- Anti-Sune e Sune começam com 6. Observe para onde apontam os três cantos restantes.

Toque no diagrama para ver o algoritmo. Use **Preparação** para consultar a sequência inversa ou **Dica** para voltar à explicação. No treino, a identificação acompanha giros de U com a cruz pronta e o centro superior na posição inicial.

A primeira solução de um caso novo muda o estado para **Aprendendo**. Para registrar **Revisar** ou **Dominado**, use o seletor abaixo do diagrama. Filtre os cartões pelo menu superior. O progresso depende do armazenamento local do navegador. Mudar o caminho do arquivo ou o navegador pode criar um histórico separado.

Avance passo a passo ou escolha **Treinar caso**. O contador inclui o centro, as quatro arestas e os cantos da cor do topo. Para concluir, deixe os nove adesivos voltados para cima e preserve as duas primeiras camadas. A permutação final das peças pertence à PLL. O treino de OLL é virtual e ainda não tem histórico próprio.

## Full OLL em uma etapa

Abra **Full OLL** e filtre por forma, número, quantidade de giros ou progresso. Os cartões aparecem em ordem crescente de movimentos. Um giro duplo, como U2, conta uma vez. O comprimento ajuda a escolher por onde começar, mas a facilidade de execução varia com a pegada.

Experimente os casos **43 e 44**. Os dois formam um P e usam seis movimentos. Observe as faixas laterais com a frente do cubo na parte inferior do diagrama. Execute a sequência com o guia e volte ao cartão para escolher **Testar**. O objetivo é orientar o topo preservando as duas primeiras camadas. A permutação das peças fica para a PLL.

A biblioteca tem 14 grupos. Os casos 21 a 27 compartilham o progresso e a data de revisão com **Orientação · OLL** no mesmo armazenamento do navegador. Ao abrir outra cópia local do HTML, o navegador pode separar o histórico. Guarde a cópia anterior.

A numeração foi conferida com o [guia de OLL do CubeSkills](https://www.cubeskills.com/uploads/pdf/tutorials/oll-algorithms.pdf). As soluções podem começar com outra orientação. Siga o diagrama do cartão.

## Duelo visual

Em **Full OLL**, toque em **Duelo visual**. Os dois primeiros cartões visíveis formam a dupla inicial. Se houver menos de dois, o aplicativo completa a seleção com os casos 43 ou 44. Você pode trocar os números antes de começar.

Observe os dois cartões e tente reconhecer cada caso quando o desenho aparecer girado. São três apresentações de cada caso em ordem aleatória. Depois de responder, confira a posição e a alternativa correta em verde. Ao final, compare os acertos por caso. O placar é temporário e não altera a revisão espaçada.

## Rever meus erros

Ao concluir um duelo, toque em **Rever meus erros** se tiver errado alguma rodada. O desenho da esquerda reproduz o desafio. À direita, a sua escolha aparece na posição que mais se parece com o desafio. Os pontos destacam os adesivos da cor do topo que aparecem em apenas um dos dois desenhos. A dica usa a posição na tela como referência.

Use **Próximo erro** para avançar. O placar fica intacto. Fechar o duelo ou iniciar outro descarta os erros da sessão.

## PLL em duas etapas

Abra o `index.html` deste pacote e toque em **Permutação · PLL**. O topo já está orientado. Observe as cores laterais e compare os cantos de cada face. O objetivo é colocar as peças nas posições finais preservando a orientação.

| Etapa | Caso | Como reconhecer na preparação padrão |
| --- | --- | --- |
| Cantos | T | Uma lateral com dois cantos iguais, à esquerda. |
| Cantos | Y | Nenhuma lateral com dois cantos iguais. |
| Arestas | Ua | Face pronta atrás. A aresta frontal tem a cor do centro da direita. |
| Arestas | Ub | Face pronta atrás. A aresta frontal tem a cor do centro da esquerda. |
| Arestas | H | Duas trocas entre lados opostos. |
| Arestas | Z | Duas trocas entre lados vizinhos. |

Estude a sequência e escolha **Treinar caso**. Após resolver T ou Y, toque em **Continuar para as arestas**. A preparação padrão de T leva a Ua e a de Y leva a H. O aplicativo conserva a posição das peças e inclui os ajustes de U necessários na solução. Toque novamente em **Treinar caso** para praticar a segunda etapa. A validação final exige todas as faces resolvidas.

Em H e Z, M gira a camada central vertical no mesmo sentido de L. M2 equivale a duas voltas de 90 graus. Use o avanço passo a passo para observar o sentido.

Cada lição possui progresso e revisão de memória. As filas de OLL e PLL são separadas. Ao atualizar, preserve o arquivo anterior. O navegador pode separar os dados de arquivos abertos em caminhos diferentes.

## Full PLL em uma etapa

Abra **Full PLL**, escolha o grupo e observe as quatro faixas de cores no cartão. A frente fica embaixo. As dicas descrevem cada lateral vista de frente. Um par à direita ocupa o meio e a direita da face. Cantos iguais indicam duas extremidades da mesma cor.

| Grupo | Casos |
|---|---|
| Só arestas | Ua, Ub, H, Z |
| Só cantos | Aa, Ab, E |
| Troca adjacente | T, Ja, Jb, Ra, Rb, F |
| Troca diagonal | Y, V, Na, Nb |
| Ciclos duplos | Ga, Gb, Gc, Gd |

Comece com T. No modo em duas etapas, a preparação deixa Ua para depois. Aqui, executar T resolve o cubo. Use **Treinar caso** para acompanhar os blocos ou **Testar** para praticar de memória. Os giros finais de ajuste já fazem parte da sequência quando necessários.

Os casos Ua, Ub, H e Z compartilham a data de revisão e o progresso com as lições equivalentes na biblioteca em duas etapas. T e Y têm objetivos distintos em cada biblioteca e são registrados em separado. O navegador pode separar o histórico de arquivos locais com caminhos diferentes. Guarde o HTML anterior.

Referência de nomenclatura e algoritmos [PLL Algorithms, de Feliks Zemdegs e Andy Klise](https://www.cubeskills.com/uploads/pdf/tutorials/pll-algorithms.pdf). Algumas sequências usam outras faces para dispensar rotações do cubo inteiro.

## Treino guiado de PLL

Em **Permutação · PLL**, escolha um cartão e toque em **Treinar caso**. O guia mostra um bloco por vez. O dourado indica o próximo giro e o verde marca os giros concluídos. Em um giro duplo, faça dois quartos de volta no mesmo sentido. Se sair da sequência, use **Desfazer** até retornar ao bloco. A indicação segue o algoritmo do cartão. O motor continua aceitando soluções alternativas que atingem o objetivo.

Comece pelo H. Faça `M2 U M2`, depois `U2` e repita `M2 U M2`. Toque em **Ocultar** para tentar de memória ou toque no ícone de livro para consultar o bloco novamente. A revisão por **Testar** inicia sem o guia.

## Como funciona por dentro

O aplicativo usa HTML, CSS e JavaScript sem dependências externas ou etapa de compilação. O motor representa as peças em três dimensões e projeta as faces visíveis no Canvas 2D.

| No código | Decisão de implementação |
| --- | --- |
| `init()` e `turn()` | Cada peça tem uma posição e vetores que indicam para onde apontam seus adesivos. Um giro atualiza ambos. |
| `parseAlg()` e `inverse()` | O executor interpreta a notação. Para desfazer uma sequência, inverte a ordem e o sentido dos giros. |
| `bottomSolved()` | Compara a orientação dos adesivos com os centros para validar as duas primeiras camadas. |
| `faceColors()` | Usa o produto vetorial para determinar a direita a partir do topo e da frente. Há seis bases possíveis e quatro frentes válidas por base. |

**Um teste que veio do cubo físico.** Ao preparar o Caso 10, a posição das cores no simulador divergiu da observada no cubo real. A comparação com uma fotografia passou a integrar os testes. Além das 24 orientações, a suíte verifica os 27 adesivos visíveis nessa referência.

## Como testar

Com Node.js instalado, abra o terminal na pasta que contém `index.html` e `test.cjs` e execute

```sh
node test.cjs
```

A suíte foi verificada com Node.js 24. Ela simula elementos do navegador e cobre giros, algoritmos, os 41 casos e suas 82 soluções, reconhecimento, treino físico, orientação, tela inicial, transições de OLL e PLL, guia por blocos, revisão espaçada e os oito níveis da cruz inicial. A fluidez dos gestos precisa ser avaliada no aparelho real.

**Experimento de 24 giros.** No treino livre, comece com o cubo montado. Repita `R U R' U'` seis vezes. A cada repetição, acompanhe a posição do mesmo canto. No final, o cubo deve voltar à configuração inicial.

## Documentação

[Diário de desenvolvimento](CHANGELOG.md) · [Do gesto à rotação](motor.md) · [Roteiro de testes](testes.md) · [Como registrar versões](versoes.md)

Projeto de Engenharia de [@matheusgdo](https://github.com/matheusgdo), com desenvolvimento assistido por IA e testes de interação no computador e no Samsung Galaxy A16 5G.


