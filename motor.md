# Do gesto à rotação no CubeLab

[Projeto](README.md) · [Código do aplicativo](index.html) · [Testes](testes.md)

## Por que existem 21 PLLs?

Com o topo orientado e as duas primeiras camadas prontas, os quatro cantos e as quatro arestas podem mudar de lugar. A paridade das duas permutações deve coincidir. Isso dá 4! × 4! / 2 = 288 estados. Quatro deles se resolvem apenas com um ajuste de U, incluindo a posição já resolvida.

O teste percorre o anel superior em sentido horário, a partir do canto traseiro esquerdo. Registra o destino de cada uma das oito peças. Cada giro de U desloca a numeração em duas casas. Ao variar a posição inicial e o ajuste final, cada algoritmo gera até 16 representações. A menor sequência de oito dígitos identifica o grupo. As simetrias explicam por que os grupos têm tamanhos diferentes.

As 21 assinaturas devem coincidir com as referências da suíte. Os grupos não podem se sobrepor e devem cobrir as 284 posições restantes. O aplicativo calcula os diagramas executando o inverso de cada sequência em uma cópia temporária do cubo.

## Como reconhecer os 57 casos de OLL

Com o F2L resolvido, a orientação de três arestas determina a quarta. O mesmo vale para os cantos. Assim, há 2³ × 3³ = 216 combinações de orientação. Uma já tem o topo orientado. As outras 215 formam 57 grupos quando consideramos equivalentes os giros de U. Alguns desenhos têm simetria e aparecem em menos de quatro posições diferentes.

A função `ollMask` registra os nove adesivos da cor do topo numa grade 5 × 5. O miolo representa a face superior e as bordas representam as faixas laterais. A função `identifyOLL` compara o desenho com os cartões e gira as coordenadas por (x, y) → (4 − y, x) até completar quatro tentativas. O cubo do aluno permanece na mesma posição.

Para encontrar as 50 novas sequências durante o desenvolvimento, uma busca fora do navegador combinou caminhos curtos com posições compatíveis nas camadas inferiores. O aplicativo recebe as sequências prontas e gera cada diagrama aplicando a solução inversa ao cubo montado. Não há garantia de comprimento mínimo.

**Experimento.** Compare os padrões de H e Sune após U2. Em qual deles o desenho se repete? Use a função `ollMask` para conferir sua previsão.

Como um arraste vira um giro `R`? E como o simulador reconhece um par resolvido mesmo quando você improvisa uma solução? Acompanhe o caminho de um canto desde o toque até a verificação do encaixe.

O ponto de partida para estudar o código é o bloco JavaScript de [index.html](index.html). Busque os nomes das funções nesta página para acompanhar a execução.

## Cruz inicial e busca em largura

Cada uma das quatro arestas da cruz ocupa uma das doze posições de aresta e admite duas orientações. Como as posições são distintas, temos 12 × 11 × 10 × 9 × 2⁴ = **190.080 estados**. Os cantos e as demais arestas não interferem no objetivo.

Em `buildCrossTable()`, cada vértice representa uma configuração das quatro arestas. Cada ligação representa um dos 18 giros possíveis das faces externas, com custo unitário. O código calcula primeiro as transições de uma aresta, depois as aplica aos quatro dígitos em base 24. A tabela fica na memória enquanto a página está aberta.

A busca em largura parte da cruz pronta e visita as configurações em ordem crescente de distância. Como cada giro possui inversa de mesmo custo, a primeira distância registrada é também o custo mínimo para voltar à cruz pronta. Para mostrar uma dica, o motor procura um vizinho cuja distância seja uma unidade menor. Podem existir várias soluções mínimas.

| Mínimo de giros | Estados |
| --- | ---: |
| 0 | 1 |
| 1 | 15 |
| 2 | 158 |
| 3 | 1.394 |
| 4 | 9.809 |
| 5 | 46.381 |
| 6 | 97.254 |
| 7 | 34.966 |
| 8 | 102 |

A preparação aplica ao cubo montado a inversa de uma solução mínima do estado sorteado. A distância descrita vale para a cruz. O resto do cubo não é amostrado uniformemente.

## Como o guia acompanha F2L, OLL e PLL

