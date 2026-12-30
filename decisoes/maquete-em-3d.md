# A maquete em 3D: a exceção à regra de não usar biblioteca (29/12/2026)

**Decisão do dono do projeto**, entre três opções: modelo 3D de verdade, e não desenho
que imita 3D nem vídeo. O retorno que deu origem à versão 2 pediu 3D "com moderação" e
ligado a hospedagem.

## O que é

Uma pequena pousada em maquete de arquiteto: a recepção, dois chalés, uma cabana e um
bangalô, com árvores, piscina, caminhos e postes. Grafite e claro, com a luz roxa da
Homio e as janelas acesas em luz quente. Sem personagens.

- **O modelo é nosso.** Foi escrito em código (`scripts/tresd/modelo.js`). Não há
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
| até 200 KB compactados | 159 KB em gzip e 131 KB em brotli, as duas formas de compactar que os servidores usam |
| o texto não espera o 3D | o arquivo só é pedido depois que a página carregou; até lá, e enquanto a cena não está pronta, há uma imagem do mesmo modelo na mesma posição |
| 60 quadros por segundo no computador | 60 em seis das sete cenas e 55 na das reservas chegando, num notebook com processador de 2016 e vídeo integrado, na última medida. Numa anterior, 60 em todas |
| 30 ou mais no celular simulado | de 51 a 61, com o processador quatro vezes mais lento |
| parada fora da tela | parada: nenhum quadro desenhado |

## O freio

Se o aparelho não acompanha, a maquete perde definição em dois degraus. Se nem assim
acompanha, ela sai e fica a imagem. Também fica a imagem, sem baixar o arquivo 3D: sem
JavaScript, com "reduzir movimento" ligado, com economia de dados, sem placa de vídeo
que sirva e na impressão. Parada há alguns segundos, a cena anda a meia velocidade.

## Cuidados de quem mexer

- **O `assets/tresd/` é gerado.** Mudou `scripts/tresd/modelo.js`, `cena.js` ou
  `perfis.js`: `node scripts/tresd/gerar.cjs` refaz o arquivo 3D e
  `node scripts/tresd/imagens.cjs`, as imagens. As duas coisas juntas, senão a imagem e
  a cena ao vivo não batem e a troca dá um salto.
- **`node scripts/tresd/provar.cjs`** mede os quadros por segundo de cada cena, a parada
  fora da tela, a perda da placa de vídeo e a troca pela imagem.
- **Uma tela só.** O navegador limita quantas cenas 3D uma página abre. Por isso há uma
  só, que muda de lugar conforme a leitura.
- **Cor da maquete** mora em `scripts/tresd/cena.js`, e não no `tema/tema.css`: é a
  única cor da página fora dele.
