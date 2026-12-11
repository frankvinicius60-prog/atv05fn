# Carrinho de Compras (atv05fn)

Esse é o meu projeto da atividade 05. É um carrinho de compras simples em React com `useState`, estilizado com Tailwind. Nele eu pratiquei a re-renderização, a imutabilidade do estado e como reagir a cliques e submissões.

## Como rodar

```bash
npm install
npm run dev
```

Pra rodar os testes: `npm test`

## O que eu fiz

**Parte 1:** fiz um contador simples (`Contador.jsx`) com `useState`, com botões de +1, −1 e zerar. Serviu pra eu entender que toda vez que chamo a função atualizadora, o React renderiza o componente de novo com o valor novo.

**Parte 2:** fiz uma lista de produtos e um carrinho com o estado gerenciado no `App`.
- Pra adicionar, uso o spread operator: `[...atual, { ...produto, quantidade: 1 }]`. Se o produto já está no carrinho, uso `map` pra criar um objeto novo com a quantidade +1.
- Pra remover, uso `filter`, que também devolve um array novo.
- O total é calculado com `reduce` somando preço × quantidade (guardei os preços em centavos pra não ter erro de arredondamento com decimais).
- O feedback visual é o botão que fica verde e mostra "Adicionado ✓" por um tempinho depois do clique.

**Parte 3:** fiz um formulário de checkout com validação. Se o campo de nome estiver vazio, o input ganha borda vermelha (`border-red-600`) e aparece uma mensagem de erro embaixo. Também avisa se tentar finalizar com o carrinho vazio. Se estiver tudo certo, mostra uma mensagem de sucesso e esvazia o carrinho.

## Parte 4 – Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`)?**

O React decide se precisa renderizar de novo comparando o valor antigo do estado com o novo, e pra arrays e objetos ele compara só a referência (o endereço na memória), não o conteúdo. Se eu faço `carrinho.push(item)`, eu altero o mesmo array que já existia, então a referência continua igual. Aí quando chamo `setCarrinho(carrinho)`, o React acha que nada mudou e não atualiza a tela. O dado até muda por dentro, mas a interface fica desatualizada, o que causa uns bugs bem estranhos. Além disso, mutar o estado estraga a previsibilidade do código, porque o estado antigo some e fica mais difícil de achar erros.

**Qual a importância do spread operator (`[...carrinho, item]`)?**

O spread copia todos os itens do array antigo pra um array novo e já coloca o item novo no final. Como é um array novo, a referência é diferente, então o React percebe a mudança e renderiza de novo. Ao mesmo tempo o array antigo continua intacto. Ele também funciona com objetos (`{ ...item, quantidade: 2 }`), que usei pra aumentar a quantidade sem alterar o objeto original. Resumindo: nunca altero o estado direto, sempre crio uma cópia nova com a mudança e passo pra função atualizadora do `useState`.

## Arquivos

- `src/App.jsx`: estado do carrinho, funções de adicionar e remover, e o total
- `src/components/Contador.jsx`: Parte 1
- `src/components/ListaProdutos.jsx`: lista de produtos com o botão de feedback
- `src/components/Carrinho.jsx`: itens e total
- `src/components/Checkout.jsx`: formulário com validação (Parte 3)
- `src/App.test.jsx`: testes que eu fiz pra conferir tudo
