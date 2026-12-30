# Homio Stay, versão 2

Landing page da **Homio Stay**, o sistema de gestão para pousadas, chalés, hotéis
boutique e aluguel por temporada que até aqui se chamava Aura for Stay
(auraforstay.com.br). O conteúdo é o que o Aura publica (textos, preços, perguntas
e depoimentos); o desenho, a letra, as cores e o sistema de interface são os do site
da Homio.

Esta é a **segunda versão** da página, feita em 29/12/2026: a ideia é "Um dia na
hospedagem", contada numa maquete 3D de uma pequena pousada. O projeto, para
apresentar, está em [projetos/versao-2/projeto.md](projetos/versao-2/projeto.md). A
primeira versão continua em <https://homiostay.vercel.app>.

A página vai morar dentro do site da Homio (homio.com.br), em `/stay` e `/en/stay`.
Aqui ficam a versão avulsa dela, as ferramentas que a conferem e o pacote que a
leva para o site. HTML, CSS e JavaScript puros, sem etapa de build. A única biblioteca
é a do 3D, já embutida num arquivo pronto ([por quê](decisoes/maquete-em-3d.md)).

**Nada foi enviado ao repositório do site.** O ramo de destino, `pagina-homio-stay`,
ainda não existe, e só o dono do projeto libera a criação dele
([por quê e como será](decisoes/site-da-homio.md)).

## Abrir

- Pelo Live Server do VS Code ("Go Live"): abre em <http://127.0.0.1:5500>.
- Ou direto do disco: abrir o `index.html` no navegador.
- Esta versão ainda não foi publicada. Publicar é do dono do projeto.

## Onde está cada coisa

| Pasta ou arquivo | O que tem |
| --- | --- |
| `index.html` | a página: as onze seções, os textos e a ordem dos scripts |
| `en/index.html` | a mesma página em inglês, para onde o botão "EN" do menu leva. É gerada por `node scripts/idioma/ingles.cjs`: não editar à mão |
| `404.html` | a página de endereço que não existe, para a Vercel |
| `css/` | o desenho da página: `style.css`, a base e os componentes, e `secoes.css`, as seções da versão 2 |
| `tema/` | as cores da página (um tema só, o claro), das cenas escuras e dos desenhos, todas da Homio |
| `interface/` | sistema de interface: rolagem, entradas, molas, a maquete 3D, o interruptor do problema, o calendário, a conta da comissão, o quadro de chaves, as dúvidas e a adaptação à janela. No celular, também os botões dos planos e o atalho de agendar |
| `celular/` | o que só o celular tem: a etiqueta acima dos títulos, os planos que deslizam de lado e o atalho de agendar ([LEIA-ME](celular/LEIA-ME.md)) |
| `cabecalho-homio/` | réplicas do menu e do rodapé do site da Homio, só para ver a página como ela fica lá |
| `assets/` | a maquete (o arquivo 3D e as imagens dela), as imagens da marca e a tela real do financeiro |
| `site-novo/` | o pacote da landing para o site da Homio. É gerado: não editar à mão ([LEIA-ME](site-novo/LEIA-ME.md)) |
| `scripts/` | ferramentas: conferência, varredura de defeitos, sondas, fotos, imagens, desenhos das fichas, a maquete 3D, página em inglês, medição em vários navegadores e gerador do pacote ([LEIA-ME](scripts/LEIA-ME.md)) |
| `vercel.json` e `.vercelignore` | a página na Vercel: fora da busca, e só ela sobe |
| `projetos/` | documentos para apresentar |
| `decisoes/` | as decisões do projeto, uma por arquivo, com data e motivo |
| `resumos/` | o resumo de cada dia de trabalho |

## Conferir

Precisa do Node (20 ou mais novo), do Chrome e, uma vez, de
`npm install --prefix scripts/sonda`. O Node já está instalado neste computador.

```sh
node scripts/conferir/conferir.cjs    o combinado funciona? Inclui os dados do Aura
node scripts/varrer/varrer.cjs        transbordo, contraste, toque e foco
node scripts/varrer/casos.cjs         teclado, impressão, voltar, sem JavaScript
node scripts/idioma/ingles.cjs        refaz a página em inglês, depois de mudar texto
node scripts/firefox/firefox.cjs      a página no Firefox, nos dois idiomas
node scripts/navegadores/navegadores.cjs   a página em cada navegador, com quadros por segundo
```

## Para continuar

- [ENTREGA.md](ENTREGA.md): o que existe, as regras, como testar, as armadilhas e
  a lista de rótulos de exemplo que esperam aprovação.
- [TAREFAS.md](TAREFAS.md): o que falta, em ordem.
- [CLAUDE.md](CLAUDE.md): como trabalhar neste repositório.
