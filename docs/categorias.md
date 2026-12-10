# /trabalhos/ por categoria

Estado em 02/12/2026: aprovado pelo dono ("Aprovar e espalhar") e pronto na branch `trabalhos/por-categoria`.
`/trabalhos/` é a página das cinco portas e cada categoria tem página própria.

A fonte do mapa é `src/trabalhos/categorias.ts`. Quem monta o HTML é `src/trabalhos/paginas.ts`, e
`npm run trabalhos` grava as cinco páginas em `public/trabalhos/`. Não se edita página à mão: muda o mapa, roda o
comando. O teste `src/trabalhos/categorias.test.ts` reprova página fora de dia.

## Por que mudou

O link das propostas cai em `/trabalhos/`. A página tinha 22 cartões altos em três blocos, uns 9.900 px no PC.
Na última semana medida, 79% saíram antes de rolar 20% e ninguém passou de 80%. Os trabalhos de cliente ficavam
depois dos dez exemplos, onde ninguém chegava, e o topo dizia "não são casos de cliente". Quem chamou no WhatsApp
foi direto a um exemplo do tipo que procurava.

## As cinco portas

| Porta | Endereço | O que resolve | Trabalhos |
|---|---|---|---|
| Atendimento com IA | `/trabalhos/ia/` | O WhatsApp responde na hora, marca o horário e chama você quando precisa. | 4, 1 de cliente |
| Loja e catálogo | `/trabalhos/loja/` | O cliente escolhe sozinho e o pedido chega pronto, com o estoque certo. | 4, 1 de cliente |
| Sistema e painel | `/trabalhos/sistema/` | O controle que hoje vive na planilha e no caderno, numa tela só. | 7, 3 de cliente |
| Site e página | `/trabalhos/site/` | Rápido no celular, com o assunto na primeira tela e o contato a dois toques. | 6, 3 de cliente |
| Vídeo e arte | `/trabalhos/criativo/` | Anúncio, reel e vídeo do seu produto, do roteiro ao arquivo final. | 18 vídeos, 8 de cliente |

Regra da página de categoria (dono, 02/12): **até 6 cartões à vista**, os de cliente na frente. O que passar de
seis abre em "Ver todos", na mesma página, sem navegar (`MAXIMO_VISIVEL` em `categorias.ts`). Hoje só Sistema e
painel passa de seis. O endereço é curto e fixo, para a proposta mandar direto à categoria do pedido.

## O que cada página mostra, na ordem

| Categoria | # | Trabalho | Origem | O cartão abre | Observação |
|---|---|---|---|---|---|
| Atendimento com IA | 1 | Seu Buscador | cliente | vídeo de 30 s | É leitura de lista do WhatsApp, não atendimento. Alternativa: Sistema e painel. |
| | 2 | Pelo Solto | exemplo | o exemplo | |
| | 3 | Pelo Solto em 30 segundos | exemplo | vídeo de 30 s | O vídeo do mesmo exemplo: prova rápida para quem não vai clicar. |
| | 4 | Tem Agente | produto próprio | vídeo de 21 s | Nem cliente nem exemplo: o cartão diz "Produto próprio". |
| Loja e catálogo | 1 | Limey Atacado | cliente | a loja, no ar | **Novo.** Print da vitrine, sem comprador nem pedido na tela. |
| | 2 | Trama Atacado | exemplo | o exemplo | |
| | 3 | Novelo | exemplo | o exemplo | |
| | 4 | Pátio Aberto | exemplo | o exemplo | Catálogo de carros com estoque. Alternativa: Site e página. |
| Sistema e painel | 1 | Match5 | cliente | vídeo de 30 s | O cliente passou a chamar o produto de Puzzle5. O cartão segue Match5 porque o vídeo e a página da peça dizem Match5. |
| | 2 | Acervo | cliente | vídeo de 30 s | Miniatura com tarja nos nomes dos familiares. |
| | 3 | IMOB GLOBAL | cliente | o protótipo, em nova aba | **Novo.** Print da primeira tela do protótipo. |
| | 4 | Atlética Maré Alta | exemplo | o exemplo | |
| | 5 | Consultório Exemplo | exemplo | o exemplo | |
| | 6 | Atelier Linha | exemplo | o exemplo | |
| | 7 | Friagem | exemplo | o exemplo | **Novo**, em "Ver todos". Página em `/trabalhos/sistema-gestao-exemplo/`. |
| Site e página | 1 | Ana Penteado (psicóloga) | cliente | o site, em nova aba | **Novo.** Site público da própria profissional; o print não mostra paciente, e-mail nem endereço. |
| | 2 | Grupo Rocha Fernandes (advocacia) | cliente | o site, em nova aba | **Novo.** Print com desfoque no telefone do topo e na faixa de endereço. |
| | 3 | Viveras Life (residência de estudantes, Itália) | cliente | a prévia do site, em nova aba | **Novo** (07/12, dono: "entram pela prévia"). Slug `viveras-life-site`; o vídeo segue em UI/UX. Print sem a faixa de prévia e sem o aviso de cookies. |
| | 4 | Stylehome Impianti (instalações e reforma, Itália) | cliente | a prévia do site, em nova aba | **Novo** (07/12). Mesma cliente do Viveras. Print do topo, sem telefone nem endereço à vista. |
| | 5 | Helena Prado (nutricionista) | exemplo | a página, em nova aba | **Novo** (07/12). Landing de profissional inventada, no domínio dos protótipos; o print sai sem a faixa do protótipo, a marca d'água e o botão flutuante. |
| | 6 | Plataforma de terapia online (psicologia) | exemplo | a plataforma, em nova aba | **Novo** (07/12). Plataforma inventada, sem marca, no domínio dos protótipos; não confundir com a Ana Penteado, que é cliente. O print sai sem a faixa, a barra "Ver como", a marca d'água e o botão flutuante. |
| | 7 | Doze Avos Contabilidade | exemplo | o exemplo | Em "Ver todos". |
| | 8 | Liga Várzea FC | exemplo | o exemplo | Em "Ver todos". Portal de dados com painel. Alternativa: Sistema e painel. |
| | 9 | Céu Interior | exemplo | o exemplo | Em "Ver todos". Parecer de produto e UX: é o que menos se encaixa em qualquer porta. |
| Vídeo e arte | `/trabalhos/criativo/` | Anúncio, reel e vídeo do seu produto, do roteiro ao arquivo final. | 18 vídeos, 8 de cliente |

