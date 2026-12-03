# Capa no nível topo — desenho (03/12/2026)

Decisão do dono, 03/12, no componente de pergunta: nota 6 de 10 comparando com os melhores portfólios do
mundo, rumo "ir para o nível topo". Escolha do desenho: **B, a tela do Pelo Solto na abertura** e os outros
trabalhos na faixa logo abaixo. Só publica no fim, com OK no print.

## Intenção e por quê

A capa de 02/12 ficou limpa e honesta, mas abre com frase e não com trabalho. Quem contrata dev quer ver tela.
Os melhores portfólios provam três coisas na primeira rolagem: que o cara constrói, que já construiu para
alguém de verdade e que tem um jeito próprio de fazer. Hoje a capa entrega a primeira como promessa, não como
prova, e não tem nenhuma assinatura visual.

## Metas

1. A primeira dobra mostra uma tela real, clicável, do que ele vende hoje (IA no WhatsApp).
2. Logo abaixo, três trabalhos reais com os três tempos de um case em miniatura: o problema, o que foi feito,
   o resultado.
3. Uma assinatura visual reconhecível sem ler o nome: tipografia, geometria e um movimento só.
4. O case da Limey abre pelo problema e pelos números, no lugar de abrir pela descrição da obra.
5. Foto nova no "quem sou".

## Não-metas

- Não volta o mural de oito capas, nem carrossel automático, nem vitrine de print gigante.
- Não entra filme no topo (opção C): encode no Mac pesa e precisa de OK próprio.
- Não muda o caminho da mensagem: o botão continua indo ao WhatsApp, e para quem vem do 99, à proposta.
- Não muda /trabalhos/, a galeria de projetos, o currículo nem o SEO além do que o texto novo exige.

## Anti-metas

- Parecer landing page de SaaS: pílula amarela genérica, três colunas de ícone, "soluções sob medida".
- Esconder o trabalho atrás de um clique num link de texto.
- Ganhar cara própria sacrificando peso e LCP: o Clarity já mostrou que a capa pesada perde gente.

## Restrições

- Máquina: nada de suíte inteira nem Chromium novo com load > 8; prints em janela folgada.
- Só publica no fim, com OK do dono no print; até lá fica na branch `capa/o-problema-primeiro`.
- Foto nova depende do dono; até chegar, fica a atual.
- Nome de família da cliente nunca aparece: o Acervo usa o poster com tarja (`criativo/acervo-da-familia/poster.jpg`).
- O produto da Silvana aparece como **Puzzle5** (nome novo do cliente) e o rótulo antigo Match5 sai do cartão
  quando o vídeo citado disser Puzzle5.

## Abordagens consideradas

- **A. Faixa de três trabalhos abaixo da abertura.** Menos risco, mas a primeira dobra continua só texto, que é
  exatamente o defeito apontado.
- **B. Tela na abertura (escolhida).** A coluna da direita passa a ser a tela do Pelo Solto em moldura de
  navegador, com link para abrir e testar. Os outros trabalhos vêm na faixa logo abaixo.
- **C. Filme de 15 s no topo.** O mais forte e o mais caro; encode no Mac e dependência de material que ainda
  não está pronto. Fica para depois, se o B provar pouco.

## O desenho

### 1. Abertura

Coluna da esquerda como está: dor no h1, subtítulo, botão único, prova de credencial (logos, 5,0, 13
projetos, 14 anos). Coluna da direita: a tela do Pelo Solto, em moldura de navegador, com uma legenda de uma
linha ("exemplo que você abre e testa") e o cartão inteiro clicável para `/trabalhos/pet-shop-whatsapp-ia-exemplo/`.

Os quatro cartões que giram **saem** (chamada minha): a tela prova mais e a rotação some com seis testes de
comportamento. As cinco categorias seguem fazendo o papel de porta para quem já sabe o que quer. Se o dono
quiser as dores de volta, elas voltam como uma linha só, sem giro.

### 2. Faixa "Trabalhos"

Três cartões grandes, um embaixo do outro no celular, três colunas no PC a partir de 1024 px. Cada cartão:

- a tela (proporção 16:10, `loading="lazy"`, AVIF/WebP quando houver);
- o nome e o ramo em uma linha;
- três linhas curtas, rotuladas em versalete: **O problema** / **O que fiz** / **O resultado**;
- o link para o case ou para o exemplo.

Ordem: **Puzzle5** (o vídeo e o app do evento), **Limey Atacado** (a loja) e **Acervo** (o livro de família,
com o poster de tarja). O Pelo Solto não se repete: ele já é a abertura. Se o dono preferir outro terceiro,
troca-se uma linha de `TRABALHOS`.

