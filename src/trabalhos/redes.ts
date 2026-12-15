// A página "Um mês de Instagram" da Torra do Bairro (marca inventada), em /trabalhos/redes/ (15/12/2026, pedido do dono:
// faltava gestão de redes sociais no portfólio). As artes saem de projetos-clientes/portfolio-exemplos/redes/ (fotos CC0).
// Exemplo próprio: nunca apresentar como trabalho de cliente, e nenhum número de alcance ou resultado entra aqui.
import type { PaginaMontada } from './paginas'

/** Endereço da página, a partir da raiz do site. */
export const HREF_DAS_REDES = '/trabalhos/redes/torra-do-bairro/'

/** O formato de um post do calendário. */
type Formato = 'Carrossel' | 'Reel' | 'Post'

/** Uma cena de um roteiro de reel: o tempo, o que se vê, o que se ouve e o texto na tela. */
export interface Cena {
  tempo: string
  imagem: string
  fala?: string
  tela?: string
}

/** Um post do mês, com tudo o que a pessoa precisa para aprovar e publicar. */
export interface PostDoMes {
  id: string
  /** Dia de fevereiro de 2027 (o mês começa na segunda e tem quatro semanas cheias). */
  dia: number
  hora: string
  formato: Formato
  titulo: string
  objetivo: string
  /** Parágrafos da legenda, na ordem. */
  legenda: readonly string[]
  alt: string
  roteiro?: readonly Cena[]
  duracao?: string
}

