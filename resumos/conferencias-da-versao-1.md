# O que foi conferido na versão 1 (23 a 25/12/2026)

Esta era a seção 8 do ENTREGA.md até a versão 2 da página. Vale para a versão 1, a que
está em homiostay.vercel.app: seções, números e pendências são os dela. Fica aqui como
histórico. O que foi conferido na versão 2 está no [ENTREGA.md](../ENTREGA.md), seção 8.
As menções a "seção 6" e a TAREFAS são às versões daqueles documentos naquela data.

Tudo abaixo é de 23/12/2026, no Chrome 159, sem janela, menos as partes que
trazem 24/12/2026 ou 25/12/2026 no título. Os números de cada parte valem para
a página daquela rodada. Para a arte do celular que está na página hoje, vale só
a parte "A segunda rodada da arte do celular (25/12/2026)".

### Cada parte, olhando as fotos

- **Topo e mapa:** sete tamanhos de janela, de 360 por 740 a 1920 por 1080, com
  e sem movimento. Sem JavaScript em 1366 e 390 px: o mapa fica visível e parado.
  Recortes em 1200, 961, 521 e 320 px. A entrada parada em três instantes, o
  mouse nos cantos e a saída, o mapa subindo com a rolagem e as animações
  pausadas fora da tela. Os dois botões na primeira tela em 1366 por 768 e em
  390 por 844.
- **Plataforma:** fotos em seis larguras, de 360 a 1920 px. Medição em 13
  larguras, de 320 a 1366 px e no celular deitado: nada transborda e nenhum texto
  é cortado. Sem JavaScript e com "reduzir movimento", tudo visível.
- **Reservas diretas:** fotos em seis larguras. A conta em R$ 150, R$ 1.000 e
  R$ 2.000, pelo controle e pelo teclado, com os mesmos números; o alvo trocado
  no meio do caminho, sem recomeçar; a altura do cartão sem mudar. Sem
  JavaScript, alto contraste emulado e PDF de impressão.
- **Fichas:** os doze desenhos ampliados, em português e em inglês. Na página,
  em 1366, 1024, 390 e 360 px. As doze fichas pelas setas, uma a uma, em 1366 px.
  Contraste calculado: todo texto em 4,7 para 1 ou mais.
- **Depoimentos, para quem, planos, dúvidas e agendar:** fotos em seis larguras,
  com e sem movimento, e uma amostra olhada de cada seção. Sem transbordo. As
  dúvidas abrindo, fechando e invertendo. Alvos de toque de 48 px ou mais em
  360 px. A página 404 em 1366 e 390 px.

Em várias partes as fotos foram tiradas em todas as larguras e só uma amostra
foi aberta. As ferramentas abaixo cobrem as larguras todas por medida, e não por
olhar.

### As ferramentas, com a página inteira

Rodada feita antes da última arrumação dos arquivos (a folha de estilo ainda
estava dividida em partes). Os dois problemas que ela achou, as setas no papel e
as animações fora da tela, foram consertados depois: ver "A rodada final".

- **Conferência:** 50 de 50 itens na terceira rodada. As duas primeiras deram 6
  e 2 falhas, todas de medida com a máquina ocupada, acertadas no teste.
- **Varredura:** nove larguras, de 320 a 1920 px, nenhum achado. Nessa rodada
  ela ainda não tinha sido posta à prova com um defeito plantado; a ferramenta
  que faz essa prova (`scripts/conferir/plantados.cjs`) entrou depois.
- **Casos:** 14 casos, 24 medidas: 22 certas, uma nota (o peso) e um defeito, as
  setas do carrossel no papel.
- **83 larguras**, de 1920 a 280 px: nenhuma com transbordo ou texto cortado, e
  nenhum salto de tamanho de letra.
- **Peso:** 60 quadros por segundo nas nove seções e rolando, em 1440 px. Três
  animações rodando fora da tela.
- **Texto:** 1.848 palavras, nenhum travessão.

### O pacote do site

- O gerador roda e não aponta nenhum texto: pacote em dia com a página, com 29
  arquivos.
- Tipos: `tsc --noEmit`, com a configuração do site, sem erro.
- Montagem no servidor, nos dois idiomas: os elementos do português saem com os
  mesmos atributos, textos e espaços do `index.html`, e o inglês tem os mesmos
  elementos.
- Instalador, numa cópia parcial do site em pasta temporária: pôs a importação e
  a rota no `App.tsx` e a página no `scripts/rotas.js`; a segunda rodada não
  mudou nada.

### Links

Conferidos em 23/12/2026: os três endereços do checkout do Aura respondem 200;
<https://www.homio.com.br/agendar-demo> responde 200;
<https://wa.me/5527997274747> redireciona (302), que é o normal.

### O botão de idioma e a página em inglês

Conferido em 23/12/2026, no Chrome sem janela:

- **O botão:** `node scripts/idioma/provar.cjs`, 27 de 27. Os dois botões (barra e
  menu do celular) levam à página em inglês daqui e voltam; quem troca no meio
  de #plataforma, #reservas, #planos e #duvidas continua na mesma seção e no
  mesmo ponto; recarregar depois volta ao topo; funciona sem JavaScript e com a
  página aberta do disco; nenhum erro de JavaScript e nenhum arquivo sem carregar.
- **O layout em inglês:** 83 larguras, de 1920 a 280 px, sem transbordo nem texto
  cortado; varredura em nove larguras com 0 achados (contraste, toque, foco).
- **O texto:** 533 trechos trocados, nenhum sem inglês. Na página em inglês só
  sobram em português os nomes próprios dos exemplos e dos depoimentos.
- **A conferência acusa a volta do defeito:** com o botão apontado de novo para o
  site da Homio numa cópia, `conferir.cjs` falha no item "Botão de idioma"
  (defeitos `l` e `m` do `plantados.cjs`).
- **No Firefox:** o botão troca o idioma e volta, nos dois tamanhos de tela (ver
  "No Firefox", abaixo).
- **Não conferido:** Safari e celular de verdade, como o resto da página.

### A rodada final

Feita no fim de 23/12/2026, depois de a página virar um arquivo só, da limpeza do
CSS e do conserto do botão de idioma. Chrome sem janela, uma ferramenta por vez.

- **Conferência:** 52 de 52 itens. São os 50 de antes e mais dois, "Botão de
  idioma" e "Página em inglês".
- **Varredura:** nove larguras, de 320 a 1920 px, 0 achados. O Tab passa por 26
  elementos até 900 px e por 33 de 1024 px em diante.
- **Casos:** 15 casos, 25 medidas. 22 certas e duas notas: a imagem do link, que
  espera a página ter endereço, e o peso (24 arquivos, 451 KB pela rede, página
  pronta em 1,2 s no servidor local). Uma acusação, a rolagem no celular lento,
  **não vale**: havia um jogo aberto no computador (ver abaixo).
- **Impressão:** as setas do carrossel não saem mais no papel. 13 folhas, todas
  com tinta.
- **83 larguras**, de 1920 a 280 px: nenhuma com transbordo ou texto cortado, e
  nenhum salto de tamanho de letra.
