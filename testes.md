# Como verificar uma versão

Execute `node test.cjs` na raiz do repositório. O teste lê o script do HTML e simula elementos da página, eventos e quadros de animação. Uma asserção com falha interrompe o processo. Para conferir o resultado de uma versão anterior sem mudar a pasta atual, use uma segunda árvore de trabalho.

```sh
git worktree add --detach ../CubeLab-v03 v0.3
cd ../CubeLab-v03
node test.cjs
```

## Cobertura acumulada

| Desde | Evidência automatizada |
| --- | --- |
| v0.1 | Quatro quartos de volta restauram o estado em cada camada. Em 100 embaralhamentos, desfazer e reiniciar recuperam o estado esperado e a inversa desfaz a mistura. Testes dos três bloqueios. |
| v0.2 | Mais de um evento pode compartilhar um quadro. Dois giros opostos rápidos se anulam. Cancelamento e pinça preservam o estado. |
| v0.3 | Nos quatro modos visuais, a geometria projetada usando contornos reaproveitados coincide com o recálculo nas condições simuladas. O modo leve dispensa gradientes nas peças. |
| v0.4 | Verificação das letras das nove camadas, histórico recente, desfazer e reiniciar. Seis repetições de quatro giros totalizam 24 entradas e resolvem o cubo. |

As quatro suítes foram executadas separadamente no Node.js 24 durante a preparação do repositório. Os testes simulados não medem quadros por segundo nem latência de um celular real.

## Roteiro no navegador

1. Abra o HTML com o cubo montado. Faça `R U R' U'` seis vezes sem girar a câmera. Confira a mensagem de solução e as 24 entradas. Esse teste foi confirmado manualmente na v0.4.
2. Embaralhe, anote as cores visíveis, faça um giro e use **Desfazer**. Confira a posição. Faça outros dois giros e selecione **Reiniciar**. O embaralhamento deve permanecer e o tempo deve zerar.
3. Comece um arraste curto e lento e solte antes de 45°. O contador deve permanecer igual. Faça dois giros rápidos em seguida e confira se ambos aparecem.
4. Em **Orientação fixa**, teste um arraste no fundo e outro em uma camada. Só a camada deve mudar. Em **Bloqueado**, nenhum dos dois deve mudar a posição.
5. Alterne entre os modos de visualização e confirme que o histórico permanece intacto.

## Comparação de desempenho

No mesmo aparelho e navegador, faça a mesma sequência com o modo leve ligado e desligado. Alterne a ordem, mantenha o zoom e a sensibilidade e registre ao menos cinco tentativas por modo. Compare as medianas e anote toques perdidos ou giros inesperados. Uma comparação entre resoluções com embaralhamentos distintos mistura desempenho do aparelho, dificuldade e prática do usuário.
