# Marca só da Homio (29/12/2026)

**Pedido do dono do projeto**, a partir do retorno sobre a versão 1: "Tudo do branding é
da homio, então a gente vai usar o da homio SEMPRE". Esta decisão **substitui a de
tipografia** ([a antiga, guardada para consulta](tipografia.md)) na versão 2.

## O que saiu

A versão 1 ainda levava marcas do Aura:

- a **Cormorant Garamond**, letra com serifa (os pequenos traços na ponta das letras),
  no destaque dos títulos e no "Stay" do cabeçalho;
- o **creme, o carvão, o verde-floresta e o dourado** nos desenhos que imitam telas.

## Como ficou

- **Montserrat e nenhuma outra letra**, como no site da Homio. O destaque de cada título
  é a mesma letra, na cor da marca. O "Stay" do cabeçalho também é Montserrat.
- **Desenhos nas cores da Homio.** As variáveis que começavam por `--stay-` saíram do
  `tema/tema.css`; no lugar, as `--tela-*` e `--desenho-*`.
- **Rodapé igual ao do site da Homio**, em réplica, só na prévia. O pacote não leva nem
  o cabeçalho nem o rodapé: no site valem os de lá.
- Os três arquivos da pasta `assets/fontes/` saíram. Desde 30/12/2026 a
  pasta tem só a Montserrat, a letra da Homio, que antes vinha do Google Fonts e atrasava a
  página ([página leve](pagina-leve.md)).

## A exceção

A **tela real do financeiro**, no passo cinco de "Um dia", é uma captura do sistema e
fica com as cores que o sistema tem. Pintar a captura seria mostrar um produto que não
existe. Ela ainda traz a barra "AURA powered by Homio" (TAREFAS 1.7): uma captura nova
depende do dono do projeto.

## Como se confere

`node scripts/firefox/firefox.cjs` acusa letra que não seja a Montserrat.
`node scripts/varrer/casos.cjs letra` diz se ela carrega nos pesos que a página usa.