- **Peso:** 60 quadros por segundo com a página parada em cada uma das nove
  seções. Nenhuma animação rodando fora da tela (eram três): o descanso passou a
  valer pelo menor bloco que contém a animação.
- **Texto:** nenhum travessão; o nome antigo só nas notas e nos depoimentos.
- **Botão de idioma:** 27 de 27 (ver acima).
- **Desenhos, página em inglês e pacote:** os três em dia com o `index.html`.

As ferramentas postas à prova (`node scripts/conferir/plantados.cjs`): quinze
defeitos plantados, um por vez, em cópias da página. Todos foram acusados, um
deles só depois de um conserto na varredura (a sombra do botão roxo contava como
marca de foco). Na cópia sem defeito, as ferramentas passam.

Medidas que rodaram mais cedo no mesmo dia, com a máquina livre, e não foram
repetidas no fim:

- **Modos de celular do Chrome** (`aparelhos.cjs`): 16 de 16, com a menor letra
  em 12 px.
- **Sonda de movimento** (`sonda3.cjs`): na entrada do topo nenhuma parte some;
  os números terminam em "+40" e "48 h"; voltar pelo navegador mantém a rolagem,
  e recarregar volta a zero; a rolagem no celular lento custou 26,5 ms por quadro
  em média, e em 1440 px, 17,3 ms.

**O que não valeu na rodada final.** Um jogo estava aberto no computador, usando
mais da metade do processador. As duas medidas de tempo saíram ruins: de 46 a
65 ms por quadro rolando no celular lento, e 39 quadros por segundo rolando em
1440 px. A versão de antes da última mudança (o descanso das animações), medida
na mesma hora, deu o mesmo: de 37 a 45 ms e 41 quadros. Ou seja, a mudança não
explica a queda. A medida limpa veio à noite, com o jogo fechado: está em "A
rodada da noite", logo abaixo.

A limpeza do CSS: `css/style.css` foi de 161 KB para 151 KB (118 regras a
menos) e `tema/tema.css` perdeu 28 variáveis sem uso. Comparada ponto a ponto
com a página de antes, em 16 situações (seis larguras, sem JavaScript, alto
contraste, celular deitado e impressão), a limpeza não mudou nenhum ponto. Só
mudou o que foi consertado de propósito: as reservas do Booking no mapa do topo,
que ganharam um verde mais claro (contraste de 7,3 para 1), e as setas no papel.

O pacote, com a página final, numa cópia descartável do site na pasta temporária:

- instalado por cima da versão anterior; `npm run tipos` sem erro;
- `npm run build`: 48 páginas prontas, 42 no mapa do site, com `/stay` e
  `/en/stay`;
- `npm run acessibilidade`: 48 páginas, nenhuma violação;
- `node scripts/site-novo/provar.cjs`: 143 conferências certas, nenhuma a rever.
  Os 1.266 elementos da landing têm, dentro do site, a mesma medida e o mesmo
  estilo da página avulsa, em cinco larguras;
- um defeito do pacote foi achado e consertado: no site, o controle da diária
  ganhava dois contornos de foco;
- nada foi enviado, nenhum ramo foi criado, e o registro de arquivos instalados
  voltou ao estado vazio. O detalhe está no [LEIA-ME do pacote](../site-novo/LEIA-ME.md).

### A rodada da noite, depois da tela em inglês e dos consertos do Firefox

Feita na noite de 23/12/2026, com o jogo já fechado. Chrome sem janela, uma
ferramenta por vez, e o Firefox no fim.

- **Desenhos, página em inglês e pacote:** em dia. O pacote passou de 29 para 31
  arquivos: os dois novos são a tela do financeiro em inglês.
- **Conferência:** 52 de 52.
- **Varredura:** nove larguras, 0 achados, em português e em inglês.
- **83 larguras:** nenhum transbordo e nenhum salto de letra, nos dois idiomas.
- **Casos:** 25 medidas, 22 certas, as mesmas duas notas (a imagem do link e o
  peso: 24 arquivos, 451 KB, página pronta em meio segundo) e uma acusação, a
  rolagem no celular lento, explicada abaixo.
- **Botão de idioma:** 27 de 27. **Firefox:** 70 de 70.
- **A tela em inglês:** fotografada na página em inglês em 1366 e em 390 px. A
  barra diz "Finance" e "System screen, translated", e nada dentro da imagem
  está em português. No celular o recorte que esconde o menu da tela continua
  valendo.
- **O pacote**, instalado por cima na cópia descartável do site: `npm run tipos`
  sem erro; `npm run build` com 48 páginas e 42 no mapa do site;
  `npm run acessibilidade` sem violação; `node scripts/site-novo/provar.cjs` com
  143 conferências certas e nenhuma a rever. A `/stay` montada pede a tela em
  português e a `/en/stay`, a tela em inglês. Nada foi enviado, nenhum ramo foi
  criado, e o registro de instalação voltou a ficar vazio.

**As medidas de tempo, agora com o computador livre** (fecha a dúvida da rodada
final):

- **Rolando em 1440 px:** 60 quadros por segundo (com o jogo aberto tinham sido
  39). Parada, 60 em todas as nove seções, e nenhuma animação fora da tela.
- **Rolando no celular lento** (390 px, processador quatro vezes mais lento):
  a versão de antes da mudança do descanso e a de agora, medidas três vezes cada,
  alternadas, deram o mesmo: de 27 a 30 ms por quadro em média, com 16 a 28
  quadros acima de 50 ms na antiga e 19 a 22 na atual, em cerca de 200. A página
  não ficou mais pesada.
- **O que sobra:** essa medida fica na beira do critério do `casos.cjs`, que
  acusa quando mais de 10% dos quadros passam de 50 ms. À tarde ela passava (14 a
  17 quadros longos em 220 a 237); à noite, com o Firefox do dono do projeto
  aberto e o OneDrive sincronizando, as duas versões ficaram em volta do limite.
  Não é defeito novo, mas a rolagem no celular lento tem pouca folga
  (TAREFAS 0.6).

### A rodada de 24/12/2026, depois da seção do problema refeita

Feita na manhã de 24/12/2026, depois de a seção "O problema" passar a mostrar um
problema e uma solução por vez
([decisão](../decisoes/problema-e-solucao.md)). Chrome sem janela, e o Firefox sem
janela. As ferramentas rodaram com o Node portátil da pasta temporária, porque o
Node continua sem instalar (TAREFAS 1.11).

- **A seção, olhando as fotos:** em 1920, 1366, 1024, 768, 390, 320 e 300 px, no
  celular deitado (844 por 390) e em inglês em 1366 px. No computador a situação
  fica à esquerda, o número no meio e a solução à direita; do tablet para baixo o
  número vai para a esquerda e a solução fica embaixo da situação.
- **Desenhos, página em inglês e pacote:** em dia. A página em inglês tem 556
  textos. O pacote continua com 31 arquivos, e três mudaram.
- **Texto:** 1.959 palavras na página, 386 na seção. Nenhum travessão; o nome
  antigo só nas notas e nos depoimentos.
