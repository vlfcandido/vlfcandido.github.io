# /trabalhos/ por categoria: mapa para revisão

Estado em 02/12/2026: **prévia**, na branch `trabalhos/por-categoria`. Duas telas prontas para validar:
`/trabalhos/` (as cinco portas) e `/trabalhos/sistema/` (Sistema e painel). As outras três páginas de categoria
ainda não existem, e as portas delas levam a um endereço vazio até serem feitas.

A fonte do mapa é `src/trabalhos/categorias.ts`. As páginas são HTML estático em `public/trabalhos/` e o teste
`src/trabalhos/categorias.test.ts` confere os dois lados. Mudou aqui, muda lá.

## Por que mudou

O link das propostas cai em `/trabalhos/`. A página tinha 22 cartões altos em três blocos, uns 9.900 px no PC.
Na última semana medida, 79% saíram antes de rolar 20% e ninguém passou de 80%. Os trabalhos de cliente ficavam
depois dos dez exemplos, onde ninguém chegava, e o topo dizia "não são casos de cliente". Quem chamou no WhatsApp
foi direto a um exemplo do tipo que procurava.

## As cinco portas

| Porta | Endereço | O que resolve | Página |
|---|---|---|---|
| Atendimento com IA | `/trabalhos/ia/` | O WhatsApp responde na hora, marca o horário e chama você quando precisa. | a fazer |
| Loja e catálogo | `/trabalhos/loja/` | O cliente escolhe sozinho e o pedido chega pronto, com o estoque certo. | a fazer |
| Sistema e painel | `/trabalhos/sistema/` | O controle que hoje vive na planilha e no caderno, numa tela só. | pronta (prévia) |
| Site e página | `/trabalhos/site/` | Rápido no celular, com o assunto na primeira tela e o contato a dois toques. | a fazer |
| Vídeo e arte | `/trabalhos/criativo/` | Anúncio, reel e vídeo do seu produto, do roteiro ao arquivo final. | já existia |

Cada página mostra de 3 a 5 trabalhos, com os de cliente na frente. O endereço é curto e fixo, para a proposta
mandar direto à categoria do pedido.

## Os 22 trabalhos de hoje, cada um numa categoria

| # | Trabalho | Origem | Categoria | Observação |
|---|---|---|---|---|
| 1 | Seu Buscador | cliente | Atendimento com IA | É leitura de lista do WhatsApp, não atendimento. Alternativa: Sistema e painel. |
| 2 | Pelo Solto | exemplo | Atendimento com IA | |
| 3 | Pelo Solto em 30 segundos (vídeo) | exemplo | Atendimento com IA | O vídeo do mesmo exemplo: prova rápida para quem não vai clicar. |
| 4 | Tem Agente (anúncio) | produto próprio | Atendimento com IA | Nem cliente nem exemplo: o cartão diz "Produto próprio". |
| 5 | Trama Atacado | exemplo | Loja e catálogo | |
| 6 | Novelo | exemplo | Loja e catálogo | |
| 7 | Pátio Aberto | exemplo | Loja e catálogo | Catálogo de carros com estoque. Alternativa: Site e página. |
| 8 | Match5 | cliente | Sistema e painel | Passa a se chamar Puzzle5 (ver abaixo). |
| 9 | Acervo | cliente | Sistema e painel | Miniatura com tarja nos nomes dos familiares. |
| 10 | Atelier Linha | exemplo | Sistema e painel | |
| 11 | Consultório Exemplo | exemplo | Sistema e painel | |
| 12 | Atlética Maré Alta | exemplo | Sistema e painel | **Fora da página** (passou do limite de 5). Segue no ar e no mural da home. |
| 13 | Viveras Life | cliente | Site e página | Hoje é o vídeo do site; vira o próprio site quando entrar no ar. |
| 14 | Doze Avos Contabilidade | exemplo | Site e página | |
| 15 | Liga Várzea FC | exemplo | Site e página | Portal de dados com painel. Alternativa: Sistema e painel. |
| 16 | Céu Interior | exemplo | Site e página | Parecer de produto e UX: é o que menos se encaixa em qualquer porta. |
| 17 | Sainte Chapelle | cliente | Vídeo e arte | |
| 18 | Casa Norte | exemplo | Vídeo e arte | |
| 19 | Torra do Bairro | exemplo | Vídeo e arte | |
| 20 | Estúdio Alonga | exemplo | Vídeo e arte | |
| 21 | Lembrina | exemplo | Vídeo e arte | |
| 22 | O rio sob o Saara | exemplo | Vídeo e arte | |

Contagem: IA 4, Loja 3, Sistema 5 (4 na página + 1 fora), Site 4, Vídeo 6.

A página de Vídeo e arte (`/trabalhos/criativo/`) continua mostrando todos os 14 vídeos, inclusive os de sistema
que aqui foram para outra porta. A porta dela conta o que a página mostra: "14 vídeos, 6 de cliente".

## Trabalhos de cliente novos (regra de 02/12: tudo o que foi feito pode entrar)

