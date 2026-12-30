# Homio Stay: a landing pronta para o site da Homio

Este pacote põe a landing da Homio Stay dentro do site oficial, em `/stay` e
`/en/stay`, com o menu e o rodapé que o site já tem.

**Ainda não foi instalado em lugar nenhum.** O ramo sugerido no repositório do
site é o `pagina-homio-stay`, no padrão de nome da casa (`pagina-granito`,
`pagina-construtora`), e ele AINDA NÃO FOI CRIADO. Nada daqui foi enviado ao
repositório do site.

Este é o pacote da **versão 2** da página. Ele foi provado em 29/12/2026 numa cópia
descartável do site (um clone da `main`, fora de qualquer repositório nosso, com o
envio desligado): ver "O que foi provado e como", mais abaixo.

A rota `/stones` é de outra landing, a Homio Stones, que tem o pacote dela em
outro repositório. As duas convivem: pastas, classes e rotas com nomes diferentes.

## Instalar

Crie um ramo no repositório do site e rode, desta pasta:

```
node instalar.cjs "C:\caminho\do\site"
```

Depois, na pasta do site:

```
npm run build
npm run acessibilidade
npm run dev
```

Abra `/stay` e `/en/stay`. Para só ver se está tudo no lugar, sem gravar
nada: `node instalar.cjs "C:\caminho\do\site" --conferir`.

O instalador:

- copia os arquivos da tabela abaixo, todos novos;
- acrescenta a importação e a rota no `App.tsx`;
- acrescenta a página na lista do `scripts/rotas.js`, com título e descrição em
  português e inglês;
- não usa o git, não cria ramo e não mexe em mais nada. Rodar de novo não repete
  nada;
- para, sem gravar, se a rota `/stay` já for de outra página. Para usar outro
  endereço: `--rota nome`;
- para, sem gravar, se algum arquivo da landing foi editado no site, e diz qual.

## O que vem no pacote

| Arquivo | O que é |
|---|---|
| `pages/HomioStayPage.tsx` | a página: o estilo, os blocos na ordem e o que liga o movimento |
| `components/homio-stay/*.tsx` | um arquivo por bloco: `Topo`, `Problema`, `Plataforma`, `Reservas`, `Proprietario`, `Ferramentas`, `Depoimento`, `ParaQuem`, `Planos`, `Duvidas`, `Agendar` e `VoltarAoTopo` |
| `components/homio-stay/estilo.css` | o estilo da landing, numa folha só: as cores, o layout, o sistema de interface e o que é só do celular |
| `components/homio-stay/interface/` | o movimento da página: um arquivo por comportamento e o `index.js`, que liga e desliga todos. Dois deles criam elementos: o `maquete.js` cria a tela do 3D, e o `celular.js`, só no celular, os botões dos planos e o atalho de agendar |
| `i18n/homioStay.ts` | os textos em português e inglês |
| `public/homio-stay/maquete.js` | a maquete 3D da pousada, com as partes usadas da biblioteca three.js (licença MIT, com o aviso dentro do arquivo). A página pede este arquivo assim que o movimento dela liga, sem segurar o texto |
| `public/homio-stay/*.webp` | as imagens: as fotos da maquete, uma por cena e em dois tamanhos, que aparecem antes do 3D ou no lugar dele; a tela real do financeiro, em dois tamanhos; e a reprodução dela em inglês (`financeiro-en-*.webp`), que só a `/en/stay` usa |

São 56 arquivos. A letra é só a Montserrat, que o site já tem.

A pasta `arquivos/` é gerada: não edite ali. O `instalados.json` guarda a marca
de cada versão que o instalador já levou a um site, e entra no git junto.

## Como se comporta

- **O menu do site não muda**, fica sempre por cima e é o único: a landing não tem
  menu próprio.
- O botão de agendar do menu leva ao cartão do fim da página. O botão do cartão
  abre `/agendar-demo`, sem recarregar.
- **Os botões dos planos abrem o checkout do Aura for Stay** em outra aba
  (`auraforstay.com.br/checkout?plano=start`, `core` e `max`).
- `/stay#problema`, `#plataforma`, `#reservas`, `#proprietario`, `#resultados`,
  `#depoimento`, `#para-quem`, `#planos`, `#duvidas` e `#agendar` levam direto à
  seção, para uma chamada do site ou um link de e-mail.
- O estilo só vale dentro da landing: toda regra começa com `.homio-stay`, e
  nenhuma outra página muda.
