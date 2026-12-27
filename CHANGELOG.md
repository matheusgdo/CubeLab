# Diário de desenvolvimento do CubeLab

[Voltar ao projeto](README.md) · [Versões para download](https://github.com/matheusgdo/CubeLab/releases) · [Como testar](testes.md)

## v1.1.4 · 27/12/2026 — Distribuição Android

- O pacote `com.matheusgdo.cubelab` tem assinatura própria e retorno do Google independente da prévia.
- O APK inclui os documentos e ajustes Cosmos da v1.1.3.
- [Migração, dez testes no Galaxy A16 e identificação do certificado](VERSAO-1.1.4.md).

## v1.1.3 · 26/12/2026 — Refinamento Cosmos

- A confirmação de combinação mostra o aparelho, a nuvem e o total previsto, com opção de cancelar. Ações de privacidade e restauração usam o tema Cosmos.
- Barras de rolagem mais finas, notificações integradas e correção da oferta de perfil local com Google conectado.
- Nome e logo do CubeLab visíveis no login Google. A verificação da marca OAuth se limita à identidade exibida.
- Política revisada e termos disponíveis na página inicial e em Conta, inclusive offline no conteúdo do aplicativo. O APK já distribuído é anterior à inclusão desses textos.
- [Guia técnico e limites dos testes](VERSAO-1.1.3.md).

## v1.1.2 · 25/12/2026 — CubeLab Web

- Hospedagem pública, instalação como PWA, suporte a treino offline e retorno de login pelo site.
- O site, o servidor local e o APK têm armazenamentos locais separados. A combinação é opcional.

## v1.1.0 · 25/12/2026 — Contas e sincronização

Em 25/12/2026, o autor aprovou a v1.1.0 no Galaxy A16 e no notebook Windows, incluindo os indicadores de conexão, a sincronização após uso offline e a navegação na tela de privacidade.

- Perfil local, login Google via Supabase, sessão persistente e modo convidado.
- Combinação opcional de históricos, níveis, dias de prática e revisões. A primeira combinação salva uma cópia local. O aplicativo retoma o envio ao reconectar.
- Indicadores de conexão e horário da última sincronização na aba Conta.
- Iniciador para Windows com página incorporada e controles para abrir o navegador e encerrar o servidor.
- Privacidade com exportação, login recente e confirmação em duas etapas para excluir a conta CubeLab.
- Android com canal nativo para autenticação e transferência de JSON. Pacote de prévia mantido por compatibilidade com as instalações existentes.

## v1.0.1-preview.2 · 24/12/2026 — Android e notebook

O CubeLab agora roda offline no Android 8 ou superior. A segunda prévia reúne o APK inicial, o novo ícone 3×3 e o modo imersivo. O autor confirmou o funcionamento da atualização no Galaxy A16 5G.

- **Android** — baixe o APK da prévia 2. Se já usa a prévia 1, salve uma cópia do progresso e use Atualizar.
- **Notebook** — o HTML com backup continua na prévia 1. A atualização visual se aplica apenas ao Android.
- **Transferência manual** — na tela inicial, abra Configurações → Meu progresso. Salve o JSON e restaure no outro dispositivo. A restauração substitui o progresso de destino. Guarde as cópias em local privado.

Esta é uma prévia com assinatura de teste, sem login ou sincronização automática. Uma futura assinatura definitiva poderá exigir nova instalação. A versão web estável continua na v1.0.0.

## v1.0.0 · 24/12/2026 — Treinador CFOP

O CubeLab reúne as quatro etapas do CFOP em um simulador 3D offline para celular e computador.

- **Cruz** — planeje durante a inspeção, resolva desafios de um a oito movimentos e compare sua sequência com uma solução ótima.
- **F2L** — estude 41 casos com duas soluções por caso e pratique no simulador ou com o cubo físico.
- **OLL** — aprenda em duas etapas ou explore os 57 casos. Compare padrões no Duelo visual e reveja os erros.
- **PLL** — treine em duas etapas ou escolha um dos 21 casos da biblioteca completa.

A versão 1.0 consolida o aplicativo validado na v0.14.0 e reorganiza o guia de uso. O progresso fica no navegador. Guarde o arquivo anterior ao atualizar, pois o navegador pode separar os dados de cada arquivo local.

## v0.14.0 · 24/12/2026 — Full PLL

- Resolva a última camada em uma etapa com 21 casos de PLL em cinco grupos. Os diagramas mostram as quatro laterais e as dicas indicam pares e trios de cores.
- Use o guia por blocos ou teste a memória com revisão espaçada. A biblioteca em duas etapas continua disponível.
- Ua, Ub, H e Z compartilham progresso entre as bibliotecas. T e Y têm objetivos diferentes em cada modo e mantêm registros independentes.
- A suíte verifica as 21 classes e as 284 permutações que exigem PLL. O autor aprovou os testes da prévia no Galaxy A16 5G.

## v0.14.0-beta.1 · 24/12/2026 — Full PLL

- Biblioteca com 21 casos, cinco grupos, filtro de progresso e diagramas laterais.
- Treino por blocos, reprodução, dicas e revisão espaçada. O modo em duas etapas permanece disponível.
- Verificação dos 21 casos e das 284 permutações que exigem PLL.

## v0.13.0 · 24/12/2026 — Full OLL

- Estude os 57 casos em uma etapa com diagramas, filtros, guia por blocos e revisão espaçada.
- Compare dois casos em seis rodadas de Duelo visual. Reveja as diferenças entre a resposta e sua escolha no fim.
- Continue usando o método em duas etapas. Os casos 21 a 27 compartilham progresso entre as bibliotecas no mesmo armazenamento local.

## v0.13.0-beta.3 · 24/12/2026

- Revisão opcional dos erros do Duelo visual com diagramas alinhados, destaques e dicas.
- A revisão respeita a rotação original de cada desafio e mantém o placar separado do progresso de execução.

## v0.13.0-beta.2 · 24/12/2026

- Duelo visual com seleção de dois casos, seis apresentações e resultado por caso.
- O usuário avaliou os filtros e os diagramas da beta 1 no Galaxy A16 como fluidos e intuitivos.

## v0.13.0-beta.1 · 24/12/2026

- Inclusão de 50 casos para completar os 57 do Full OLL. O modo em duas etapas continua disponível.
- Filtros combináveis, diagramas, guia por blocos, dicas laterais e revisão de memória.
- Progresso compartilhado nos sete casos com a cruz pronta. Testes fixam a numeração dos padrões nos quatro giros do topo.

Cada entrada registra o problema que motivou a mudança, a solução adotada e como ela foi verificada. As datas seguem o horário de Fortaleza (UTC−3). As quatro primeiras versões foram reconstruídas para o GitHub a partir do código e dos testes de cada etapa. Os identificadores dos commits do repositório podem diferir dos usados na hospedagem.

## v0.12.0 · 24/12/2026 — Cruz inicial e planejamento

O CubeLab agora permite praticar a cruz inicial, escolher a cor da base e comparar a execução com um caminho mínimo. A busca em largura cobre as 190.080 configurações das quatro arestas. Cada giro externo de 90° ou 180° custa um movimento.

- Oito níveis de dificuldade, modo Foco e dicas calculadas a partir da posição atual.
- Inspeção livre ou com meta de 8, 15 ou 30 segundos. O tempo de execução começa no primeiro giro válido.
- Meu plano para registrar até oito giros e conferir a sequência inicial que coincidiu com a execução.
- Histórico por distância e uso de dicas, repetição de desafios e contador das 102 posições de oito giros.

O aplicativo mantém os dados no navegador. Preserve a cópia anterior ao mudar o endereço do arquivo, pois o histórico pode ficar separado.

### v0.12.0-beta.3 · 24/12/2026 — Inspeção e planejamento da cruz

A inspeção pode ser livre ou cronometrada. A meta não penaliza o treino. O plano opcional aceita até oito giros e o histórico mostra a duração da inspeção e a comparação com a sequência executada. A preferência de tempo fica no navegador.

### v0.12.0-beta.2 · 24/12/2026 — Histórico da cruz

Filtros por distância e ajuda, melhor tempo por nível, soluções ótimas e média de giros extras. O histórico permite comparar sequências e refazer a posição original. No nível 8, o sorteio prioriza os desafios ainda não concluídos entre os 102 disponíveis.

### v0.12.0-beta.1 · 24/12/2026 — Cruz inicial

Treino com escolha da cor da base e distância de 1 a 8 giros. A busca em largura determina uma solução mínima. O simulador distingue arestas alinhadas de arestas com a cor da base correta e a lateral trocada. Inclui inspeção, foco, dica, comparação de movimentos, repetição e retorno à sessão anterior.

## v0.11.0 · 24/12/2026 — PLL em duas etapas e treino guiado

A sequência completa de PLL era difícil de lembrar durante os primeiros treinos. O guia agora mostra um bloco por vez, indica o próximo movimento e acompanha o histórico ao desfazer giros.

- Permutação dos cantos com T e Y, seguida das arestas com Ua, Ub, H e Z. A segunda etapa mantém a posição do cubo.
- Guia para 98 sequências de F2L, OLL e PLL, incluindo as alternativas de F2L e os giros largos do OLL 24.
- Guia recolhível e modo Só o cubo, com saída por toque longo ou Esc.
- Filas independentes de revisão para OLL e PLL.

A suíte do motor e os testes de navegador passaram. O autor também testou as betas no Samsung Galaxy A16 5G. Consulte o [roteiro de verificação](testes.md).

### v0.11.0-beta.4 · 24/12/2026 — Guia de F2L e OLL

O guia acompanha a solução principal ou alternativa dos 41 pares de F2L e as dez lições de OLL. A dica de giro largo aceita os gestos das duas fatias em qualquer ordem. O botão de livro e o modo Só o cubo continuam disponíveis.

### v0.11.0-beta.3 · 24/12/2026 — Controles recolhíveis

O guia de PLL se recolhe em um botão circular junto aos controles de câmera. A transição respeita a preferência de movimento reduzido. O modo temporário Só o cubo oculta as ferramentas durante a prática. A saída por toque longo ou Esc recupera a visualização anterior.

### v0.11.0-beta.2 · 24/12/2026 — Guia por blocos

As seis lições de PLL agora mostram a sequência em blocos durante a prática. O guia acompanha o histórico, reconhece giros duplos e sugere quantos movimentos desfazer após um desvio. É possível ocultá-lo sem interromper a tentativa. A revisão de memória permanece separada.

### v0.11.0-beta.1 · 24/12/2026 — PLL em duas etapas

Seis lições cobrem a permutação dos cantos e das arestas. Diagramas coloridos, reprodução guiada e revisão espaçada acompanham o treino. A etapa de arestas recebe a posição da etapa de cantos e ajusta U no início ou no fim da sequência. A versão estável anterior permanece disponível no GitHub.

## v0.10.0 · 24/12/2026 — OLL em duas etapas e revisão espaçada

A versão reúne as quatro etapas de desenvolvimento abaixo. A biblioteca permite ir da formação da cruz à orientação dos cantos sem perder a posição do cubo.

- Três padrões de arestas e sete casos de cantos com diagramas, preparação inversa, reprodução e treino.
- Reconhecimento da orientação, verificação do F2L e ajuste do giro inicial de U para a segunda etapa.
- Testes de memória e agenda local em intervalos de 1, 3, 7, 15 e 30 dias.
- Regras de agendamento isoladas em `reviewPolicy`, no próprio HTML. O uso offline continua sem dependências externas.
- Verificação com Node.js e Chromium em três tamanhos de tela. As betas também foram experimentadas pelo autor no celular.

**Atualização.** Preserve o arquivo anterior. Os dados ficam no armazenamento local do navegador e podem ficar separados quando o endereço do arquivo muda.

### v0.10.0-beta.4 · 24/12/2026 — Da cruz aos cantos

Linha, L e Ponto entram na biblioteca com diagramas, dicas, progresso e revisão espaçada. A cruz exige quatro arestas orientadas e F2L intacto. A segunda etapa preserva a posição do cubo e ajusta o algoritmo à posição dos cantos.

### v0.10.0-beta.3 · 24/12/2026 — Revisão espaçada de OLL

A biblioteca oferece testes de memória individuais e uma fila com os casos que já podem ser revisados. Nome e algoritmo ficam ocultos no início da tentativa. As revisões usam datas locais, mantêm o histórico de F2L separado e restauram a sessão anterior ao sair.

### v0.10.0-beta.2 · 24/12/2026 — Biblioteca visual de OLL

Aos casos Sune e Anti-Sune somam-se H, Pi, U, T e L. Os diagramas usam as cores configuradas e as posições calculadas pelo motor. Cada caso tem dica, preparação, identificação após giros de U e progresso local com filtro. A suíte de testes cobre os sete casos. Consulte o [roteiro](testes.md) para a validação no navegador.

### v0.10.0-beta.1 · 24/12/2026 — Primeiros casos de OLL

O treino livre exigia o cubo inteiro resolvido. Para praticar a orientação antes da permutação, a tela Cosmos agora oferece Sune e Anti-Sune com preparação inversa, reprodução e treino virtual. A validação acompanha a cor do centro superior mesmo após uma rotação do cubo e verifica o F2L.

A suíte passou no Node.js 24. O fluxo foi exercitado no Chromium em três tamanhos de janela. O [roteiro](testes.md) detalha a cobertura e as verificações pendentes no telefone.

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