- **Conferência:** 52 de 52, com a página final. O item "Problema e depoimentos"
  agora exige os cinco pares completos e à vista, a situação ao lado da solução
  no computador e em cima dela no celular, o fecho, os três depoimentos e a nota.
- **Varredura:** nove larguras, 0 achados, em português (com a página final) e
  em inglês.
- **83 larguras:** nenhum transbordo e nenhum salto de letra, nos dois idiomas,
  **depois de um conserto**. A primeira rodada acusou transbordo em 300 e em
  280 px: a legenda "No improviso / Com a Homio Stay" não cabia numa linha. Em
  telas de até 380 px ela passou a quebrar em duas.
- **Casos:** 25 medidas de 15 casos, nenhum defeito e as duas notas de sempre (a
  imagem do link e o peso: 24 arquivos, 458 KB, página pronta em 0,6 s). A
  rolagem no celular lento passou nas duas vezes em que rodou: 29 ms por quadro
  em média, com 18 quadros acima de 50 ms em 208, e depois 28 ms, com 13 em 217.
  A impressão saiu em 14 folhas, todas com tinta. Na véspera eram 13; a causa
  provável é a seção do problema, que ganhou conteúdo, mas isso não foi medido.
- **Peso:** 60 quadros por segundo em 1440 px, parada em cada uma das nove
  seções e rolando. Nenhuma animação rodando fora da tela.
- **Firefox:** 70 de 70.
- **O pacote**, instalado por cima na cópia descartável do site: tipos sem erro,
  48 páginas montadas e 42 no mapa do site, acessibilidade sem violação, e
  `node scripts/site-novo/provar.cjs` com 143 conferências certas e nenhuma a
  rever. O detalhe, e o que mudou na forma de rodar, está no
  [LEIA-ME do pacote](../site-novo/LEIA-ME.md). Nada foi enviado, nenhum ramo foi
  criado, e o registro de instalação voltou a ficar vazio.

**As ferramentas postas à prova.** O `plantados.cjs` ganhou o décimo sexto
defeito, o `n`: um problema sem a solução dele.

- A primeira rodada inteira deu 24 provas, 23 como deviam. A que não deu foi a
  do defeito novo: na primeira versão ele escondia o cartão da solução pelo CSS,
  e a prova roda a conferência no modo de leitura, que não abre a página para
  olhar.
- O conserto foi nas duas pontas. O item "Estrutura", que faz parte do modo de
  leitura, passou a exigir os cinco pares completos no HTML (a situação, o nome
  da ferramenta e a frase). E o defeito passou a tirar a frase da solução do
  terceiro par.
- Repetida a rodada inteira, com o código final: 24 provas, todas como deviam.
  Os dezesseis defeitos foram acusados, e na cópia sem defeito as ferramentas
  passam.
- O cartão escondido pelo CSS foi provado à parte, com a conferência completa
  numa cópia: o item "Problema e depoimentos" falhou no computador e no celular,
  com "4 de 5 pares completos", e os outros 50 itens passaram. Essa prova rodou
  duas vezes. Na primeira falhou também o carrossel das ferramentas, que é
  medida de tempo ("4 de 5 fichas à vista montadas"); repetida sozinha, o
  carrossel passou, e na página de verdade ele passou nas duas rodadas do dia.

**Tudo com o código final.** O último conserto do dia no CSS foi o da legenda.
Conferência, varredura, 83 larguras, casos, peso e Firefox rodaram, ou foram
repetidos, depois dele. Os números acima são os da última vez de cada um.

**Não rodado neste dia:** `scripts/idioma/provar.cjs` (o cabeçalho, o botão de
idioma e o `interface/chegada.js` não mudaram), `aparelhos.cjs` e
`provar-instalador.cjs`.

**À tarde, duas frases saíram,** a pedido do dono do projeto: a linha do preço no
topo e a nota do nome anterior abaixo dos depoimentos. Depois disso: conferência
52 de 52, varredura sem achado, 83 larguras sem transbordo e sem salto de letra,
casos sem defeito, e página em inglês e pacote em dia. Não foram repetidos:
Firefox, peso, a rodada inteira dos defeitos plantados e a prova do pacote na
cópia do site.

### A rodada das cenas e da conta em R$ 1.000 (24/12/2026)

Feita no fim da tarde, depois das cenas dos seis cartões, do título "Gerir no
improviso cansa." e da conta que começa em R$ 1.000. Chrome sem janela.

- **Conferência:** 50 de 50. Eram 52: saíram os dois itens dos números que contavam.
- **Varredura:** nove larguras. Achou o "R$ 1.000" 4 px maior que a coluna em 900 px;
  corrigido, e as cinco larguras de 860 px em diante foram repetidas, sem achado.
- **83 larguras:** nenhum transbordo nem texto cortado.
- **Casos:** 23 medidas, nenhum defeito e as mesmas duas notas.
- **Botão de idioma:** 27 de 27. **Firefox:** 78 de 78, antes dos dois últimos
  retoques (a coluna de 900 px e as cenas paradas com "reduzir movimento").
- **Peso:** de 58 a 60 quadros por segundo com a página parada em cada seção, e 54
  rolando. Na Plataforma a ferramenta conta 42 animações fora da tela: é o calendário
  do topo, ainda dentro da folga de 50 px. Um pouco mais abaixo ele para.
- **Pacote, numa cópia descartável do site:** tipos, build e 48 páginas prontas. A prova
  inteira só acusou o caso `igual`, por comparar peças em movimento em instantes
  diferentes. O teste foi ajustado e esse caso, repetido: 49 certas, nenhuma a rever.
  O `npm run build` falhou neste Node portátil, sem mensagem; os três passos dele
  rodaram um a um. Nada foi enviado ao site, e o `instalados.json` voltou ao estado vazio.
- **Não rodados:** `aparelhos.cjs`, `plantados.cjs`, `provar-instalador.cjs` e, no site,
  `npm run acessibilidade`.

### A primeira rodada da arte do celular e do tablet (25/12/2026)

Feita no fim da tarde, com a primeira arte, que o dono do projeto rejeitou em seguida.
**Os números desta parte são dela.** A arte do celular foi refeita à noite, e as
ferramentas de conferência mudaram junto: para a página de hoje vale a parte seguinte. A
arte do tablet é a mesma daqui. Chrome sem janela, a não ser onde a linha diz outro
navegador. O detalhe, com a régua de avaliação respondida pergunta por pergunta, está em
[decisoes/celular.md](../decisoes/celular.md), "Como foi conferido".

- **Conferência:** 50 de 50. No celular, os seis cartões das Reservas diretas cabem
  inteiros na tela ao deslizar a fileira, e a ponta do segundo fica à vista.
- **Varredura:** nove larguras, de 320 a 1920 px, sem achado.
- **83 larguras:** nenhum transbordo nem texto cortado, e nenhum salto de letra. A frente
  da Plataforma passa de 3 para 2 colunas em 960 px e de 2 para 1 em 640 px.
