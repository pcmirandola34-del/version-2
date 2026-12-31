# Homio Stay, estado da entrega (versão 2)

Guia para continuar o projeto: o que existe, as regras, como testar, como a
página vai para o site da Homio, as armadilhas, os rótulos de exemplo que esperam
aprovação e o que foi e não foi conferido. O que falta está no
[TAREFAS.md](TAREFAS.md).

Última atualização: 29/12/2026. Este repositório guarda a **versão 2** da página,
feita em 29/12/2026 a partir do retorno sobre a primeira: marca só da Homio,
outra estrutura e 3D ligado a hospedagem, com moderação. O projeto, com fotos, está
em [projetos/versao-2/projeto.md](projetos/versao-2/projeto.md). A versão 1, de 23 a
25/12/2026, continua publicada em <https://homiostay.vercel.app> e não foi tocada.

## Para retomar

1. Leia o [CLAUDE.md](CLAUDE.md), este arquivo e o [TAREFAS.md](TAREFAS.md), que
   começa em "Por onde continuar".
2. Abra o `index.html` pelo Live Server e role a página inteira.
3. As três decisões que fazem a versão 2 são
   [a estrutura](decisoes/estrutura-da-versao-2.md),
   [a maquete em 3D](decisoes/maquete-em-3d.md) e
   [a marca só da Homio](decisoes/marca-so-da-homio.md). De onde vem cada dado, em
   [decisoes/dados-do-aura.md](decisoes/dados-do-aura.md).
4. **Nada vai para o repositório do site da Homio sem a liberação do dono do
   projeto.** O ramo `pagina-homio-stay` ainda não existe
   ([decisão](decisoes/site-da-homio.md)).

---

## 1. O que é e para onde vai

Landing page da **Homio Stay**, um PMS, que é como o mercado chama o sistema de
gestão de hospedagem: calendário de reservas, financeiro, limpeza, comunicação
com o hóspede e site próprio para reservas diretas. É para pousadas, chalés,
glamping, hotéis boutique, cabines e aluguel por temporada.

A Homio Stay é o **Aura for Stay** (auraforstay.com.br) com nome novo. O sistema é
o mesmo. Por isso a página cruza duas coisas: o **conteúdo é do Aura** (textos,
preços, perguntas e depoimentos, lidos em 23/12/2026) e a **forma é da Homio**
(menu, letra, cores, rodapé e sistema de interface).

Ela vai morar no site da Homio, em `/stay` e `/en/stay`. Este repositório guarda
a versão avulsa da página, as ferramentas que a conferem e o pacote que a
converte para o site, que é feito em React.

| | |
| --- | --- |
| Página | `index.html`, uma só, com onze seções, e a versão em inglês dela, `en/index.html`, que é gerada |
| Código | HTML, CSS e JavaScript puros, sem build. Uma exceção, combinada: a maquete 3D usa a biblioteca three.js, já embutida em `assets/tresd/maquete.js` |
| Letra | Montserrat, guardada em `assets/fontes/`, e nenhuma outra |
| Abrir | Live Server do VS Code. Direto do disco também abre |
| Repositório | <https://github.com/pcmirandola34-del/version-2>. A versão 1 está em <https://github.com/pcmirandola34-del/landing-aura-for-stay> |
| Vercel | a versão 1 está em <https://homiostay.vercel.app>. A versão 2 ainda não foi publicada: isso é do dono do projeto |
| Destino | repositório `Homio-CRM/sitenovo`, ramo `pagina-homio-stay`, que **ainda não existe** |
| Origem do conteúdo | auraforstay.com.br, lido em 23/12/2026 |

Decisões do dono do projeto que dão o rumo da página:

- os botões dos planos abrem a tela de assinatura (o checkout) do Aura
  ([decisão](decisoes/checkout-do-aura.md));
- "Aura" vira "Homio Stay" no topo e nas partes principais, e os depoimentos
  ficam como foram dados ([decisão](decisoes/depoimentos-literais.md));
- o botão de idioma do menu troca o idioma desta página, e não leva ao site da
  Homio ([decisão](decisoes/idioma-na-pagina.md));
- na versão 2: a marca é sempre a da Homio, a estrutura não repete a da Homio
  Stones, o 3D é de verdade e o conteúdo não muda por enquanto.

---

## 2. Mapa da página e dos arquivos

### As onze seções

A âncora é o endereço da seção dentro da página: `/stay#planos` leva direto aos
planos.

| # | Âncora | O que tem | De onde vem o dado |
| --- | --- | --- | --- |
| 1 | `#topo` | Título "Toda hospedagem precisa de Homio Stay." no meio, a frase que diz o que é o sistema, os botões "Conhecer os planos" e "Ver como funciona" e, embaixo, a maquete da pousada ao entardecer, em 3D | abertura do site do Aura |
| 2 | `#problema` | Cinco situações de quem gere no improviso, em letra grande, e um interruptor que acende a pousada e a solução de cada uma. Fecha com a frase do Aura | seção "O problema" do Aura. A frase de cada solução é a do Aura, encurtada ([decisão](decisoes/problema-e-solucao.md)) |
| 3 | `#plataforma` | "Um dia": a maquete fica parada na tela enquanto cinco passos passam ao lado, cada um com a sua tela: channel manager, comunicação automatizada, housekeeping (limpeza) e manutenção, revenue management (regras de preço) e gestão financeira | seção "Funcionalidades" e dúvidas do Aura. O passo 5 mostra a tela real do financeiro; as outras quatro telas são desenhos |
| 4 | `#reservas` | A conta da comissão, com um controle para a diária, e o site próprio | seção "Reservas diretas" do Aura |
| 5 | `#proprietario` | A extranet do proprietário (a área em que o dono do imóvel acompanha ocupação, receita e repasses) num celular e, ao lado, o depoimento do investidor | "Reservas diretas" e "Depoimentos" do Aura |
| 6 | `#resultados` | Quadro de chaves da recepção: doze chaves, uma por ferramenta dos planos. Cada uma abre o desenho, a frase e o plano em que a ferramenta entra | listas "Incluído" dos três planos. Os desenhos têm rótulos de exemplo |
| 7 | `#depoimento` | Dois depoimentos, o primeiro maior | "Depoimentos" do Aura |
| 8 | `#para-quem` | Três perfis, com a maquete crescendo (uma unidade, várias, uma rede), e os seis tipos de hospedagem | seção "Para quem" do Aura |
| 9 | `#planos` | Start, Core ("Mais escolhido") e Max, com preço por mês e por ano e o botão do checkout do Aura; o onboarding assistido (a implantação com acompanhamento); uma faixa com migração, 48 horas, suporte e sem fidelidade; e a nota do checkout | "Planos e preços", as dúvidas e o checkout do Aura |
| 10 | `#duvidas` | As oito perguntas, que abrem e fecham, com o título parado ao lado | "Dúvidas" do Aura |
| 11 | `#agendar` | A chamada final sobre a maquete, à noite: a frase dos 70%, "Agendar demonstração" (agenda da Homio), "Conhecer os planos" e a conversa pelo WhatsApp | chamada final e contato do Aura |

Depois vem a réplica do rodapé do site da Homio, só da página avulsa: no site, o
rodapé é o dele. No canto da tela, o botão de voltar ao topo, com um anel que enche
conforme a leitura.

Os valores que a página afirma (preços, prazos, percentuais, nomes) estão
listados em [decisoes/dados-do-aura.md](decisoes/dados-do-aura.md), com o que o
site do Aura diz e a página não repete.

### Os arquivos

| Arquivo | O que faz |
| --- | --- |
| `index.html` | seções, textos e a ordem dos scripts |
| `404.html` | o que a Vercel mostra em endereço que não existe: uma cena escura, parada e sem JavaScript, com o caminho de volta. Os caminhos dela começam com `/`, por isso não abre direito do disco. Não vai no pacote do site, que tem a dele |
| `en/index.html` | a mesma página em inglês, para onde o botão "EN" do menu leva (e de onde o "PT" volta). É **gerada** do `index.html` e do dicionário por `node scripts/idioma/ingles.cjs`: não editar à mão ([decisão](decisoes/idioma-na-pagina.md)) |
| `css/style.css` | a base e os componentes que vêm da versão 1: botões, títulos, desenhos, conta, planos, dúvidas. No fim, os ajustes por largura, "reduzir movimento", alto contraste e impressão |
| `css/secoes.css` | o desenho das seções na versão 2, cada uma com os seus ajustes por largura logo embaixo: o palco da maquete, o interruptor, "Um dia", a extranet, o quadro de chaves. Vem depois do `style.css` e vence as regras dele |
| `tema/letra.css` e `assets/fontes/` | a Montserrat, a letra da Homio, com a licença livre dela. Não vão no pacote: o site já tem a letra |
| `tema/tema.css` | todas as cores, em variáveis. A página tem um tema só, o claro; quem tem `class="cena-escura"` recebe as cores escuras |
| `interface/nucleo.js` | base comum: ligar e desligar, pontos de quebra, curvas |
| `interface/fisica.js` | molas |
| `interface/rolagem.js` | rolagem suave até a seção |
| `interface/cena.js` | o que segue a rolagem: o botão de voltar ao topo com o anel de leitura e o brilho do fundo |
| `interface/mapa.js` | no calendário de reservas (passo 1 de "Um dia"), os canais se revezam, e a reserva sob o mouse acende com o canal dela |
| `interface/conta.js` | a conta da comissão: o controle muda a diária, e os valores e as barras seguem |
| `interface/celular.js` | só no celular: cria os três botões de plano em cima da lista que desliza de lado, escreve a altura dessa lista, que é a do plano que está na tela, e cria o atalho de agendar que flutua no pé. É o único arquivo de `interface/` que cria elementos. Fora do celular, tira o que criou |
| `interface/adaptacao.js` | janela mudando de tamanho sem tranco |
| `interface/chaves.js` | o quadro de chaves: abre uma ficha por vez e balança a chave |
| `interface/interruptor.js` | "No improviso" e "Com a Homio Stay": apaga e acende a pousada e as soluções |
| `interface/maquete.js` | diz qual é o passo da vez em "Um dia", liga a maquete 3D no palco que está na tela, e a troca pela imagem quando o aparelho não acompanha ([decisão](decisoes/maquete-em-3d.md)) |
| `interface/descanso.js` | pausa as animações sem fim que estão fora da tela |
| `interface/duvidas.js` | as dúvidas abrem e fecham com mola |
| `interface/revelar.js` | entradas e números que contam |
| `interface/chegada.js` | só desta página, sempre o último do sistema: recarregar volta ao topo, voltar pelo navegador retoma a leitura, trocar de idioma abre a outra página na mesma seção, e a entrada do topo |
| `interface/interface.css` | estilos das entradas e do descanso, e a regra que mantém escondidos, fora do celular, os botões de plano e o atalho |
| `celular/celular.css` | três coisas que só o celular tem, até 640 px de largura: a etiqueta pequena acima dos títulos, os planos que deslizam de lado e o atalho de agendar ([LEIA-ME](celular/LEIA-ME.md)) |
| `cabecalho-homio/` | réplicas do menu e do rodapé do site da Homio. Servem para ver como a página fica lá e não vão no pacote |
| `assets/tresd/` | a maquete: o arquivo 3D pronto e as imagens dela. É **gerada** por `scripts/tresd/`: não editar à mão |
| `assets/telas/` | a tela real do financeiro, em dois tamanhos, e a reprodução dela em inglês (`financeiro-en-*.webp`), que só a página em inglês usa |
| `assets/marca/` | o logo da Homio e os ícones da aba e do celular |
| `site-novo/` | o pacote da landing para o site da Homio: `LEIA-ME.md`, `instalar.cjs`, `instalados.json` e `arquivos/`, que é gerada: não editar à mão |
| `scripts/` | as ferramentas (seção 4) e, em `scripts/tresd/`, o modelo da maquete |
| `vercel.json`, `.vercelignore` | fora da busca, com três cabeçalhos de segurança; só a página sobe |
| `projetos/` | documentos para apresentar |
| `decisoes/`, `resumos/` | as decisões, uma por arquivo, e o resumo de cada dia |

