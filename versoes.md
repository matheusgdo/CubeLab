# Como continuar o histórico

Use um commit para cada mudança que possa ser explicada e testada separadamente. Uma tag marca uma versão pronta para voltar a testar. Só crie a tag quando a mudança já estiver na branch principal e os testes tiverem passado.

## Próxima entrega sugerida

Para a v0.5, separe interpretação de texto, animação e controles. Comece pelos testes que comparam uma sequência digitada com a mesma sequência manual. Verifique se uma entrada inválida deixa o cubo inalterado e se uma sequência seguida da inversa retorna ao estado de partida.

## Checklist por versão

- [ ] Registrar o problema e os passos para reproduzi-lo.
- [ ] Adicionar um teste e implementar a mudança.
- [ ] Executar `node test.cjs` e o [roteiro manual](testes.md) no PC e no celular.
- [ ] Atualizar o título no HTML, o README e o CHANGELOG com o que foi realmente validado.
- [ ] Conferir o conteúdo do commit, sem dados pessoais, gravações ou arquivos de hospedagem.
- [ ] Publicar o commit e marcar a versão concluída.

Exemplo para quando o interpretador estiver pronto, na raiz do repositório.

```sh
git status
git add index.html test.cjs README.md CHANGELOG.md
git diff --cached
git commit -m "feat: interpretar sequências digitadas no treino"
git push origin main
```

Depois de concluir e testar toda a v0.5, marque a entrega uma única vez.

```sh
git tag -a v0.5 -m "Reprodução de algoritmos"
git push origin v0.5
```

Uma publicação no GitHub registra o código. A versão privada hospedada do aplicativo tem um processo de atualização separado.