- **Firefox:** 78 de 78, nos dois idiomas.
- **Casos:** 23 medidas, com as mesmas duas notas. O caso da rolagem num celular lento
  acusou defeito rodando junto com outras duas provas (29 quadros lentos em 168).
  Repetido sozinho, passou (16 em 213). O código não foi mexido por isso (TAREFAS 0.6).
- **Peso:** de 59 a 60 quadros por segundo com a página parada em cada seção, na largura
  de celular e com o processador quatro vezes mais lento. Na Plataforma a ferramenta
  conta 43 animações fora da tela: é o calendário do topo, dentro da folga de 50 px.
- **Defeitos plantados:** 25 provas, todas como deviam, com a prova nova `o` (a fileira
  sem poder deslizar).
- **Chrome como iPhone 12 Pro,** pela ferramenta dos navegadores: 48 de 48, de 50 a 60
  quadros por segundo em cada momento.
- **WebKit de teste, como iPhone 12 Pro e como iPad Mini,** de tela em tela: 8 de 8 em
  cada um, depois de a ferramenta aprender a deslizar a fileira antes de contar as
  entradas da página. A prova dela, `scripts/navegadores/plantado.cjs`, foi repetida: as
  duas ferramentas acusaram a rolagem que recua.
- **O foco do teclado no controle da diária,** achado e consertado no fim da rodada.
  Voltando com Shift+Tab, o controle recebia o foco inteiro atrás do cabeçalho fixo: a
  regra do `css/style.css` que segura abaixo do cabeçalho quem recebe o foco valia para
  link, botão e pergunta, e ele tinha ficado de fora. Medido no Chrome em 1366, 768 e
  390 px, antes e depois: parava de 0 a 44 px do alto da tela, e passou a parar a 100 px.
  A medida foi feita por um comando avulso: nenhuma ferramenta da pasta confere isso
  ainda (TAREFAS 2.7).
- **Depois desse conserto,** repetidos: página em inglês em dia, conferência com 50 de
  50, pacote refeito (31 arquivos, mudou o `estilo.css`), os casos de teclado
  (`menu-teclado`, `duvida-teclado` e `conta-teclado`), sem defeito, e o Firefox, com 78
  de 78. A varredura, as 83 larguras, o peso, os defeitos plantados e a medição como
  celular são de antes dele: a mudança só diz onde a rolagem para quando o controle
  recebe o foco.
- **Não rodados:** a prova do pacote na cópia do site (`site-novo/provar.cjs`),
  `aparelhos.cjs`, `provar-instalador.cjs`, o botão de idioma (`idioma/provar.cjs`: o
  cabeçalho e o botão não foram mexidos) e, no site, `npm run acessibilidade`.

### A segunda rodada da arte do celular (25/12/2026)

Feita à noite, com a arte do celular refeita (até 640 px de largura). O que mudou na
página desde a primeira rodada: o bloco do celular do `celular/celular.css`; o arquivo
novo `interface/celular.js`, com a linha do `index.html` que o carrega; a regra do
`interface/interface.css` que esconde as abas, os pontos e o atalho fora do celular; e um
bloco a mais na lista do `interface/descanso.js` (`.dif__sinal`), para o desenho de cada
cartão das Reservas diretas parar quando ele mesmo sai da tela. Nenhum texto mudou. O
porquê está em [decisoes/celular.md](../decisoes/celular.md).

O que mudou nas ferramentas, para elas enxergarem a arte nova: a conferência geral
percorre as quatro listas que deslizam, cartão por cartão, e olha o pé de cada cartão; a
sonda das larguras não acusa o cartão que espera o gesto; o Firefox ganhou o passo 6, só
do celular; a ferramenta dos navegadores conta "à vista" pela área; e os defeitos
plantados passaram de 25 para 29 provas, com quatro defeitos das listas (`o`, que mudou,
e `o2`, `o3` e `o4`, novos). Entraram quatro ferramentas em `scripts/celular/`:
`fileira.cjs`, `medir.cjs`, `regras.cjs` e `animacoes.cjs` (seção 4).

**Durante o desenho,** a arte foi olhada em foto e medida, com as ferramentas de
`scripts/celular/`. Isto não é a rodada de conferência: é o que se viu enquanto a arte
era feita, em versões que ainda mudaram depois.

- **Pranchas da página inteira** (`prancha.cjs`), em 390 por 844: 13 telas, contra 21 da
  primeira arte. A página tinha 9.377 px de altura na primeira foto e perto disso nas
  seguintes, contra cerca de 15.000 px. Em 360 por 780: 15 telas.
- **As quatro listas que deslizam, cartão por cartão** (`fileira.cjs`), em 390 px: quatro
  frentes, cinco situações, três depoimentos e três planos, com a aba ou o ponto do
  próprio cartão marcado em cada parada. As frentes, também em 320 e em 430 px.
- **Medidas avulsas** (`medir.cjs`), em oito larguras, de 320 a 540 px. Os dois botões do
  topo, em nove larguras, até 640 px: lado a lado, cada um numa linha, de 360 px para
  cima, e um embaixo do outro em 320 e em 344 px.
- **A lista dos planos com a altura do plano da vez,** em 390 px: 533 px no Start, 457 px
  no Core e 535 px no Max. Antes, os três tinham a altura do maior, e o Core ficava com
  uns 80 px de vazio no pé. A página passou de 9.334 para 9.255 px de altura.
- **A parte marcada no plano errado.** Depois de alargar e estreitar a janela, a parte
  marcada no alto dos planos podia não ser a do plano à vista. O `interface/celular.js`
  media as paradas da lista pela caixa do cartão na tela, que o `interface/adaptacao.js`
  desloca enquanto a janela muda de tamanho. Passou a medir pelo lugar no layout (seção 6,
  "Do celular e do tablet").
- **As animações que rodam fora da tela,** na largura de celular. Com a página parada na
  seção seguinte às Reservas diretas, eram 15. Depois que o desenho de cada cartão virou
  um bloco próprio do descanso, nenhuma. Parada na Plataforma, em 390 px, a ferramenta do
  peso conta cerca de 38 rodando e 35 fora da tela: é o calendário do topo, atrás do
  cabeçalho fixo, e não a arte nova. Uma cópia da página do commit de 24/12/2026 deu 43 e
  40 (TAREFAS 2.9).
- **A página em inglês** foi refeita com os mesmos 562 textos da primeira rodada, e o
  **pacote do site** passou a ter 32 arquivos: o que entrou é o `interface/celular.js`.

**A rodada de conferência, com a arte pronta:**

Feita em 25/12/2026, das 21h03 às 21h23, com a página como ela foi gravada, uma
ferramenta por vez, no Chrome sem janela, a não ser onde se diz outro navegador.
Depois dela nenhum arquivo da página mudou.

- **Página em inglês** (`node scripts/idioma/ingles.cjs`): já estava em dia, com
  562 textos. **Pacote do site** (`node scripts/site-novo/gerar.cjs`): 32 arquivos,
  dos quais mudaram três, o `estilo.css`, o `interface/celular.js` e o
  `interface/descanso.js`.