Regra da página de categoria (dono, 02/12): **até 6 cartões à vista**, os de cliente na frente. O que passar de
seis abre em "Ver todos", na mesma página, sem navegar (`MAXIMO_VISIVEL` em `categorias.ts`). Hoje só Sistema e
painel passa de seis. O endereço é curto e fixo, para a proposta mandar direto à categoria do pedido.

## O que cada página mostra, na ordem

| Categoria | # | Trabalho | Origem | O cartão abre | Observação |
|---|---|---|---|---|---|
| Atendimento com IA | 1 | Seu Buscador | cliente | vídeo de 30 s | É leitura de lista do WhatsApp, não atendimento. Alternativa: Sistema e painel. |
| | 2 | Pelo Solto | exemplo | o exemplo | |
| | 3 | Pelo Solto em 30 segundos | exemplo | vídeo de 30 s | O vídeo do mesmo exemplo: prova rápida para quem não vai clicar. |
| | 4 | Tem Agente | produto próprio | vídeo de 21 s | Nem cliente nem exemplo: o cartão diz "Produto próprio". |
| Loja e catálogo | 1 | Limey Atacado | cliente | a loja, no ar | **Novo.** Print da vitrine, sem comprador nem pedido na tela. |
| | 2 | Trama Atacado | exemplo | o exemplo | |
| | 3 | Novelo | exemplo | o exemplo | |
| | 4 | Pátio Aberto | exemplo | o exemplo | Catálogo de carros com estoque. Alternativa: Site e página. |
| Sistema e painel | 1 | Match5 | cliente | vídeo de 30 s | O cliente passou a chamar o produto de Puzzle5. O cartão segue Match5 porque o vídeo e a página da peça dizem Match5. |
| | 2 | Acervo | cliente | vídeo de 30 s | Miniatura com tarja nos nomes dos familiares. |
| | 3 | IMOB GLOBAL | cliente | o protótipo, em nova aba | **Novo.** Print da primeira tela do protótipo. |
| | 4 | Atlética Maré Alta | exemplo | o exemplo | |
| | 5 | Consultório Exemplo | exemplo | o exemplo | |
| | 6 | Atelier Linha | exemplo | o exemplo | |
| | 7 | Friagem | exemplo | o exemplo | **Novo**, em "Ver todos". Página em `/trabalhos/sistema-gestao-exemplo/`. |
| Site e página | 1 | Ana Penteado (psicóloga) | cliente | o site, em nova aba | **Novo.** Site público da própria profissional; o print não mostra paciente, e-mail nem endereço. |
| | 2 | Grupo Rocha Fernandes (advocacia) | cliente | o site, em nova aba | **Novo.** Print com desfoque no telefone do topo e na faixa de endereço. |
| | 3 | Viveras Life | cliente | vídeo de 28 s | Por enquanto é o vídeo. O site entra quando estiver no ar (ver abaixo). |
| | 4 | Helena Prado (nutricionista) | exemplo | a página, em nova aba | **Novo** (07/12). Landing de profissional inventada, no domínio dos protótipos; o print sai sem a faixa do protótipo, a marca d'água e o botão flutuante. |
| | 4 | Plataforma de terapia online (psicologia) | exemplo | a plataforma, em nova aba | **Novo** (07/12). Plataforma inventada, sem marca, no domínio dos protótipos; não confundir com a Ana Penteado, que é cliente. O print sai sem a faixa, a barra "Ver como", a marca d'água e o botão flutuante. |
| | 4 | Doze Avos Contabilidade | exemplo | o exemplo | |
| | 5 | Liga Várzea FC | exemplo | o exemplo | Portal de dados com painel. Alternativa: Sistema e painel. |
| | 6 | Céu Interior | exemplo | o exemplo | Parecer de produto e UX: é o que menos se encaixa em qualquer porta. |
| Vídeo e arte | | Sainte Chapelle, Casa Norte, Torra do Bairro, Estúdio Alonga, Lembrina, O rio sob o Saara | 1 de cliente, 5 exemplos | a peça | A página (`/trabalhos/criativo/`) já existia e mostra os 14 vídeos, inclusive os de sistema. Aqui ficam só os que não entram em outra porta. |