Ordem dos scripts, todos no fim da página: `nucleo`, `fisica`, `rolagem`, `cena`,
`mapa`, `conta`, `celular`, `adaptacao`, `chaves`, `interruptor`, `maquete`,
`descanso`, `duvidas`, `revelar` e `chegada`; depois, o
`cabecalho-homio/cabecalho.js`. O `celular` vem antes do `adaptacao` de propósito: o
`adaptacao.js` repõe no lugar o trecho que estava sendo lido quando a janela muda de
tamanho, e os botões de plano que o `celular.js` cria ocupam altura. Precisam entrar
na página, ou sair dela, antes dessa conta. O `assets/tresd/maquete.js` não está na
lista: ele começa a baixar por um trecho do `<head>`, antes dos
estilos, e quem o liga é o `interface/maquete.js`.

Ordem das folhas de estilo, no `<head>`: `tema/letra.css`, só da prévia, que traz a
Montserrat; `tema/tema.css`, `css/style.css`,
`css/secoes.css`, `interface/interface.css` e `celular/celular.css`; depois, o
`cabecalho.css` e o `rodape.css` de `cabecalho-homio/`, que são só da prévia. Com o
mesmo peso, vale a regra que vem depois. O pacote do site leva as cinco do meio, do `tema.css` ao `celular.css`,
nessa ordem (a lista `FOLHAS`, em `scripts/site-novo/gerar.cjs`), e o gerador para se
o `index.html` pedir uma lista diferente.

Atributos no HTML: `data-revelar` (aparece ao entrar na tela), `data-adaptar`
(desliza quando o layout muda), `data-cena` (o palco da maquete e a cena dele),
`data-passo` (cada passo de "Um dia") e `data-hora` (escrito pelo JavaScript na
seção: o passo da vez).

Quatro variáveis de CSS servem de recado entre a folha do celular e o
`interface/celular.js`. Variável é um nome que guarda um valor. A `--desliza` diz que
uma lista desliza de lado e o que leva junto. A `--altura`, com o valor `da-vez`, pede
que a lista tenha a altura do cartão que está na tela. A `--atalho`, no botão de
voltar ao topo, pede o atalho de agendar. A `--altura-da-vez` vai no sentido
contrário: o JavaScript a escreve, e a folha a usa como teto da altura de cada plano.

---

## 3. Regras do projeto

### Texto

- **Sem travessão**, em nenhum lugar da página: vírgula, dois-pontos ou ponto. É
  regra do site da Homio, nos dois idiomas.
- **Sem superlativo** e sem promessa que o site do Aura não publica.
- **"Aura" vira "Homio Stay"** no título, nos textos de seção e nos botões. Os
  três depoimentos ficam palavra por palavra e dizem "Aura". Junto dos planos, a
  página avisa que o checkout é o do Aura for Stay. Junto dos depoimentos não há
  aviso, a pedido do dono do projeto em 24/12/2026.
- **Uma expressão em destaque por título**, na classe `grifo`. Não se cria
  destaque novo em texto corrido, botão ou desenho.
- **Rótulo de desenho é exemplo e parece exemplo**: nome de chalé, de hóspede,
  data e valor. A lista completa está na seção 7.

### Dados

- **Nada inventado.** Cada preço, prazo e percentual vem do site do Aura.
- **Um lugar só para atualizar a conferência:** a lista `DADOS_DO_AURA`, no
  começo do `scripts/conferir/roteiro.js`. Mudou um preço no Aura: muda no
  `index.html`, no `scripts/site-novo/textos.cjs` e nessa lista. A conferência
  acusa a diferença.
- **O que o Aura diz e a página não repete** ("sem cartão de crédito", 18% de
  comissão, aplicativo) está em
  [decisoes/dados-do-aura.md](decisoes/dados-do-aura.md). A conferência procura
  essas frases e falha se alguma aparecer.
- **Dado interno não entra.** O repositório é público.

### Cores

- **Toda cor é variável**, em `tema/tema.css`. Cor nova entra lá.
- **Um tema só, o claro**, também para quem usa o navegador no escuro. Topo,
  faixa das reservas diretas e chamada final são cenas escuras, como no site da
  Homio.
- **Nenhum tom do Aura.** Os desenhos que imitam telas do sistema usam as
  variáveis `--tela-*` e `--desenho-*`, nas cores da Homio. A exceção é a tela real
  do financeiro, que é uma captura e fica com as cores que o sistema tem
  ([decisão](decisoes/marca-so-da-homio.md)).
- **Contraste AA** (4,5 para 1 no texto). Alvo de toque de 44 px ou mais. Foco
  sempre visível.

### Letra

- **Montserrat** em tudo: título em 800 com o espaço entre letras fechado,
  parágrafo em 500 com entrelinha 1,6.
- **Nenhuma outra letra**, nem no destaque dos títulos (classe `grifo`, que só muda a
  cor) nem no "Stay" do cabeçalho ([decisão](decisoes/marca-so-da-homio.md)).

### Movimento

- Pouco, suave, ligado a uma ação de quem usa. Mola no que imita objeto.
- Animação sem fim só em `transform` e `opacity`, parada fora da tela.
- "Reduzir movimento" respeitado.
- **3D com moderação:** a maquete ao vivo em três lugares, topo, "Um dia" e chamada
  final. No resto são fotos dela, ou nada ([decisão](decisoes/maquete-em-3d.md)).
- O detalhe e os números das molas: [decisoes/movimento.md](decisoes/movimento.md).

### Sem JavaScript e no papel

- **O valor final já está escrito no HTML:** os números que contam e a conta da
  comissão. O movimento passa por cima.
- **Sem JavaScript a página se lê inteira e parada.** A classe `js` no `<html>`
  é o que liga os estados escondidos.
- **Sem o 3D a página continua completa.** Cada palco tem uma imagem da mesma cena.
- **No papel** (Ctrl+P) sai no claro, com os números no valor final e sem os
  controles de tela.

### Celular e tablet

- **O arranjo de cada seção em tela estreita mora junto dela,** em
  `css/secoes.css` (ou no bloco de ajustes do `css/style.css`, para o que veio da
  versão 1). O `celular/celular.css` guarda só o que o celular tem e o computador
  não: a etiqueta acima dos títulos, os planos que deslizam e o atalho de agendar.
- **Só uma lista desliza de lado no celular, a dos planos.** Na versão 1 eram quatro.
- **A lista dos planos tem a altura do plano que está na tela,** e não a do maior.
  Quem mede é o `interface/celular.js`. Sem JavaScript os três ficam com a altura do
  maior.
- **Nada some:** todo elemento do computador continua na página. Alvo de toque com
  44 px ou mais. Cor só por variável, com uma exceção: no alto contraste do Windows
  valem os nomes das cores do próprio sistema.
- **O que o HTML não tem, o JavaScript cria só no celular,** pelo
  `interface/celular.js`. Não há texto novo: é copiado da própria página.

### O HTML que o gerador aceita

O pacote do site sai do `index.html`. O gerador para, e diz o componente e a
linha, quando encontra algo que não sabe converter. Para não parar:

- `style=""` só com variáveis (`style="--k: 2"`). O resto vai no CSS.
- Imagem só de `assets/`, no `src` e no `srcset`.
- Link para fora só os três do checkout do Aura, com `target="_blank"` e
  `rel="noopener"`. Endereço novo entra na lista `EXTERNOS`, em
  `scripts/site-novo/html.cjs`. O link da agenda vira rota do site sozinho, e o
  do WhatsApp passa.
- Atributo com hífen só `aria-*`, `data-*` e os que o `html.cjs` conhece
  (`clip-path`, por exemplo). No SVG, cor e letra vão em classe, e não em
  atributo como `stroke-width`.
- Cada `id` uma vez só na página.
- Todo texto visível tem de estar em `scripts/site-novo/textos.cjs`, com o
  inglês, escrito igual ao do `index.html`. Número inteiro sozinho ("01", "147")
  não precisa. Imagem que muda com o idioma também mora lá: o `src` e o
  `srcset` dela, escritos como no `index.html`, com o arquivo do inglês ao
  lado. O que só existe na página avulsa (o `<head>`, a réplica do
  cabeçalho e o rodapé) tem o inglês em `scripts/idioma/avulsa.cjs`.
- No CSS: nenhuma regra dentro de outra, nenhum endereço fora de `assets/` e
  nenhum par de `@keyframes` com o mesmo nome.

### O JavaScript de `interface/`

Os mesmos arquivos rodam na página avulsa e no site da Homio, onde se troca de
página sem recarregar. Por isso todo arquivo da pasta:

- começa e termina com as mesmas linhas dos outros;
- procura elementos com `H.achar` e `H.acharTodos`, e não em `document`;
- escuta, espera e observa pelas funções do `nucleo.js` (`H.escutar`,
  `H.depois`, `H.noQuadro`, `H.observar`), que se desfazem sozinhas;
- devolve com `H.aoSair` o que mais deixou escrito nos elementos;
- não usa variável global.

Arquivo novo entra em três lugares: nos `<script>` do `index.html`, em `PARTES`
(`scripts/site-novo/gerar.cjs`) e em `scripts/site-novo/moldes/index.js`. O
gerador confere que os três dizem a mesma coisa.