- **Conferência geral** (`node scripts/conferir/conferir.cjs`): 50 de 50 itens. No
  celular, as quatro frentes, as cinco situações do problema e os três depoimentos
  passam inteiros pela tela, nenhum com o pé cortado. Nos planos, a altura da lista
  acompanha o plano da vez (533, 457 e 535 px), sem pé vazio. Os seis cartões das
  Reservas diretas ficam dois por linha: com três deles na tela, quatro cenas andam,
  e nenhuma com a seção longe. O menu, o "reduzir movimento" e a página sem
  JavaScript também passaram.
- **Casos** (`node scripts/varrer/casos.cjs`): nenhum defeito e duas notas, em 23
  medidas de 14 casos. As notas são a prévia do link, que continua pendente
  (TAREFAS 2.2), e o peso da página: 27 arquivos e 529 KB, dos quais 39 KB são do
  `celular.css`. A rolagem em 390 px, com o processador quatro vezes mais lento, deu
  26 ms por quadro em média, com 9 quadros acima de 50 ms.
- **Peso das animações** (`node scripts/sonda/peso.cjs 390 4`, a largura de celular
  com o processador quatro vezes mais lento): nenhuma animação rodando fora da tela,
  em nenhuma parada. De 58 a 60 quadros por segundo com a página parada em cada
  seção, e 45 rolando. Nesta rodada, parada na Plataforma, a ferramenta contou 3
  animações, nenhuma fora da tela. Em outras medidas do mesmo dia tinha contado
  cerca de 38, com 35 fora: é o calendário do topo, atrás do cabeçalho fixo, e a
  conta muda de uma amostra para outra (TAREFAS 2.9). Em 1440 px
  (`node scripts/sonda/peso.cjs`): 60 quadros por segundo, e na Plataforma 38
  rodando e 36 fora da tela, que são esse mesmo calendário.
- **Varredura** (`node scripts/varrer/varrer.cjs`): limpa nas nove larguras, de 320
  a 1920 px. **Sonda das larguras** (`node scripts/sonda/sonda3.cjs larguras`): 83
  larguras, nenhuma com transbordo ou texto cortado, e nenhum salto de letra.
- **Botão de idioma** (`node scripts/idioma/provar.cjs`): 27 de 27.
- **Defeitos plantados** (`node scripts/conferir/plantados.cjs`): 29 provas, todas
  como deviam, com as quatro do celular (`o`, `o2`, `o3` e `o4`).
- **Firefox 162 sem janela** (`node scripts/firefox/firefox.cjs`), em três rodadas.
  Na primeira, às 21h15, todas as conferências deram certo, nos dois idiomas, em
  1366 e em 390 px, e a ferramenta parou na etapa das fotos, com um erro ao abrir
  uma página nova (`DiscardedBrowsingContextError`). O erro é do Firefox com o
  programa que o comanda, e não da página. Na segunda, às 21h24, com o computador
  ocupado por outros programas, as fotos saíram e 83 de 84 conferências deram certo.
  A que falhou, no português em 390 px: 700 ms depois de a lista dos depoimentos ir
  ao último cartão, o ponto aceso ainda era o primeiro. No inglês, na mesma rodada,
  passou. Na terceira, às 22h48, só o português e sem as fotos: 41 de 41. Fica como
  falha de medida com a máquina ocupada, e não da página. A explicação provável: a
  ferramenta espera 700 ms pelo relógio, e com o processador disputado o navegador
  pode não ter desenhado o quadro seguinte nesse tempo.
- **Chrome imitando aparelhos** (`node scripts/navegadores/navegadores.cjs chrome`),
  das 21h29 às 22h45, com o computador ocupado por outros programas, que usavam de
  50% a 100% do processador. Como iPhone 12 Pro, 49 de 49 conferências. Como Galaxy
  Z Fold 5 fechado, de 344 px de largura, 49 de 49. Como iPad Mini, 48 de 48. Com
  "reduzir movimento" ligado, 7 de 7. Nos dois celulares passou a conferência nova
  da lista dos planos: nenhum cartão com o pé cortado nem vazio (533, 457 e 535 px
  no iPhone; 531, 511 e 608 px no Fold). Como computador, 48 de 50: os dois passos
  que não chegaram ao fim, as fotos de cada seção e o botão de idioma, pararam
  porque a ferramenta perdeu a página ("Attempted to use detached Frame"), e não
  por conferência errada. O botão de idioma tinha passado na ferramenta dele, acima.
  A medição como computador, sozinha, levou cerca de uma hora. **Os quadros por
  segundo desta medição não valem:** todos os aparelhos foram medidos com a máquina
  ocupada.

**O que já se sabe que ficou de fora desta rodada:**

- **A arte nova no WebKit, que é o motor do Safari, e no Firefox imitando celular.**
  A medição (`navegadores.cjs webkit` e `firefox`) começou às 22h45 e foi
  interrompida: com o computador ocupado a medida não vale, e ela levaria mais de uma
  hora. O WebKit só viu a primeira arte, à tarde. Também não rodou a prova da
  ferramenta dos navegadores (`node scripts/navegadores/plantado.cjs`), que planta um
  recuo na rolagem e vê se a ferramenta acusa. O roteiro da ferramenta foi mexido
  depois da última vez em que a prova rodou: ganhou a conferência da lista dos planos
  e a lista nova de blocos do descanso. A conferência nova rodou e passou no Chrome,
  como se lê acima. Falta repetir a prova (TAREFAS 0.10).
- **A prova do pacote numa cópia do site da Homio** (`scripts/site-novo/provar.cjs`). Ela
  precisa de uma cópia do site com as dependências instaladas, e não rodou com a arte do
  celular em nenhuma das duas rodadas. A ferramenta foi adaptada num ponto às listas que
  deslizam, e o resto nunca foi visto rodando (TAREFAS 2.8).
- **Safari, celular e tablet de verdade.** Não há ferramenta aqui (TAREFAS 0.9).
- **O Firefox com a janela aberta.** A ferramenta só o vê sem janela.
- **Uma leitura independente da arte nova,** como a que a primeira arte teve. A régua foi
  revista só por quem fez e documentou a arte ([decisoes/celular.md](../decisoes/celular.md),
  "A régua, de novo").

### No Firefox

Conferido em 23/12/2026 com `node scripts/firefox/firefox.cjs`, que abre o
Firefox 162 sem janela, em 1366 e em 390 px, em português e em inglês.

- **Depois dos consertos: 70 de 70 conferências certas.** Nenhum erro de
  JavaScript, nenhum transbordo, as duas famílias de letra carregadas, o mapa do
  topo em 3D, a conta da comissão ("R$ 1.500" no português, "R$ 1,500" no
  inglês), as dúvidas abrindo e fechando, o carrossel, os planos e o botão de
  idioma, ida e volta.
- **O controle deslizante da conta**, que tinha sido escrito para o Firefox sem
  navegador para ver, ficou igual ao do Chrome.
