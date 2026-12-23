# Diário de desenvolvimento do CubeLab

As quatro primeiras versões foram testadas em 23 de dezembro de 2026. O histórico para o GitHub foi reconstruído com o código e os testes de cada etapa. Cada tag identifica o estado executável correspondente. Para a publicação pelo navegador, o HTML e os documentos ficam na raiz. Os caminhos nos testes e links foram ajustados. Os identificadores Git diferem dos usados na hospedagem.

## v0.4 · 23/12/2026 — Notação e histórico

**Pergunta.** Como conferir se os movimentos executados correspondem ao algoritmo que se queria praticar?

- Cada giro confirmado passa a gerar uma letra e, quando necessário, um apóstrofo. O referencial permanece fixo durante a rotação da câmera.
- Os cinco últimos giros aparecem ao lado do contador. O painel permite consultar e copiar a sequência completa da tentativa.
- Desfazer remove a última entrada. Reiniciar e embaralhar limpam a lista.

**Validação.** A suíte e o teste manual do autor confirmaram o retorno ao cubo montado após seis repetições de `R U R' U'`. A reprodução automática de uma sequência digitada continua planejada para a v0.5.

## v0.3 · 23/12/2026 — Modo leve

**Problema.** O toque rápido já respondia bem, mas o telefone ainda precisava desenhar o cubo inteiro a cada quadro.

- Reutilização dos contornos e gradientes das peças paradas durante um giro. Atualização parcial do cronômetro.
- Modo leve com cores sólidas, escala máxima de desenho de 1,5 para o cubo e 1 para o fundo. No modo normal, o limite é 2,5 para ambos.
- No toque, o limite da animação de encaixe passa de 155 para 128 ms no modo leve. A constante de suavização passa de 14 para 10 ms.
- Preferência salva localmente quando o navegador permite. O modo leve começa ativado quando o dispositivo aponta o toque como entrada principal de baixa precisão.

**Validação.** Na simulação da camada central do eixo X, o primeiro quadro criou 71 objetos de contorno e o seguinte, 20. Essa métrica mede criação de caminhos gráficos. O teste manual no Galaxy A16 5G registrou uma resolução de 4min45s ante os 5min relatados anteriormente. A diferença de 15 segundos em duas tentativas não permite isolar o efeito do software. O autor também relatou fluidez no PC.

## v0.2 · 23/12/2026 — Resposta ao toque

**Problema.** A orientação da câmera estava confortável. Em sequências rápidas, um toque iniciado durante os 135 ms do encaixe anterior podia ser ignorado.

- Um novo toque pode finalizar o encaixe pendente e iniciar o próximo giro.
- Agrupamento de eventos por quadro, suavização exponencial e duração variável conforme o ângulo restante.
- Redução de 6 para 4 pixels no deslocamento inicial para arrastes sobre uma peça com o dedo. Os controles do mouse mantiveram o limiar anterior.
- Testes de cancelamento, giros consecutivos e transição para pinça.

**Validação.** O autor percebeu resposta melhor nos giros rápidos pelo celular. A experiência indicou que valia reduzir também o trabalho gráfico.

## v0.1 · 23/12/2026 — Primeiro cubo jogável

**Objetivo.** Resolver o cubo inteiro pelo toque ou mouse antes de implementar treinos guiados.

- Modelo com 26 peças externas, 54 adesivos e nove camadas possíveis. Rotação livre da câmera, zoom e encaixe em quartos de volta.
- Embaralhamento de 22 giros externos, cronômetro, contador, desfazer, reiniciar e reconhecimento de solução.
- Tema Cosmos, quatro visualizações e três estados de bloqueio. Sensibilidade e vibração configuráveis.
- Testes das nove camadas e de 100 embaralhamentos, incluindo inversão da sequência.

**Validação.** A manipulação pelo mouse e a câmera foram aprovadas. O teste no celular revelou a necessidade de suavizar os giros das camadas.