A função `guideBlocks()` usa `f2lChunks()` para agrupar os movimentos do par ou consulta os blocos definidos para OLL e PLL. Os ajustes de U ficam separados. Em F2L, `f2lGuides` associa a solução escolhida à preparação da tentativa. A função `guideStep()` compara o histórico com o algoritmo desde o início. Um giro de 180 graus pode ser executado como dois giros de 90 graus no mesmo sentido. Ao desfazer um giro, o guia recalcula a posição sem alterar o cubo. A validação da solução continua baseada nas peças.

## Permutação da última camada

A função `cornersAligned()` confirma a orientação do topo e o F2L. Para cada lado, agrupa os adesivos dos cantos superiores pela normal da face e verifica se as duas cores coincidem. Isso aceita cantos corretos mesmo quando ainda falta alinhar U.

A função `followPLL()` testa em uma cópia do cubo os ajustes de U e os algoritmos de arestas. Uma solução só é aceita quando `solved()` confirma todas as faces. Se faltar apenas o alinhamento final, a lição apresenta só esse giro.

## 1. Como descrever uma peça

`init()` percorre as combinações de −1, 0 e 1 nos eixos X, Y e Z. A posição (0, 0, 0) fica oculta e é descartada. Sobram 8 cantos, 12 arestas e 6 centros. Cada adesivo tem uma cor e um vetor normal, que aponta para fora da peça.

Na orientação inicial, +X aponta para a direita, +Y para cima e +Z para a frente. Um canto na posição (1, 1, 1) possui três adesivos. A aresta em (1, 0, 1) possui dois.

## 2. Qual camada o dedo selecionou?

`draw()` projeta as faces no plano da tela e guarda seus contornos. Em `onpointerdown`, o app procura a face visível mais próxima que contém o ponto tocado, usando `isPointInPath`. Se o gesto começa no fundo, ele controla a câmera.

Para um toque na face, o app compara a direção do arraste com as duas direções possíveis projetadas na tela. O produto vetorial entre a normal da face e a direção escolhida determina o eixo e o sentido do giro. A coordenada da peça nesse eixo seleciona a camada. A câmera só muda a projeção.

**Exemplo.** Na frente, a normal é (0, 0, 1). Um arraste para cima segue (0, 1, 0). O produto vetorial dá (−1, 0, 0). Se o gesto começa na coluna direita, temos X = 1 e um giro negativo em X, registrado como `R`.

## 3. A álgebra linear por trás de R

`rotate()` aplica a fórmula de Rodrigues para um eixo unitário $n$, um vetor $v$ e um ângulo $θ$.

```math
v' = v\cos\theta + (n \times v)\sin\theta + n(n \cdot v)(1-\cos\theta)
```

Para o movimento anterior, a matriz de rotação em torno de X transforma o canto da frente, superior e direito no canto de trás, superior e direito.

```math
R_x(-90^\circ)
\begin{bmatrix}
1 \\ 1 \\ 1
\end{bmatrix}
=
\begin{bmatrix}
1 & 0 & 0 \\
0 & 0 & 1 \\
0 & -1 & 0
\end{bmatrix}
\begin{bmatrix}
1 \\ 1 \\ 1
\end{bmatrix}
=
\begin{bmatrix}
1 \\ 1 \\ -1
\end{bmatrix}
```

Durante o arraste, o ângulo pode variar continuamente. Ao confirmar o giro, `turn()` aplica 90° ou −90° à posição e às normais dos adesivos. Arredondar os resultados para a grade inteira evita acumular resíduos numéricos.

### Posição e orientação mudam juntas

A posição diz **onde** o canto está. As normais dizem **para onde** cada adesivo aponta. A mesma matriz $A=R_x(-90^\circ)$ atua nos quatro vetores. Para qualquer vetor da camada direita, a regra é $(x,y,z)\mapsto(x,z,-y)$.

| Vetor do canto | Antes de `R` | Depois de `R` | Leitura |
| --- | --- | --- | --- |
| Posição | (1, 1, 1) | (1, 1, −1) | O canto vai para trás |
| Normal da direita | (1, 0, 0) | (1, 0, 0) | Continua à direita |
| Normal do topo | (0, 1, 0) | (0, 0, −1) | Aponta para trás |
| Normal da frente | (0, 0, 1) | (0, 1, 0) | Aponta para cima |

Em `turn(m)`, o filtro `matchesLayer` seleciona as peças. Só então a função local `spin` atualiza `b.p` e cada `s.n`. Aplicar a matriz a todas as peças giraria o cubo inteiro.

### Um autovetor que dá para ver