- **O que o Firefox tem e o que não tem:** `subgrid`, `color-mix` e
  `text-wrap: balance` funcionam. `text-wrap: pretty` não existe nele, e a
  página não depende disso: só muda onde algumas linhas quebram.
- **Um defeito só do Firefox, consertado.** Em telas estreitas o grifo dos
  títulos (a parte em itálico) se partia em duas linhas. A causa: a linha do
  grifo era mais alta que as outras, e o Firefox desiste de equilibrar o título
  quando as linhas têm alturas diferentes. O grifo deixou de contar na altura da
  linha (`.grifo`, em `css/style.css`). Varrido de 320 a 620 px, de 10 em 10, nos
  dois idiomas: nenhum grifo partido. No Chrome o título ficou como estava.
- **Três defeitos que a rodada no Firefox achou e que valiam para os dois
  navegadores,** consertados: as marcas da régua da conta da comissão sumiam em
  algumas larguras (viraram três riscos de 1 px, um por fundo); a pergunta em
  inglês sobre fidelidade quebrava em "lock-" e "in period?" (ganhou um hífen
  que não quebra); e o rótulo "+ New unit" de um desenho encostava na borda.
- **O que a ferramenta não vê:** ela comanda o Firefox sem janela. O Firefox com
  a janela aberta foi medido em 24/12/2026, por outra ferramenta (a parte
  seguinte). O Firefox aberto por uma pessoa, com as extensões dela, e o Firefox
  do Android não foram vistos (TAREFAS 0.1).

### Em nove navegadores, com a página publicada (24/12/2026)

Medido em 24/12/2026 com
`node scripts/navegadores/navegadores.cjs --site https://homiostay.vercel.app/`,
um navegador por vez, sem janela. A página publicada era a do commit `2969739`.
Cada navegador abriu a página como computador (1366 por 768) e como três
celulares (iPhone 14 Pro Max, Pixel 7 e Samsung Galaxy S8+), fez o mesmo roteiro
e passou por uma rodada com "reduzir movimento". O que cada número vale, e por
quê, está em [decisoes/navegadores.md](../decisoes/navegadores.md).

**Nenhuma conferência falhou.** Conferências certas, de quantas foram feitas
(são 52 com mouse, 49 com toque e 48 onde a automação não rola a página com o
dedo):

| Navegador | Computador | iPhone 14 Pro Max | Pixel 7 | Galaxy S8+ | Reduzir movimento |
| --- | --- | --- | --- | --- | --- |
| Chrome 159 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Edge 159 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Brave 1.101 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Opera 142 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Vivaldi 8.3 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Firefox 162 | 52 de 52 | 48 de 48 | 48 de 48 | 48 de 48 | 7 de 7 |
| LibreWolf 162 | 52 de 52 | 52 de 52 | 52 de 52 | 52 de 52 | o navegador esconde o pedido |
| Zen 1.28b | 52 de 52 | 48 de 48 | 48 de 48 | 48 de 48 | 7 de 7 |
| WebKit 27.2, o motor do Safari | 52 de 52 | 48 de 48 | 48 de 48 | 48 de 48 | 7 de 7 |

Quadros por segundo rolando a página inteira e, entre parênteses, a menor medida
do roteiro. O teto é 60, o da tela deste computador:

| Navegador | Computador | iPhone 14 Pro Max | Pixel 7 | Galaxy S8+ |
| --- | --- | --- | --- | --- |
| Chrome 159 | 60 (52) | 60 (47) | 60 (50) | 60 (50) |
| Edge 159 | 60 (47) | 60 (37) | 60 (46) | 59 (49) |
| Brave 1.101 | 60 (49) | 60 (44) | 60 (43) | 60 (47) |
| Opera 142 | 60 (49) | 60 (52) | 60 (52) | 60 (54) |
| Vivaldi 8.3 | 60 (51) | 60 (46) | 60 (43) | 60 (49) |
| Firefox 162 | 47 (17), sem janela | 59 (53) | 59 (54) | 59 (55) |
| LibreWolf 162 | 60 (51) | 58 (57) | 57 (53) | 60 (56) |
| Zen 1.28b | 49 (18), sem janela | 57 (53) | 59 (46) | 59 (53) |
| WebKit 27.2, o motor do Safari | 22 (15) | 7 (4) | 8 (6) | 5 (4) |

Como ler:

- **Chrome, Edge, Brave, Opera e Vivaldi** rolam a página a 59 ou 60 quadros por
  segundo em todos os aparelhos e, com o dedo, a 58 ou 59. A menor medida de cada
  aparelho fica entre 37 e 54, e é quase sempre a entrada do topo, nos quatro
  primeiros segundos, com a página ainda carregando.
- **Firefox e Zen** rolam de 57 a 59 nos três celulares. No computador, sem
  janela, desenham devagar: é do navegador sem janela, e não da página. A tabela
  seguinte traz a mesma medida com a janela aberta.
- **LibreWolf:** os números dele dizem que a página não trava, e não mais que
  isso, porque o relógio que ele entrega à página anda aos saltos. Ele esconde o
  pedido de "reduzir movimento", e por isso essa rodada não tem o que conferir.
- **WebKit:** os quadros por segundo não valem como os do Safari, porque a
  versão para Windows desenha tudo pelo processador. O que vale nele são as
  conferências: o motor do Safari entende a página.

Com a janela aberta (`--janela`), para tirar a dúvida do Firefox:

| Navegador | Aparelho | Conferências | Rolando | Menor medida |
| --- | --- | --- | --- | --- |
| Chrome 159 | Computador | 52 de 52 | 60 | 52 |
| Chrome 159 | Pixel 7 | 49 de 49 | 60 | 46 |
| Firefox 162 | Computador | 52 de 52 | 60 | 54 |
| Zen 1.28b | Computador | 52 de 52 | 59 | 49 |

O calendário com o mouse e o carrossel, que sem janela ficavam entre 17 e 36 no
Firefox e no Zen, fizeram 60 com ela.

- **O que cada rodada confere:** a página respondeu e o sistema de interface
  ligou; a largura; as nove seções; as duas famílias de letra; nenhum grifo
  partido; o rodízio dos três canais do calendário; as 66 entradas; a rolagem,
  também com o dedo onde há toque; o botão dos planos e o foco; o voltar ao
  topo; o calendário com o mouse; a conta da comissão pelo teclado e arrastando;
  as dúvidas; o carrossel sozinho, pela seta e arrastado; o menu ou o submenu;
  os três planos e os botões deles, que apontam para o checkout do Aura; o
  cartão de agendar, com a agenda da Homio e o WhatsApp; o botão de idioma, ida
  e volta na mesma seção; nenhum erro de JavaScript, nenhum arquivo sem carregar
  e nenhuma animação rodando fora da tela.
- **As saídas** (`node scripts/navegadores/saidas.cjs --site ...`): as 24
  responderam. São 22 endereços pedidos, todos com resposta 200 (o site da Homio
  em português e em inglês, o aplicativo, os três checkouts do Aura e a agenda),
  e os 2 do WhatsApp, conferidos só pela forma.
