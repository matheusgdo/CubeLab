# CubeLab

Treinador interativo de cubo 3×3 para celular e computador. O objetivo é praticar a resolução e entender a matemática que transforma um gesto em um giro de camada.

**v0.4 · Treino livre** · [Histórico de versões](CHANGELOG.md) · [Matemática e implementação](motor.md) · [Testes](testes.md)

## Comece em um minuto

1. Baixe o projeto, extraia os arquivos e abra [index.html](index.html) em um navegador moderno. O HTML contém o aplicativo inteiro e pode ser usado localmente sem internet.
2. Com o cubo montado e na vista inicial, deslize a coluna direita da face amarela para cima. O contador deve registrar `R`.
3. Toque no contador para consultar a notação e copiar o histórico. Use **Desfazer** para voltar.
4. Selecione **Embaralhar** para um desafio. O cronômetro começa no primeiro giro concluído e para quando todas as faces ficam uniformes. **Reiniciar** recupera o mesmo embaralhamento.

## Controles

| Ação | Gesto ou comando |
| --- | --- |
| Girar uma camada externa ou central | Arraste sobre uma peça na direção da fileira ou coluna |
| Mudar o ponto de vista | Arraste o fundo |
| Aproximar e afastar | Use pinça ou a roda do mouse |
| Girar a imagem | Gire dois dedos |
| Restaurar a câmera | Toque duas vezes no fundo ou use o botão de centralização |
| Fixar a câmera ou bloquear o cubo | Abra o menu **Livre** |
| Ajustar sensibilidade, vibração ou modo leve | Abra **Configurações** |
| Consultar a sequência completa | Toque no contador abaixo do tempo |

O modo **Normal** mostra todas as cores. **Foco** acompanha o par amarelo e vermelho da base verde. **Estrutural** destaca a cruz verde e os quatro pares. **Transparente** revela faces ocultas.

## Experimento de 24 giros

Parta do cubo montado e repita `R U R' U'` seis vezes. A cada repetição, observe onde estão o canto e a aresta em Foco. No final, o cubo deve voltar à configuração inicial. O histórico deve conter exatamente 24 entradas.

As letras usam a orientação original, com amarelo à frente, azul em cima e vermelho à direita. Mesmo que a câmera mude, a mesma camada mantém o nome. Copie a sequência antes de embaralhar, reiniciar ou fechar a página. O histórico vale para a tentativa atual.

## Desenvolvimento

O código usa HTML, CSS, JavaScript e Canvas 2D. A geometria das peças é tridimensional. Não há dependências externas nem etapa de compilação.

Para executar os testes, abra o terminal na raiz do projeto com Node.js instalado. A validação desta versão usou Node.js 24.

```sh
node test.cjs
```

A suíte usa simulações do navegador. Veja [como reproduzir os testes manuais](testes.md) e [como registrar novas versões](versoes.md).

## Próximas etapas

- **v0.5** — interpretar algoritmos digitados, controlar a reprodução e gerar a sequência inversa.
- **v0.6** — treinar pares das duas primeiras camadas (F2L) com verificação do estado final.
- **Depois** — acompanhar progresso, revisar casos, apoiar o treino com cubo físico e estudar sincronização opcional.

Projeto de estudo de Engenharia de [@matheusgdo](https://github.com/matheusgdo), com desenvolvimento assistido por IA. A escolha dos controles, a comparação entre versões e os testes em aparelho físico orientaram as mudanças.