- **A maquete 3D aparece ao vivo em três lugares:** o topo, "Um dia na hospedagem"
  (`#plataforma`) e a chamada final. É uma tela só, que muda de lugar conforme a
  rolagem, e para de desenhar fora da vista. O arquivo dela vem do próprio site, sem
  pedido a terceiros.
- **Sem o 3D a página continua completa.** Sem placa de vídeo, com "reduzir
  movimento", se o arquivo não chega ou se o aparelho não acompanha, fica a imagem da
  mesma cena.
- O movimento liga ao entrar na página e desliga ao sair dela.
- **No celular, em tela de até 640 px de largura,** só a lista dos planos desliza de
  lado, um cartão por vez. Quando o movimento liga, a landing cria duas peças que não
  vêm no HTML pronto: os botões que levam a cada plano e um atalho "Agendar
  demonstração", que flutua no pé da tela. A lista tem a altura do plano que está à
  vista, e não a do maior. Tudo isso sai quando a tela deixa de ser a do celular e
  quando se troca de página. Sem JavaScript a lista desliza com a barra do navegador, e
  os três planos ficam com a altura do maior.
- Sem JavaScript, ou com "reduzir movimento" ligado, o texto todo aparece. A
  conta da comissão se lê inteira, com a diária de R$ 1.000, e as cinco soluções do
  problema já vêm à vista.

## Antes de ir ao ar

- **Provar de novo se a página mudar.** A prova de 29/12/2026 vale para o pacote
  daquele dia. Mudou a página avulsa: gerar, instalar numa cópia do site, montar
  e rodar `node scripts/site-novo/provar.cjs <pasta da cópia>` de novo.
- **Ver no ramo de verdade.** A prova foi numa cópia da `main` daquele dia. No
  ramo, rodar `npm run build` e `npm run acessibilidade` e abrir `/stay` e
  `/en/stay` na prévia da Vercel, num celular de verdade.
- **Inglês:** é proposta. Onde o português é o do site do Aura for Stay, o inglês
  é o que o Aura publica, com ajustes (Homio Stay no lugar de Aura, sem travessão,
  15% de comissão, preços em reais). O resto é tradução nossa. Ninguém aprovou
  ainda.
- **Rótulos dos desenhos:** os nomes de chalé e de hóspede, as datas e os valores
  de dentro dos desenhos (o calendário, as artes dos cinco passos, o celular do
  proprietário, as fichas das ferramentas) e as diárias sobre as unidades da maquete são exemplos nossos, nos dois idiomas. Vale aprovar.
- **Planos:** o botão de cada plano abre o checkout do Aura for Stay em outra
  aba, com o nome antigo do produto. A página avisa isso logo abaixo dos planos.
  Os preços são os publicados lá: vale conferir no dia de publicar. Vale ver
  também em que idioma o checkout abre para quem vem de `/en/stay`.
- **Agenda:** os pedidos caem na agenda geral. Para etiquetar os da Homio Stay
  com "stay", é preciso mexer no `components/BookingCalendar.tsx` e no
  `lib/ghl.js` do site, que ficam fora do pacote.
- **Menu do site:** a página entra fora do menu, como as de segmento. O link no
  menu fica no `constants.tsx` (`PRODUTO_ITENS`) e no `i18n/comum.ts`, também
  fora do pacote.
- **"Cerca de 70% das hospedagens ainda operam sem sistema"**, na chamada
  final, não tem fonte: é a frase do site do Aura. Vale achar a fonte ou trocar a
  frase.
- **Depoimentos:** os três são os publicados no site do Aura, palavra por
  palavra, e dizem "Aura". Vale confirmar que a autorização de cada um vale
  também para o site da Homio.
- **Título e descrição de busca:** são os da página avulsa, e o inglês é
  proposta. Vale revisar.
- **Chamada:** falta decidir de que lugar do site o visitante chega aqui.

## O que foi provado e como (29/12/2026, versão 2)

Numa cópia descartável do site (clone da `main`, commit `ac18b99`), sem endereço de
envio. Nada foi enviado a repositório nenhum e nenhum ramo foi criado.

- **Gerar.** Nenhum texto apontado, e `--conferir` disse que o pacote está em dia: 56
  arquivos.