- **A versão desta pasta,** com as mudanças do fim da tarde, que ainda não estão
  publicadas: Chrome, Firefox e WebKit. No computador, 51 de 51 nos três. No
  Pixel 7, 48 de 48 no Chrome e 47 de 47 no Firefox e no WebKit. É uma
  conferência a menos que na publicada, porque os dois números que contavam
  saíram da página. Com "reduzir movimento", 7 de 7 nos três. Os quadros por
  segundo ficaram como os da publicada.
- **As fotos de cada passo:** dez leituras, uma por navegador e uma da versão
  desta pasta, comparando cada foto com a do Chrome. Nenhum defeito, e nada que
  seja próprio de um navegador.
- **A página inteira, tela por tela** (`--telas`): Chrome, Firefox e WebKit
  desceram a página do topo ao rodapé, parando de tela em tela: 21 paradas no
  computador e 21 como Pixel 7 (22 na versão desta pasta, que é mais comprida).
  Em cada parada a ferramenta confere que o que está à vista terminou de entrar
  e que a página não passa da largura da tela. No fim, que as 66 entradas
  aconteceram, sem erro de JavaScript e sem animação rodando fora da tela. Deu
  8 de 8 conferências nos seis casos da página publicada, nos seis da versão
  desta pasta e no Firefox com a janela aberta. Na página publicada, o Chrome
  fez 59 ou 60 quadros por segundo com a tela parada, em todas as paradas, e de
  50 a 60 logo depois de chegar a cada uma. O Firefox com a janela aberta fez
  de 53 a 60, fora um tranco de 25 ao chegar a uma tela dos depoimentos, com um
  quadro de 600 ms, que não apareceu nas outras quatro passagens do Firefox
  pela mesma tela (de 54 a 60). Os trechos pesados de desenhar são o
  carrossel das ferramentas e o cartão de agendar: é neles que o Firefox sem
  janela cai para algo entre 21 e 26.
- **As fotos de tela em tela, lidas uma a uma:** sete leituras, 276 fotos, cada
  navegador comparado com o Chrome na mesma parada. No tamanho de computador,
  nenhum defeito: na página publicada (Chrome, Firefox sem janela e com janela,
  WebKit) e na versão desta pasta (Chrome, Firefox e WebKit). Como Pixel 7, um
  defeito leve, só no WebKit e nas duas versões: o preço do channel manager se
  parte entre "R$" e "97" (está na lista de acabamento, abaixo). O que mudou na
  versão desta pasta aparece certo nos três motores: as seis cenas cabem nos
  cartões, o título "Gerir no improviso cansa." fica numa linha, no computador
  e no celular, e a conta fecha (R$ 1.000 de diária, R$ 150 para a OTA, R$ 850
  para o dono). Foto não mostra movimento, clique, teclado nem toque: isso é da
  rodada das conferências.
- **A roda do mouse** (`node scripts/navegadores/roda.cjs`): Chrome, Firefox e
  WebKit desceram a página no tamanho de computador, devagar e depressa, e a
  ferramenta contou cada passo para trás que ninguém pediu. A página publicada
  foi medida duas vezes, e a versão desta pasta, uma. O WebKit e o Firefox
  recuam, e quem move é a âncora de rolagem do navegador, e não a página. A
  ferramenta mede a posição da rolagem, e não o que o olho vê: no WebKit a foto
  do fim da página mostra o rodapé fora do lugar, e no Firefox ninguém conferiu
  se dá para perceber. A página não foi mexida (TAREFAS 2.3). O Safari que já
  chegou aos aparelhos pode ainda não ter esse recurso: a história está em
  [decisoes/navegadores.md](../decisoes/navegadores.md), "A rolagem que recua
  sozinha".
  - **Chrome:** nenhum recuo, nas três medidas.
  - **WebKit:** recua em todas as descidas depressa. Na publicada, 20 recuos de
    2 a 16 px e, na segunda medida, 19 de 2 a 17 px. Na versão desta pasta, 21
    recuos de 2 a 32 px. Devagar, um ou dois recuos de 2 px.
  - **Firefox:** recua só descendo depressa. Na página publicada, nas três
    medidas: 9 recuos de 2 a 7 px, depois 7 de 2 a 6 px e, com a janela aberta,
    8 de 2 a 3 px. Na versão desta pasta, medida uma vez, nenhum.
  - **Os controles:** numa página em branco, nenhum recuo nos três motores. Com
    a âncora de rolagem do navegador desligada na página aberta, nenhum no
    WebKit nem no Firefox. Com ela desligada só nos blocos que entram na tela,
    também nenhum nos dois (no Firefox, numa medida). E com um recuo de 40 px
    plantado numa cópia da página, a roda do mouse e a rodada de tela em tela
    acusaram (`node scripts/navegadores/plantado.cjs`).