Os 22 trabalhos que `/trabalhos/` mostrava antes continuam todos no mapa, cada um numa categoria só. Entraram
cinco novos: Limey Atacado, IMOB GLOBAL, Ana Penteado, Grupo Rocha Fernandes e Friagem.

## Fora por enquanto

| Trabalho | Categoria | Por que ficou fora | O que falta para entrar |
|---|---|---|---|
| Puzzle5 (nome novo do Match5) | Sistema e painel | O vídeo e a página da peça ainda dizem Match5. | Trocar o nome no vídeo e na peça; depois, no cartão (`categorias.ts`). Sem converter vídeo agora. |
| Tutoriais de tela de cliente | na categoria do sistema que mostram | Não estão no repositório. | A lista e o poster de cada um. Sem converter vídeo. |
| Peça de colagem em movimento | Vídeo e arte | Saiu da página de criativo por decisão do dono. | Fica fora. |

## Avaliações do 99Freelas por categoria

A página de categoria mostra uma ou duas avaliações: a frase como o cliente escreveu, a nota daquela
avaliação, o tipo do projeto, o mês e o selo "Avaliação no 99Freelas", sem link para o perfil. As frases são as
mesmas da home (`DEPOIMENTOS` em `src/home/conteudo.ts`); nenhuma foi reescrita.

| Categoria | Avaliação | Estado |
|---|---|---|
| Sistema e painel | "Web app para eventos" (out/2026) e "Planilha online com acesso restrito" (nov/2026), nota 5,0 nas duas | na página |
| Atendimento com IA | "Agentes de IA em Python" (out/2026), nota 5,0 | na página |
| Loja e catálogo | "Correção de loja WooCommerce" (nov/2026), nota 5,0 | na página |
| Site e página | nenhuma das quatro da home fala de site | **lugar vazio** |
| Vídeo e arte | nenhuma avaliação de trabalho visual | **lugar vazio** |

Duas coisas ficaram de fora de propósito:

- **Nome de quem avaliou.** O pedido era mostrar o cliente como o 99 mostra (primeiro nome e inicial), mas o
  perfil público não mostra quem avaliou. Nome tirado de conversa não entra. Se o dono quiser o nome, ele precisa
  vir de uma fonte que o cliente autorizou.
- **As outras avaliações do perfil.** O perfil tem mais avaliações do que as quatro da home (outras duas de loja,
  uma de planilha e uma de integração web). Para usar, primeiro entram em `DEPOIMENTOS`, copiadas do perfil.

## Cabeça, sitemap e compartilhamento

- Cada página tem título, descrição, endereço canônico e imagem de compartilhamento próprios, montados por
  `paginas.ts` (a descrição da categoria é o campo `descricao` do mapa).
- A imagem (`og.png`, 1200 × 630) é a primeira tela da própria página. Mudou o topo de uma página, refaça a
  imagem dela com um print nessa medida.
- O sitemap pega sozinho toda pasta de `public/trabalhos/` com `index.html`: as quatro páginas de categoria e o
  Friagem já saem em `dist/sitemap.xml`.
- No JSON-LD, as páginas de categoria são `CollectionPage`, como a de criativo (`TIPO_POR_PASTA` em
  `scripts/seo/plugin.ts`).

## Nomes

- O menu do site e as páginas de `/trabalhos/` dizem **"Trabalhos"** (`NOME_TRABALHOS`). Antes: "Experimente ao
  vivo".