### 3. Case da Limey

`src/casos.ts` já tem a história em cinco seções, a régua com três números e origem, e o papel. O que muda:
a primeira seção passa a se chamar **O problema** e abre com a loja que não vendia; a régua sobe para antes da
história (na primeira tela do case), e o resultado entra na legenda da régua. Nada de dado novo: só ordem e
título, porque o que falta é leitura, não material.

### 4. Assinatura visual

- **Tipo:** Fraunces (já está no pacote, subset latino, sem byte novo) no h1, nos h2 e nos números grandes;
  Inter no corpo. O serifado dá voz editorial e some da cara de template.
- **Geometria:** cantos de 2 px no lugar de pílula; réguas de 1 px separando blocos; o amarelo só no botão
  principal, nunca em borda decorativa.
- **Movimento:** a tela do trabalho mora numa moldura de altura fixa e panorâmica devagar com o scroll
  (image taller than frame, translateY proporcional), desligado em `prefers-reduced-motion`. É o único
  movimento autoral da capa.
- **Detalhe:** a seção ganha um número de ordem discreto ("01 — abertura", "02 — trabalhos"), que dá ritmo de
  revista e ajuda a orientação no celular.

### 5. Quem sou e foto

Texto e logos como estão. A foto nova entra quando o dono mandar (camisa ou camiseta lisa, parede clara,
enquadramento do peito para cima); até lá, a atual.

## Respostas do revisor (03/12)

Cinco perguntas voltaram do revisor. Todas fechadas, quatro como chamada minha e uma pela regra que o repo já
tinha:

1. **De onde vem a tela.** As imagens do repo são 1000×625 (16:10) e ficam moles numa coluna de 600 px a 2x.
   O construtor tira captura nova do demo estático (`public/trabalhos/pet-shop-whatsapp-ia-exemplo/`) em
   Chromium headless, 2x, página inteira — e é isso que permite o pan, porque a imagem fica mais alta que a
   moldura. Mesmo caminho para Limey e Acervo quando a imagem atual não servir. Respeita a trava de load ≤ 8.
2. **Puzzle5 ou Match5.** Fica **Match5** até o vídeo novo, que já diz Puzzle5, substituir o atual. É a regra
   que o próprio repo registra ("o cartão segue Match5 enquanto o vídeo disser Match5"). O cartão aponta para
   a página de vídeo que já existe, não para case nem exemplo, porque nenhum dos dois existe para essa peça.
   Quando o vídeo v4 entrar, card, página e rótulo viram Puzzle5 no mesmo commit.
3. **Primeira dobra no celular.** A meta vale inteira no PC. No celular a ordem vira h1, subtítulo, botão,
   **tela**, prova de credencial — a tela aparece antes dos logos, ainda que exija um dedo de rolagem.
4. **O que cada cartão promete.** Os três são trabalho de cliente, sem exemplo na faixa (o Friagem sai). O
   resultado leva número só quando existe no banco de provas, como na régua dos cases: Limey tem (1.033
   produtos, estoque casado); Match5 e Acervo têm entrega, não métrica ("30 s que apresentam os três apps",
   "no ar, para assistir"). Cada cartão leva o rótulo discreto de origem, como /trabalhos/.
5. **Numeração.** A página inteira: 01 abertura, 02 trabalhos, 03 categorias, 04 depoimentos, 05 quem sou.

### 6. Sexta categoria UI/UX (dono, 03/12)

Pedido do dono no meio da semana: o IMOB GLOBAL entra no portfólio como UI/UX. Vira a sexta porta de
/trabalhos/, com IMOB GLOBAL, Viveras Life e Acervo, os três de cliente. Cada trabalho segue em uma categoria
só, como o teste do repo exige. A capa passa a ter seis links na seção das categorias.

## O que fica para o construtor decidir

- O recorte exato da tela do Pelo Solto na moldura (topo da página, 16:10).
- Se o terceiro cartão é o Acervo, o Friagem ou outro trabalho.
- Altura do pan e curva do movimento.
- Como o cartão fica no celular (tela inteira, três linhas embaixo).

## Como sei que ficou bom

- Print aprovado pelo dono, em claro, escuro e celular.
- A primeira dobra mostra a tela sem cortar o botão nem a prova.
- PC ≤ 3.200 px e celular ≤ 4.800 px de altura total (a faixa nova cresce a página de propósito).
- Lighthouse no celular ≥ 90, LCP ≤ 2,5 s.
- `npm test` e `npm run build` verdes; um único `<h1>`; zero `:` e travessão no texto visível (humanizer).
