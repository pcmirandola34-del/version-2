# Homio Stay: resumo do dia 29/12/2026

Escrito em 29/12/2026, no fim da construção da versão 2. Os resultados das conferências
estão no `ENTREGA.md`, seção 8.

## Visão geral

A primeira versão da landing voltou com três pedidos: usar sempre a marca da Homio, e
nada do desenho do Aura; buscar outra estrutura, porque a página estava igual à da Homio
Stones; e, se quiser, usar 3D que lembre hospedagem, com moderação. Neste dia a página foi
refeita inteira em volta de uma ideia, **"Um dia na hospedagem"**: a maquete em 3D de uma
pequena pousada, em que cada ferramenta do sistema faz alguma coisa acontecer.

- **Pasta do projeto:** `C:\Users\paulo\version-2`, fora do OneDrive.
- **Repositório:** <https://github.com/pcmirandola34-del/version-2>, público. O trabalho
  deste dia ainda não foi enviado para lá.
- **O conteúdo não mudou:** os mesmos textos, preços e depoimentos, em outra ordem e
  outra forma. Uma ferramenta compara as duas versões, texto por texto.
- **O que não foi feito, de propósito:** nada foi enviado ao GitHub, à Vercel nem ao
  repositório do site da Homio. A versão 1 não foi tocada.
- **O projeto, com fotos, para apresentar:** `projetos/versao-2/projeto.md`.

## Linha do tempo do dia

As horas são de Brasília, aproximadas. Mais recente primeiro.

| Hora | Pedido ou passo | O que foi entregue |
| --- | --- | --- |
| ~16h25 em diante | Fechar o dia | Todas as conferências repetidas na página final, as fotos finais nas quatro larguras e nos dois idiomas, e os documentos |
| ~15h55 a 16h20 | O pacote do site | Montado e provado numa cópia temporária do site da Homio: 144 conferências certas |
| ~15h30 a 16h10 | Provar as ferramentas e ver no motor do Safari | 34 defeitos plantados, todos acusados. O WebKit mostrou um defeito de verdade na maquete, corrigido |
| ~14h35 a 15h30 | Conferir a página nova | As ferramentas aprenderam a estrutura nova. Chrome, Firefox, 83 larguras, situações de uso |
| ~14h10 a 14h35 | Montar a página | As onze seções, o rodapé do site da Homio, o inglês e o pacote |
| ~14h03 | O plano foi aprovado | O modelo da pousada, a luz e as cinco cenas de "Um dia" |
| ~13h55 | O retorno da versão 1 e o pedido da segunda versão | O levantamento da versão 1, da Homio Stones, do site da Homio e do Aura, três perguntas e o plano |
| ~13h40 | "instala o Node e roda as conferências" | Node, dependências e navegadores de teste instalados, e a versão 1 conferida |
| ~13h35 | "clona este repo" | O repositório nesta pasta |

## O que foi construído

| Seção | O que tem | 3D e movimento |
| --- | --- | --- |
| Topo | O título, dois botões e a pousada ao entardecer | Maquete ao vivo: as janelas acendem, e ela gira de leve com o mouse |
| O problema | As cinco situações em letra grande e um interruptor, "No improviso" e "Com a Homio Stay" | Duas fotos da maquete, apagada e acesa. Ligar revela as soluções |
| Um dia na hospedagem | Cinco passos, da reserva ao fechamento do mês, com a tela do sistema ao lado | Maquete ao vivo e fixa: reservas chegando, o chalé com a porta aberta, as unidades por estado de limpeza, a diária sobre cada uma e as unidades como barras do mês |
| Reservas diretas | A conta da comissão ocupa a seção, com o controle da diária | Barras com mola |
| Proprietário | A extranet num celular, ao lado do depoimento do investidor | Celular em CSS |
| Ferramentas | Um quadro de chaves de recepção: doze chaves, doze ferramentas | Tocar numa chave abre a ficha dela |
| Depoimentos | Um grande e um menor, em página aberta | Só a entrada |
| Para quem | Três perfis: uma unidade, várias, uma rede | Três fotos da maquete, que cresce |
| Planos | Os três planos e uma faixa com 48 horas, migração, suporte e sem fidelidade | Sem 3D: preço é para ler |
| Dúvidas | Título fixo à esquerda, oito perguntas à direita | Abrem com mola |
| Chamada final | Os botões sobre a pousada à noite | Maquete ao vivo |

O rodapé virou a réplica do rodapé do site da Homio. Ele só existe na página avulsa: o
pacote usa o do site.

## Regras e decisões novas

| Regra ou decisão | Por quê |
| --- | --- |
| A marca é sempre a da Homio: só a Montserrat e só as cores dela | Retorno da versão 1 (`decisoes/marca-so-da-homio.md`) |
| A estrutura não repete a da Homio Stones | Retorno da versão 1 (`decisoes/estrutura-da-versao-2.md`) |
| 3D de verdade, com biblioteca, e ao vivo só em três lugares | É a exceção à regra de não usar biblioteca. O teto do arquivo é 200 KB compactados (`decisoes/maquete-em-3d.md`) |
| Sem o 3D a página continua completa | Cada cena tem uma imagem com a mesma câmera, que fica quando o aparelho não acompanha |
| O conteúdo da versão 1 é conferido texto por texto | O pedido foi mudar a forma, e não o conteúdo |

## Arquivos novos