O vetor $e_x=(1,0,0)^T$ satisfaz $Ae_x=e_x$. Ele é um autovetor de autovalor 1. Isso explica por que o adesivo da direita continua apontando para a direita enquanto o canto muda de lugar.

Para conferir com a convenção $A-\lambda I$, expanda o determinante pela primeira linha.

```math
\det(A-\lambda I)=
\begin{vmatrix}
1-\lambda & 0 & 0 \\
0 & -\lambda & 1 \\
0 & -1 & -\lambda
\end{vmatrix}
=
(1-\lambda)(\lambda^2+1)
```

O único autovalor real é 1. No plano YZ, a rotação de 90° não mantém nenhum vetor não nulo paralelo à direção inicial. Por isso, essa matriz não é diagonalizável sobre os reais. Outra propriedade útil é $A^{-1}=A^T$, pois as colunas formam uma base ortonormal. O movimento `R'` desfaz `R`.

## 4. Quando confirmar o giro

`follow()` suaviza o ângulo desenhado segundo o tempo decorrido desde o quadro anterior. `release()` considera o ângulo pretendido pelo dedo. A partir de 45° o movimento é confirmado. Um gesto com menos de 190 ms também pode confirmar o giro se ultrapassar 0,28 radiano, cerca de 16°. Um cancelamento devolve a camada à origem.

`snap()` anima o encaixe e `finish()` atualiza o estado. A função `solved()` exige que todos os adesivos da mesma cor apontem para a mesma direção. Assim, a solução continua válida se o cubo estiver orientado de outra maneira.

## 5. Como ler o histórico

| Eixo | Camada −1 | Camada 0 | Camada +1 |
| --- | --- | --- | --- |
| X | L • esquerda | M • como L | R • direita |
| Y | D • base | E • como D | U • topo |
| Z | B • trás | S • como F | F • frente |

Um giro simples é horário para quem olha diretamente para a face. O apóstrofo inverte o sentido. Dois giros manuais consecutivos aparecem como duas entradas. No executor, `R2` representa meia volta em um único comando. O registro usa o referencial inicial mesmo ao mudar a câmera.

## 6. Do texto ao movimento

`parseAlg()` converte cada comando em dados que `turn()` sabe executar. No caso de `R`, o objeto contém `i = 0` (eixo X), `l = 1` (camada direita), `a = −1` (um quarto de volta negativo) e `mask = 4`.

A máscara indica quais camadas participam. Da direita para a esquerda, os três bits representam as coordenadas −1, 0 e +1. Cada bit ligado inclui uma camada.

| Comando | Máscara em binário | Camadas do eixo X |
| --- | --- | --- |
| `R` | `100` | Direita |
| `Rw` ou `r` | `110` | Direita e central |
| `x` | `111` | Todas |

O comando `x` altera o estado das peças. Arrastar o fundo muda somente a câmera. Os dois gestos podem produzir imagens parecidas, mas têm efeitos diferentes sobre os próximos movimentos.

## 7. Como preparar o Caso 01