/** Os 12 posts, na ordem em que saem: terça, quinta e sábado. */
export const POSTS: readonly PostDoMes[] = [
  {
    id: 'p01', dia: 2, hora: '18h', formato: 'Carrossel', titulo: 'Este pão levou 24 horas',
    objetivo: 'Explicar por que o pão custa o que custa, sem falar de preço.',
    alt: 'Capa do carrossel: mãos segurando um pão trançado num pano branco',
    legenda: [
      'O pão que você leva hoje às 7h começou ontem de manhã.',
      'O fermento natural trabalha devagar. Enquanto a massa passa a noite na geladeira, ela ganha o azedinho e a casca que estala.',
      'Com fermento de pacote sairia em umas três horas, só que o gosto é outro.',
      'Passa para o lado e acompanha o dia inteiro do pão. Depois conta aqui, você é do miolo ou da casca?',
    ],
  },
  {
    id: 'p02', dia: 4, hora: '7h', formato: 'Reel', titulo: 'Aumenta o som desta casca', duracao: '15 s',
    objetivo: 'Chegar em quem ainda não segue. O som da casca prende sem precisar de fala.',
    alt: 'Capa do reel: pão de casca grossa com farinha, de perto',
    legenda: [
      'Esse barulho é a casca esfriando depois do forno.',
      'Ela encolhe mais rápido do que o miolo e vai trincando. Dura poucos minutos, então quase ninguém escuta.',
      'Manda para quem chega cedo só para pegar o primeiro pão.',
    ],
    roteiro: [
      { tempo: '0 a 3 s', imagem: 'O pão sai do forno, bem de perto.', tela: 'aumenta o som' },
      { tempo: '3 a 8 s', imagem: 'O celular encosta na casca. Só o som do estalo, sem música.', tela: 'é a casca esfriando' },
      { tempo: '8 a 12 s', imagem: 'A faca de serra corta a primeira fatia.', tela: 'dura uns minutos' },
      { tempo: '12 a 15 s', imagem: 'O miolo aberto, com o vapor subindo.', tela: 'amanhã, 7h, tem de novo' },
    ],
  },
  {
    id: 'p03', dia: 6, hora: '9h', formato: 'Post', titulo: 'No carnaval a porta abre assim',
    objetivo: 'Responder a pergunta da semana antes que ela lote as mensagens.',
    alt: 'Horários de carnaval em uma lista, sobre a cozinha na penumbra',
    legenda: [
      'Vai ter pão no carnaval, com horário diferente.',
      'Hoje a gente fica até as 13h e amanhã até as 11h. Segunda e terça o forno descansa, e na quarta a porta abre ao meio-dia.',
      'Se vem gente para a sua casa, encomenda até as 11h de hoje. Salva este post para não dar de cara com a porta fechada.',
    ],
  },
  {
    id: 'p04', dia: 9, hora: '10h', formato: 'Post', titulo: 'Hoje o forno descansa',
    objetivo: 'Manter o perfil vivo no feriado com um post leve.',
    alt: 'Mão soltando farinha numa tigela, sobre fundo escuro',
    legenda: [
      'Terça de carnaval, forno desligado e a equipe na rua.',
      'Amanhã ao meio-dia a gente volta, com pão para curar a quarta-feira.',
      'Qual bloco você recomenda para quem acorda às 4h todo dia?',
    ],
  },
  {
    id: 'p05', dia: 11, hora: '18h', formato: 'Reel', titulo: 'Pão de ontem vira três', duracao: '30 s',
    objetivo: 'Ganhar salvamentos com uma receita que serve para qualquer casa.',
    alt: 'Capa do reel: fatias de pão dourado bem de perto',
    legenda: [
      'Pão de ontem rende três coisas boas.',
      'Torrada na frigideira com azeite, farofa com manteiga e alho, e rabanada, que fica melhor justamente com o pão seco.',
      'Salva para quando sobrar meio pão aí na cozinha.',
    ],
    roteiro: [
      { tempo: '0 a 3 s', imagem: 'Uma mão vai jogar o pão fora e para no meio do caminho.', fala: 'Não joga fora o pão de ontem.', tela: 'pão de ontem vira três' },
      { tempo: '3 a 10 s', imagem: 'A fatia doura na frigideira.', fala: 'Primeiro, torrada. Frigideira, um fio de azeite, três minutos de cada lado.', tela: '1. torrada' },
      { tempo: '10 a 17 s', imagem: 'O pão vira farelo e vai para a panela.', fala: 'Segundo, farofa. Bate no liquidificador e doura na manteiga com alho.', tela: '2. farofa' },
      { tempo: '17 a 25 s', imagem: 'A fatia entra no leite e sai inteira.', fala: 'E rabanada, porque pão seco segura mais leite sem desmanchar.', tela: '3. rabanada' },
      { tempo: '25 a 30 s', imagem: 'Os três pratos juntos na mesa.', fala: 'Qual você faz primeiro?', tela: 'salva para depois' },
    ],
  },
  {
    id: 'p06', dia: 13, hora: '8h', formato: 'Post', titulo: 'Sábado, 7h, pão na sua porta',
    objetivo: 'Vender a assinatura no dia em que ela é entregue.',
    alt: 'Pão comprido num saco de papel, com o preço a partir de R$ 39 por mês',
    legenda: [
      'Hoje cedo teve gente que abriu a porta e o café já estava lá.',
      'A assinatura leva pão de fermentação natural, café coado e manteiga da casa, todo sábado às 7h. Começa em R$ 39 por mês e dá para cancelar quando quiser.',
      'Para receber no sábado que vem, manda CESTA no direct até quinta.',
    ],
  },
  {
    id: 'p07', dia: 16, hora: '8h', formato: 'Post', titulo: 'Manteiga ou azeite?',
    objetivo: 'Puxar comentário com uma pergunta que todo mundo sabe responder.',
    alt: 'Pão de forma na mesa, com a manteiga ao lado',
    legenda: [
      'A equipe daqui está dividida e precisa de ajuda.',
      'Metade jura que pão bom pede manteiga. A outra metade só aceita azeite e uma pitada de sal.',
      'Vota nos comentários. Na quinta a gente mostra nos stories quem ganhou.',
    ],
  },
  {
    id: 'p08', dia: 18, hora: '7h', formato: 'Reel', titulo: '5h, e a rua ainda dorme', duracao: '20 s',
    objetivo: 'Mostrar quem faz e aproximar quem só conhece o balcão.',
    alt: 'Capa do reel: o balcão da padaria ainda no escuro',
    legenda: [
      'Enquanto a Vila Madalena dorme, aqui já tem luz acesa.',
      'Às 5h o forno liga. Às 6h sai a primeira leva e, dez para as sete, o café.',
      'Se você passa na porta nesse horário, bate no vidro e dá um oi.',
    ],
    roteiro: [
      { tempo: '0 a 4 s', imagem: 'A rua escura e a luz da padaria acendendo.', fala: 'O forno liga antes do bairro acordar.', tela: '5h' },
      { tempo: '4 a 10 s', imagem: 'A lâmina corta a massa e o pão entra no forno.', tela: '5h20' },
      { tempo: '10 a 14 s', imagem: 'A primeira leva cai na cesta.', fala: 'Às seis sai a primeira leva.', tela: '6h' },
      { tempo: '14 a 17 s', imagem: 'O café passando no coador.', fala: 'Dez para as sete, o café.', tela: '6h50' },
      { tempo: '17 a 20 s', imagem: 'A porta abre e entra a primeira pessoa.', fala: 'Sete horas. Bom dia.', tela: '7h' },
    ],
  },
  {
    id: 'p09', dia: 20, hora: '9h', formato: 'Carrossel', titulo: 'Pão bom até quarta',
    objetivo: 'Ensinar a guardar o pão no dia em que mais gente compra.',
    alt: 'Capa do carrossel: pão redondo com alecrim sobre um pano azul',
    legenda: [
      'Quem compra no sábado pergunta toda semana se pode guardar na geladeira.',
      'Melhor não, porque no frio o miolo endurece mais rápido. Passa para o lado que a gente mostra como fazer o pão chegar bem até quarta.',
      'Salva e manda para quem guarda pão na geladeira.',
    ],
  },
  {
    id: 'p10', dia: 23, hora: '18h', formato: 'Post', titulo: 'O nosso fermento ainda não tem nome',
    objetivo: 'Fazer o bairro participar e render assunto para os stories.',
    alt: 'Duas bolas de massa crescendo na bancada',
    legenda: [
      'Ele come duas vezes por dia, reclama do calor e ainda não tem nome.',
      'O nosso fermento precisa ser batizado, e quem escolhe é o bairro. Deixa a sua sugestão nos comentários até sexta.',
      'No sábado o nome aparece escrito no pote, aqui no balcão.',
    ],
  },
  {
    id: 'p11', dia: 25, hora: '18h', formato: 'Reel', titulo: 'Primeira vez aqui? Pede isto', duracao: '30 s',
    objetivo: 'Ajudar quem nunca foi a chegar sabendo o que pedir.',
    alt: 'Capa do reel: café com leite num copo de vidro',
    legenda: [
      'Se é a sua primeira vez na Torra, pede nesta ordem.',
      'Pão da casa na chapa com manteiga, um café coado e um pão inteiro para levar.',
      'Marca quem você vai trazer no sábado. Antes das 9h ainda tem de tudo.',
    ],
    roteiro: [
      { tempo: '0 a 4 s', imagem: 'A porta vista de quem chega.', fala: 'Primeira vez aqui? Pede nesta ordem.', tela: 'primeira vez aqui?' },
      { tempo: '4 a 11 s', imagem: 'A fatia na chapa e a manteiga derretendo.', fala: 'Uma fatia do pão da casa, na chapa, com manteiga.', tela: '1. pão na chapa' },
      { tempo: '11 a 17 s', imagem: 'O café sendo servido na xícara.', fala: 'Um café coado. Pequeno, porque você vai querer outro.', tela: '2. café coado' },
      { tempo: '17 a 24 s', imagem: 'O pão inteiro entra no saco de papel.', fala: 'E leva um pão inteiro para casa. Sem fatiar ele dura mais.', tela: '3. pão para levar' },
      { tempo: '24 a 30 s', imagem: 'A vitrine cheia, no sábado cedo.', fala: 'No sábado, vem antes das nove, que ainda tem de tudo.', tela: 'sábado, a partir das 7h' },
    ],
  },
  {
    id: 'p12', dia: 27, hora: '9h', formato: 'Post', titulo: 'A primeira cesta de março',
    objetivo: 'Fechar o mês com a assinatura e puxar as entregas do próximo.',
    alt: 'Cestas de pão no balcão da padaria, com a luz acesa',
    legenda: [
      'Março começa na segunda e a primeira cesta sai no sábado, dia 6.',
      'Vai o pão da semana, o café e a manteiga da casa, às 7h, na porta de quem mora na Vila Madalena.',
      'Manda CESTA no direct até quinta, dia 4, para entrar nessa entrega.',
    ],
  },
]

