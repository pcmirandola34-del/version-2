# O que só o celular tem

Esta pasta guarda uma folha de estilo, o `celular.css`. Folha de estilo é o
arquivo que diz ao navegador como arrumar e desenhar cada bloco da página. A
página continua uma só: o HTML é o mesmo do computador, no mesmo endereço.

Na versão 1 esta folha redesenhava a página inteira para o celular e o tablet
([decisão, com a pesquisa](../decisoes/celular.md)). Na versão 2 o arranjo de cada
seção em tela estreita mora **junto da própria seção**, em `css/secoes.css`, e aqui
ficam três coisas que o celular tem e o computador não.

| Peça | Como é, até 640 px de largura |
| --- | --- |
| A etiqueta dos títulos | o nome da seção, acima do título, vira uma linha pequena com um traço na frente |
| Os planos | deslizam de lado, um por vez, abrindo no Core. Em cima, três botões mostram o nome e o preço de cada plano: os três se comparam sem deslizar. A lista tem a altura do plano que está na tela |
| O atalho | um botão "Agendar demonstração" flutua no pé da tela. Aparece depois do topo, some enquanto os planos estão na tela e some de vez quando a chamada final chega |

Nada disto vale com o celular deitado (tela de até 500 px de altura), no tablet, no
computador ou na impressão.

## O que o JavaScript cria

Os botões dos planos e o atalho não estão no HTML: são criados por
`interface/celular.js`, que lê três variáveis desta folha. Variável é um nome que
guarda um valor.

- `--desliza`, na lista dos planos, pede os botões.
- `--altura: da-vez`, na mesma lista, pede a altura do plano que está na tela. O
  JavaScript mede cada plano e responde na variável `--altura-da-vez`, que cada cartão
  usa como teto.
- `--atalho: sim`, no botão de voltar ao topo, pede o atalho.

Sem a variável nada é criado, e girar o celular ou alargar a janela desfaz tudo. Não há
texto novo: o que os botões dizem é copiado da própria página, e sai em inglês na página
em inglês. Sem JavaScript os planos deslizam do mesmo jeito, com a altura do maior.

## Como ver

- `node scripts/celular/prancha.cjs` fotografa a página tela por tela, em 390 por 844,
  e junta as telas em pranchas. Para o tablet em pé: `--largura 768 --altura 1024`.
- `node scripts/celular/fileira.cjs` fotografa os três planos, um por um, e acusa
  cartão com o pé cortado ou vazio.
- `node scripts/celular/medir.cjs`, `regras.cjs` e `animacoes.cjs`: o começo de cada
  arquivo diz para que serve.
- À mão: estreitar a janela do navegador até 640 px ou menos.

Tudo isso é o Chrome do computador com a tela no tamanho pedido, e não um celular de
verdade: mostra o arranjo, e não o toque nem as barras do navegador do celular.

## Regras para mexer

- **Arranjo de seção no celular vai em `css/secoes.css`,** junto da seção. Aqui, só o que
  não existe no computador.
- **Cor só por variável** do `tema/tema.css`. A exceção é o bloco do alto contraste do
  Windows, no fim da folha, que usa os nomes das cores do próprio sistema.
- **Nada some,** e todo alvo de toque tem 44 px ou mais.
- **O que cresce com a tela usa a `--cel`,** na forma `calc(a + var(--cel) * b)`: `a` é
  o valor em 360 px de largura e `a + b`, o de 640 px.
- **Cartão de lista que desliza já chega aceso:** o que está para fora da tela, à direita,
  não pode esperar a entrada ao rolar.
- **Sem regra dentro de regra, sem endereço fora de `assets/`, e a condição de tela dentro
  do arquivo:** o gerador do pacote junta as folhas num arquivo só.
- **Depois de mexer:** as conferências do [CLAUDE.md](../CLAUDE.md) para quem mexe no
  layout, `node scripts/celular/fileira.cjs` e `node scripts/site-novo/gerar.cjs`.