- **Montar.** `npm run build`: passou, com 48 páginas prontas e 42 no mapa do site.
- **Acessibilidade.** `npm run acessibilidade`: 48 páginas, nenhuma violação.
- **Igual à página avulsa.** `node scripts/site-novo/provar.cjs <cópia>`: 144
  conferências certas, nenhuma a rever. Medida, lugar e estilo de cada elemento em 1440,
  1024, 768, 390 e 320 px; chegada direta, menu do site por cima, as dez âncoras, troca
  de idioma, planos, WhatsApp, agenda, sem JavaScript, "reduzir movimento", e ir e
  voltar de outra página sem deixar nada ligado. Rodou em pedaços. Duas âncoras falharam
  com três navegadores abertos ao mesmo tempo e passaram com o computador livre.
- **A maquete.** Aberta em `/stay` e `/en/stay`, em 1366 px: 3D ao vivo no topo, em
  "Um dia" e na chamada final, sem erro. As fotos foram olhadas.
- **Um defeito achado e consertado:** os botões do interruptor, das chaves e dos planos
  herdavam a letra e a cor da base do site. O estilo da landing agora fixa as duas.
- **Não repetido neste dia:** `provar-instalador.cjs` (o instalador não mudou) e o
  `scripts/contraste.js` do site.
- **Depois da prova** entrou no começo do `maquete.js` o texto inteiro da licença do
  three.js. É só comentário: nada do que roda mudou, e o site não foi montado de novo.
- O `instalados.json` voltou a `{}`: a cópia de prova não conta como instalação.

**Endereço para abrir a página montada:** é `/stay`, e não `/stay/index.html`. Com o
nome do arquivo no fim a landing não abriu na cópia de prova. Os links do site usam
`/stay`.

### O que a prova mudou na versão 1

As provas de 23 e 24/12/2026 eram do pacote da versão 1. Destas, valem até hoje:

- **Foco duplo no controle da diária** (defeito do pacote, consertado). O site
  desenha um contorno em todo `:focus-visible`, com `!important`, e o controle
  ficava com dois: um em volta dele inteiro e o do botão. O `estilo.css` agora
  tira o de fora (`css.cjs`), e a prova confere.
- A prova deixou de comparar a letra do controle da diária, que não tem texto: o
  site manda todo campo herdar a letra da página, e nada se desenha com ela. E
  deixou de acusar corte de texto dentro dos desenhos de enfeite (no calendário,
  a reserva que passa do último dia some na borda, de propósito).

### Diferenças que ficam, por serem do site

- O contorno do foco é o do site (3 px, `#8e44dd`, a 2 px), e não o da página
  avulsa (2 px, `#a552fb`, a 3 px).
- No celular, depois de rolar, o botão de abrir o menu do site fica quase
  invisível (cinza escuro sobre a pílula preta). Acontece igual em `/granito`:
  é do `components/Header.tsx`, fora do pacote.

### O que não foi provado

- Nenhum aparelho de verdade e nenhum outro navegador: dentro do site, só o Chrome do
  computador, sem janela, imitando o celular. (A página avulsa também foi vista no
  Firefox e no WebKit, o motor do Safari: ENTREGA.md, seção 8.)
- A publicação: nada passou pela Vercel (prévia, cache, compressão, cabeçalhos).
- `npm run dev` (o servidor de desenvolvimento do site) não foi rodado: a prova
  foi sobre o `dist`.
- O checkout do Aura for Stay e a agenda (`/agendar-demo`) depois do clique: a
  prova confere o endereço e a navegação, e barra os pedidos para fora.
- O contraste desta versão não foi medido dentro do site. Na página avulsa foi, pela
  varredura, em nove larguras.
- O leitor de tela não foi ouvido.
- O inglês segue sem aprovação.

## Atualizar

A landing pode mudar na página avulsa ou direto no ramo do site.

- **Mudou na página avulsa** (`index.html`, `css/`, `tema/`, `interface/`,
  `celular/`, `assets/tresd/`): no repositório dela, rode
  `node scripts/site-novo/gerar.cjs` e instale de novo. Se um texto mudou, o
  gerador para e diz qual: acerte em `scripts/site-novo/textos.cjs`, nos dois
  idiomas. `node scripts/site-novo/gerar.cjs --conferir` diz se o pacote está em
  dia com a página.
- **Mudou direto no site:** a mudança fica só lá. Na próxima instalação, o
  instalador para e diz quais arquivos foram editados, para nada se perder. Leve a
  mudança à mão; `--por-cima` grava mesmo assim e apaga a edição.

Arquivo que deixou de ser usado não some sozinho: o instalador lista, e você apaga.

## Tirar

Apague os arquivos da tabela (as pastas `components/homio-stay/` e
`public/homio-stay/`, a página e o arquivo de textos), a importação e a rota no
`App.tsx` e a entrada da página no `scripts/rotas.js`.
