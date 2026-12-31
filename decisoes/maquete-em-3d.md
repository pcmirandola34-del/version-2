# A maquete em 3D: a exceção à regra de não usar biblioteca (29/12/2026)

**Decisão do dono do projeto**, entre três opções: modelo 3D de verdade, e não desenho
que imita 3D nem vídeo. O retorno que deu origem à versão 2 pediu 3D "com moderação" e
ligado a hospedagem.

## O que é

Uma pequena pousada: a recepção, dois chalés, uma cabana e um bangalô, com pinheiros,
piscina, caminhos e postes. Desde 30/12/2026 é realista: madeira, pedra, telha, grama e
vidro com os cômodos à vista. O roxo da Homio vem da luz e da lavanda. Sem personagens.

- **O modelo é nosso.** Foi escrito em código (`scripts/tresd/modelo.js`), e os
  materiais são desenhados em código também (`scripts/tresd/texturas.js`). Não há
  arquivo de terceiros nem licença de modelo a resolver.
- **A biblioteca é o three.js**, a mais usada para 3D no navegador, de licença livre
  (MIT). O comando `node scripts/tresd/gerar.cjs` junta o modelo com só as partes dela
  que ele usa, num arquivo pronto: `assets/tresd/maquete.js`. Quem abre a página não
  precisa instalar nem montar nada.

## Moderação

A maquete ao vivo aparece em **três lugares**: topo, "Um dia" e a chamada final. No
problema e em "Para quem" são fotos dela. No resto, nada.

## Por que isto não quebra a regra da página leve

A regra ([página leve](pagina-leve.md)) continua valendo para todo o resto. Aqui o ganho
não sairia de CSS, e o custo foi preso por limites:

| Limite | Como ficou |
| --- | --- |
| até 200 KB compactados | 167 KB em gzip e 138 KB em brotli, as duas formas de compactar que os servidores usam |
| o texto não espera o 3D | o arquivo baixa junto com a página, em segundo plano, e a cena só é montada depois que a letra do título chegou; até lá há uma imagem do mesmo modelo na mesma posição |
| 60 quadros por segundo no computador | de 53 a 60, em duas medidas, num notebook com processador de 2016 e vídeo integrado. A mais pesada é a do topo |
| 30 ou mais no celular simulado | de 56 a 60, com o processador quatro vezes mais lento |
| parada fora da tela | parada: nenhum quadro desenhado |

## O freio

Se o aparelho não acompanha, a maquete perde definição em dois degraus. Se nem assim
acompanha, entra a imagem, e a maquete tenta mais uma vez 10 segundos depois: a lentidão
pode ter sido de outro programa. Se falhar de novo, fica a imagem até o fim da visita. Também fica a imagem, sem baixar o arquivo 3D: sem
JavaScript, com "reduzir movimento" ligado, com economia de dados, sem placa de vídeo
que sirva e na impressão. Parada há alguns segundos, a cena anda a meia velocidade.

## O que mudou em 30/12/2026

O dono do projeto achou que o 3D do topo demorava e pediu para tirar o movimento da
maquete com o mouse.

- **A demora tinha quatro causas.** A imagem da pousada chegava logo, mas ficava escondida
  até a letra do título vir do Google, e o topo parecia vazio. O arquivo 3D só era pedido 0,7 s depois de a página inteira
  carregar; montar a cena prendia a página; e as janelas entravam apagadas e acendiam uma
  a uma, por mais dois segundos. Agora a imagem aparece sem esperar a letra, o arquivo é pedido no começo do `<head>`, a placa
  de vídeo se prepara em segundo plano e, no topo, a cena entra já acesa, igual à imagem.
- **Medido na mesma hora** com `node scripts/tresd/carregar.cjs`. A pousada aparece em
  1,0 s no computador (eram 2,1 s) e em 2,0 s no celular simulado (eram 4,1 s). O 3D fica
  pronto em 2,0 s (eram 4,9 s) e em 4,0 s (eram 7,4 s). O que sobra é, na maior parte, a
  espera pela letra do título.
- **O mouse não mexe mais na maquete**, nem no topo nem na chamada final. Ficou o balanço
  lento, que anda sozinho.

## A pousada realista (30/12/2026)

O dono do projeto pediu "um projeto real com objetos reais em perspectiva 3d" e "pequenas
animações". A maquete lisa, em grafite e branco, deu lugar a esta:

- **Objetos novos:** varandas com guarda-corpo e poltronas, vasos, arandelas, piscina com
  deque, espreguiçadeiras e guarda-sol, fogueira com cadeiras, varal de luzes, um carro,
  arbustos, capim e lavanda.
