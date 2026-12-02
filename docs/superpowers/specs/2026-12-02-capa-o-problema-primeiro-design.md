# Capa nova: "o problema primeiro"

Design de 02/12/2026. O dono acha a capa "poluída e pesada" e pediu para repensar do zero, com base num estudo de
sites que convertem. Decisões dele no componente: direção **"O problema primeiro"** e, para quem chega do 99,
**"Voltar à proposta"** como botão principal.
Estudos: `freelas-99/docs/estudos/2026-12-02-sites-que-convertem.md` e
`freelas-99/docs/estudos/2026-12-02-portfolio-clarity-seo-organizacao.md`.

## Por quê
- Quase todo visitante é cliente do 99 que abre o link da proposta, fica de 10 a 12 s e volta para o 99. Quem fechou foi
  direto a um exemplo do tipo que procurava.
- A capa de hoje tem 8 quadros amarelos e pretos, 4 vídeos, 10 prints e 9 botões amarelos: tudo disputa a atenção.
- Os sites de serviço que vendem bem abrem pela dor do cliente, têm um botão só e colam a prova na promessa.

## Objetivos
- Em 10 s o visitante entende "ele resolve o meu problema" e acha o exemplo do tipo dele.
- Uma ação forte só. Cor de destaque só nela.
- No máximo 3 telas no PC e 5 no celular (hoje são 5,7 e 8,1).

## Fora do escopo
- As páginas `/trabalhos/*`, `#/projetos` e os cases não mudam agora: valida-se a capa primeiro e depois espalha.
- Preço público fica fora (decisão de regra do dono, não tomada).

## O que não pode acontecer
- Botão de WhatsApp como ação principal para quem veio do 99 (termos do 99 e regra de 26/11).
- Voltar ao visual de cartaz colorido, ou cair no "quadrado" já reprovado.
- Perder o SEO publicado em b38e8b1: capa pré-renderizada, JSON-LD, um h1 só.

## Abordagens consideradas
1. **O problema primeiro** (escolhida): abre com a dor do cliente e cartões que giram, cada um levando a um exemplo.
   Mais leve e mais direta. Custo: o mural das 8 demandas sai.
2. **Antes e depois**: cada bloco é um trabalho real com o número que mudou. Prova forte, mas a capa vira lista de cases.
3. **A conversa**: a capa simula um chat. Diferente, mas lembra WhatsApp, o que pesa com cliente do 99.

## Desenho

```
Fundo branco · tinta #17181C · amarelo só no botão
 Vinicius Candido                 Trabalhos  Quem sou  (botão)

 Seu cliente chama, ninguém       ┌ "Respondo WhatsApp o   ┐
 responde e o pedido vai embora.  │  dia todo e perco      │
 Eu resolvo isso.                 │  pedido."  ver exemplo │
 Site, loja, sistema e IA.        └ ● ○ ○ ○   (pausa)      ┘
 (botão principal)
 Sicoob · Serasa · Contabilizei      5,0 no 99 · 13 projetos · 14 anos

 O que você precisa:  IA · Loja · Sistema · Site · Vídeo   (5 links leves)

 "avaliação" 5,0                   "avaliação" 5,0

 Quem sou: foto + 3 linhas + trajetória numa linha de logos
 Me conta o que está travando      (botão principal)
```

**Abertura.** O h1 é a dor ("Seu cliente chama, ninguém responde e o pedido vai embora. Eu resolvo isso." — texto final
na construção, pelo humanizer). A lista "Site, loja, sistema e IA" vira subtítulo. Ao lado, 4 cartões de dor que
giram sozinhos (com pausa, e parados para quem pede menos movimento). Cada um abre um trabalho:
- "Respondo WhatsApp o dia todo e perco pedido." → Pelo Solto
- "O estoque do site não bate com o da loja." → Limey Atacado (cliente real)
- "Meu controle mora numa planilha." → categoria Sistema e painel
- "Meu site não traz contato." → Grupo Rocha Fernandes (cliente real)

**Prova.** Logo abaixo, numa linha: logos Sicoob, Serasa Experian e Contabilizei (sem grifo, que gerava clique perdido)
e "5,0 no 99 · 13 projetos · 14 anos", com o 99 linkando o perfil.

**Categorias.** As 5 portas de `/trabalhos/` como links leves (nome + uma linha), sem quadro colorido.

**Avaliações.** Duas, do 99, como hoje.

**Quem sou.** Foto, três linhas e a trajetória numa linha de logos. O currículo em PDF continua, como link.

**Botão principal.** Um só, repetido no topo, na abertura e no fim. Para quem vem do 99 (referrer `99freelas.com.br`
ou `?de=99` no link), ele diz "Responder pela proposta no 99" e volta para o 99. Para os outros, "Me conta o que está
travando" e abre o WhatsApp. O LinkedIn desce para "Quem sou".

**Cor e letra.** Fundo branco (#FFFFFF) com cinza-claro (#F3F4F6) para separar faixas, tinta #17181C, texto secundário
#5B606B e amarelo #F5B800 só no botão. Uma família só, sem serifada; a escolha da fonte é do construtor, entre as já
locais ou uma nova, leve, com o peso no título.

**Saem da capa.** O mural das 8 demandas, "Vídeo e criativo", "Experimente ao vivo" (os 10 prints), a coluna lateral
"Quem vai fazer" e o grifo desenhado. O conteúdo continua nas páginas de categoria e em `#/projetos`.

## Deixado para o construtor
- O texto final de cada frase, pelo humanizer.
- A fonte, dentro da regra de uma família só.
- Onde o link `?de=99` é gerado: a `codigo` cuida do link da proposta; a capa só lê.
- Ajustar os testes que travam os textos e a estrutura antiga sem perder os de SEO.

## Como se valida
Print no PC (1440) e no celular (390), claro e escuro, levado ao dono antes de publicar. Altura medida contra as metas.
`npm test` e `npm run build` verdes.
