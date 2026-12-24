# Diário de desenvolvimento do CubeLab

[Voltar ao projeto](README.md) · [Versões para download](https://github.com/matheusgdo/CubeLab/releases) · [Como testar](testes.md)

Cada entrada registra o problema que motivou a mudança, a solução adotada e como ela foi verificada. As datas seguem o horário de Fortaleza (UTC−3). As quatro primeiras versões foram reconstruídas para o GitHub a partir do código e dos testes de cada etapa. Os identificadores dos commits do repositório podem diferir dos usados na hospedagem.

## [v0.9.0](https://github.com/matheusgdo/CubeLab/releases/tag/v0.9.0) · 23/12/2026 — Tela inicial Cosmos

**Pergunta.** Como retomar o último caso e decidir o que revisar sem percorrer a biblioteca inteira?

- A tela inicial mostra o caso em destaque em um cubo 3D. Girar a prévia muda apenas o ponto de vista e preserva a tentativa.
- **Continuar treino** retoma o caso. Os atalhos dão acesso ao treino livre, à biblioteca, ao reconhecimento, ao cubo físico e às estatísticas.
- A biblioteca conta os casos marcados como **Dominado**. Os outros dois módulos contam os casos distintos resolvidos em cada modalidade.
- A tela reúne os dias consecutivos de treino e sugere revisões com base nas marcações e nos resultados locais.

**Validação.** Os testes verificaram a contagem de dias, a prioridade de revisão e a preservação do estado do cubo. No navegador, foi possível sair do Caso 11 e retomar a tentativa. A interface também foi conferida em uma janela de 385 pixels de largura.

## [v0.8.1](https://github.com/matheusgdo/CubeLab/releases/tag/v0.8.1) · 23/12/2026 — Orientação e cores

**Problema.** Ao preparar o Caso 10, o autor percebeu que as cores da simulação divergiam das do cubo físico. Os testes de movimentos passavam mesmo com uma distribuição incorreta de cores.

- A configuração padrão passou a usar branco embaixo, vermelho à frente e verde à direita, como na fotografia de referência.
- O usuário escolhe a base e a frente. O produto vetorial determina a face direita. As cores opostas completam as demais faces.
- A preferência fica salva no navegador e vale para todos os modos de treino.

**Validação.** A suíte verificou as 24 orientações válidas, rejeitou combinações incompatíveis e comparou os 27 adesivos visíveis do Caso 10 com a fotografia. O autor repetiu a preparação no cubo físico e confirmou a correção.

## [v0.8.0](https://github.com/matheusgdo/CubeLab/releases/tag/v0.8.0) · 23/12/2026 — Treinamento com cubo físico

**Pergunta.** Como repetir um caso de F2L na mão sem precisar resolver a última camada entre as tentativas?

- Com as duas primeiras camadas resolvidas, o usuário escolhe ou sorteia um dos 41 casos. O aplicativo gera a preparação a partir da solução inversa.
- A preparação **Assistida** mostra cada giro. A opção **Rápida** exibe a sequência completa e o resultado esperado.
- Após manter o toque por 350 ms, o usuário solta para iniciar o cronômetro, toca para parar e confirma manualmente o resultado.
- O histórico físico e os recordes ficam separados dos resultados virtuais.

**Validação.** Os testes cobriram os 41 preparos, variações da camada superior, acionamento do cronômetro e armazenamento separado. O teste com o cubo real revelou a divergência corrigida na v0.8.1.

## [v0.7.0](https://github.com/matheusgdo/CubeLab/releases/tag/v0.7.0) · 23/12/2026 — Reconhecimento e estatísticas

**Pergunta.** Como treinar a identificação das peças sem saber de antemão qual algoritmo executar?

- O sorteio oculta o número e a solução do caso. **Repetir** mantém a situação atual e **Próximo** busca outro caso.
- O histórico registra tempo, giros, uso de dicas e casos pulados. O tempo até concluir o primeiro giro é registrado separadamente do tempo total.
- O painel mostra média, mediana, desvio padrão e um gráfico das resoluções. Os tempos consideram apenas casos resolvidos.
- A revisão seleciona até cinco casos com base nas últimas cinco tentativas de cada um, levando em conta pulos, ajuda e tempo.

**Validação.** A suíte verificou sorteio, dicas, repetição, revisão, estatísticas e recuperação do histórico. Em um teste manual do Par 28, o painel distinguiu cinco resoluções e dois pulos em sete tentativas.

## [v0.6.1](https://github.com/matheusgdo/CubeLab/releases/tag/v0.6.1) · 23/12/2026 — Tentativas consecutivas e desempenho

**Problema.** Depois de praticar com o modo Foco, o botão **Treinar caso** podia deixar de responder ao repetir o caso em cores ou trocar de par.

- A troca de caso e a repetição passaram a funcionar sem recarregar a página.
- O aplicativo passou a pedir confirmação antes de encerrar uma tentativa em andamento.
- A animação dos algoritmos passou a exigir menos trabalho de renderização.

**Validação.** O teste de regressão seguiu o percurso Par 01 em Foco → Par 01 com todas as cores → Par 02. O autor confirmou o funcionamento após a correção.

## [v0.6.0](https://github.com/matheusgdo/CubeLab/releases/tag/v0.6.0) · 23/12/2026 — Biblioteca de F2L

**Pergunta.** Como estudar o encaixe de um par e reconhecer uma solução diferente do algoritmo sugerido?

- A biblioteca reúne 41 casos em seis categorias, com miniaturas 3D e duas soluções por caso.
- O modo **Foco** destaca o canto e a aresta de interesse. O treino individual permite praticar o encaixe e registrar o progresso no dispositivo.
- A verificação compara as peças com os centros. Uma solução alternativa é aceita quando a cruz e os quatro pares ficam resolvidos.

**Validação.** Os testes verificaram 41 casos distintos e 82 soluções. No celular, o autor observou uma breve perda de fluidez e identificou a falha de repetição corrigida na v0.6.1.

## [v0.5.0](https://github.com/matheusgdo/CubeLab/releases/tag/v0.5.0) · 23/12/2026 — Executor de algoritmos

**Pergunta.** Como transformar uma sequência escrita em um caso que o usuário possa resolver sozinho?

- O executor interpreta a notação e permite reproduzir, pausar, ajustar a velocidade, avançar e retroceder um movimento.
- **Usar caso inverso** prepara o cubo invertendo a ordem e o sentido dos giros. Por exemplo, a preparação de `R U R'` é `R U' R'`.
- **Treinar caso** entrega o cubo preparado ao usuário para uma tentativa manual.

**Validação.** O autor preparou o inverso de `R U R' U'`, reproduziu a solução e confirmou o funcionamento do treino manual.

## [v0.4](https://github.com/matheusgdo/CubeLab/releases/tag/v0.4) · 23/12/2026 — Notação e histórico

**Pergunta.** Como conferir se os movimentos executados correspondem ao algoritmo que se queria praticar?

- Cada giro confirmado passa a gerar uma letra e, quando necessário, um apóstrofo. O referencial permanece fixo durante a rotação da câmera.
- Os cinco últimos giros aparecem ao lado do contador. O painel permite consultar e copiar a sequência completa da tentativa.
- Desfazer remove a última entrada. Reiniciar e embaralhar limpam a lista.

**Validação.** A suíte e o teste manual do autor confirmaram o retorno ao cubo montado após seis repetições de `R U R' U'`. A reprodução automática de uma sequência digitada chegou na v0.5.0.

## [v0.3](https://github.com/matheusgdo/CubeLab/releases/tag/v0.3) · 23/12/2026 — Modo leve

**Problema.** O toque rápido já respondia bem, mas o telefone ainda precisava desenhar o cubo inteiro a cada quadro.

- Reutilização dos contornos e gradientes das peças paradas durante um giro. Atualização parcial do cronômetro.
- Modo leve com cores sólidas, escala máxima de desenho de 1,5 para o cubo e 1 para o fundo. No modo normal, o limite é 2,5 para ambos.
- No toque, o limite da animação de encaixe passa de 155 para 128 ms no modo leve. A constante de suavização passa de 14 para 10 ms.
- Preferência salva localmente quando o navegador permite. O modo leve começa ativado quando o dispositivo aponta o toque como entrada principal de baixa precisão.

**Validação.** Na simulação da camada central do eixo X, o primeiro quadro criou 71 objetos de contorno e o seguinte, 20. Essa métrica mede criação de caminhos gráficos. O teste manual no Galaxy A16 5G registrou uma resolução de 4min45s ante os 5min relatados anteriormente. A diferença de 15 segundos em duas tentativas não permite isolar o efeito do software. O autor também relatou fluidez no PC.

## [v0.2](https://github.com/matheusgdo/CubeLab/releases/tag/v0.2) · 23/12/2026 — Resposta ao toque

**Problema.** A orientação da câmera estava confortável. Em sequências rápidas, um toque iniciado durante os 135 ms do encaixe anterior podia ser ignorado.

- Um novo toque pode finalizar o encaixe pendente e iniciar o próximo giro.
- Agrupamento de eventos por quadro, suavização exponencial e duração variável conforme o ângulo restante.
- Redução de 6 para 4 pixels no deslocamento inicial para arrastes sobre uma peça com o dedo. Os controles do mouse mantiveram o limiar anterior.
- Testes de cancelamento, giros consecutivos e transição para pinça.

**Validação.** O autor percebeu resposta melhor nos giros rápidos pelo celular. A experiência indicou que valia reduzir também o trabalho gráfico.

## [v0.1](https://github.com/matheusgdo/CubeLab/releases/tag/v0.1) · 23/12/2026 — Primeiro cubo jogável

**Objetivo.** Resolver o cubo inteiro pelo toque ou mouse antes de implementar treinos guiados.

- Modelo com 26 peças externas, 54 adesivos e nove camadas possíveis. Rotação livre da câmera, zoom e encaixe em quartos de volta.
- Embaralhamento de 22 giros externos, cronômetro, contador, desfazer, reiniciar e reconhecimento de solução.
- Tema Cosmos, quatro visualizações e três estados de bloqueio. Sensibilidade e vibração configuráveis.
- Testes das nove camadas e de 100 embaralhamentos, incluindo inversão da sequência.

**Validação.** A manipulação pelo mouse e a câmera foram aprovadas. O teste no celular revelou a necessidade de suavizar os giros das camadas.
