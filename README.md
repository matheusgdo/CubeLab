# CubeLab

Treinador de cubo mágico 3×3 para celular e computador. Escolha um caso de **F2L** (*First Two Layers*), observe como um canto e uma aresta se encaixam e pratique no simulador ou com seu próprio cubo.

**[Baixar a v0.9.0 · Cosmos](https://github.com/matheusgdo/CubeLab/releases/download/v0.9.0/CubeLab-v0.9.0.zip)** · [Todas as versões](https://github.com/matheusgdo/CubeLab/releases) · [Código do aplicativo](index.html)

![Caso 01 de F2L no CubeLab. O modo Foco destaca o canto branco, vermelho e verde e a aresta vermelha e verde. A sequência R U R' encaixa o par.](cubelab-f2l.svg)

## Como surgiu

Quando comecei a estudar F2L, queria repetir um encaixe difícil no cubo físico. Depois de resolvê-lo, como preparar a mesma situação outra vez? O CubeLab usa a sequência inversa da solução para recriar o caso. Assim, dá para observar as peças, repetir o movimento e voltar ao mesmo ponto de partida.

## Primeiro treino em um minuto

1. Baixe o ZIP da versão acima, extraia os arquivos e abra `index.html` em um navegador moderno. O aplicativo funciona offline e dispensa cadastro.
2. Na tela inicial, abra **Biblioteca** e escolha o primeiro caso de **Inserções básicas**.
3. Ative **Foco**, selecione **0,5×** e reproduza `R U R'`. Observe o canto e a aresta destacados na ilustração.
4. Selecione **Treinar caso** e tente encaixar o par. Repita com todas as cores visíveis.

O CubeLab aceita soluções alternativas. Para concluir o caso, a cruz e os quatro pares das duas primeiras camadas devem ficar resolvidos. A camada superior pode variar.

## Escolha como praticar

| Objetivo | Onde começar | O que fazer |
| --- | --- | --- |
| Treinar uma resolução completa | Treino livre | Embaralhe o cubo, acompanhe o tempo e consulte os giros no contador. |
| Estudar uma sequência | Treino livre → Algoritmos | Digite os movimentos, controle a velocidade ou avance passo a passo. |
| Aprender um encaixe | Biblioteca F2L | Explore 41 casos em seis categorias, com duas soluções por caso. |
| Reconhecer as peças sem consultar o algoritmo | Reconhecimento | Resolva um caso sorteado, peça dicas ou revise dificuldades. |
| Repetir o caso na mão | Cubo físico | Escolha a preparação assistida ou rápida, cronometre e confirme o resultado. |

### Com o cubo físico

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

O progresso e as preferências ficam no navegador. Use o mesmo navegador e endereço para manter o histórico. Limpar os dados locais pode apagar os registros. A v0.9.0 não sincroniza dispositivos.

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

A suíte foi verificada com Node.js 24. Ela simula elementos do navegador e cobre giros, algoritmos, os 41 casos e suas 82 soluções, reconhecimento, treino físico, orientação e tela inicial. A fluidez dos gestos precisa ser avaliada no aparelho real.

**Experimento de 24 giros.** No treino livre, comece com o cubo montado. Repita `R U R' U'` seis vezes. A cada repetição, acompanhe a posição do mesmo canto. No final, o cubo deve voltar à configuração inicial.

## Documentação e próximos passos

[Diário de desenvolvimento](CHANGELOG.md) · [Do gesto à rotação](motor.md) · [Roteiro de testes](testes.md) · [Como registrar versões](versoes.md)

Entre as ideias para as próximas versões estão o estudo de OLL, etapa de orientação da última camada, e a sincronização opcional de progresso entre dispositivos.

Projeto de Engenharia de [@matheusgdo](https://github.com/matheusgdo), com desenvolvimento assistido por IA e testes de interação no computador e no Samsung Galaxy A16 5G.