- **Pequenas animações, que andam sozinhas:** a água da piscina, a fumaça da chaminé, o
  vento nas folhas, o fogo e os vaga-lumes. Nada segue o mouse.
- **Câmera mais baixa no topo e na chamada final,** para dar mais perspectiva.
- **Sem corte nas laterais.** O gramado se apaga na borda e, em janela com mais de 1.560 px,
  os lados da cena também.
- **O preço disso:** a pousada aparece no mesmo tempo, porque quem aparece primeiro é a
  imagem. O 3D leva mais que o da maquete lisa: de 3,1 a 3,7 s, contra 2,2 s, medidos na
  mesma hora. A imagem do topo foi de 54 para 181 KB no computador, e de 30 para 73 KB no
  celular.
- **O reflexo do céu é uma conta nossa** (`reflete`, no `modelo.js`). O mapa de reflexo do
  three.js levava 0,75 s para ficar pronto.

## O que deixou a cena leve (30/12/2026)

A primeira pousada realista oscilava: numa medida fazia 60 quadros por segundo e em outra,
40. Cada parte da cena foi tirada uma por vez, para medir quanto custava. O que mudou, sem
mudar o desenho:

- **A sombra não é mais refeita a cada quadro** porque um cartão de reserva flutua. Só quando
  algo muda de lugar de verdade, e aí um quadro sim, outro não. O capim não faz sombra.
- **Relevo só na telha e na pedra**, onde se vê. Madeira, grama e folha são foscas, que é o
  material mais barato de desenhar.
- **Menos folhas, um pouco maiores**, nos pinheiros e nos arbustos.

O topo caiu de uns 21 para uns 15 milésimos de segundo por quadro (a maquete lisa leva uns
12), e a tela de 60 quadros por segundo pede menos de 16,7.

## Consertos de 31/12/2026

O dono do projeto avisou que alguns objetos em 3D e alguns elementos estavam quebrados.
Cada cena foi ampliada e olhada de perto. O que mudou:

| Onde | O que estava errado | Como ficou |
| --- | --- | --- |
| Pinheiros | ralos, com a ponta solta do resto (efeito do corte de folhas de 30/12/2026) | cheios, com o tronco até a ponta |
| Madeira e troncos | os veios pareciam bambu | veio próprio, fino e sem emenda |
| Varal de luzes | os fios terminavam no ar | presos nas colunas da varanda |
| Trilhas | piscavam onde uma cruzava a outra | cada uma numa altura, e terminam nos degraus |
| Bangalô e cabana | a escada ficava longe da varanda, e a cabana não tinha degrau | três degraus encostados na varanda, e um na cabana |
| Guarda-sol e carro | formas sem detalhe, difíceis de reconhecer | gomos em duas cores; grade, faróis, portas e rodas no lugar |
| Água da piscina | relevo forte demais | ondulação mais suave |
| "Um dia", limpeza | os anéis em volta das casas apareciam partidos | um selo sobre cada casa: a limpar, em andamento e pronta |
| "Um dia", financeiro | as colunas atravessavam as casas, num bloco roxo só | colunas separadas, na frente das casas |
| Quadro de chaves | a chave aparecia pela metade atrás do chaveiro | o segredo inteiro aparece embaixo |
| Topo e chamada final | a altura da moldura vinha da foto. Ao cruzar 640 px de largura a foto troca de proporção, e a página saltava 286 px | a moldura tem altura própria |
| Maquete parada | uma lentidão passageira a desligava até recarregar | ela tenta mais uma vez (ver "O freio") |

Os pinheiros cheios e os detalhes custam cerca de 5% a mais de tempo por quadro. O arquivo
3D continua com 167 KB em gzip.

## Cuidados de quem mexer

- **O `assets/tresd/` é gerado.** Mudou `scripts/tresd/modelo.js`, `texturas.js`,
  `cena.js` ou `perfis.js`: `node scripts/tresd/gerar.cjs` refaz o arquivo 3D e
  `node scripts/tresd/imagens.cjs`, as imagens. As duas coisas juntas, senão a imagem e
  a cena ao vivo não batem e a troca dá um salto.
- **`node scripts/tresd/provar.cjs`** mede os quadros por segundo de cada cena, a parada
  fora da tela, a perda da placa de vídeo e a troca pela imagem.
- **`node scripts/tresd/carregar.cjs`** mede quanto o 3D do topo leva para aparecer.
- **Uma tela só.** O navegador limita quantas cenas 3D uma página abre. Por isso há uma
  só, que muda de lugar conforme a leitura.
- **Cor da maquete** mora em `scripts/tresd/modelo.js`, `texturas.js` e `cena.js`, e não no `tema/tema.css`: é a
  única cor da página fora dele.