| Arquivo ou pasta | O que é |
| --- | --- |
| `css/secoes.css` | o arranjo das seções novas |
| `cabecalho-homio/rodape.css` | a réplica do rodapé do site da Homio |
| `interface/maquete.js` | liga a maquete, muda a cena com a rolagem e a troca pela imagem quando precisa |
| `interface/interruptor.js` e `interface/chaves.js` | o interruptor do problema e o quadro de chaves |
| `scripts/tresd/` | o modelo da pousada e as ferramentas que geram, fotografam e provam a maquete |
| `assets/tresd/` | o arquivo 3D e as fotos da maquete, gerados |
| `scripts/conferir/textos-da-versao-1.cjs` | compara os textos das duas versões |
| `scripts/fotos-das-partes.cjs` | fotografa cada parte da página com o movimento ligado |
| `projetos/versao-2/` | o projeto, com fotos |
| `resumos/conferencias-da-versao-1.md` | o que foi conferido na versão 1, que saiu do `ENTREGA.md` |

Saíram o carrossel (`interface/vitrine.js`) e os arquivos da letra Cormorant.

## Problemas encontrados e como foram resolvidos

| Problema | Causa | Como ficou |
| --- | --- | --- |
| Num aparelho muito lento, a maquete não dava lugar à imagem | O freio jogava fora os quadros mais demorados, que eram justamente os que contavam | O freio conta todos e decide em 1,5 s. Entrou uma prova desse caso |
| Sem JavaScript, o interruptor aparecia e não fazia nada | Ele depende de JavaScript | Some, e a seção vem acesa, com as soluções à vista |
| Dentro do site da Homio, alguns botões mudavam de letra e de cor | Herdavam a base do site | O estilo da landing fixa as duas |
| Tocar no interruptor bem na hora em que ele se acendia sozinho apagava tudo | O toque valia como desligar | Até meio segundo depois, o toque não apaga |
| O arquivo 3D levava só o aviso curto da licença do three.js | A licença pede o texto inteiro junto do arquivo | O texto foi para o começo do arquivo |
| O fim de uma ferramenta foi apagado numa edição | Ela usa o fim de linha do Windows, e a busca falhou | Recuperada do git e comparada. O aviso está no `CLAUDE.md`: trocar texto com a ferramenta de edição ou com Node |
| A rolagem no celular simulado passou do limite numa medida | O computador tem dois núcleos e estava em uso | Com ele livre, passou por pouco; com ele ocupado, estoura. Medidas intercaladas, a versão 2 rola como a 1. Falta ver num celular modesto (TAREFAS 0.6) |
| Várias conferências acusaram o que não era defeito | Mediam cedo demais, ou com o mouse parado em cima | Acertadas as ferramentas, e provadas de novo com defeitos plantados |

## Como testar

Abrir o `index.html` pelo Live Server do VS Code e ver:

- **Topo:** mexer o mouse sobre a pousada.
- **O problema:** ligar e desligar o interruptor.
- **Um dia:** rolar devagar pelos cinco passos.
- **Reservas diretas:** arrastar o controle da diária.
- **Ferramentas:** tocar em algumas chaves.
- **Idioma:** clicar em "EN" no menu, e em "PT" para voltar.
- **Celular:** abrir com a janela estreita, ou num aparelho, quando houver endereço.

As ferramentas estão no `ENTREGA.md`, seção 4.

## Pendências

Numeradas como no `TAREFAS.md`. As que destravam o resto:

- 1.23 Ver a versão 2, comparar com a 1 e dizer o que muda.
- 1.25 Dizer onde publicar a versão 2.
- 0.2 e 0.3 Ver num Safari, num iPhone e num Android de verdade.
- 1.1 A fonte da frase dos 70%, ou a troca dela.
- 1.2, 1.3, 1.12 e 1.24 Aprovar os rótulos de exemplo, o inglês, os textos escritos para
  a página e os quatro rótulos invisíveis novos.
- 1.7 A barra "AURA powered by Homio" na tela real do financeiro.
- 1.9 Liberar o ramo `pagina-homio-stay`.

## Para retomar (nota para o Claude)

- Comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`.
- **Nada vai para o GitHub, a Vercel ou o `Homio-CRM/sitenovo`** sem o dono do projeto
  pedir. As mudanças deste dia estão só na pasta, sem commit.
- Mudou a maquete: `gerar.cjs` e `imagens.cjs`, os dois. Imagem e cena ao vivo têm de ter
  a mesma câmera.
- Muitos arquivos usam o fim de linha do Windows. Script que procura texto com quebra de
  linha tem de tratar isso.
- Pacote montado se abre em `/stay`, e não em `/stay/index.html`.
- Medida de tempo só com o computador livre.

## Glossário

| Termo | O que é |
| --- | --- |
| Ao vivo | A maquete desenhada na hora pela placa de vídeo, e não uma imagem dela |
| Cena | Uma posição de câmera com a luz e o que acontece na maquete |
| Compactado | O tamanho com que o arquivo viaja pela internet, menor que o do disco |
| Defeito plantado | Um erro posto de propósito numa cópia da página, para ver se a ferramenta acusa |
| Extranet do proprietário | A área em que o dono do imóvel acompanha ocupação, receita e repasses |
| Freio | A regra que para a maquete, ou põe a imagem no lugar dela |
| Maquete | O modelo em 3D da pousada |
| Motor | A parte do navegador que desenha a página. O do Safari é o WebKit |
| Pacote | A pasta `site-novo/`: a landing convertida para o site da Homio, com instalador |
| Quadros por segundo | Quantas imagens a tela mostra por segundo. 60 é o ideal; abaixo de 30 o movimento engasga |
| Ramo | Uma linha de trabalho separada dentro de um repositório, que não mexe na versão que está no ar |
| three.js | A biblioteca que desenha 3D no navegador |
