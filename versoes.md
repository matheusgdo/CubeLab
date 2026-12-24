# Como preparar uma versão do CubeLab

[Projeto](README.md) · [Verificações](testes.md) · [Histórico](CHANGELOG.md)

## Conteúdo da distribuição

O arquivo `index.html` reúne o aplicativo, os estilos e o motor. Basta abri-lo no navegador. O ZIP completo também inclui `test.cjs`, `cubelab-f2l.svg`, `README.md`, `CHANGELOG.md`, `motor.md`, `testes.md` e `versoes.md`.

## Antes de publicar

1. Compare a pasta de trabalho com a branch principal. Preserve mudanças locais e revise o que entrará no commit.
2. Execute `node test.cjs` na raiz. Siga o [roteiro de testes](testes.md) e registre os resultados com a versão que foi testada.
3. Confira a versão no título do HTML, a seção de download do README e o histórico. Atualize a documentação técnica se a lógica mudou.
4. Extraia o ZIP final em uma pasta vazia, execute a suíte novamente e abra o HTML. Confira se o pacote contém apenas os oito arquivos indicados.

## Commit e release

Registre a mudança na branch de trabalho. Depois de integrar as alterações à branch principal, confira se o commit escolhido contém a versão testada. Crie uma tag inédita nesse commit. Para uma correção posterior, use uma nova versão e preserve as tags publicadas.

Para a v0.11.0, use a tag `v0.11.0` e anexe `CubeLab-v0.11.0.zip` à release. O link direto do README depende do nome exato do anexo. O arquivo de código-fonte que o GitHub gera automaticamente tem outro endereço.

Confira o download pelo README e abra a cópia distribuída. A hospedagem do aplicativo tem um processo de atualização separado.