/** Os dois carrosséis: a capa é a arte do post, e as outras telas vêm na sequência. */
const CARROSSEIS = [
  {
    post: 'p01', nome: 'Este pão levou 24 horas', linha: 'O relógio no canto marca a hora de cada etapa, e a luz da foto acompanha.',
    telas: [
      { id: 'p01', alt: 'Tela 1: este pão levou 24 horas' },
      { id: 'c1-2', alt: 'Tela 2: ontem, 7h. O fermento recebe farinha e água. Ninguém mexe nele até o meio-dia.' },
      { id: 'c1-3', alt: 'Tela 3: ontem, 12h. A massa é dobrada quatro vezes, com meia hora entre uma dobra e outra.' },
      { id: 'c1-4', alt: 'Tela 4: ontem, 18h. Modelada à mão, ela vai para a geladeira e passa a noite lá.' },
      { id: 'c1-5', alt: 'Tela 5: hoje, 5h. O corte na casca e o forno bem quente, com vapor.' },
      { id: 'c1-6', alt: 'Tela 6: hoje, 7h. Salva e vem. No balcão, ainda quente. Na sexta a gente conta qual é o pão do sábado.' },
    ],
  },
  {
    post: 'p09', nome: 'Pão bom até quarta', linha: 'Cada tela responde uma dúvida, para a pessoa salvar e voltar quando precisar.',
    telas: [
      { id: 'p09', alt: 'Tela 1: pão bom até quarta' },
      { id: 'c2-2', alt: 'Tela 2: no primeiro dia, na tábua. Deixa o lado cortado para baixo. A casca protege o resto.' },
      { id: 'c2-3', alt: 'Tela 3: depois, no pano. Saco de pano ou de papel, fora da geladeira.' },
      { id: 'c2-4', alt: 'Tela 4: geladeira resseca. No frio o miolo endurece mais rápido do que na bancada.' },
      { id: 'c2-5', alt: 'Tela 5: vai demorar? Congela em fatias. Do congelador para a torradeira, sem descongelar antes.' },
      { id: 'c2-6', alt: 'Tela 6: ficou duro? Salva esta. Borrifa água e leva ao forno a 180 graus, por uns 8 minutos.' },
    ],
  },
] as const

