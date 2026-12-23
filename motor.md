# Do gesto à rotação

O ponto de partida para estudar o código é o bloco JavaScript de [index.html](index.html). Busque os nomes das funções nesta página para acompanhar a execução.

## 1. Como descrever uma peça

`init()` percorre as combinações de −1, 0 e 1 nos eixos X, Y e Z. A posição (0, 0, 0) fica oculta e é descartada. Sobram 8 cantos, 12 arestas e 6 centros. Cada adesivo tem uma cor e um vetor normal, que aponta para fora da peça.

Na orientação inicial, +X aponta para a direita, +Y para cima e +Z para a frente. Um canto na posição (1, 1, 1) possui três adesivos. A aresta em (1, 0, 1) possui dois.

## 2. Qual camada o dedo selecionou?

`draw()` projeta as faces no plano da tela e guarda seus contornos. Em `onpointerdown`, o app procura a face visível mais próxima que contém o ponto tocado, usando `isPointInPath`. Se o gesto começa no fundo, ele controla a câmera.

Para um toque na face, o app compara a direção do arraste com as duas direções possíveis projetadas na tela. O produto vetorial entre a normal da face e a direção escolhida determina o eixo e o sentido do giro. A coordenada da peça nesse eixo seleciona a camada. A câmera só muda a projeção.

**Exemplo.** Na frente, a normal é (0, 0, 1). Um arraste para cima segue (0, 1, 0). O produto vetorial dá (−1, 0, 0). Se o gesto começa na coluna direita, temos X = 1 e um giro negativo em X, registrado como `R`.

## 3. A álgebra linear por trás de R

`rotate()` aplica a fórmula de Rodrigues para um eixo unitário $n$, um vetor $v$ e um ângulo $θ$.

$$
v' = v\cos θ + (n \times v)\sin θ + n(n \cdot v)(1-\cos θ)
$$

Para o movimento anterior, a matriz de rotação em torno de X transforma o canto da frente, superior e direito no canto de trás, superior e direito.

$$
R_x(-90^\circ)
\begin{bmatrix}1\\1\\1\end{bmatrix}
=
\begin{bmatrix}1&0&0\\0&0&1\\0&-1&0\end{bmatrix}
\begin{bmatrix}1\\1\\1\end{bmatrix}
=
\begin{bmatrix}1\\1\\-1\end{bmatrix}
$$

Durante o arraste, o ângulo pode variar continuamente. Ao confirmar o giro, `turn()` aplica 90° ou −90° à posição e às normais dos adesivos. Arredondar os resultados para a grade inteira evita acumular resíduos numéricos.

## 4. Quando confirmar o giro

`follow()` suaviza o ângulo desenhado segundo o tempo decorrido desde o quadro anterior. `release()` considera o ângulo pretendido pelo dedo. A partir de 45° o movimento é confirmado. Um gesto com menos de 190 ms também pode confirmar o giro se ultrapassar 0,28 radiano, cerca de 16°. Um cancelamento devolve a camada à origem.

`snap()` anima o encaixe e `finish()` atualiza o estado. A função `solved()` exige que todos os adesivos da mesma cor apontem para a mesma direção. Assim, a solução continua válida se o cubo estiver orientado de outra maneira.

## 5. Como ler o histórico

| Eixo | Camada −1 | Camada 0 | Camada +1 |
| --- | --- | --- | --- |
| X | L • esquerda | M • como L | R • direita |
| Y | D • base | E • como D | U • topo |
| Z | B • trás | S • como F | F • frente |

Um giro simples é horário para quem olha diretamente para a face. O apóstrofo inverte o sentido. Dois quartos de volta aparecem como duas entradas. O registro usa o referencial inicial mesmo ao mudar a câmera.