O `celular.js` é o único arquivo da pasta que cria elementos: os botões de plano e
o atalho. (O `maquete.js` cria a tela do 3D, que não ocupa altura.) Os outros só mexem no que o HTML já tem. Ele tira o que criou quando
a tela deixa de ser a do celular e, com `H.aoSair`, quando a página é desligada.
Quem cria ou tira elemento que ocupa altura carrega antes do `adaptacao.js`
(seção 2, "Ordem dos scripts"). E quem mede um elemento que o `adaptacao.js`
desloca mede pelo lugar no layout, e não pela caixa na tela (seção 6, "Do
celular e do tablet").

### Trabalho

- **Nenhum ramo e nenhum envio ao `Homio-CRM/sitenovo` sem liberação explícita
  do dono do projeto.**
- Ferramentas em `scripts/`, com um comentário no começo dizendo o que fazem e
  como rodam. O que geram vai para `.tmp/`, que fica fora do git.
- A maquete é escrita em `scripts/tresd/` e gravada em `assets/tresd/` por
  `gerar.cjs` (o arquivo 3D) e `imagens.cjs` (as fotos dela).
- Os desenhos das fichas são escritos em `scripts/desenhos/fichas.cjs` e
  gravados no `index.html` pelo `desenhos.cjs`. O SVG de lá não se edita à mão.
- Mudou a página: rodar a conferência, refazer a página em inglês
  (`node scripts/idioma/ingles.cjs`) e refazer o pacote
  (`node scripts/site-novo/gerar.cjs`). O `en/index.html` não se edita à mão.
- Conversa, comentários e documentos em português.

---

## 4. Como testar

### À mão, pelo Live Server

- **Recarregar no meio da página:** volta ao topo.
- **Topo:** a pousada aparece logo, já acesa, e o texto entra em sequência assim que a
  letra chega. Primeiro a pousada é uma imagem; o 3D toma o lugar dela sem que se note, e a pousada passa a balançar
  devagar, sozinha, com água, fumaça, vento, fogo e vaga-lumes. O mouse não mexe nela. Os dois botões cabem na primeira tela.
- **O problema:** a pousada chega apagada, com as situações em cinza, e se acende
  sozinha uma vez, com as cinco soluções. Depois disso quem manda é o interruptor,
  com o mouse, o dedo, Enter ou Espaço.
- **Um dia:** a maquete fica parada na tela e a câmera vai ao lugar de cada passo. As
  reservas chegam dos canais; o caminho até o chalé se ilumina e a porta abre; as
  unidades mudam de cor (a limpar, em limpeza, pronta); o sol dá a volta e a diária
  muda; as unidades se alinham e viram as barras do mês. No celular a maquete fica no
  alto da tela e os passos passam embaixo.
- **O calendário do primeiro passo:** os três canais se revezam, uma volta a cada
  3,9 s. Com o mouse na grade, pisca só a reserva apontada e o canal dela.
- **Reservas diretas:** arrastar o controle da diária faz os valores rolarem e as
  barras seguirem. Pelo teclado, as setas mudam de R$ 10 em R$ 10, Home vai a R$ 150
  e End a R$ 4.000. Até o primeiro uso, o botão do controle desliza e volta, sem
  mudar o valor.
- **Quadro de chaves:** ao chegar, a primeira ficha está aberta. Tocar numa chave
  abre a dela e fecha a anterior. A chave balança com o toque ou o mouse. As setas do
  teclado andam pelos ganchos. No celular são três por linha, e a ficha abre logo
  embaixo da linha tocada.
- **Planos:** três cartões lado a lado, com o Core em destaque. No celular, três
  botões no alto mostram o nome e o preço de cada plano, e os cartões deslizam de
  lado, abrindo no Core. A lista tem a altura do plano que está na tela. Cada botão
  abre o checkout do Aura em outra aba.
- **Dúvidas:** abrem e fecham com mola, com o mouse e com Enter ou Espaço. Outro
  clique no meio do caminho inverte sem salto.
- **Agendar:** a maquete à noite, toda acesa. "Agendar demonstração" sai para a
  agenda da Homio. O WhatsApp abre em outra aba, com a mensagem pronta.
- **Idioma:** o botão "EN" do menu (no celular, dentro do menu) troca a página
  para o inglês, na mesma aba e na mesma seção em que a leitura estava; "PT"
  volta. Na página em inglês a conta escreve "R$ 1,500".
- **No celular** (até 640 px): o atalho "Agendar demonstração" flutua no pé da tela.
  Aparece depois do topo, some enquanto os planos estão na tela e some de vez quando
  a chamada final chega. Girando o celular, ele some.
- **Janela mudando de largura:** sem tranco.
- **Ctrl+P:** sai no claro, com os números no valor final, as soluções à vista e as
  doze ferramentas em texto. A maquete não vai para o papel.
- **JavaScript desligado e "reduzir movimento":** tudo à vista, com a imagem no lugar
  da maquete. Sem JavaScript o interruptor some, porque a seção já vem acesa, e as doze
  fichas ficam abertas.

### As ferramentas

Todas rodam em Node (20 ou mais novo), com o Chrome, de qualquer pasta. Na
primeira vez no computador: `npm install --prefix scripts/sonda` e, para o
gerador do pacote, `npm install --prefix scripts/site-novo`. Para refazer a maquete,
`npm ci --prefix scripts/tresd`. O que as ferramentas geram vai para `.tmp/`.

As três de todo dia:

| Ferramenta | Para quê | O que responde |
| --- | --- | --- |
| `node scripts/conferir/conferir.cjs` | O combinado funciona? Estrutura, os dados do Aura (preços, prazos, depoimentos palavra por palavra, perguntas), o que não pode aparecer, links, topo, interruptor, os cinco passos de "Um dia", calendário, conta, chaves, planos, dúvidas, agendar, rolagem, menu, recarregar, janela mudando de tamanho, celular, link direto, "reduzir movimento", sem JavaScript e abrir do disco | Uma linha por item: "ok", "FALHOU" ou "AVISO". Relatório e fotos em `.tmp/conferir/`. Sai com código 1 se algo falhar. São 54 itens. Dá para rodar em pedaços: `--parte computador`, `celular`, `janela` ou `situacoes` |
| `node scripts/varrer/varrer.cjs [larguras] [altura]` | Nove larguras, de 320 a 1920 px: erro de JavaScript, transbordo, texto cortado, bloco escondido, contraste, alvo de toque, foco sem marca e estrutura (id repetido, âncora sem destino, imagem sem `alt`) | "limpo" ou a lista de achados por largura, em `.tmp/varrer/relatorio.txt`. Sai com 1 se achar algo |
| `node scripts/varrer/casos.cjs [casos]` | Situações de uso: menu pelo teclado e com o celular deitado, dúvidas e conta pelo teclado, número que conta no celular, botão com o mouse, alto contraste, letra, imprimir, voltar pelo navegador, âncora quebrada, sem JavaScript, peso e rolagem. Com `--lista`, só mostra quais são; com `--site <endereço>`, testa a página publicada | "ok", "DEFEITO" ou "nota" por medida, em `.tmp/varrer/casos.txt`. O PDF da impressão e as fotos das folhas ficam ao lado |

A prova das próprias ferramentas: `node scripts/conferir/plantados.cjs` faz uma
cópia da página na pasta temporária do sistema, planta um defeito de cada vez
nela e roda a ferramenta que devia acusar. Para cada defeito diz "acusou" ou
"NÃO ACUSOU". São 25 defeitos e um controle, que é uma cópia sem
defeito e tem de passar por cinco ferramentas. Os da versão 2 são o `n2` (o
interruptor que não acende), o `n3` (a chave que não abre), o `n4` (depoimento
trocado de dono), o `n5` (outra letra) e o `n6` (nome que não cabe no chaveiro).
Aceita uma lista (`n2,n3`), e dá para dividir em até três rodadas juntas. Com `--lista`, a ferramenta só mostra os defeitos e quem tem de acusar cada um,
sem abrir o Chrome. Rodar quando uma ferramenta de conferência mudar: uma
ferramenta que diz "tudo certo" só vale se disser "errado" quando a página está
errada.

Sondas, para dúvidas pontuais:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/foto.cjs` | fotografa a página como a pessoa vê: a primeira tela, uma seção (`--seletor "#planos"`) ou tudo (`--telas`), na largura pedida. O padrão é "reduzir movimento"; com `--movimento`, com as animações. `--arquivo 404.html` fotografa a página 404 |
| `node scripts/fotos-das-partes.cjs` | fotografa a página viva, com o movimento e a maquete 3D ligados, uma foto por parte: o problema apagado e aceso, cada passo de "Um dia" e as outras seções. `--largura`, `--altura` e `--ingles` mudam a janela e o idioma. Sai em `.tmp/partes/`. Com `--projeto`, grava as fotos de `projetos/versao-2/` |
| `node scripts/celular/prancha.cjs` | fotografa a página no tamanho de um celular (390 por 844, se nada for pedido), tela por tela, e junta as telas em pranchas, que são imagens com várias telas lado a lado: a página inteira em poucas imagens. `--largura` e `--altura` mudam o tamanho (768 e 1024 dão o tablet em pé), `--por 6` põe seis telas em cada prancha, `--seletor "#planos"` fotografa só a seção, e `--arquivo en/index.html --nome ingles`, a página em inglês. O padrão é "reduzir movimento"; com `--movimento`, com as animações. Sai em `.tmp/celular/` |
| `node scripts/celular/fileira.cjs` | fotografa, um por um, os cartões da lista que desliza de lado no celular, a dos planos. A prancha não os alcança: ela rola a página para baixo e só vê o cartão que está à vista. Junta os cartões numa imagem, em `.tmp/celular/`, e diz quantos achou, a altura deles e qual aba ou ponto ficou marcado em cada parada. Confere também o pé do cartão da vez: cortado, quando o conteúdo passa da caixa do cartão, em qualquer lista; e vazio, quando a caixa passa mais de 3 px do fim do conteúdo, só na lista dos planos, que tem a altura do plano da vez. Sai com código 1 se a marca não for a do próprio cartão, se um cartão sair cortado ou se a lista dos planos deixar pé vazio. |
| `node scripts/celular/medir.cjs "seletor" --larguras 320,360,390,430` | mede uma peça em várias larguras de tela: a largura e a altura da caixa, o tamanho da letra, em quantas linhas o texto ficou e se ele passa da caixa. Seletor é o nome com que o CSS aponta um elemento, como `".hero__acoes .btn"`. Só lê |
| `node scripts/celular/regras.cjs "seletor"` | mostra todas as regras de CSS que citam um seletor, nas folhas da página, com a folha, a linha e a condição de tela de cada uma. Serve para ver o que as outras folhas já dizem de um bloco antes de mexer nele. Não abre o Chrome |
| `node scripts/celular/animacoes.cjs` | para em cada seção, em 390 px de largura, e diz quais animações estão rodando, com o nome de cada uma e a peça em que ela roda: na tela, fora da tela ou de lado, que é o caso do cartão que espera o gesto numa lista que desliza. O `peso.cjs` só dá a conta: esta diz quais são. Com `--largura 1440`, no computador. Só lê |
| `node scripts/sonda/sonda3.cjs [casos]` | `entrada` (o topo, quadro a quadro), `larguras` (a janela encolhe de 1920 a 280 px, de 20 em 20: onde transborda e onde um tamanho dá salto), `voltar` e `rolagem` |
| `node scripts/sonda/peso.cjs [largura] [lentidão] [pasta]` | quadros por segundo e trabalho por seção, e animações rodando fora da tela. Compara com outra cópia da página |
| `node scripts/sonda/aparelhos.cjs [aparelhos]` | a página nos modos de celular do Chrome, em pé e deitados, com fotos tela por tela e, por aparelho: sobra de largura, menor letra, toque pequeno, texto encostado na borda e palavra partida |
| `node scripts/sonda/medir.cjs` | uma medida avulsa, feita dentro da página |
| `node scripts/sonda/recorte.cjs` | um detalhe ampliado (o calendário, a conta, um cartão) |
| `node scripts/sonda/pdf-foto.cjs` | uma foto de cada folha de um PDF |
| `node scripts/texto/texto-da-pagina.cjs` | despeja o texto visível, conta palavras por seção e avisa de travessão e do nome antigo fora da nota. Não abre o Chrome |

A página em inglês e o botão de idioma:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/idioma/ingles.cjs` | refaz o `en/index.html` a partir do `index.html`, com o inglês de `scripts/site-novo/textos.cjs` (as seções) e de `scripts/idioma/avulsa.cjs` (cabeçalho, rodapé e `<head>`). Para e diz qual, se um texto ficou sem inglês. Não abre o Chrome |
| `node scripts/idioma/ingles.cjs --conferir` | só diz se o `en/index.html` está em dia. A conferência de todo dia já roda isto |
| `node scripts/idioma/provar.cjs` | clica no botão de idioma no Chrome: ida e volta no computador e no celular, no meio da leitura, sem JavaScript e com a página aberta do disco. Leva um minuto |
| `node scripts/idioma/copia.cjs` | faz, na pasta temporária do sistema, uma cópia em que o `index.html` é o inglês, e diz onde. Com ela, `varrer.cjs --pasta <cópia>` e `sonda3.cjs larguras --pasta <cópia>` medem o layout com o texto em inglês |

Os desenhos das fichas de ferramentas:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/desenhos/desenhos.cjs` | grava no `index.html` os doze desenhos escritos em `fichas.cjs` |
| `node scripts/desenhos/desenhos.cjs --conferir` | diz se o `index.html` está em dia com `fichas.cjs` |
| `node scripts/desenhos/desenhos.cjs --galeria` | todos lado a lado, numa foto. `--foto 9` fotografa um só, de perto; `--tira 1-3`, três de cada vez. Com `--ingles` no fim, os rótulos saem em inglês |
| `node scripts/desenhos/desenhos.cjs --medir` | mede de novo a letra (`medidas.json`), se a fonte da página mudar |

A maquete em 3D ([decisão](decisoes/maquete-em-3d.md)):

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/tresd/gerar.cjs` | refaz o `assets/tresd/maquete.js` a partir do modelo e diz o peso. Para se passar de 200 KB compactados. Com `--conferir`, só diz se está em dia |
| `node scripts/tresd/imagens.cjs` | refaz as fotos da maquete, com a mesma câmera de cada cena |
| `node scripts/tresd/provar.cjs` | mede os quadros por segundo de cada cena, no computador e num celular simulado, e confere o freio: parada fora da tela, perda da placa de vídeo, arquivo que não chega e a troca pela imagem |
| `node scripts/tresd/carregar.cjs` | mede quanto o 3D do topo leva para aparecer, etapa por etapa, no computador e num celular simulado, com a internet limitada. Com `--pasta`, mede outra cópia, para comparar |

Os textos das duas versões da página: `node scripts/conferir/textos-da-versao-1.cjs <pasta da versão 1>`
diz o que saiu e o que entrou. A resposta certa é "Nada perdido, nada inventado".

Imagens:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/firefox/firefox.cjs` | abre a página no Firefox sem janela, em 1366 e 390 px, nos dois idiomas, e confere erro de JavaScript, transbordo, letra (nenhuma além da Montserrat), grifo partido, maquete, interruptor, calendário, conta, chaves, dúvidas, planos e botão de idioma. Depois fotografa em `.tmp/firefox/`. `--sem-fotos` pula as fotos; `--computador` e `--celular` fazem um tamanho só |
| `node scripts/marca/reduzir-foto.cjs` | reduz uma foto ou captura de tela e grava em WebP. Foi o que fez as duas versões da tela do financeiro |
| `node scripts/marca/tela-em-ingles.cjs` | faz a tela do financeiro em inglês a partir da captura real: troca só as palavras e o formato dos números. Precisa de internet. Com `--conferir`, grava as duas telas lado a lado em `.tmp/tela-en/` |
| `node scripts/marca/reduzir-imagem.cjs` | reduz uma imagem da marca, em PNG |
| `node scripts/marca/previa-do-link.cjs` | faz a imagem que aparece ao compartilhar o link, de 1200 por 630 px: o título com a maquete embaixo. Ainda não foi gravada em `assets/` (TAREFAS) |
| `node scripts/marca/desfocar-fundo.cjs` | desfoca o fundo de um retrato. Fica pronta para quando houver foto de quem dá depoimento |

Em vários navegadores:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/navegadores/navegadores.cjs` | abre a página em cada navegador que há no computador (Chrome, Edge, Firefox e os que o `baixar.cjs` traz), como computador e como três celulares, segue o mesmo roteiro em todos, conta os quadros por segundo em cada momento e confere cada movimento. No celular confere também se a lista dos planos tem a altura do plano da vez, sem cartão com o pé cortado nem vazio. Com `--site <endereço>`, mede a página publicada. Com `--janela`, abre a janela do navegador. Com `--telas`, desce a página de tela em tela e fotografa tudo. O resumo sai em `.tmp/navegadores/`. De 2 a 3 minutos por navegador e aparelho ([decisão](decisoes/navegadores.md)) |
| `node scripts/navegadores/roda.cjs` | desce a página com a roda do mouse no Chrome, no Firefox e no WebKit, devagar e depressa, e conta quantas vezes a rolagem andou para trás sem ninguém pedir. Com `--site <endereço>`, na página publicada. Com `--sem-ancora`, desliga a âncora de rolagem do navegador na página aberta, para provar a causa. Com `--css "regra"`, prova um conserto sem mexer em arquivo. Com `--controle`, mede numa página em branco, que é a régua da ferramenta. Cerca de 1 minuto e meio por navegador |
| `node scripts/navegadores/plantado.cjs` | a prova das duas ferramentas acima: planta numa cópia da página um recuo de 40 px depois de cada rolagem e vê se a roda do mouse e a rodada de tela em tela acusam. Rodar depois de mexer nelas. Perto de 7 minutos e meio |
| `node scripts/navegadores/saidas.cjs` | pede cada endereço para onde a página manda o visitante (o checkout do Aura, a agenda da Homio, os links do cabeçalho e do rodapé) e diz o que respondeu. Não clica nem preenche nada |
| `node scripts/navegadores/baixar.cjs todos` | traz para a pasta temporária do sistema os navegadores que não estão instalados: Brave, Opera, Vivaldi, LibreWolf, Zen e o WebKit, que é o motor do Safari. Nada é instalado. Com `--apagar`, tira tudo |

O WebKit precisa, uma vez, de `npm ci --prefix scripts/navegadores`.

Para o site da Homio: seção 5.

Quem mede tempo (conferência, casos, peso) roda com o computador livre, no
máximo três testes juntos. Se um item de movimento falhar com a máquina ocupada,
repetir antes de mexer no código, e dizer que repetiu. A medição em vários
navegadores pede mais: um navegador por vez, e nenhum outro comando rodando junto
(seção 6, "Da medição em vários navegadores").

---

## 5. O pacote para o site da Homio

A arquitetura e o porquê de cada nome estão em
[decisoes/site-da-homio.md](decisoes/site-da-homio.md). O que o pacote traz e
como se comporta lá, no [LEIA-ME do pacote](site-novo/LEIA-ME.md). Aqui, o uso.

### Gerar

```sh
node scripts/site-novo/gerar.cjs              refaz site-novo/arquivos/
node scripts/site-novo/gerar.cjs --conferir   só diz se o pacote está em dia
```

O gerador converte o `index.html` em componentes, os textos em dicionário
(português e inglês), as folhas de estilo numa só e os arquivos de `interface/`
em módulos. Se um texto da página não bate com o `scripts/site-novo/textos.cjs`,
ele para e diz qual: acerte lá, nos dois idiomas.

O inglês é proposta. Onde o português é o do site do Aura, o inglês é o que o
Aura publica, com ajustes (Homio Stay no lugar de Aura, sem travessão, 15% de
comissão, preços em reais). O resto é tradução nossa. Ninguém aprovou ainda.

### Instalar

```sh
node site-novo/instalar.cjs "C:\caminho\do\site" --conferir   só mostra o que faria
node site-novo/instalar.cjs "C:\caminho\do\site"              instala em /stay e /en/stay
```

O instalador copia os arquivos e acrescenta três trechos no site (duas linhas no
`App.tsx` e a página no `scripts/rotas.js`). Não usa o git, não cria ramo e não
publica. Depois, na pasta do site: `npm run build`, `npm run acessibilidade` e
`npm run dev`.

### Provar

```sh
node scripts/site-novo/provar.cjs "C:\caminho\do\site"
node scripts/site-novo/provar-instalador.cjs "C:\caminho\do\site"
```

O primeiro abre o site com a landing instalada e compara com a nossa página,
medida por medida, além de testar menu, âncoras, idioma, botões e a troca de
página. O segundo prova as travas do instalador numa cópia descartável.

O primeiro rodou inteiro com a versão 2, em 29/12/2026. O segundo não foi repetido, porque
o instalador não mudou. O resultado e o que não foi provado estão no
[LEIA-ME do pacote](site-novo/LEIA-ME.md).

### O que não fazer

- **Não criar o ramo `pagina-homio-stay` nem enviar nada ao `Homio-CRM/sitenovo`
  enquanto o dono do projeto não liberar.** A proibição é dele, de 23/12/2026, e
  vale para qualquer pessoa ou sessão que pegue este repositório.
- **Não instalar na pasta de trabalho do site** para "só testar". O teste se faz
  numa cópia, na pasta temporária do sistema.
- **Não editar `site-novo/arquivos/` à mão.** A próxima rodada do gerador desfaz.
- **Não publicar na Vercel.** Também é do dono do projeto.

O passo a passo de quando o ramo for liberado está em
[decisoes/site-da-homio.md](decisoes/site-da-homio.md).

---

## 6. Armadilhas já pagas

### Do computador e da pasta

- **O Node já está instalado** (versão 26, desde 29/12/2026), em
  `C:\Program Files\nodejs`. Um terminal aberto antes da instalação pode não achar o
  comando: abrir outro.
- **A versão 1 ficava dentro do OneDrive**, que segura o arquivo enquanto sincroniza:
  gravação que falha com `EBUSY` ou `EPERM` pede esperar dois segundos e repetir. A
  versão 2 está fora dele. O que é volumoso e descartável (perfil do Chrome, cópia do
  site para teste) continua indo para a pasta temporária do sistema.
- **A página 404 não abre direito do disco.** Os caminhos dela começam com `/`,
  porque na Vercel ela aparece em qualquer endereço. Para ver:
  `node scripts/foto.cjs --arquivo 404.html`.
- **Na Vercel maiúscula conta**, e só sobe o que está no git. Uma pasta `public/`
  mudaria o que ela serve.

### Da página

- **Cena escura no HTML.** O bloco escuro (topo, faixa das reservas diretas e
  cartão de agendar) leva `class="cena-escura"`. A página só tem o tema claro,
  então essa classe é o único jeito de ter cor escura.
- **A transição de entrada vence a do mouse.** Quem tem `data-revelar` recebe do
  `interface/interface.css` uma `transition` que ganha da transição escrita no
  componente: o cartão pulava em vez de subir com o mouse em cima. Os perfis e os
  planos resolvem repetindo a lista da entrada junto com a do mouse
  (`.js .perfis .perfil` e `.js .planos__lista .plano`, no `css/style.css`). Se a
  lista mudar no `interface.css`, muda nesses dois lugares. Cartão novo com
  `data-revelar` e efeito de mouse precisa do mesmo cuidado.
- **Regra com `.js` na frente pesa mais.** Uma `.js .peca { display: flex }` vence a
  `.peca { display: none }` da impressão, e a peça sai no papel. Toda regra que liga
  algo com `.js`, ou com uma classe que o JavaScript põe, precisa do par dela no bloco
  de impressão, com o mesmo peso.
- **Nada entra nos 6% de baixo da janela** (`interface/revelar.js`). Um
  `data-revelar` no pé de um bloco que cabe inteiro na tela pode ficar à vista e
  apagado até a pessoa rolar.
- **Medida nova no celular** entra junto da seção, em `css/secoes.css`. A que cresce
  com a tela fica na forma `calc(a + var(--cel) * b)`: `a` é o valor em 360 px e
  `a + b`, o de 640 px. A `--cel` só existe até 640 px.
- **A condição de tela da folha do celular fica dentro do arquivo,** e não no
  atributo `media` da linha do HTML que liga a folha. O gerador do pacote junta
  as folhas num arquivo só, e o atributo se perderia. Pelo mesmo motivo a folha
  não pode ter regra dentro de regra nem endereço fora de `assets/`: o gerador
  para.
- **Ordem dos blocos por largura:** do maior para o menor, e o celular deitado no fim.
  Com o mesmo peso vale a regra que vem depois. O celular deitado é uma regra por
  altura (`(orientation: landscape) and (max-height: 500px) and (max-width: 960px)`).
- **Pasta nova da página entra nas listas das ferramentas.** A pasta `celular`
  precisou entrar em seis lugares: `PASTAS`, em `scripts/idioma/ingles.cjs` e em
  `scripts/idioma/copia.cjs`; `DA_PAGINA`, em `scripts/conferir/plantados.cjs` e
  em `scripts/navegadores/plantado.cjs`; `FOLHAS`, em
  `scripts/site-novo/gerar.cjs`; e `FOLHA`, em `scripts/site-novo/js.cjs`. Quem
  criar outra pasta de página precisa pôr nas mesmas. Sem isso, no caso da
  `celular`, a página em inglês não acharia a folha, as cópias de teste sairiam
  sem a pasta e o gerador do pacote pararia. Na Vercel a pasta sobe sozinha: o
  `.vercelignore` só diz o que fica de fora.
- **O calendário de reservas é plano, de propósito.** Inclinado em 3D, a letra saía
  embaçada. Não pôr inclinação nem ampliação nele: a conferência acusa. **O pisca é
  troca de cor na barra, nunca uma camada animada por reserva:** com uma camada em cada
  uma, a placa de vídeo empilhava 56 imagens. Mexeu nele: medir com
  `node scripts/sonda/fps.cjs`.
- **Números escritos pelo CSS.** Os dias do calendário de reservas saem de um contador
  do CSS, e os dias e as diárias do calendário de tarifas vêm de atributos `data-*`.
  Não são texto: não passam pela tradução nem pela busca da página.
- **A conta da comissão arredonda.** A parte da agência é 15% arredondado para o
  real, e o dono fica com o resto, para as duas partes somarem a diária (em
  R$ 150, R$ 23 e R$ 127). O valor rolando não é lido em voz alta a cada
  mudança: quem usa leitor de tela ouve o valor pelo próprio controle.
- **O sinal de "−10%"** no desenho das tarifas é o sinal de menos, e não um
  travessão. A conferência não o acusa.
- **Dúvidas.** Sem JavaScript valem os `<details>` do navegador. Com ele, o
  `open` só sai no fim do fechamento; enquanto fecha, o item leva a classe
  `fechando`.
- **Animação sem fim nova.** Só `transform` e `opacity`, e o bloco dela entra em
  `BLOCOS`, no `interface/descanso.js`, e na cópia dessa lista que o
  `scripts/navegadores/roteiro.cjs` guarda. O bloco é o menor que contém a
  animação: se ela roda numa peça pequena dentro de um cartão alto, o bloco é a
  peça, e não o cartão (mais abaixo, em "Do celular e do tablet").
- **Dois `@keyframes` com o mesmo nome:** o segundo vale por cima do primeiro, na
  página inteira, sem aviso. Antes de criar um, procurar o nome no
  `css/style.css`. O gerador do pacote para se achar dois iguais.
- **Brilho dentro de caixa.** `overflow: hidden` deixa a caixa rolar por dentro
  quando o navegador leva um trecho dela para o meio da tela. Cena com brilho
  corta com `overflow: clip`.
- **Degradê em texto some no papel** sem os fundos: texto com
  `background-clip: text` precisa voltar à cor comum no bloco de impressão.
- **`calc()` sem unidade** em `stroke-dashoffset` quebra no Firefox: terminar em
  `* 1px`.
- **O grifo não quebra no meio** (`white-space: nowrap`). Em inglês, em 390 px, ele se
  partia em duas linhas. Grifo novo tem de ser curto. Mexeu em título:
  `node scripts/firefox/firefox.cjs`.
- **Risco de 1 px feito com degradê repetido some** em algumas larguras, quando
  cai entre dois pontos da tela. A régua da conta usa um fundo de 1 px por risco.
- **Palavra com hífen quebra no hífen.** No inglês, "lock‑in" leva o hífen que
  não quebra (`\u2011` no dicionário), para não sobrar "lock-" no fim da linha.
- **`chegada.js` é o último** script do sistema: sem o aviso dele, a página tira
  a classe `js` depois de 1 s e mostra tudo parado.
- **A Montserrat mora em `assets/fontes/`** e é pedida pelo `tema/letra.css`. Não voltar ao
  Google Fonts: a página esperava por ele em branco
  ([decisão](decisoes/pagina-leve.md)).
- **Na impressão a maquete, os desenhos e a tela real somem.** Fica o texto.

### Da versão 2

- **O 3D do topo entra igual à imagem.** Mesma câmera e janelas já acesas: a troca não
  aparece. Até 30/12/2026 ele entrava apagado e acendia as janelas uma a uma, o que
  parecia demora. Só a chamada final ainda acende assim.
- **Imagem e cena ao vivo têm a mesma câmera.** A imagem só se apaga quando a tela 3D
  já desenhou. Mudou a câmera ou o modelo: refazer o arquivo 3D e as imagens, os dois,
  senão a troca dá um salto.
- **A moldura da maquete não tira a altura da foto.** A do celular e a do computador têm
  proporções diferentes, e a do outro tamanho chega um instante depois de a janela cruzar
  640 px. Até 31/12/2026 a página saltava 286 px nessa hora, e a falha parecia só
  computador ocupado, porque nem sempre aparecia. A foto agora preenche a moldura
  (`.palco__foto`, em `css/secoes.css`).
- **O interruptor sem JavaScript não faz nada.** Ficava à vista mesmo assim. Hoje some,
  e a seção vem acesa.
- **O toque no instante em que a pousada se acendia sozinha apagava tudo.** Quem tocou
  queria acender: até meio segundo depois do acendimento sozinho, o toque não apaga.
- **`position: sticky` para de funcionar** se um elemento em volta ganha
  `overflow: hidden`. É o que segura a maquete em "Um dia" e o título das dúvidas. Para
  cortar o que sobra, usar `overflow: clip`.
- **Uma cena 3D por página.** A tela é uma só e muda de palco. Palco novo: uma
  `<div class="palco" data-cena="...">` com a imagem dentro.
- **Nome de ferramenta mora num chaveiro estreito.** No celular são três por linha, e
  uma palavra comprida não quebra. Nome novo: `node scripts/sonda/sonda3.cjs larguras`.
- **No celular simulado, rolar vem primeiro.** Enquanto o dedo rola, a maquete desenha
  um quadro sim, outro não. Com todos os quadros, a rolagem engasgava.

### Do celular e do tablet

Vistas em 25/12/2026, na versão 1. "Lista que desliza" é a lista de cartões lado a
lado que anda com o dedo, um cartão por vez. Na versão 2 é uma só, a dos planos.

- **Quem cria ou tira elemento carrega antes do `adaptacao.js`.** As abas e os
  pontos ocupam altura. Com o `celular.js` depois do `adaptacao.js`, a leitura
  saía do lugar quando a janela cruzava 640 px: o trecho era reposto antes de a
  página chegar à forma final. A ordem está na seção 2.
- **Cartão de lista que desliza não pode esperar a entrada ao rolar.** Os
  cartões têm `data-revelar`, e a entrada (`interface/revelar.js`) só acende o
  que chega à tela. O que espera o gesto, à direita, ficaria apagado. A folha
  acende todos de saída (`opacity: 1`). O que há dentro de cada cartão continua
  esperando ele chegar à vista.
- **Mesmo aceso, o cartão que espera o gesto fica sem a classe `visivel`** até
  chegar à tela. Ferramenta que conta `[data-revelar]:not(.visivel)` depois de
  descer a página precisa, antes, ir até cada um desses cartões, deslizando a
  lista. É o que fazem a ferramenta dos navegadores (`deslizarFileiras`) e a
  prova do pacote (`percorrer`, que leva cada bloco à tela com
  `scrollIntoView`).
- **Elemento criado depois da carga fica fora do `inert` do menu.** Com o menu
  do celular aberto, a réplica do cabeçalho deixa o resto da página sem foco e
  sem toque (o atributo `inert`), numa lista feita quando a página carrega. O
  atalho nasce depois e não entra nela. Por isso ele copia o `inert` do vizinho,
  o botão de voltar ao topo, e acompanha cada mudança. No site da Homio o menu é
  outro, e isso não foi visto lá (TAREFAS 2.8).
- **Contar "à vista" só pela altura acusa a ponta do cartão seguinte.** Numa
  lista que desliza, a ponta do cartão seguinte está na altura da tela, mas quem
  está dentro dele ainda não foi visto. A ferramenta dos navegadores passou a
  contar pela área: 15% do elemento na tela, contando a largura
  (`scripts/navegadores/roteiro.cjs`).
- **Animação "de lado" não é animação fora da tela.** O `peso.cjs` conta como
  fora da tela a peça que está inteira acima ou abaixo dela. O cartão que espera
  o gesto, à direita, está na altura da tela e não entra nessa conta. Para ver o
  que roda ali: `node scripts/celular/animacoes.cjs`.
- **Numa lista que desliza, todo cartão fica com a altura do maior.** Nos
  planos isso deixava o Core, que traz menos itens, com uns 80 px de vazio no
  pé. A lista dos planos passou a ter a altura do plano que está na tela
  (`--altura: da-vez`): o `interface/celular.js` mede cada plano e escreve a
  altura na variável `--altura-da-vez`, e cada cartão a usa como teto
  (`max-height`), cortando o que passar (`overflow: clip`). Três cuidados de
  quem mexer. A altura da caixa do cartão não serve de medida, porque na lista
  ela já vem esticada ou cortada: mede-se até o pé do último filho que ocupa
  lugar, mais o respiro e a borda de baixo. Se a medida sair menor que o
  conteúdo, o cartão corta o próprio pé, e some texto do plano. E a letra da
  página chega depois da primeira medida: com ela as linhas quebram em outro
  lugar, e o arquivo mede de novo (`H.comFontes`). Quem confere:
  `node scripts/celular/fileira.cjs --lista ".planos__lista"`.
- **A caixa na tela não diz onde o cartão fica enquanto a janela muda de
  tamanho.** O `interface/adaptacao.js` leva cada cartão ao lugar novo com um
  deslocamento animado (`transform`), e no meio do caminho a caixa na tela
  (`getBoundingClientRect`) ainda está entre um lugar e o outro. O
  `interface/celular.js` media assim as paradas da lista: depois de alargar e
  estreitar a janela, a parte marcada dos planos podia ficar no plano errado.
  Passou a medir pelo lugar no layout (`offsetLeft` e `offsetTop`), as paradas e
  a altura de cada plano.
- **A prancha não alcança o cartão que espera o gesto.** Ela rola a página para
  baixo e fotografa o cartão que está à vista em cada lista. Para ver os outros:
  `node scripts/celular/fileira.cjs`.
- **Uma rodada do `prancha.cjs` travou** por mais de meia hora, sem escrever
  nada. Foi parada e repetida, e saiu em menos de um minuto. Não se achou a
  causa. Demorou muito mais que o costume: parar e repetir antes de procurar
  defeito na página.
- **Nesta pasta convivem dois fins de linha.** O git deste computador entrega os
  arquivos com o fim de linha do Windows (CRLF), e as ferramentas de edição e os
  scripts de Node gravam com o comum (LF). Arquivo que ninguém regravou desde
  que o git o entregou, como o `interface/nucleo.js` e o `interface/adaptacao.js`,
  tem CRLF. Os que foram regravados, como o `index.html`, o `css/style.css` e o
  `celular/celular.css`, têm LF. Um script que troca um trecho de várias linhas,
  escrito com um fim de linha, não acha o trecho no arquivo que tem o outro.
  Aconteceu no `interface/nucleo.js`. Trocar com a ferramenta de edição, ou
  olhar o fim de linha do arquivo antes de escrever o trecho.

### Dos desenhos das fichas

- A largura de cada etiqueta vem da medida da letra (`medidas.json`), pelo
  idioma mais comprido. Rótulo que não cabe para a ferramenta, com o nome dele.
- O desenho é o mesmo nos dois idiomas: em inglês algumas etiquetas ficam com
  folga.
- A menor letra dos desenhos tem 11,5 px numa tela de 1366 px. Em 1024 px, com
  três fichas por vez, cai para 9,4 px, e no celular para perto de 9 px. No
  celular a ficha não encolhe abaixo de 300 px por isso.
- Os `id` das peças levam o número da ficha: não se repetem na página.

### Do pacote

- **Texto repetido com inglês diferente.** As iniciais dos dias da semana do
  calendário (o "S" de segunda, de sexta e de sábado) usam uma linha para cada vez no
  `textos.cjs`, na ordem da página. Mudou os dias do mapa: rever essas linhas.
- **Classe de estado nova.** Se surgir uma classe que o JavaScript põe e o CSS
  esconde sem ela, ela entra em `assumirPaginaPronta`
  (`scripts/site-novo/moldes/HomioStayPage.tsx`). Hoje são duas: `visivel` e
  `vista`. Sem isso, no site, o bloco ficaria apagado para quem chega com o HTML
  já pronto.
- **Imagem nova** entra sozinha no pacote, se vier de `assets/`. Dois arquivos
  com o mesmo nome em pastas diferentes param o gerador, porque iriam para o
  mesmo lugar no site.
- **Mudou o preço no Aura:** além da página e da conferência, o título e a
  descrição de busca citam "a partir de R$ 147" (no `<head>` do `index.html` e
  no `site-novo/instalar.cjs`).

### Dos testes

- **Teste demais ao mesmo tempo dá falha falsa.** Em 23/12/2026, com vários
  Chromes abertos, as duas primeiras rodadas da conferência deram 6 e 2 falhas
  que eram do teste, e não da página. No máximo três testes juntos. Falhou:
  repetir com o computador livre antes de mexer no código.
- **Espera por relógio também dá falha falsa.** Ao rolar ou animar num teste,
  esperar quadros desenhados e avisos da página, e não só milissegundos.
- **As cenas dos cartões (`.cena`)** têm o quadro final no HTML e o movimento no CSS. A
  regra que liga todas usa `:where`, que não pesa na disputa: com `:is` no lugar, ela
  apaga o nome das animações e tudo fica parado, sem erro nenhum. A conferência acusa
  cena parada ou andando fora da tela.
- **Sem JavaScript a página rola macio:** medida que rola e lê a posição em
  seguida lê o lugar antigo. Pedir `behavior: 'instant'`.
- **Foto da maquete ao vivo** se tira da janela, que é o que o `scripts/foto.cjs` faz
  com `--movimento`. Sem essa opção a foto sai com "reduzir movimento", e aparece a
  imagem, não o 3D.
- **Peso de letra não usado não carrega.** Perguntar se um peso carregou antes
  de algum texto com ele aparecer dá alarme falso.
- **A lista de palavras proibidas tem uma exceção.** A conferência acusa
  palavras que vieram da landing irmã, e deixa passar o nome da cidade de um dos
  depoimentos. Está no começo do `scripts/conferir/roteiro.js`.
- **Alarmes falsos já acertados na varredura:** o foco do controle da diária (a
  marca fica no botão redondo), o selo "Mais escolhido" na impressão e a tela do
  financeiro recortada de propósito no celular.
- **A lista dos planos, no celular.** Quem está nela, para fora da tela, espera o
  gesto: não caiu da página. A conferência passa plano por plano, como o dedo faria. A
  sonda das larguras não acusa quem espera, enquanto a lista desliza de fato. Quatro
  defeitos plantados provam isso: `o` (a lista sem poder deslizar), `o2` (texto
  vazando do cartão), `o3` (pé cortado) e `o4` (pé vazio).
- **Medir cedo demais dá falha falsa em seção alta.** Em "Um dia", esperar a câmera
  chegar ao passo antes de medir ou fotografar.
- **Contar colunas pela borda esquerda dá coluna a mais** quando um bloco recua. A
  conferência e a sonda das larguras contam as faixas que os filhos de um bloco ocupam,
  sem pisar uma na outra.

### Da medição em vários navegadores

Vistas em 24/12/2026, com `node scripts/navegadores/navegadores.cjs`. O que cada
número vale está em [decisoes/navegadores.md](decisoes/navegadores.md).

- **Comando rodando junto estraga a medida.** Um comando de terminal durante a
  medição derrubou dois momentos para 6 e 11 quadros por segundo. Repetidos com
  o computador livre, deram 53 e 59. A pasta fica no OneDrive, que trabalha a
  cada gravação: enquanto um navegador mede, não rodar nada nem gravar arquivo
  nela.
- **Firefox e Zen sem janela, no tamanho de computador, desenham devagar:** de 17
  a 49 quadros por segundo no calendário com o mouse e na rolagem.
  Com `--janela`, 59 ou 60. O número que vale para quem usa o Firefox é o da
  janela aberta.
- **O Edge deste computador não abre pelo caminho comum da automação.** O
  Puppeteer, que é a biblioteca que comanda o navegador, desiste em menos de um
  segundo e deixa o Edge aberto, sem janela e sem dono. A ferramenta o chama
  direto e se liga a ele pela porta de comando (`pelaPorta`, em
  `scripts/navegadores/onde.cjs`). Quatro Edges que tinham ficado assim foram
  encerrados em 24/12/2026, um a um, pelo número do processo.
- **O LibreWolf anda com o relógio aos saltos e esconde o "reduzir movimento".**
  É a proteção contra impressão digital dele. A contagem de quadros nele não é
  confiável, e a rodada de "reduzir movimento" não tem o que conferir.
- **O WebKit para Windows desenha sem a placa de vídeo:** de 4 a 22 quadros por
  segundo, e a inclinação em 3D do calendário não aparece nas fotos, embora a
  página a aplique. Não vale como medida do Safari.
- **Toque logo depois de rolar com o dedo se perde.** Solto o dedo, a página
  segue rolando por inércia, e um toque nessa hora só para a rolagem: é assim em
  qualquer celular. O roteiro espera a página parar antes de tocar num botão.
- **Navegador lento pula bloco na rolagem corrida.** Com poucos quadros por
  segundo, um bloco passa pela tela entre um quadro e o seguinte e não entra. O
  roteiro confere de novo, tela por tela, antes de acusar a página.
- **Bloco numa lista que desliza de lado espera o gesto, e não a rolagem.** O roteiro
  vai até cada bloco que espera o gesto, antes de contar as entradas da página, e
  escreve quantos buscou assim (`deslizarFileiras`, em
  `scripts/navegadores/roteiro.cjs`). A conta de "à vista" vale pela área do elemento
  na tela, e não só pela altura, para a ponta do cartão seguinte não contar como vista.
- **O roteiro guarda uma cópia da lista de blocos do descanso** (`m.BLOCOS`, em
  `scripts/navegadores/roteiro.cjs`), para medir a animação pelo bloco dela, e não pelo
  próprio elemento. Mudou a lista no `interface/descanso.js`: mudar a cópia. Se ela
  ficar para trás, no máximo a ferramenta acusa à toa.
- **As fotos do roteiro mostram cada passo e a primeira tela de cada seção.** O
  que fica abaixo (os depoimentos, o rodapé) só aparece com `--telas`. No
  celular, o que espera o gesto numa lista que desliza (o segundo e o terceiro
  depoimento, os planos que não são o Core) não aparece nem assim: para isso há
  o `scripts/celular/fileira.cjs`.
- **Movimento curto fora da tela não é falha.** A conferência das animações
  cobra o que a página promete: a animação sem fim para quando o bloco dela sai
  da tela. Um movimento com começo e fim, como o balanço de uma
  chave, que tocou com o elemento ainda abaixo da tela vira nota no
  relatório ("Movimento curto que tocou com o elemento ainda fora da tela"). A
  nota depende de onde a rolagem parou: não aparecer não quer dizer que o
  movimento sempre toca à vista.
- **Foto tirada no meio de um movimento parece defeito.** O submenu a meia
  opacidade, o destaque da legenda do calendário entre dois canais e um número da
  conta um passo antes do fim já foram lidos assim. Antes de acusar, olhar a foto
  seguinte e a medida.
- **Zen e LibreWolf criam atalho no menu Iniciar a cada abertura.** A ferramenta
  apaga depois de cada rodada. O que mais fica no computador está na decisão.
- **No WebKit a rolagem recua sozinha alguns pixels.** Descendo com a roda do
  mouse, a página anda de 2 a 32 px para trás quando um bloco entra na tela,
  umas vinte vezes numa descida depressa. No Firefox também, em passos de 2 a
  7 px e só descendo depressa: apareceu na página publicada, e não na versão
  desta pasta, medida uma vez. No Chrome não acontece.
  Não é a página que rola: é a âncora de rolagem do navegador (no CSS,
  `overflow-anchor`), que no WebKit segue o bloco que está entrando. Quem conta
  é `node scripts/navegadores/roda.cjs`, e a rodada de tela em tela anota a
  parada em que a página não ficou onde foi posta. As provas, e o que vale para
  o Safari de verdade, estão em
  [decisoes/navegadores.md](decisoes/navegadores.md), "A rolagem que recua
  sozinha".
- **Com `--janela`, a seta do mouse de verdade entra na foto.** A janela abre na
  tela do computador. Se a seta estiver parada em cima dela, a página realça o
  que está embaixo: um cartão, uma chave, uma pergunta. Aconteceu em
  quatro fotos do Firefox com janela. Antes de rodar, tirar a seta de cima de
  onde a janela abre.
- **Duas sobras da foto que não são da página.** As fotos do Firefox trazem uma
  tira branca de uns 17 px na borda direita, com e sem janela: é o lugar da
  barra de rolagem. As do Chrome como Pixel 7 repetem, na última fileira de
  pixels, o que está na primeira: a tela desse aparelho não dá um número inteiro
  de pixels na foto.
- **O nome da foto de tela em tela é o da seção que está no meio da tela,** como ele
  está escrito no HTML (o `id`): as chamadas `resultados` trazem o quadro de chaves.
- **Pé de tela vazio numa foto de parada não é defeito.** O bloco seguinte só
  entra depois de avançar um pouco para dentro da tela
  (`interface/revelar.js`): 6% da altura da tela mais 15% da altura dele. Até
  lá, o fim da foto fica em branco, ou em preto nas seções escuras.
- **Na versão desta pasta, o botão do controle da conta sai fora do lugar em
  algumas fotos.** É o convite: de 4 em 4 s ele desliza de R$ 1.000 até a altura
  de R$ 2.000 e volta, sem mudar o valor escrito (`interface/conta.js`). As
  cenas da faixa embaixo dos planos também são pegas no meio do
  movimento: o interruptor de "Operando em 48 horas" saiu desligado nas três
  fotos porque passa mais da metade de cada volta assim (`cena-chave`, em
  `css/style.css`).

---

## 7. Rótulos de exemplo, para aprovação

Tudo o que está escrito dentro de um desenho é exemplo nosso: nomes de unidade e
de hóspede, datas, valores e percentuais. Nenhum é dado de cliente e nenhum é
resultado prometido. **O dono do projeto precisa aprovar todos** (TAREFAS 1.2).
Nas fichas de ferramentas, o inglês vai junto, porque o desenho leva o rótulo nos
dois idiomas.

### "Um dia", passo 1: o calendário de reservas

- Barra do painel: Calendário. Legenda: Site próprio, Airbnb, Booking.
- Dias: as iniciais S, T, Q, Q, S, S, D, S, T, Q, Q, S, com os números 9 a 20.
- Unidades: Chalé 01, Chalé 02, Suíte Jardim, Cabana 01, Cabana 02, Bangalô.
- Hóspedes: Nina, Ana, Pedro, Caio, Júlia, Rafael, Carla, Marina, Davi, Lia,
  Bruno, Helena, Lucas, Igor, Sofia, Teresa, Bia, Vitor.
- Etiqueta: "Reserva direta", "Chalé 02 · 3 noites", "R$ 1.500 · sem comissão de
  OTA" (três diárias de R$ 500).

### "Um dia", passos 2 a 5

- **Passo 5, gestão financeira:** barra "Financeiro" e "Tela real do sistema". A
  imagem é o print publicado pelo Aura. Ela mostra a barra "AURA powered by
  Homio" e, dentro da tela, travessões (TAREFAS 1.7). **No inglês** a barra diz
  "Finance" e "System screen, translated", e a imagem é outra: uma reprodução da
  mesma tela com os textos e os números em inglês, porque o sistema só existe em
  português (TAREFAS 1.15).
- **Passo 2, comunicação automatizada:** Mensagens automáticas; Ativas; Ana P.;
  Chalé 02 · 12 a 14 de março; Reserva confirmada, WhatsApp, Na hora da reserva;
  Lembrete de check-in, Email, 1 dia antes; Instruções de acesso, WhatsApp, No
  dia da chegada; Pesquisa pós-estadia, Email, 1 dia depois da saída; "Enviada"
  nas quatro.
- **Passo 3, housekeeping e manutenção:** Housekeeping; Hoje; Resumo de limpeza;
  4 unidades; Chalé 01, Pronto; Chalé 02, Em limpeza; Suíte Jardim, A limpar;
  Cabana 03, A limpar; Manutenção · Chalé 02; Torneira pingando; Registrado com
  foto; Aberto.
- **Passo 4, revenue management:** Tarifas; Regras ativas; Julho; Diária base R$ 400;
  Fim de semana +20%; Baixa ocupação −10%; seg, ter, qua, qui, sex, sáb, dom; os
  dias 6 a 19, com diárias de 400, 360 e 480. O texto da seção fala em
  sazonalidade, antecedência e ocupação; o desenho mostra fim de semana e baixa
  ocupação, que dá para pintar nos dias do calendário.

### Reservas diretas, proprietário e planos

- **Extranet do proprietário:** Chalé 02; Atualizado agora; 80%; Ocupação; 24 de
  30 noites; Receita, R$ 12.000; Repasse, R$ 9.600; Pago.
- **Cenas:** o botão "Reservar" no site próprio. As quatro cenas da faixa embaixo dos
  planos não têm palavras.
- **Conta da comissão:** os 15% são os do Aura, que faz a conta com R$ 500. O valor
  inicial de R$ 1.000 (R$ 850 e R$ 150) foi pedido do dono do projeto em 24/12/2026.
  A faixa do controle é nossa: de R$ 150 a R$ 4.000, de R$ 10 em R$ 10.

### Ferramentas: as doze fichas (português = inglês)

Onde não há "=", o rótulo é igual nos dois idiomas.

1. **Calendário multi-visualização:** Calendário = Calendar; Dia = Day; Semana =
   Week; Mês = Month; 12 a 18; Chalé 01 = Chalet 01; Chalé 02 = Chalet 02; Suíte
   Jardim = Garden Suite; Cabine Lago = Lake Cabin; Ana P.; Carlos M.; Júlia R.;
   Marcos T.
2. **Gestão de unidades:** Unidades = Units; Nova unidade = New unit; Suíte
   Jardim, Chalé 02 e Cabine Lago, como acima; 2 hóspedes = 2 guests;
   4 hóspedes = 4 guests; Quarto = Room; Chalé = Chalet; Cabine = Cabin.
3. **Hóspedes e histórico de estadias:** AP; Ana P.; Hóspede desde 2024 = Guest
   since 2024; 3 estadias = 3 stays; Jul 2026; Dez 2025 = Dec 2025; Mar 2024;
   3 noites = 3 nights; 2 noites = 2 nights; 4 noites = 4 nights.
4. **Produtos e serviços:** Catálogo = Catalog; Café da manhã = Breakfast,
   R$ 45; Massagem = Massage, R$ 180; Transfer, R$ 120; Agenda = Schedule; 09:00;
   14:30; Horário livre = Free slot.
5. **Gestão financeira:** Fluxo de caixa = Cash flow; Realizado = Actual;
   Previsto = Forecast; Out = Oct; Nov; Dez = Dec; Jan; Fev = Feb; Mar;
   R$ 18.400 = R$ 18,400.
6. **Housekeeping e manutenção:** Limpeza de hoje = Today's cleaning; Chalé 01,
   Chalé 02 e Chalé 03 = Chalet 03; Limpar = To clean; Limpo = Clean; Torneira
   pingando = Dripping tap; Manutenção = Maintenance.
7. **Várias propriedades em uma tela:** Propriedades = Properties; Todas (3) =
   All (3); Pousada da Serra; Chalés do Vale; Casa da Praia; Ocupação =
   Occupancy; 82%; 64%; 91%.
8. **Extranet do proprietário:** Chalé 02; Ao vivo = Live; 78%; Ocupação;
   Receita do mês = Revenue this month; R$ 12.400 = R$ 12,400; Repasse = Payout;
   R$ 9.300 = R$ 9,300.
9. **Channel manager:** Homio Stay; Sincronizado = Synced; Airbnb; Booking;
   Expedia; +40 canais = +40 channels.
10. **Site com motor de reservas:** suapousada.com.br = yourinn.com; Pousada da
    Serra; Check-in; Check-out; 12 dez = Dec 12; 15 dez = Dec 15; Reservar =
    Book now. Os dois domínios podem existir de verdade (TAREFAS 1.8).
11. **Comunicação automatizada:** Confirmação de reserva = Booking confirmation;
    Na hora da reserva = Right after booking; Lembrete de check-in = Check-in
    reminder; 1 dia antes = 1 day before; Pesquisa pós-estadia = Post-stay
    survey; 1 dia depois da saída = 1 day after check-out; Email; WhatsApp.
12. **Respostas automáticas com IA:** AP; Ana P.; WhatsApp; Que horas é o
    check-in? = What time is check-in?; A partir das 14h. Até logo! = From 2 pm.
    See you soon!; Respondido por IA = Answered by AI.

O inglês dos rótulos do topo, da Plataforma e das Reservas diretas fica no fim do
bloco de cada componente, em `scripts/site-novo/textos.cjs`. O das fichas, em
`scripts/desenhos/fichas.cjs`.

### Problema e solução, depoimentos, planos, dúvidas e agendar

Não têm rótulo de exemplo. Têm textos que não estão no site do Aura e foram
escritos para esta página, e que também esperam aprovação:

- na seção do problema, desde 24/12/2026: a legenda "No improviso" e "Com a
  Homio Stay", e o nome da ferramenta e a frase de cada uma das cinco soluções.
  As frases são as do Aura, encurtadas; a tabela com cada uma e de onde ela vem
  está em [decisoes/problema-e-solucao.md](decisoes/problema-e-solucao.md);
- a nota do nome anterior, junto dos planos: "A contratação acontece no checkout do Aura for Stay, o
  nome anterior da Homio Stay.";
- o título das ferramentas, "O que a Homio Stay põe na sua operação", e a
  etiqueta de plano de cada ficha;
- a mensagem que já vai escrita no WhatsApp: "Olá! Quero conhecer a Homio Stay.";
- os textos da página 404.

### O que a versão 2 acrescentou

Nenhum texto à vista foi escrito para ela. São só rótulos invisíveis, que o leitor de
tela fala:

- "Homio, página inicial", no logo do rodapé;
- "Instagram", "LinkedIn" e "Facebook", nos ícones do rodapé.

O rodapé é a réplica do rodapé do site da Homio, com os textos de lá. O interruptor usa a
legenda que já existia, "No improviso" e "Com a Homio Stay". O primeiro passo de "Um
dia" leva na etiqueta "Calendário e channel manager", dois nomes de ferramenta que a
página já trazia.

---

## 8. O que foi conferido e o que não foi

Tudo abaixo é da **versão 2**, em 29/12/2026, neste computador (um notebook com
processador de dois núcleos), nos navegadores sem janela. O histórico da versão 1 está em
[resumos/conferencias-da-versao-1.md](resumos/conferencias-da-versao-1.md).

| O que | Resultado |
| --- | --- |
| Conferência (`conferir.cjs`) | 54 de 54, na rodada final (29 no computador, 15 no celular, 2 da janela que muda de tamanho e 8 das outras situações) |
| Varredura em nove larguras (`varrer.cjs`) | nenhum achado: transbordo, contraste, toque e foco |
| Situações de uso (`casos.cjs`) | 14 casos e 23 medidas, com um item na beira do limite, a rolagem no celular simulado: ver "O que precisou repetir" |
| 83 larguras, de 1920 a 280 px (`sonda3.cjs larguras`) | nenhum transbordo, nenhum corte e nenhum salto de letra |
| Defeitos plantados (`plantados.cjs`) | 34 de 34: todo defeito foi acusado, e a cópia sem defeito passou. Rodou antes da última limpeza do CSS |
| Textos (`textos-da-versao-1.cjs`) | nada perdido, nada inventado. Saíram só três rótulos, os das setas do carrossel |
| Botão de idioma (`idioma/provar.cjs`) | 26 de 26 |
| Firefox (`firefox.cjs`), 1366 e 390 px, português e inglês | tudo certo nas quatro rodadas (19, 22, 19 e 22 itens), com a maquete em 3D |
| WebKit, o motor do Safari (`navegadores.cjs`), computador e iPhone simulado | 53 de 53 no computador e 52 de 52 no iPhone 14 Pro Max simulado. As fotos foram olhadas |
| Maquete (`tresd/provar.cjs`) | de 55 a 60 quadros por segundo no computador e de 51 a 61 no celular simulado, com o processador quatro vezes mais lento; parada fora da tela; o freio passou nas 8 provas |
| Peso por seção (`peso.cjs`) | em 1440 px, 60 quadros por segundo com a página parada em cada uma das onze seções, e 58 rolando do começo ao fim. O arquivo 3D tem 159 KB compactado |
| Pacote do site, numa cópia temporária | site montado com 48 páginas, acessibilidade sem violação e 144 conferências certas. A maquete roda dentro do site, em `/stay` e `/en/stay`. Depois da prova, a única mudança no pacote foi o texto da licença no começo do `maquete.js`. Detalhes no [LEIA-ME do pacote](site-novo/LEIA-ME.md) |
| Fotos, olhadas em folhas, com várias por imagem | em 1440, 1366, 768 e 390 px, nos dois idiomas, com o 3D ligado: 236 fotos, nenhuma com defeito da página |

### Depois da pousada realista, em 30/12/2026

| O que | Resultado |
| --- | --- |
| Conferência (`conferir.cjs`) | 54 de 54 |
| Firefox, 1366 e 390 px, português e inglês | 82 de 82 |
| Varredura em nove larguras (`varrer.cjs`) | nenhum achado |
| Maquete (`tresd/provar.cjs`) | de 53 a 60 quadros por segundo no computador e de 56 a 60 no celular simulado; o freio passou nas 8 provas |
| Peso por seção (`peso.cjs`), 1440 px | de 58 a 60 quadros por segundo com a página parada, e 53 rolando. O arquivo 3D tem 167 KB compactado |
| Carregamento (`tresd/carregar.cjs`), computador | com o computador livre, a pousada aparece em 0,7 s e o 3D fica pronto em 2 s. Com outro programa pesado aberto, até 2 s e até 6 s |

A janela que muda de tamanho falhou uma vez, junto com outro teste, e passou sozinha. Não
rodaram de novo depois desta mudança: as 83 larguras, o WebKit e a prova do pacote dentro do
site.

### Depois dos consertos de 31/12/2026

O que foi consertado está em [decisoes/maquete-em-3d.md](decisoes/maquete-em-3d.md).

| O que | Resultado |
| --- | --- |
| Conferência (`conferir.cjs`) | 54 de 54 |
| Janela mudando de tamanho | a leitura sai no máximo 2 px do lugar. A falha que ia e vinha tinha causa, e foi corrigida: a moldura da maquete tirava a altura da foto |
| Firefox, 1366 e 390 px, português e inglês | 76 de 76, sem as fotos |
| Varredura em nove larguras (`varrer.cjs`) e casos (`casos.cjs`) | nenhum achado, nenhum defeito |
| 83 larguras (`sonda3.cjs larguras`) | nenhum transbordo, nenhum salto de letra |
| Maquete (`tresd/provar.cjs`) | acima do mínimo em todas as cenas: 50 quadros por segundo no computador e 30 no celular simulado, que fez de 49 a 60; o freio passou nas 9 provas |
| Peso por seção (`peso.cjs`), 1440 px | 60 quadros por segundo em todas, parada e rolando |

Numa das rodadas do dia, com outros programas usando mais da metade do processador, duas
cenas de "Um dia" ficaram em 47 e 48 no computador. Repetida, passou.

Não rodaram de novo depois desta mudança: o WebKit, o carregamento e a prova do pacote
dentro do site.

### O que precisou repetir

Este computador tem dois núcleos, e outros programas estavam abertos. As medidas de tempo
que falharam com ele ocupado foram repetidas antes de qualquer conclusão:

- "Janela mudando de tamanho", na conferência: falhou com a máquina ocupada; repetida com
  ela livre, a leitura saiu do lugar 1 px no máximo. Em 31/12/2026 se viu que era um
  defeito da página, já corrigido.
- A varredura em 520 px parou por demora da ferramenta; repetida, nenhum achado.
- **A rolagem no celular simulado está na beira do limite,** que é 10% dos quadros acima
  de 50 ms. Com o computador livre deu 19 em 226 (8%). Na rodada final, com um jogo aberto
  no computador, passou uma vez (18 em 209) e estourou duas (36 em 153 e 25 em 187). Por
  isso as duas versões foram medidas intercaladas, na mesma condição, quatro vezes cada:
  110 em 703 na versão 1 e 108 em 727 na versão 2. O 3D não deixou a rolagem mais pesada.
  O que falta é ver num celular modesto de verdade (TAREFAS 0.6).
- Duas âncoras da prova do pacote falharam com três navegadores juntos e passaram, 25 de
  25, com a prova sozinha.
- O WebKit rodou três vezes. O que ele acusou nas duas primeiras era da ferramenta, que
  media cedo demais ou com o mouse parado em cima do calendário, e ela foi acertada. As
  mesmas rodadas mostraram um defeito da página: num aparelho muito lento a maquete não
  dava lugar à imagem. Corrigido, e com prova própria.

### O que não foi conferido

- **iPhone e Android de verdade.** O toque, a barra de endereço que encolhe, a velocidade
  da maquete no aparelho e se ele esquenta (TAREFAS 0.3).
- **O Safari de verdade.** O WebKit de teste não usa a placa de vídeo: nele a maquete é
  desenhada pelo processador, fica lenta, e o freio põe a imagem no lugar. Isso prova o
  freio, e não a velocidade num Mac ou num iPhone (TAREFAS 0.2).
- **O Firefox com janela**, com as extensões de quem usa, e o do Android (TAREFAS 0.1).
- **Leitor de tela** (TAREFAS 0.4). Os nomes, os estados e a ordem foram conferidos no
  código; ouvir, ninguém ouviu.
- **Impressão em papel.** O PDF foi gerado e olhado: 12 folhas.
- **Alto contraste do Windows de verdade:** foi emulado.
- **Edge, Brave, Opera, Vivaldi, LibreWolf e Zen**, em que a versão 1 foi medida. Os
  quatro primeiros usam o mesmo motor do Chrome; os outros dois, o do Firefox.
- **A página publicada.** A versão 2 ainda não está em endereço nenhum.
- **O olhar de gente.** Ninguém além de quem construiu rolou a página.