const SEMANA = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'] as const
const SEMANA_INTEIRA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'] as const

/**
 * Posição do dia na semana. Fevereiro de 2027 começa na segunda, então a conta é direta.
 *
 * @param dia dia do mês, de 1 a 28.
 * @returns 0 para segunda até 6 para domingo.
 */
function diaDaSemana(dia: number): number {
  return (dia - 1) % 7
}

/**
 * A tabela de um roteiro de reel.
 *
 * @param cenas as cenas, na ordem.
 * @returns o `<ol>` com tempo, imagem, fala e texto na tela.
 */
export function roteiro(cenas: readonly Cena[]): string {
  return `<ol class="cenas">${cenas.map((c) => `<li><span class="tempo">${c.tempo}</span><div><p>${c.imagem}</p>${c.fala ? `<p class="fala">“${c.fala}”</p>` : ''}${c.tela ? `<p class="na-tela">Na tela, “${c.tela}”</p>` : ''}</div></li>`).join('')}</ol>`
}

/**
 * A ficha de um post: abre por cima da página quando a pessoa clica na grade ou no calendário.
 *
 * @param p o post.
 * @returns o `<dialog>` com a arte, a data, o objetivo e a legenda.
 */
function ficha(p: PostDoMes): string {
  const extra = p.formato === 'Reel' ? `<p class="vai"><a href="#roteiro-${p.id}" data-fecha>Ler o roteiro deste reel</a></p>` : p.formato === 'Carrossel' ? `<p class="vai"><a href="#carrossel-${p.id}" data-fecha>Ver as 6 telas</a></p>` : ''
  return `<dialog id="post-${p.id}" aria-labelledby="t-${p.id}"><div class="ficha"><img src="${p.id}.webp" width="720" height="960" loading="lazy" decoding="async" alt="${p.alt}"><div class="ficha-texto">
<form method="dialog"><button class="fecha">Fechar</button></form>
<p class="quando">${SEMANA_INTEIRA[diaDaSemana(p.dia)]}, ${p.dia} de fevereiro, às ${p.hora}</p>
<h3 id="t-${p.id}">${p.titulo}</h3>
<p class="obj">${p.formato}${p.duracao ? ` de ${p.duracao}` : ''}. ${p.objetivo}</p>
<div class="legenda">${p.legenda.map((l) => `<p>${l}</p>`).join('')}</div>${extra}
</div></div></dialog>`
}

