# Tarefas da Homio Stay

Lista de execução: só o que **ainda falta**. Cada item é uma tarefa que uma
pessoa começa e termina. Quando fecha, sai daqui. O que existe e o que já foi
conferido está no [ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é uma
resposta do dono do projeto ou do time, `material` é algo que o dono do projeto
fornece, `Aura` depende de quem cuida do site e do checkout do Aura,
`site da Homio` mexe em arquivos do repositório do site, `conferência` é olhar
no navegador ou no aparelho, `operação` é máquina ou conta.

**Tamanho**: P até 2 horas, M meio dia, G um dia ou mais.

Última atualização: 29/12/2026, com a **versão 2** da página pronta neste
repositório ([projeto](projetos/versao-2/projeto.md)). Saíram os itens que ela
resolveu: a 0.9 e a 0.10 (a arte do celular da versão 1), a 1.11 (o Node está
instalado), a 1.14, a 1.19 e a 1.20 (o carrossel e o topo antigos), a 2.5, a 2.8 e a
2.9. Entraram a 0.11, a 1.23, a 1.24 e a 1.25. **Quase tudo o que sobrou depende de uma
resposta, de uma aprovação, de um material ou de um aparelho.**

---

## Por onde continuar

1. **1.23**: ver a versão 2, comparar com a 1 e dizer o que muda.
2. **0.2** e **0.3**: abrir a página num Safari, num iPhone e num Android de verdade.
   É a única parte da conferência que não tem ferramenta aqui.
3. **1.2**, **1.3**, **1.12** e **1.24**: aprovar os rótulos de exemplo, o inglês, os
   textos escritos para a página e os rótulos invisíveis da versão 2.
4. **1.1**: a fonte da frase dos 70%, ou a troca dela. É a única afirmação da página
   sem origem.
5. **1.7**: a barra "AURA powered by Homio" na tela real do financeiro. É a última
   marca do Aura à vista.
6. **1.25**: onde publicar a versão 2.
7. **1.9**: liberar o ramo `pagina-homio-stay`. Só depois dele vêm a **3.1**, a **3.2**
   e a **3.3**.

## Fase 0. Conferir

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 0.1 | Abrir a página num Firefox de verdade, com as extensões de quem usa, e no Firefox do Android, do topo ao fim. Por automação a versão 2 já passou, em 1366 e 390 px, nos dois idiomas, com a maquete em 3D ligada. Falta o olhar de gente, com o mouse e com o dedo. Reparar, girando a roda do mouse depressa, se a página dá pequenos passos para trás (2.3) | conferência | P | livre |
| 0.2 | Abrir a página no Safari, num Mac ou num iPhone, do topo ao fim. A versão 2 passou no WebKit, que é o motor do Safari, na versão para Windows. Essa versão não usa a placa de vídeo, então não diz a velocidade da maquete: reparar nela, no toque, e se a página dá pequenos passos para trás enquanto se rola (2.3) | conferência | P | um Mac ou iPhone |
| 0.3 | Abrir a página num iPhone e num Android de verdade, em pé e deitado: a maquete em 3D (se anda macia, se esquenta o aparelho, se em "Um dia" ela fica parada no alto enquanto os passos passam), o interruptor, o quadro de chaves com o dedo, os planos que deslizam de lado, o controle da diária, a barra de endereço que encolhe e o atalho de agendar perto da barra do sistema | conferência | P | a página num endereço que o celular abra (1.25) |
| 0.4 | Ouvir a página com um leitor de tela (NVDA no Windows, VoiceOver no iPhone). Em especial: o interruptor do problema, as doze chaves (cada uma é um botão que diz se a ficha está aberta), o preço dos planos (os trechos "R$", "147" e "por mês" são três pedaços: ver se saem como uma frase só), a conta da comissão pelo controle, as dúvidas, os botões dos planos, que avisam ", no checkout, em outra aba", e o botão de idioma | conferência | P | livre |
| 0.5 | Imprimir a página em papel. O PDF foi gerado e olhado (12 folhas); nenhuma folha saiu de uma impressora | conferência | P | livre |
| 0.6 | Ver num celular modesto de verdade se a rolagem incomoda. No celular simulado, com o processador quatro vezes mais lento, a rolagem fica na beira do limite, que é 10% dos quadros acima de 50 ms: 19 em 226 com o computador livre, e acima do limite com ele ocupado. Medidas lado a lado, a versão 1 e a 2 dão o mesmo ([ENTREGA.md](ENTREGA.md), seção 8) | conferência | P | 0.3 |
| 0.8 | Olhar de gente: o dono do projeto rolar a página inteira no computador e no celular e dizer o que não ficou bom | conferência | P | livre |
| 0.11 | Apagar, quando quiser, as cópias que os testes deixaram na pasta temporária do Windows (`homio-stay-plantados`, `homio-stay-site-*`, `homio-stay-navegadores`, com os navegadores baixados, e `homio-firefox-teste-*`). Nenhuma faz falta: as ferramentas refazem o que precisam | operação | P | livre |

## Fase 1. O que o dono do projeto precisa fornecer ou decidir

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 1.1 | Achar a fonte da frase "Cerca de 70% das hospedagens ainda operam sem sistema.", do cartão final, ou trocar a frase. Ela é do site do Aura, que não diz de onde vem o número. Enquanto não houver fonte, a página não deve ir ao ar com ela ([dados](decisoes/dados-do-aura.md)) | decisão e texto | P | livre |
| 1.2 | Aprovar os rótulos de exemplo de dentro dos desenhos: nomes de chalé e de hóspede, datas, valores e percentuais. A lista completa está no [ENTREGA.md](ENTREGA.md), seção 7 | texto | P | livre |
| 1.3 | Aprovar a versão em inglês (`scripts/site-novo/textos.cjs`, nas fichas `scripts/desenhos/fichas.cjs`, e o cabeçalho e o rodapé da página avulsa em `scripts/idioma/avulsa.cjs`). Uma pergunta das dúvidas ficou com o inglês que o Aura publica e soa torta: "Does the own website replace my current site?". Dá para ler tudo na própria página: abrir o `index.html` e clicar em "EN" no menu. Onde o português é do Aura, o inglês é o que o Aura publica, com ajustes; o resto é tradução nossa. Escolhas a ver de perto: "Features" para "Ferramentas", "Add-on" para "Adicional", o título dos planos ("No fine print. No billing surprises.") e o título de busca em inglês. Desde 24/12/2026 entram também a legenda e as cinco soluções da seção do problema ("Improvising", "With Homio Stay" e as frases de cada cartão) | texto | P | livre |
| 1.4 | Mandar a foto dos três depoimentos (Fabrício Decuzzi, Eduardo Marianelli e Julio Lira) e confirmar que a autorização de cada um vale também para o site da Homio. Hoje a página mostra a inicial do nome no lugar da foto ([decisão](decisoes/depoimentos-literais.md)) | material | P | os três |
| 1.5 | Dizer qual email de contato usar. O Aura publica um endereço pessoal de Gmail, que não combina com uma página da Homio: por isso a página só tem o WhatsApp | decisão | P | livre |
| 1.6 | Mandar prints melhores do sistema: calendário, housekeeping, extranet do proprietário e site próprio. O site do Aura só publica dois prints, e um deles mostra uma tela vazia. Com prints bons, os desenhos de "Um dia" e da extranet podem dar lugar a telas reais | material | M | livre |
| 1.7 | Decidir se a barra "AURA powered by Homio", que aparece na tela real do financeiro (o passo 5 de "Um dia"), fica à vista. Na versão 2, com a marca só da Homio, ela é a última marca do Aura na página. A tela também tem as cores do sistema (creme e verde) e travessões dentro da imagem. As saídas: um print novo, com a marca da Homio (1.6), ou um recorte que esconda a barra | decisão | P | livre |
| 1.8 | Decidir o domínio de exemplo do desenho do site próprio: "suapousada.com.br", e "yourinn.com" no inglês. Os dois podem ser de alguém. A saída segura é um nome que não seja domínio de verdade | decisão | P | livre |
| 1.9 | **Liberar o ramo `pagina-homio-stay`** no repositório do site da Homio. Enquanto ele não disser que pode, ninguém cria ramo nem envia nada para lá ([decisão](decisoes/site-da-homio.md)). O ramo pode existir antes das aprovações; o que espera por elas (1.1, 1.2 e 1.3) é a página ir ao ar | decisão | P | livre |
| 1.12 | Aprovar os textos escritos para esta página, que não estão no site do Aura: a nota do nome anterior junto dos planos, o título das ferramentas, a mensagem pronta do WhatsApp ("Olá! Quero conhecer a Homio Stay."), o rodapé e a página 404. A lista está no fim da seção 7 do [ENTREGA.md](ENTREGA.md). Desde 24/12/2026 entram a legenda "No improviso" e "Com a Homio Stay" e as cinco soluções da seção do problema: o nome da ferramenta e a frase de cada uma, que é a do Aura, encurtada. A tabela com as cinco, e os três pontos a olhar (o par 02 junta duas ferramentas do plano Max, o 03 cita o channel manager, que é adicional, e o 04 responde ao "sócio" com a extranet do proprietário), está em [decisoes/problema-e-solucao.md](decisoes/problema-e-solucao.md) | texto | P | livre |
| 1.13 | Decidir de que lugar do site da Homio o visitante chega a esta página. Ela entra fora do menu, como as páginas de segmento (ver 3.4) | decisão | P | livre |
| 1.15 | Aprovar a tela do financeiro em inglês. O sistema só existe em português, então a página em inglês mostra uma reprodução da tela real com os textos e os números traduzidos (`assets/telas/financeiro-en-*.webp`, feita por `node scripts/marca/tela-em-ingles.cjs`), com a legenda "System screen, translated". Para ver: abrir o `index.html`, clicar em "EN" e ir até o passo 5 de "Um dia", ou rodar a ferramenta com `--conferir`, que grava as duas telas lado a lado em `.tmp/tela-en/`. Uma escolha a confirmar: a inicial do círculo do usuário passou de "N" para "U" ("User Name"). Se o sistema ganhar inglês, trocar por um print de verdade. Se a reprodução não agradar, a saída é mostrar a tela em português também no inglês | decisão | P | livre |
| 1.17 | Olhar o atalho de agendar que flutua no pé da tela do celular e dizer se ele fica. Ele entrou na versão 1 sem ter sido pedido com essas palavras, e a versão 2 o manteve. Some no topo, enquanto os planos estão na tela e quando a chamada final chega. Tirar é mudança pequena: sem a variável `--atalho` no `celular/celular.css`, ele deixa de ser criado | decisão | P | livre. Ajuda ver no aparelho (0.3) |
| 1.21 | Decidir o que fazer com as letras pequenas de dentro dos desenhos no celular (de 9 a 11 px). São enfeite, com nomes de exemplo, e crescer pede redesenhar as janelas | decisão | P | livre. Ajuda ver no aparelho (0.3) |
| 1.22 | Decidir se os planos continuam, no celular, deslizando de lado. A pesquisa recomenda não deslizar quando a pessoa compara; três botões no alto mostram o nome e o preço dos três, mas o que cada plano inclui só se compara deslizando ([decisão](decisoes/celular.md)). A versão 2 manteve. Empilhar os três deixa a página mais comprida | decisão e site | P | livre |
| 1.23 | Ver a versão 2, comparar com a versão 1 e dizer o que muda. O projeto, com fotos e o motivo de cada parte, está em [projetos/versao-2/projeto.md](projetos/versao-2/projeto.md) | decisão | P | livre |
| 1.24 | Aprovar os rótulos invisíveis que a versão 2 acrescentou, que só o leitor de tela fala: "Homio, página inicial", "Instagram", "LinkedIn" e "Facebook", no rodapé. Nenhum texto à vista foi escrito para ela | texto | P | livre |
| 1.25 | Dizer onde publicar a versão 2: no lugar da 1, em homiostay.vercel.app, ou num endereço à parte, para comparar as duas. Um endereço à parte pede um projeto novo na Vercel, ligado a este repositório | decisão e operação | P | 1.23 |

## Fase 2. Na página

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 2.2 | Pôr no `<head>` do `index.html` as linhas `og:url` e `og:image`, e gravar a imagem com `node scripts/marca/previa-do-link.cjs`. A ferramenta já faz a imagem da versão 2, o título com a maquete embaixo; falta saber o endereço em que a página vai ficar. Hoje quem compartilha o link não vê imagem | site | P | 1.25 |
| 2.3 | Decidir o que fazer com a rolagem que recua no WebKit e, em passos menores, no Firefox. Descendo com a roda do mouse, a página anda de 2 a 32 px para trás quando um bloco entra na tela: é a âncora de rolagem do navegador, que segue o bloco que está entrando ([decisão](decisoes/navegadores.md), "A rolagem que recua sozinha"). Duas saídas foram provadas na página aberta, sem mexer em arquivo: `overflow-anchor: none` no `html` e no `body` tira o recuo e desliga a âncora na página toda, em todos os navegadores; a mesma regra só nos blocos que entram (`[data-revelar]`) também tirou o recuo, no WebKit e no Firefox, e deixa a âncora valendo no que não está dentro deles. Antes de mexer, vale olhar com os olhos, porque a ferramenta mede a posição da rolagem, e não o que se percebe: no Firefox, girando a roda depressa (0.1), e no Safari de verdade (0.2), que pelas tabelas públicas ainda não tem esse recurso nos aparelhos. Depois de mudar o CSS, `node scripts/navegadores/roda.cjs` tem de sair sem recuo nos três motores | decisão e site | P | livre |
| 2.4 | Segurar "R$" e o número na mesma linha. No WebKit, como Pixel 7, o preço do channel manager se partiu: "Módulo adicional de R$" numa linha e "97 por mês" na outra. O espaço entre "R$" e o número é um espaço comum em todos os preços do `index.html`. Trocar por um espaço que não quebra (`&nbsp;`), ver se o gerador do pacote aceita ([ENTREGA.md](ENTREGA.md), seção 3) e acertar o mesmo texto em `scripts/site-novo/textos.cjs` | site e texto | P | livre |
| 2.6 | Acertar o atributo `sizes` da imagem do financeiro, no `index.html` (o passo 5 de "Um dia"). Ele diz ao navegador com que largura a imagem vai aparecer, para ele escolher o arquivo, e ainda descreve a arrumação da versão 1. O pior que acontece é baixar o arquivo maior onde o menor bastava | site | P | livre |
| 2.7 | Pôr nos casos (`scripts/varrer/casos.cjs`) a conferência de que nada recebe o foco do teclado atrás de um elemento fixo: o cabeçalho, no alto, voltando com Shift+Tab, e o atalho de agendar, no pé da tela do celular, avançando com Tab. As regras que evitam isso existem; nenhuma ferramenta as confere. Caso novo pede um defeito plantado em `scripts/conferir/plantados.cjs` | ferramentas | P | livre |

## Fase 3. Site da Homio e checkout do Aura

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 3.1 | Instalar o pacote no ramo, montar o site e provar no navegador (`node scripts/site-novo/provar.cjs`). O passo a passo está em [decisoes/site-da-homio.md](decisoes/site-da-homio.md). | site da Homio | M | 1.9 |
| 3.2 | Etiqueta "stay" na agenda da Homio. Hoje os pedidos desta página caem na agenda geral, sem marca. Para separar, é preciso mexer em `components/BookingCalendar.tsx` e em `lib/ghl.js`, que ficam fora do pacote ([LEIA-ME](site-novo/LEIA-ME.md)) | site da Homio | P | 1.9 |
| 3.3 | Link para a página no menu do site. Fica em `constants.tsx` (`PRODUTO_ITENS`) e em `i18n/comum.ts`, também fora do pacote. Depende da 1.13 | site da Homio | P | 1.9, 1.13 |
| 3.4 | Avisar quem cuida do checkout do Aura: os links de Termos de Uso e de Política de Privacidade da tela de assinatura levam a páginas que não existem (404). A landing não aponta para eles, mas é para lá que os botões dos planos levam ([decisão](decisoes/checkout-do-aura.md)) | Aura | P | livre |
| 3.5 | Decidir o nome que o checkout mostra na troca de marca. Hoje o visitante clica em "Homio Stay" e cai numa tela "Aura for Stay", e a nota abaixo dos planos avisa. Quando o checkout ganhar o nome novo, ou passar para o site da Homio: trocar os três endereços e tirar a nota (os lugares estão na [decisão](decisoes/checkout-do-aura.md)) | decisão e Aura | M | livre |
| 3.6 | Ver em que idioma o checkout abre para quem vem de `/en/stay`. Ele só existe em português | Aura | P | livre |
| 3.7 | O channel manager não se contrata pelo checkout: o bloco de adicionais está escondido lá. A página diz o preço (R$ 97 por mês) e não promete contratação na hora. Falta dizer ao visitante como contratar, ou abrir o adicional no checkout | decisão e Aura | P | livre |
| 3.8 | Conferir os preços no dia de publicar. São os do site do Aura em 23/12/2026; se mudarem, o lugar único da conferência é a lista `DADOS_DO_AURA`, em `scripts/conferir/roteiro.js` | conferência | P | livre |
| 3.9 | Decidir o destino da página avulsa quando a do site da Homio for ao ar: continuar fora da busca ou desligar. Duas páginas iguais na busca atrapalham uma à outra | decisão | P | 3.1 |