| Trabalho | Categoria | Situação |
|---|---|---|
| IMOB GLOBAL (app de rede de imobiliárias) | Sistema e painel | **Já está na prévia**, com print da primeira tela do protótipo. O cartão abre o protótipo em nova aba. |
| Puzzle5 (antes Match5), no COMEGYM | Sistema e painel | É o cartão do Match5. Falta trocar o nome no cartão, na página da peça e no vídeo, que ainda dizem Match5. |
| Loja Limey Atacado (no ar) | Loja e catálogo | Falta print. Entra na frente dos três exemplos. |
| Site Viveras Life | Site e página | No ar até 18/12. Troca o vídeo de hoje pelo site, com print. |
| Site Stylehome Impianti | Site e página | No ar até 18/12. Falta print. |
| Site da psicóloga Ana Penteado | Site e página | Falta print. Conferir se não aparece paciente nem contato pessoal. |
| Site do Grupo Rocha Fernandes (advocacia, no ar) | Site e página | Falta print. |
| Tutoriais de tela de cliente | na categoria do sistema que mostram | Não estão no repositório. Falta a lista e o poster de cada um. Sem converter vídeo. |

Com eles, duas portas passam do limite de 5:

- **Site e página** fica com 7 (4 sites de cliente, Doze Avos, Liga Várzea e Céu Interior; o vídeo do Viveras dá
  lugar ao site). Proposta: os 4 de cliente e a Doze Avos na página; Liga Várzea e Céu Interior ficam só na home.
- **Sistema e painel** fica com 7 (com a Atlética e o Friagem). Hoje a página mostra Match5, Acervo, IMOB GLOBAL,
  Atelier Linha e Consultório Exemplo.

Decisão que falta: manter o limite de 5 e deixar o resto só na home, subir o limite para 6, ou abrir uma sexta
porta (por exemplo "Agendamento e app").

### Friagem (sistema de gestão, exemplo pronto e não publicado)

Mora na branch `criativo/portfolio-vivo-gestao`. Entra em Sistema e painel. Não veio nesta prévia: a peça não tem
miniatura 1000 × 625 e a página já estava com cinco. Para entrar, sai um dos exemplos (o candidato é o Consultório
Exemplo, que também cabe numa porta de agendamento).

## Avaliações do 99Freelas por categoria

A página de categoria reserva o lugar de uma ou duas avaliações: a frase como o cliente escreveu, a nota daquela
avaliação, o tipo do projeto, o mês e o selo "Avaliação no 99Freelas", sem link para o perfil. As frases são as
mesmas da home (`DEPOIMENTOS` em `src/home/conteudo.ts`); nenhuma foi reescrita.

| Categoria | Avaliação | Estado |
|---|---|---|
| Sistema e painel | "Web app para eventos" (out/2026) e "Planilha online com acesso restrito" (nov/2026), nota 5,0 nas duas | na prévia |
| Atendimento com IA | "Agentes de IA em Python" (out/2026) | mapeada, entra com a página |
| Loja e catálogo | "Correção de loja WooCommerce" (nov/2026) | mapeada, entra com a página |
| Site e página | nenhuma das quatro da home fala de site | **lugar vazio** |
| Vídeo e arte | nenhuma avaliação de trabalho visual | **lugar vazio** |

Duas coisas ficaram de fora de propósito:

- **Nome de quem avaliou.** O pedido era mostrar o cliente como o 99 mostra (primeiro nome e inicial), mas o
  perfil público não mostra quem avaliou. Nome tirado de conversa não entra. Se o dono quiser o nome, ele precisa
  vir de uma fonte que o cliente autorizou.
- **As outras avaliações do perfil.** O perfil tem mais avaliações do que as quatro da home (outras duas de loja,
  uma de planilha e uma de integração web). Para usar, primeiro entram em `DEPOIMENTOS`, copiadas do perfil.

## Imagens

- As portas e os cartões usam miniaturas de 480 × 300 em WebP (`public/trabalhos/img/mini/`, de 4 a 16 KB cada),
  geradas por `scripts/gerar-miniaturas.sh` a partir das capas de 1000 × 625.
- A miniatura do Acervo tem tarja (desfoque) nos nomes dos familiares que aparecem na tela. Ela foi feita à mão
  com o ffmpeg e o script não a refaz. A capa grande e o vídeo publicados continuam mostrando os nomes: fica para
  o dono decidir se também levam tarja.
- Print de site de cliente entra sem dado pessoal de terceiro na tela (comprador, paciente, CPF, e-mail ou
  endereço), com corte ou tarja.
- As miniaturas das portas de Loja e de Site trocam quando os prints dos sites de cliente entrarem.

## O que ficou para depois

1. As páginas `/trabalhos/ia/`, `/trabalhos/loja/` e `/trabalhos/site/`, no mesmo molde (há um `it.todo` no teste).
2. Prints dos sites de cliente novos e a troca de Match5 por Puzzle5.
3. O menu e o título da aba ainda dizem "Experimente ao vivo" e a descrição da página fala em "dez sites". Título,
   descrição, sitemap e JSON-LD das páginas novas ficam com a frente de SEO, que está mexendo no `<head>`.
4. A home ainda chama para "Abrir e testar as dez" e leva a `/trabalhos/`, que não lista mais as dez.
5. Decidir se `/trabalhos/criativo/` deixa de mostrar os vídeos de sistema que agora têm porta própria.
6. No celular, a miniatura do cartão é uma faixa estreita e corta o print na lateral. Dá para trocar por um print
   feito na largura do celular, peça por peça.