/**
 * O mês em quatro semanas. No celular, só os dias com post aparecem.
 *
 * @returns o `<ol>` do calendário.
 */
function calendario(): string {
  return `<ol class="mes">${Array.from({ length: 28 }, (_, i) => {
    const dia = i + 1
    const p = POSTS.find((x) => x.dia === dia)
    const data = `<span class="data"><b>${dia}</b> ${SEMANA[diaDaSemana(dia)]}</span>`
    if (!p) return `<li class="vazio">${data}</li>`
    return `<li class="tem ${p.formato.toLowerCase()}"><button type="button" data-post="${p.id}">${data}<span class="tit">${p.titulo}</span><span class="fmt">${p.formato}, ${p.hora}</span></button></li>`
  }).join('')}</ol>`
}

/** Abre a ficha do post clicado e fecha no fundo, no botão ou no link para o carrossel e o roteiro. */
export const SCRIPT_DAS_FICHAS = `(function(){document.addEventListener('click',function(e){var b=e.target.closest('[data-post]');if(b){document.getElementById('post-'+b.dataset.post).showModal();return}
var f=e.target.closest('[data-fecha]');if(f){f.closest('dialog').close();var d=document.querySelector(f.hash);if(d&&d.tagName==='DETAILS')d.open=true;return}
if(e.target.tagName==='DIALOG')e.target.close()})})()`

/**
 * Monta a página do mês de Instagram.
 *
 * @returns o HTML inteiro da página.
 */