- **Pontos de acabamento da página,** para o dono do projeto olhar (TAREFAS
  0.8). São iguais em todos os navegadores, menos onde o item cita um motor:
  - No celular, o calendário do topo corta reservas na borda direita. As que têm
    nome leem como um calendário que continua para o lado. Sobram pedaços sem
    nome: três de cerca de 13 px e um de cerca de 40 px no iPhone e no Pixel 7,
    um de cada no Galaxy.
  - A tela real do financeiro mostra os totais em "R$ 0,00" com barras no
    gráfico, "AURA" na barra lateral e um travessão dentro da imagem (TAREFAS 1.6
    e 1.7).
  - Em inglês, o botão do primeiro plano diz "Start with Start".
  - Os títulos "O que a Homio Stay põe na sua operação" e "Dúvidas antes de
    começar" não têm ponto final, e os outros seis têm. O das dúvidas é maior que
    os outros e não tem a tarja em cima.
  - No celular: "Homio" e "Stay" caem em linhas diferentes no subtítulo das
    reservas diretas; "STAY" fica lilás e fino sobre branco no menu aberto; e há
    uma fresta de cerca de 14 px acima do cabeçalho.
  - O botão de voltar ao topo é cinza também nas seções escuras.
  - No carrossel, a seta fica por cima de "82%" e "64%" de uma das fichas.
  - No celular, a dica da seta do carrossel pode tocar antes de a seta aparecer.
    Quando a fileira entra na tela, a seta de avançar dá dois toques para o lado,
    para mostrar que existe (`seta-chama`, em `css/style.css`): começa 1,6 s
    depois e dura pouco mais de 2 s. No computador as setas ficam ao lado das
    fichas. No celular ficam embaixo da fileira, e quem para para ler a primeira
    ficha ainda não chegou a elas. Na rodada de tela em tela da página
    publicada, como Pixel 7, a dica tocou com as setas ainda abaixo da tela no
    Chrome e no Firefox. No WebKit e na versão desta pasta as paradas caem em
    outro ponto, e as setas estavam à vista.
  - Duas respostas das dúvidas podem ficar abertas ao mesmo tempo.
  - O anel de foco do controle da conta muda de um motor para outro.
  - O preço do channel manager pode se partir entre "R$" e "97". Aconteceu no
    WebKit como Pixel 7, nas duas versões da página: "Módulo adicional de R$"
    numa linha e "97 por mês" na outra. O espaço entre "R$" e o número é um
    espaço comum, e uma letra ou uma largura um pouco diferentes bastam para a
    linha quebrar ali. Um espaço que não quebra resolve (TAREFAS 2.4).
  - Também no computador: o calendário do topo corta reservas nas duas bordas,
    e a fresta de cerca de 14 px acima do cabeçalho deixa ver o que passa por
    trás dele.
  - Na Plataforma, no computador, a régua "Reserva ... Pós-estadia" acaba a uns
    940 px da borda esquerda da tela, e as fichas abaixo dela vão até uns
    1270 px. A tela do financeiro termina no meio de uma linha da tabela. No
    celular ela é cortada também na direita (o botão "Próximos" fica pela
    metade), e a letra de dentro dela não dá para ler.
  - No cartão de manutenção, "Registrado com foto" vem ao lado de um quadrado
    verde com o ícone de imagem, que lembra foto que não carregou.
  - Os exemplos não combinam entre si: o resumo de limpeza lista "Cabana 03" e
    o calendário do topo só tem Cabana 01 e 02; a faixa de "Para quem é" diz
    "Cabines", e uma ficha do carrossel, "Cabine Lago".
  - "Calendário multi-visualização" está com hífen, na ficha e na lista do
    plano Start. Pela norma é "multivisualização".
  - Duas frases da seção do problema pedem um olhar de redação: "numa planilha
    que você mesmo não confia mais" (a norma pede "em que") e "precisa limpar
    dois quartos, mas você não sabe se já foi concluído ou não" ("concluído"
    não concorda com nada). Se são as frases do site do Aura, trocar é decisão
    do dono do projeto.
  - Número separado da unidade no fim da linha: "48" e "horas" na primeira
    resposta das dúvidas, no computador, e "2" e "horas." no celular. No
    celular, o título das reservas diretas parte "em" e "média".
  - No WebKit, no computador, "Homio" e "Stay" caem em linhas diferentes em
    dois cartões de "Para quem é".
  - No carrossel, as setas ficam por cima também de "Chalé 01" e "Chalé 02", do
    desenho do calendário, e do "Catálogo". O esmaecimento da borda apaga as
    duas primeiras letras de cada linha da ficha que está saindo.
  - No celular, a etiqueta "Cabines" fica sozinha numa linha, e o selo "MAIS
    ESCOLHIDO" fica a uns 10 px do nome "Core".
  - Frases que se repetem de uma seção para outra: "Sem planilha paralela."; "O
    sistema gera o resumo de quartos que devem ser limpos."; "sem depender de
    você montar relatório nenhum"; a dos 40 canais; e a resposta da primeira
    dúvida, que é igual ao texto do cartão "Operando em 48 horas".
- **Não medido:** o Safari e os celulares de verdade, o Firefox do Android, o
  LibreWolf com a janela aberta e a versão nova na Vercel. A roda do mouse só
  foi medida num navegador de cada motor (Chrome, Firefox e WebKit) e no
  tamanho de computador. A rolagem com o dedo só é medida nos do Chromium.

### O que não foi conferido

- **Safari.** Nenhuma seção foi aberta nele: ele só existe em aparelho da Apple.
  Em 24/12/2026 a página passou no WebKit, que é o motor dele, na versão para
  Windows (a parte acima): a letra do grifo dos títulos, `color-mix` e o controle
  deslizante da conta funcionaram. O que só o aparelho responde: a velocidade, o
  toque, o 3D do mapa, que essa versão do motor não desenha, e se a rolagem
  recua sozinha como no WebKit de teste.
- **Firefox do Android.** A medição de 24/12/2026 usa o Firefox de computador
  numa janela do tamanho do celular. O do Android ninguém abriu (TAREFAS 0.1).
- **iPhone e Android de verdade.** O toque, a barra de endereço que encolhe, o
  arrastar do carrossel e do controle da diária com o dedo.
- **A arte do celular e do tablet num aparelho de verdade.** As ferramentas
  abrem a página no navegador do computador, com a tela no tamanho do celular.
  Num celular, num tablet e num Safari de verdade ninguém abriu (TAREFAS 0.9).
  Com a arte nova do celular há mais a ver no aparelho: o deslizar das quatro
  listas com o dedo, e se elas param no cartão certo; a lista dos planos mudando
  de altura com o dedo, e o onboarding, embaixo dela, subindo e descendo junto;
  a letra menor; e o atalho de agendar perto da barra do sistema, porque ele
  fica a 16 px do pé da tela e não usa a medida de área segura do CSS. Ficaram
  sem teste, também, o espaçamento de texto da WCAG forçado e o texto a 200%,
  que são duas perguntas da régua de [decisoes/celular.md](../decisoes/celular.md).
- **O quanto a página muda de lugar sozinha no celular** (o CLS, uma das medidas
  de experiência do Google). A lista dos planos muda de altura enquanto se
  desliza de um plano ao outro, e o que fica embaixo dela se mexe até 78 px, em
  390 px. Ninguém mediu se isso entra nessa conta.
- **O foco do teclado perto do atalho de agendar.** A folha manda parar 84 px
  acima do pé da tela o que recebe o foco. Nenhuma ferramenta da pasta mede isso
  (TAREFAS 2.7).
- **A prova do pacote com a arte do celular,** numa cópia do site da Homio
  (TAREFAS 2.8).
- **Leitor de tela.** Em especial o preço dos planos, em que "R$", "147" e "por
  mês" são três trechos separados por espaço, a conta da comissão e as dúvidas.
  No celular, também as abas, as partes dos planos, os pontos, que ficam
  escondidos dele, e as duas listas que recebem o foco do teclado sem ter nome
  (TAREFAS 0.4 e 2.5).
- **Impressão em papel.** O PDF foi gerado e fotografado; nenhuma folha saiu de
  uma impressora.
- **Alto contraste do Windows de verdade** (foi emulado) e navegador sem
  `subgrid`.
- **A rolagem num celular lento de verdade.** A medida do Chrome, que imita um
  processador quatro vezes mais lento, fica na beira do critério (TAREFAS 0.6).
  Só um aparelho modesto diz se a rolagem incomoda (TAREFAS 0.3).
- **A versão nova na Vercel.** A página publicada foi medida (a parte acima)
  quando ainda era a do commit `2969739`. As mudanças do fim da tarde de
  24/12/2026 (as cenas dos seis cartões, o título mais curto do problema e a
  conta que começa em R$ 1.000) e a arte do celular e do tablet, de 25/12/2026,
  só foram medidas na cópia desta pasta. Elas foram enviadas para a `main` na
  noite de 25/12/2026, a pedido do dono do projeto, e a Vercel publica o que
  está na `main`: nenhuma medida delas foi feita no endereço publicado
  (TAREFAS 0.9). A compressão e os cabeçalhos com que a Vercel serve a página
  não foram olhados.
- **O checkout para quem vem do inglês.** Não se sabe em que idioma ele abre.
- **O olhar de gente.** Ninguém além de quem construiu rolou a página.