- "Experimente ao vivo" (`NOME_PECAS`) continua sendo o nome da vitrine de exemplos na home e em `#/projetos`,
  onde só há exemplo para abrir e testar.
- O botão da vitrine da home que leva a `/trabalhos/` diz "Ver trabalhos por categoria". Antes: "Abrir e testar
  as dez".
- O link antigo com âncora (`/trabalhos/#<peça>`) abre a peça direto.

## Vídeo e arte por tipo de pedido (10/12/2026)

`/trabalhos/criativo/` deixou de separar "trabalho de cliente" de "marca inventada". Agora é uma seção por tipo de
pedido, e cada cartão leva o selo `cliente` ou `exemplo`. A fonte é `src/trabalhos/criativo.ts`, quem monta é
`src/trabalhos/criativo-paginas.ts` e `npm run trabalhos` grava. O índice não se edita mais à mão.

- **Âncoras fixas**, porque as propostas apontam para elas: `#tiktok-shop`, `#ugc`, `#servico-local`,
  `#institucional`, `#animacao`, `#app`, `#documentario`, `#tutorial` e `#edicao`. O id de cada peça também é âncora.
- **Seção sem peça não aparece**, nem no atalho. TikTok Shop e animação já estão no mapa, vazias.
- **Vídeo novo:** `video.mp4` e `poster.jpg` em `public/trabalhos/criativo/<slug>/`, a peça na seção e
  `npm run trabalhos`. Com `pagina`, o módulo monta a página da peça; as 14 antigas têm página escrita à mão.
- Até 4 cartões por seção, o resto em "Ver mais". Cada peça fica em uma seção; a outra leva um "Veja também".
- O vídeo só carrega no toque e toca no próprio cartão. Sem script, a capa abre a página da peça.
- Vídeo com tela de loja ou painel é conferido de 0,5 em 0,5 s antes de entrar: nome, endereço, telefone, e-mail ou
  documento de comprador não aparecem.

## Imagens

- As portas e os cartões usam miniaturas de 480 × 300 em WebP (`public/trabalhos/img/mini/`, de 4 a 11 KB cada).
  Desde 07/12/2026 (dono: "tem como melhorar todas as prévias do site") elas saem de `scripts/compor-miniaturas.py`:
  site, loja, sistema e protótipo entram como print do topo em 390 px dentro de um celular desenhado; vídeo entra
  como o poster num player (16:9) ou num celular (9:16), com o play. Fundo transparente (o `--raso` do cartão pinta,
  nos dois temas), bloco de sol atrás, aparelho no meio, porque o cartão recorta pelo centro. Trabalho novo: uma
  linha em `ALVOS` e `~/.local/share/patrimonio/pwenv/bin/python -I scripts/compor-miniaturas.py <slug>`.
  O script esconde faixa de protótipo e de prévia, marca d'água, botão flutuante, aviso de cookies e todo texto com
  telefone, e-mail ou endereço. Antes elas eram a capa de 1000 × 625 reduzida por `scripts/gerar-miniaturas.sh`, que
  agora pula os slugs do script novo.
- Cada slug sai também em `<slug>-alto.webp` (112 × 260 em 2x): no celular o cartão usa essa versão (`<picture>` em
  `src/trabalhos/paginas.ts`), com o aparelho na largura da coluna, sem o vão em cima quando o texto é longo.
- As capas de 1000 × 625 não mudaram: a home e a galeria usam elas dentro de uma moldura de navegador própria.
- Print de site de cliente entra sem dado pessoal de terceiro na tela (comprador, paciente, CPF, e-mail ou
  endereço), com corte ou tarja. As tarjas do Acervo e do Grupo Rocha Fernandes foram feitas à mão, na capa. A
  miniatura do Acervo sai dessa capa com tarja; a do Rocha Fernandes sai do site sem a faixa de endereço e telefone.
- A capa grande e o vídeo do Acervo publicados continuam mostrando os nomes dos familiares: fica para o dono
  decidir se também levam tarja.
- Nenhum vídeo foi gerado nem convertido nesta frente.

## O que ficou para depois

1. Decidir se `/trabalhos/criativo/` deixa de mostrar os vídeos de sistema que agora têm porta própria.
2. No celular, a miniatura do cartão é uma faixa estreita e corta o print na lateral. Dá para trocar por um print
   feito na largura do celular, peça por peça.
3. O Friagem não tem link de volta para `/trabalhos/` nem botão de WhatsApp como os outros exemplos: a página veio
   como estava na branch dela.
4. Avaliação para Site e página e para Vídeo e arte, quando houver uma no perfil que fale desse tipo de trabalho.