export function montarPaginaDasRedes(): string {
  const descricao = 'Gestão de Instagram para uma padaria de bairro inventada: calendário de um mês com 12 posts, legendas prontas, 4 roteiros de reel e 2 carrosséis com arte.'
  const url = `https://vlfcandido.github.io${HREF_DAS_REDES}`
  const reels = POSTS.filter((p) => p.roteiro)
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Torra do Bairro · um mês de Instagram · Vinicius Candido</title>
<meta name="description" content="${descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="Um mês de Instagram, do calendário à legenda">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${url}poster.jpg">
<meta name="theme-color" content="#1f3b2c">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Public+Sans:wght@400;600;800&display=swap">
<style>
  :root { --papel: #f4efe3; --tinta: #1d2b22; --verde: #1f3b2c; --ouro: #e8a33d; --barro: #c2492c; --suave: #55645a; --linha: rgba(29,43,34,.2); --lado: clamp(18px, 4.500vw, 64px); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body { background: var(--papel); color: var(--tinta); font: 400 1.0625rem/1.55 "Public Sans", system-ui, sans-serif; }
  a { color: inherit; text-underline-offset: 5px; }
  button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; text-align: left; }
  :focus-visible { outline: 3px solid var(--ouro); outline-offset: 3px; }
  img { display: block; width: 100%; height: auto; }
  h1, h2, h3 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; letter-spacing: -.01em; text-wrap: balance; }
  h1 { font-size: clamp(3rem, 6.600vw, 5.800rem); line-height: .94; }
  h2 { font-size: clamp(2.300rem, 4.600vw, 3.800rem); line-height: 1; }
  .miolo { max-width: 1240px; margin: 0 auto; padding-inline: var(--lado); }
  .linha { max-width: 60ch; margin-top: 14px; color: var(--suave); }
  section { padding-top: clamp(64px, 9vw, 120px); }
  /* Abertura: o perfil com os doze posts é o trabalho inteiro à vista. */
  .abre { background: var(--verde); color: var(--papel); }
  .topo { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 14px; font-weight: 600; font-size: 1rem; }
  .topo a { display: inline-flex; align-items: center; min-height: 44px; }
  .abre-grade { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 520px); gap: clamp(32px, 6vw, 96px); align-items: center; padding-block: clamp(20px, 3vw, 48px) clamp(48px, 7vw, 96px); }
  .abre p { max-width: 44ch; margin-top: 20px; }
  .abre .nota { font-size: 1rem; color: #c4d0c5; margin-top: 14px; }
  .dica { font-weight: 600; }
  .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; list-style: none; }
  .grade button { display: block; width: 100%; position: relative; }
  .grade button:hover img { filter: brightness(1.060); }
  /* Calendário */
  .mes { list-style: none; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; margin-top: 34px; }
  .mes li { min-height: 148px; }
  .vazio { border-top: 2px solid var(--linha); padding: 10px 2px; color: var(--suave); }
  .tem button { width: 100%; height: 100%; padding: 10px 12px 12px; display: flex; flex-direction: column; }
  .data { font-size: .9375rem; } .data b { font-size: 1.125rem; font-weight: 800; }
  .tit { font: 400 1.500rem/1.020 "Instrument Serif", Georgia, serif; margin-top: 10px; }
  .fmt { margin-top: auto; padding-top: 10px; font-size: .9375rem; }
  .post button { background: #fffaf0; box-shadow: inset 0 0 0 2px var(--linha); } .reel button { background: var(--verde); color: var(--papel); } .carrossel button { background: var(--ouro); }
  .conta { margin-top: 18px; color: var(--suave); }
  /* Carrosséis */
  .faixa { margin-top: 44px; scroll-margin-top: 20px; }
  .faixa h3 { font-size: 2rem; line-height: 1.050; }
  .faixa > p { max-width: 60ch; color: var(--suave); margin-top: 6px; }
  .telas { list-style: none; display: flex; overflow-x: auto; scroll-snap-type: x proximity; margin-top: 20px; } .telas li { flex: 0 0 300px; scroll-snap-align: start; }
  /* Roteiros */
  details { border-top: 2px solid var(--linha); scroll-margin-top: 20px; } details:last-of-type { border-bottom: 2px solid var(--linha); }
  .roteiros { margin-top: 34px; }
  summary { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 18px 0; cursor: pointer; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  summary h3 { font-size: 1.900rem; line-height: 1.050; }
  summary span { white-space: nowrap; font-weight: 600; } summary span::after { content: "abrir"; margin-left: 14px; text-decoration: underline; text-underline-offset: 5px; } details[open] summary span::after { content: "fechar"; }
  .roteiro-corpo { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: clamp(20px, 4vw, 56px); padding: 6px 0 36px; align-items: start; }
  .cenas { list-style: none; } .cenas li { display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 16px; padding: 14px 0; border-top: 1px solid var(--linha); } .cenas li:first-child { border-top: 0; padding-top: 0; }
  .tempo { font-weight: 800; font-variant-numeric: tabular-nums; } .fala { font: 400 1.500rem/1.180 "Instrument Serif", Georgia, serif; margin-top: 4px; } .na-tela { color: var(--suave); margin-top: 4px; font-size: 1rem; }
  /* Da aprovação à publicação */
  .passos { list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3vw, 44px); margin-top: 34px; }
  .passos li { border-top: 6px solid var(--ouro); padding-top: 16px; } .passos h3 { font-size: 1.750rem; line-height: 1.080; } .passos p { margin-top: 8px; }
  .fim { padding-bottom: 88px; } .volta { display: inline-flex; align-items: center; min-height: 48px; margin-top: 18px; font-weight: 600; }
  /* Ficha do post */
  dialog { margin: auto; width: min(960px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); border: 0; background: var(--papel); color: var(--tinta); overflow: auto; overscroll-behavior: contain; }
  dialog::backdrop { background: rgba(19,32,25,.78); }
  .ficha { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.100fr); align-items: start; } .ficha > img { position: sticky; top: 0; }
  .ficha-texto { padding: 16px clamp(20px, 3vw, 36px) 30px; } .ficha form { display: flex; justify-content: flex-end; }
  .fecha { min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
  .quando { font-weight: 600; } .ficha h3 { font-size: 2.500rem; line-height: 1; margin-top: 6px; } .obj { color: var(--suave); margin-top: 12px; }
  .legenda { margin-top: 20px; padding-top: 20px; border-top: 2px solid var(--linha); } .legenda p + p { margin-top: 12px; } .vai { margin-top: 20px; font-weight: 600; }
  @media (max-width: 860px) {
    .abre-grade { grid-template-columns: 1fr; gap: 30px; }
    /* No celular o mês vira lista: só os dias com post, com a semana separada por um respiro. */
    .mes { grid-template-columns: 1fr; } .vazio { display: none; } .mes li { min-height: 0; }
    .tem button { display: grid; grid-template-columns: 66px minmax(0, 1fr); column-gap: 10px; padding: 12px 14px; } .data { grid-row: 1 / 3; } .data b { display: block; font-size: 1.600rem; line-height: 1; } .tit { margin-top: 0; } .fmt { padding-top: 4px; }
    .mes li:nth-child(7n + 2):not(:nth-child(2)) { margin-top: 16px; }
    .telas { scroll-snap-type: x mandatory; margin-inline: calc(var(--lado) * -1); padding-inline: var(--lado); scroll-padding-inline: var(--lado); } .telas li { flex: 0 0 66vw; scroll-snap-align: start; }
    .roteiro-corpo { grid-template-columns: 1fr; } .roteiro-corpo > img { display: none; } .cenas li { grid-template-columns: 78px minmax(0, 1fr); gap: 12px; }
    .passos { grid-template-columns: 1fr; }
    .ficha { grid-template-columns: 1fr; } .ficha > img { position: static; width: min(62%, 240px); margin: 20px 0 0 20px; } .ficha form { position: absolute; top: 12px; right: 20px; }
  }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
</style>
</head>
<body>
<!-- Página montada por src/trabalhos/redes.ts (npm run trabalhos). -->
<div class="abre"><div class="miolo">
  <header class="topo"><a href="/trabalhos/redes/">← Redes sociais</a><span>exemplo</span></header>
  <div class="abre-grade">
    <div>
      <h1>Um mês de Instagram, do calendário à legenda</h1>
      <p>Doze posts, quatro roteiros de reel e dois carrosséis para uma padaria de bairro, com tudo escrito e desenhado antes do primeiro dia.</p>
      <p class="nota">A Torra do Bairro é uma marca inventada. Fiz o mês inteiro para mostrar como trabalho, e não para um cliente.</p>
      <p class="dica">Toque em um post para ler a legenda.</p>
    </div>
    <ul class="grade" aria-label="Os 12 posts do mês, do mais novo para o mais antigo">
${[...POSTS].reverse().map((p) => `      <li><button type="button" data-post="${p.id}"><img src="${p.id}.webp" width="720" height="960" alt="${p.titulo}. ${p.formato}, ${p.dia} de fevereiro."></button></li>`).join('\n')}
    </ul>
  </div>
</div></div>
<main>
  <section class="miolo" id="calendario">
    <h2>Fevereiro, dia por dia</h2>
    <p class="linha">Os posts saem na terça, na quinta e no sábado. O relógio de cada arte marca a hora em que aquilo acontece na padaria.</p>
    ${calendario()}
    <p class="conta">São seis posts de imagem, quatro reels e dois carrosséis.</p>
  </section>
  <section class="miolo" id="carrosseis">
    <h2>Os carrosséis, tela por tela</h2>
${CARROSSEIS.map((c) => `    <div class="faixa" id="carrossel-${c.post}"><h3>${c.nome}</h3><p>${c.linha}</p><ul class="telas" tabindex="0" aria-label="Telas do carrossel ${c.nome}">${c.telas.map((t) => `<li><img src="${t.id}.webp" width="720" height="960" loading="lazy" decoding="async" alt="${t.alt}"></li>`).join('')}</ul></div>`).join('\n')}
  </section>
  <section class="miolo" id="roteiros">
    <h2>Os roteiros, prontos para gravar</h2>
    <p class="linha">Cada cena diz o que filmar, o que falar e o que escrever na tela. Dá para gravar com o celular, no ritmo da padaria.</p>
    <div class="roteiros">
${reels.map((p, i) => `      <details id="roteiro-${p.id}"${i === 1 ? ' open' : ''}><summary><h3>${p.titulo}</h3><span>${p.duracao}</span></summary><div class="roteiro-corpo"><img src="${p.id}.webp" width="720" height="960" loading="lazy" decoding="async" alt="${p.alt}">${roteiro(p.roteiro!)}</div></details>`).join('\n')}
    </div>
  </section>
  <section class="miolo" id="publicacao">
    <h2>Da aprovação à publicação</h2>
    <ol class="passos">
      <li><h3>Você aprova o mês</h3><p>Recebe o calendário com as artes, as legendas e os roteiros, e marca o que quer mudar.</p></li>
      <li><h3>Eu deixo agendado</h3><p>Cada post entra no Meta Business Suite com a arte, a legenda, o dia e a hora combinados.</p></li>
      <li><h3>O mês seguinte aprende com este</h3><p>O que rendeu salvamento, comentário e mensagem ganha mais espaço no próximo calendário.</p></li>
    </ol>
  </section>
  <section class="miolo fim">
    <h2>Com o seu negócio</h2>
    <p class="linha">Uso as fotos e os vídeos que você já tem, e digo o que falta gravar. Se você cuida da captação e da edição, eu fico com o calendário, os textos e o agendamento.</p>
    <a class="volta" href="/trabalhos/redes/">Ver todas as redes</a>
  </section>
</main>
${POSTS.map(ficha).join('\n')}
<script>${SCRIPT_DAS_FICHAS}</script>
</body>
</html>
`
}

/**
 * A página das redes, para o gerador gravar junto com as outras.
 *
 * @returns o caminho e o HTML.
 */
export function montarPaginasDasRedes(): PaginaMontada[] {
  return [{ arquivo: `public${HREF_DAS_REDES}index.html`, html: montarPaginaDasRedes() }]
}
