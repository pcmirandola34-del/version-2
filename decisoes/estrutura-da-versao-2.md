# A versão 2 da página: "Um dia na hospedagem" (29/12/2026)

**De onde veio o pedido.** Um retorno sobre a versão 1 (homiostay.vercel.app), trazido
pelo dono do projeto numa captura de conversa, pediu três coisas:

1. usar sempre a marca da Homio, e não o desenho do Aura
   ([decisão](marca-so-da-homio.md));
2. **"busca outra estrutura"**: a da versão 1 estava igual à da Homio Stones, seção por
   seção;
3. poder usar 3D que lembre hospedagem, "com moderação" e dentro do tema
   ([decisão](maquete-em-3d.md)).

O dono do projeto acrescentou: a página apresenta o Aura for Stay como se já estivesse
dentro do site da Homio, com o mesmo cabeçalho e a mesma interface, e **o conteúdo não
muda por enquanto**. Entre os caminhos oferecidos, escolheu o que melhor mostrasse para
que o sistema serve, com modelo 3D de verdade e a página inteira de uma vez.

O retorno não é final. Este repositório guarda a versão 2 para ser comparada com a
versão 1, que continua publicada e não foi tocada.

## A ideia

O sistema serve para tocar a operação de uma hospedagem, da reserva ao fechamento do
mês. A página mostra isso numa **maquete 3D de uma pequena pousada**. A cada
ferramenta, algo acontece nela: chega uma reserva, uma porta abre, uma unidade fica
limpa, a diária muda, o mês fecha.

## A ordem

| # | Âncora | O que tem | De onde veio, na versão 1 |
| --- | --- | --- | --- |
| 1 | `#topo` | título no meio, dois botões e a maquete embaixo, no entardecer | topo |
| 2 | `#problema` | cinco situações em letra grande e um interruptor, que acende a pousada e as soluções | os pares da seção "O problema" |
| 3 | `#plataforma` | "Um dia": a maquete fica parada na tela enquanto cinco passos passam ao lado | as quatro frentes, o cartão do channel manager e o calendário do topo |
| 4 | `#reservas` | a conta da comissão na seção inteira e o site próprio | a conta e o cartão do site próprio |
| 5 | `#proprietario` | a extranet num celular e, ao lado, o depoimento do investidor | a extranet e o depoimento de Eduardo Marianelli |
| 6 | `#resultados` | quadro de chaves da recepção: doze chaves, doze ferramentas | o carrossel das doze fichas |
| 7 | `#depoimento` | dois depoimentos, um maior que o outro | os depoimentos de Fabrício Decuzzi e Julio Lira |
| 8 | `#para-quem` | três perfis, com a maquete crescendo de uma unidade a uma rede | os três perfis e os tipos de hospedagem |
| 9 | `#planos` | os três planos e uma faixa com migração, 48 horas, suporte e sem fidelidade | os planos e quatro dos seis cartões |
| 10 | `#duvidas` | o título parado à esquerda e as perguntas à direita | as oito dúvidas |
| 11 | `#agendar` | a chamada final sobre a maquete, à noite | a chamada final |

## Por que nesta ordem

- **Quem visita se reconhece antes de ouvir falar do produto.** O problema subiu para
  logo depois do topo.
- **O sistema resolve o dia na frente da pessoa.** Os cinco passos seguem a ordem em que
  as coisas acontecem numa hospedagem, e não a lista de módulos.
- **O preço vem por último, já com motivo.** Antes dele a pessoa viu o que perde em
  comissão, o que ganha de ferramenta e quem já usa.
- **Cada depoimento fica perto do que ele prova.** O do investidor, que fala da área do
  proprietário, foi para o lado dela.

## O que não mudou

- **Os textos.** `node scripts/conferir/textos-da-versao-1.cjs` compara as duas versões:
  nada se perdeu e nada foi inventado. Saíram três rótulos, os das setas do carrossel,
  porque o carrossel não existe mais.
- Preços, prazos, percentuais, perguntas e os três depoimentos, palavra por palavra.
- As âncoras que já existiam (`#plataforma`, `#reservas`, `#depoimento`, `#para-quem`,
  `#resultados`, `#planos`, `#duvidas`, `#agendar`). Entraram `#problema` e
  `#proprietario`.
- A página continua sem etapa de build, e o pacote do site continua saindo dela.

## Cuidados de quem mexer

- **O interruptor se acende sozinho uma vez**, pouco depois de aparecer, para quem não
  mexe nele também ver a resposta. Um toque até meio segundo depois disso não apaga:
  seria a pessoa tentando acender. Sem JavaScript tudo já vem aceso e o botão some.
- **O quadro de chaves abre uma ficha por vez.** Sem JavaScript, as doze ficam abertas,
  em cartões. Tab, Enter e Espaço funcionam.
- **Em "Um dia", quem diz o passo da vez é o `data-hora` da seção**, escrito pelo
  `interface/maquete.js` conforme a leitura desce. Isso funciona sem 3D nenhum.
- **No celular a maquete fica no alto da tela** e os passos passam embaixo. As chaves
  ficam três por linha.