![Caso 01, destaque do par e resultado de R U R'](cubelab-f2l.svg)

A primeira solução do Caso 01 é `R U R'`. Para preparar o exercício, `setupF()` parte da solução e calcula a sequência inversa.

| Etapa | Sequência |
| --- | --- |
| Solução na ordem de execução | `R U R'` |
| Ler do último giro ao primeiro | `R' U R` |
| Inverter o sentido de cada giro | `R U' R'` |

O código separa a inversão da ordem e a mudança de sentido.

```js
function reverseMove(m){return {...m,a:-m.a}}
function inverse(list){return list.slice().reverse().map(reverseMove)}
```

`slice()` cria uma cópia antes de `reverse()`. Assim, o aplicativo conserva a solução original para reproduzi-la depois. A ideia é a mesma da identidade $(AB)^{-1}=B^{-1}A^{-1}$. O último movimento executado é o primeiro que precisa ser desfeito.

**Experimento.** Em **Treino livre → Algoritmos**, comece com o cubo montado, deixe **Usar caso inverso** desligado e execute `R U' R' R U R'`. Os dois giros centrais se cancelam, depois os dois giros do topo e, por fim, os giros das extremidades. O cubo volta ao início.

## 8. Por que uma solução alternativa funciona?

Na criação das peças, `init()` registra dois atributos que acompanham cada peça durante os giros.

- `pair` identifica a aresta (1, 0, 1) e o canto (1, −1, 1) na posição resolvida. O modo Foco consegue segui-los mesmo quando saem do encaixe.
- `structure` identifica as peças da base e as quatro arestas da camada intermediária na posição resolvida. São as peças verificadas no treino das duas primeiras camadas.

`bottomSolved()` encontra a normal atual do centro de cada cor. Em seguida, compara cada adesivo da estrutura com o centro correspondente por meio do produto escalar. Para vetores unitários da grade, o resultado é 1 quando apontam no mesmo sentido, 0 quando são perpendiculares e −1 quando são opostos.

| Estado a partir do cubo montado | `bottomSolved()` | `solved()` |
| --- | --- | --- |
| Preparar o Caso 01 com `R U' R'` | Falso | Falso |
| Em seguida, resolver com `R U R'` | Verdadeiro | Verdadeiro |
| Depois, girar apenas `U` | Verdadeiro | Falso |

A última linha mostra a diferença entre os objetivos. O giro superior deixa as duas primeiras camadas intactas. Por isso, o treino de F2L pode aceitar uma solução mesmo quando a última camada ainda exige trabalho.

## 9. Como o motor determina as cores

Em `faceColors(bottom, front)`, a escolha da base determina o topo pela cor oposta. O motor usa os vetores de referência das cores para calcular a direita.

$$
\mathbf{d}=\mathbf{t}\times\mathbf{f}
$$

Na configuração padrão, o topo amarelo tem vetor (0, 1, 0) e a frente vermelha tem vetor (0, 0, 1). O produto nessa ordem resulta em (1, 0, 0), a direita verde. Inverter a ordem daria (−1, 0, 0), a esquerda azul.

| Base | Frente | Direita | Topo | Esquerda | Trás |
| --- | --- | --- | --- | --- | --- |
| Branca | Vermelha | Verde | Amarelo | Azul | Laranja |
| Branca | Verde | Laranja | Amarelo | Vermelha | Azul |

Há seis escolhas para a base. Excluindo essa cor e sua oposta, sobram quatro frentes possíveis. Isso produz $6\times4=24$ orientações. Os índices de cores opostas são consecutivos em pares, então `bottom ^ 1` troca o último bit para encontrar a cor oposta. Em JavaScript, `^` é o operador XOR.

**O que a fotografia revelou.** Uma sequência seguida da inversa pode restaurar um cubo com as cores espelhadas. Esse teste sozinho não verifica a ordem física das cores. Por isso, [test.cjs](test.cjs) também compara os 27 adesivos visíveis do Caso 10 com a referência obtida no cubo físico.

## 10. Da cruz aos cantos

O centro da face superior fornece a normal de referência. Um adesivo da mesma cor está orientado quando sua normal coincide com a do centro. Para vetores unitários da grade, isso equivale a um produto escalar igual a 1.

| Objetivo | Condição usada pelo motor |
| --- | --- |
| Cruz superior | `bottomSolved()` e `edgeCount() === 4` |
| Última camada orientada | `bottomSolved()` e `topCount() === 9` |
| Cubo resolvido | `solved()` verifica a orientação dos adesivos de cada cor |

Em `cornerLesson()`, o motor testa até quatro posições de U numa cópia das peças. Quando encontra o diagrama do caso, acrescenta o ajuste necessário à sequência. O bloco `finally` restaura a referência original. A preparação da lição seguinte inclui os movimentos já executados.

**Experimento.** Forme a cruz do Ponto. Gire U antes de continuar para os cantos. O caso permanece Pi e a sequência passa a incluir o ajuste inicial.

## 11. Roteiro de estudo

1. Calcule à mão a posição do canto (1, 1, 1) depois de dois giros `R`. Use a regra da seção 3 duas vezes.
2. Explique por que executar `R` quatro vezes restaura também as normais dos adesivos.
3. Com branco na base e verde à frente, calcule a direita antes de consultar a tabela da seção 9.

<details>
<summary>Conferir respostas</summary>

1. O primeiro giro produz (1, 1, −1) e o segundo, (1, −1, −1).
2. Temos $A^2(x,y,z)=(x,-y,-z)$ e $A^4=I$. A identidade restaura tanto as posições quanto as normais.
3. O produto do vetor do amarelo pelo vetor do verde, nessa ordem, é $(0,1,0)\times(1,0,0)=(0,0,-1)$. A direita é laranja.

</details>

