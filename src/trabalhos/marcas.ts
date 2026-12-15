// Os seis logos e marcas inventados, em /trabalhos/marca/ (15/12/2026, pedido do dono: "faz uns 6 trabalhos de criacao
// de logo, branding"). O desenho vetorial sai de projetos-clientes/portfolio-exemplos/marcas/logos.py e chega aqui em
// marcas-logos.json, com as cores em variáveis. Exemplo próprio: nunca apresentar como trabalho de cliente.
import type { PaginaMontada } from './paginas'
import logos from './marcas-logos.json'

/** Uma cor da paleta: o nome, o valor e quanto dela a marca usa. */
interface Cor {
  nome: string
  hex: string
  parte: number
}

/** As cores do desenho sobre um fundo (variáveis --l1, --l2, --l3 e --lf do logo). */
interface Pintura {
  fundo: string
  l1: string
  l2: string
  l3?: string
}

/** Uma marca inventada, com tudo o que a página mostra. */
export interface Marca {
  id: keyof typeof logos
  nome: string
  ramo: string
  titulo: string
  /** O que a marca precisava dizer e como o desenho diz. */
  ideia: readonly string[]
  claro: Pintura
  escuro: Pintura
  /** Fundo e cor da versão de uma tinta só. */
  umaCor: { fundo: string; cor: string }
  cores: readonly Cor[]
  letra: { nome: string; google: string; peso: number; frase: string }
  /** Legenda e texto alternativo das quatro aplicações. */
  usos: readonly { legenda: string; alt: string }[]
  /** Versão minúscula, quando o símbolo precisa de menos detalhe. */
  minimo?: { vb: string; svg: string }
}

const PEIXE = 'M-21 0C-13-13 4-14 13-2L23-11C20-4 20 4 23 11L13 2C4 14-13 13-21 0Z'

/** As seis marcas, na ordem em que aparecem na categoria. */
export const MARCAS: readonly Marca[] = [
  {
    id: 'cardume', nome: 'Cardume', ramo: 'Peixaria', titulo: 'Um C feito de peixes',
    ideia: [
      'Peixaria quase sempre usa um peixe só, e todas acabam parecidas. Aqui o desenho é o cardume, que nada em volta e fecha a primeira letra do nome.',
      'O peixe coral nada para o outro lado. Ele é o peixe do dia. No papel de embrulho nada escondido entre os outros e, no ícone pequeno, aparece sozinho.',
    ],
    claro: { fundo: '#e3efef', l1: '#0d3f73', l2: '#f0583a' }, escuro: { fundo: '#0d3f73', l1: '#ffffff', l2: '#ff8468' }, umaCor: { fundo: '#ff7a5c', cor: '#0a2c52' },
    cores: [{ nome: 'Mar fundo', hex: '#0d3f73', parte: 5 }, { nome: 'Gelo', hex: '#e3efef', parte: 3 }, { nome: 'Coral do dia', hex: '#ff6f4e', parte: 1 }],
    letra: { nome: 'Gabarito', google: 'Gabarito:wght@400;600;800', peso: 800, frase: 'Chegou agora, do barco para o gelo' },
    usos: [
      { legenda: 'O papel de embrulho. Entre centenas, um peixe vai para o outro lado.', alt: 'Papel de embrulho com peixes azuis em fileira, um peixe coral ao contrário e a etiqueta Cardume' },
      { legenda: 'A placa da rua', alt: 'Placa redonda iluminada com o C de peixes, presa numa parede de tijolo' },
      { legenda: 'A lista do dia', alt: 'Lista com tainha, corvina, lula, camarão e anchova, ao lado da frase O que o barco trouxe hoje' },
      { legenda: 'A sacola', alt: 'Sacola clara com alças azuis e o símbolo da Cardume' },
    ],
    minimo: { vb: '0 0 64 64', svg: `<circle cx="32" cy="32" r="32" fill="var(--l1)"/><path transform="translate(32 32) scale(1.15)" d="${PEIXE}" fill="var(--l2)"/>` },
  },
  {
    id: 'faisca', nome: 'Faísca', ramo: 'Elétrica residencial', titulo: 'O acento e a cedilha viraram raio',
    ideia: [
      'O nome já trazia dois sinais que quase ninguém desenha, o acento do í e a cedilha do ç. Viraram dois raios, e a palavra acende sem precisar de lâmpada nem de tomada do lado.',
      'O resto da letra é pesado e reto, para ser lido de longe na porta do carro e nas costas do uniforme.',
    ],
    claro: { fundo: '#ffffff', l1: '#14171f', l2: '#e0340b' }, escuro: { fundo: '#14171f', l1: '#ffffff', l2: '#ffd400' }, umaCor: { fundo: '#ffd400', cor: '#14171f' },
    cores: [{ nome: 'Carvão', hex: '#14171f', parte: 4 }, { nome: 'Amarelo de aviso', hex: '#ffd400', parte: 3 }, { nome: 'Fio quente', hex: '#e0340b', parte: 1 }],
    letra: { nome: 'Lexend', google: 'Lexend:wght@400;600;800', peso: 800, frase: 'Luz que pisca está pedindo ajuda' },
    usos: [
      { legenda: 'As costas do uniforme, que é onde o cliente mais olha', alt: 'Eletricista de costas, de macacão azul, com o logo Faísca estampado' },
      { legenda: 'O adesivo do quadro de luz, com a data da revisão', alt: 'Adesivo amarelo na porta de um quadro de luz, com espaço para a data da próxima revisão' },
      { legenda: 'Os cartões', alt: 'Dois cartões da Faísca, um preto com o logo e um amarelo com os serviços' },
      { legenda: 'O anúncio', alt: 'Lâmpada acesa e a frase Luz que pisca está pedindo ajuda' },
    ],
  },
  {
    id: 'encaixe', nome: 'Encaixe', ramo: 'Marcenaria', titulo: 'O E é uma junta de madeira',
    ideia: [
      'Os três braços do E entram no montante em cauda de andorinha, a junta que segura uma gaveta sem prego e sem cola aparente.',
      'Quem é do ramo reconhece na hora. Quem não é vê uma letra bem-feita e entende quando recebe o cartão, que se parte em dois e encaixa.',
    ],
    claro: { fundo: '#ead9c2', l1: '#2b1c14', l2: '#b8722f' }, escuro: { fundo: '#2b1c14', l1: '#f1e7d8', l2: '#c98a4b' }, umaCor: { fundo: '#c98a4b', cor: '#24150d' },
    cores: [{ nome: 'Imbuia', hex: '#2b1c14', parte: 4 }, { nome: 'Freijó', hex: '#c98a4b', parte: 2 }, { nome: 'Serragem', hex: '#ead9c2', parte: 3 }],
    letra: { nome: 'Besley', google: 'Besley:wght@400;600;700', peso: 700, frase: 'Móvel que desmonta, muda de casa e monta de novo' },
    usos: [
      { legenda: 'A marca a fogo, atrás de cada móvel', alt: 'Logo Encaixe queimado numa tábua de madeira' },
      { legenda: 'A placa da oficina', alt: 'Placa de madeira com o logo Encaixe pendurada numa oficina com luz baixa' },
      { legenda: 'O cartão que encaixa', alt: 'Cartão dividido em duas peças com recorte de cauda de andorinha' },
      { legenda: 'O anúncio', alt: 'Tábuas de madeira e a frase A gaveta do seu avô abria até o fim. A nossa também.' },
    ],
  },
  {
    id: 'pausa', nome: 'Pausa', ramo: 'Clínica do sono', titulo: 'O U é o botão de pausa, e dorme',
    ideia: [
      'As duas barras do U são o sinal de pausa que todo mundo conhece do celular. Com a curva embaixo, viram um rosto de olhos fechados.',
      'Clínica costuma ser azul-clara e séria. Esta usa a cor do céu depois do pôr do sol, porque o paciente chega cansado e não precisa de mais um lugar frio.',
    ],
    claro: { fundo: '#e6e2ff', l1: '#26235c', l2: '#e0622b' }, escuro: { fundo: '#26235c', l1: '#ffffff', l2: '#ff8f5c' }, umaCor: { fundo: '#b9b2f2', cor: '#1b1946' },
    cores: [{ nome: 'Noite', hex: '#26235c', parte: 4 }, { nome: 'Lençol lilás', hex: '#b9b2f2', parte: 3 }, { nome: 'Abajur', hex: '#ff8f5c', parte: 1 }],
    letra: { nome: 'Urbanist', google: 'Urbanist:wght@400;600;700', peso: 700, frase: 'Dormiu oito horas e acordou cansado?' },
    usos: [
      { legenda: 'O anúncio', alt: 'Braço de alguém dormindo debaixo do edredom e a frase Dormiu oito horas e acordou cansado?' },
      { legenda: 'O aviso de porta que o paciente leva para casa', alt: 'Aviso de maçaneta com o rosto da marca e a frase dormindo até as 7h' },
      { legenda: 'O diário do sono, no celular', alt: 'Tela de celular com a pergunta Como foi a noite? e três barras para marcar' },
      { legenda: 'O cartão da próxima consulta', alt: 'Dois cartões da Pausa, um com o logo e um com espaço para dia e hora' },
    ],
  },
  {
    id: 'ponto-cheio', nome: 'Ponto Cheio', ramo: 'Ateliê de bordado', titulo: 'As letras são bordadas fio a fio',
    ideia: [
      'Ponto cheio é o ponto que cobre o tecido inteiro com fios lado a lado. Cada letra foi preenchida assim, na mesma inclinação que a mão faz no bastidor.',
      'A linha sai da última letra e termina na agulha, como se o nome ainda estivesse sendo feito. Nos tamanhos pequenos a agulha sai e fica só o P.',
    ],
    claro: { fundo: '#f7dfe2', l1: '#a3174a', l2: '#d43d72', l3: '#7d7479' }, escuro: { fundo: '#4a0a24', l1: '#f3a9bf', l2: '#ffd3de', l3: '#f7e9ec' }, umaCor: { fundo: '#d43d72', cor: '#ffffff' },
    cores: [{ nome: 'Linha carmim', hex: '#a3174a', parte: 3 }, { nome: 'Linha rosa', hex: '#d43d72', parte: 2 }, { nome: 'Cambraia', hex: '#f7dfe2', parte: 4 }, { nome: 'Avesso', hex: '#4a0a24', parte: 1 }],
    letra: { nome: 'Shrikhand', google: 'Shrikhand&family=Karla:wght@400;700', peso: 400, frase: 'O nome do bebê, no tempo da agulha' },
    usos: [
      { legenda: 'Bordado no tecido', alt: 'Logo Ponto Cheio bordado em rosa sobre um tecido cru' },
      { legenda: 'A etiqueta costurada', alt: 'Etiqueta de pano clara costurada num tecido escuro' },
      { legenda: 'O símbolo no bastidor', alt: 'Bastidor de madeira com a letra P bordada' },
      { legenda: 'O anúncio', alt: 'Carretéis de linha coloridos e a frase O nome do bebê, no tempo da agulha' },
    ],
  },
  {
    id: 'tijolo', nome: 'Tijolo', ramo: 'Reforma e construção', titulo: 'Cada letra é uma parede no prumo',
    ideia: [
      'O nome foi assentado com tijolo inteiro e meio tijolo, com a junta de uma fiada no meio da outra. É a amarração de uma parede de verdade.',
      'Um tijolo do último O tem outra cor, como a peça que acabou de ser assentada. No muro pintado quase some, e no concreto é a única coisa colorida.',
    ],
    claro: { fundo: '#e6e2da', l1: '#cf4520', l2: '#1d1b1a' }, escuro: { fundo: '#1d1b1a', l1: '#ffffff', l2: '#ff7a4d' }, umaCor: { fundo: '#e2512b', cor: '#ffffff' },
    cores: [{ nome: 'Barro cozido', hex: '#e2512b', parte: 4 }, { nome: 'Cimento', hex: '#e6e2da', parte: 3 }, { nome: 'Piche', hex: '#1d1b1a', parte: 2 }, { nome: 'Tijolo novo', hex: '#ffb08a', parte: 1 }],
    letra: { nome: 'Archivo', google: 'Archivo:wght@400;600;800', peso: 800, frase: 'A chave na sua mão na data combinada' },
    usos: [
      { legenda: 'Pintado no muro', alt: 'Logo Tijolo pintado em cor clara num muro de tijolo aparente' },
      { legenda: 'Gravado no concreto', alt: 'Logo Tijolo em baixo relevo no concreto, com um tijolo laranja' },
      { legenda: 'O tapume da obra', alt: 'Tapume vermelho com o logo e a promessa de entrega em maio' },
      { legenda: 'Os cartões empilhados, com a mesma amarração', alt: 'Cartões laranja, claros e pretos dispostos como fiadas de tijolo' },
    ],
  },
]

/** Endereço da página de uma marca, a partir da raiz do site. */
export function hrefDaMarca(id: string): string {
  return `/trabalhos/marca/${id}/`
}

let vez = 0

/** O logo em SVG na pintura pedida. Os recortes ganham id próprio, porque a página repete o desenho. */
function logo(m: Marca, p: Pintura, parte: 'completo' | 'simbolo' | 'minimo' = 'completo', rotulo = ''): string {
  const l = logos[m.id]
  const [vb, arte] = parte === 'completo' ? [l.vb, l.completo] : parte === 'minimo' && m.minimo ? [m.minimo.vb, m.minimo.svg] : [l.svb, l.simbolo]
  const n = `${parte[0]}${vez++}`
  const unico = arte.replace(/id="(pc\w*)"/g, `id="${n}$1"`).replace(/url\(#(pc\w*)\)/g, `url(#${n}$1)`)
  const cores = `--l1:${p.l1};--l2:${p.l2};--l3:${p.l3 ?? p.l2};--lf:${p.fundo}`
  return `<svg viewBox="${vb}" style="${cores}" ${rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true"'}>${unico}</svg>`
}

const SCRIPT_DA_COR = `document.addEventListener('click',function(e){var b=e.target.closest('[data-hex]');if(!b||!navigator.clipboard)return;navigator.clipboard.writeText(b.dataset.hex).then(function(){var s=b.querySelector('.hex'),a=s.textContent;s.textContent='copiado';setTimeout(function(){s.textContent=b.dataset.hex},1200)})})`

/** A cor do texto que se lê sobre um fundo: escura no claro, branca no escuro. */
function tintaSobre(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#14110f' : '#ffffff'
}

/**
 * Monta a página de uma marca.
 *
 * @param m a marca inventada.
 * @returns o HTML inteiro da página.
 */
export function montarMarca(m: Marca): string {
  vez = 0
  const url = `https://vlfcandido.github.io${hrefDaMarca(m.id)}`
  const descricao = `${m.titulo}: logo e marca da ${m.nome}, ${m.ramo.toLowerCase()} inventada, com a ideia do desenho, versões, cores, letra e quatro aplicações.`
  const texto = m.id === 'ponto-cheio' ? 'Karla' : m.letra.nome
  const uma: Pintura = { fundo: m.umaCor.fundo, l1: m.umaCor.cor, l2: m.umaCor.cor, l3: m.umaCor.cor }
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${m.nome} · logo e marca · Vinicius Candido</title>
<meta name="description" content="${descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${m.nome}. ${m.titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${url}poster.jpg">
<meta name="theme-color" content="${m.escuro.fundo}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${m.letra.google}&display=swap">
<style>
  :root { --claro: ${m.claro.fundo}; --tinta: ${m.escuro.fundo}; --lado: clamp(18px, 4.5vw, 64px); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-text-size-adjust: 100%; }
  body { background: #fff; color: var(--tinta); font: 400 1.125rem/1.55 "${texto}", system-ui, sans-serif; }
  a { color: inherit; text-underline-offset: 5px; } button { font: inherit; border: 0; cursor: pointer; text-align: left; }
  :focus-visible { outline: 3px solid ${m.cores[0].hex}; outline-offset: 3px; }
  img, svg { display: block; width: 100%; height: auto; } svg { overflow: visible; }
  h1, h2 { font-family: "${m.letra.nome}", system-ui, sans-serif; font-weight: ${m.letra.peso}; letter-spacing: -.02em; text-wrap: balance; }
  h1 { font-size: clamp(2.1rem, 4.4vw, 3.9rem); line-height: 1.04; } h2 { font-size: clamp(1.8rem, 3.2vw, 2.7rem); line-height: 1.08; }
  .miolo { max-width: 1240px; margin: 0 auto; padding-inline: var(--lado); }
  section { padding-top: clamp(60px, 8vw, 112px); }
  .linha { max-width: 56ch; margin-top: 12px; text-wrap: pretty; }
  /* Abertura: o logo sozinho, grande, se montando uma vez. */
  .abre { background: ${m.escuro.fundo}; color: #fff; min-height: min(86svh, 860px); display: flex; flex-direction: column; }
  .topo { width: 100%; display: flex; justify-content: space-between; align-items: center; padding-block: 14px; font-weight: 600; } .topo a { display: inline-flex; align-items: center; min-height: 44px; }
  .palco { flex: 1; display: grid; place-items: center; padding: 32px var(--lado) 64px; } .palco svg { width: min(820px, 100%); max-height: 52svh; }
  /* Ideia */
  .ideia { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
  .ideia p { max-width: 50ch; margin-top: 18px; text-wrap: pretty; } .ideia .ramo { margin: 0 0 14px; font-weight: 600; } .ideia .nota { font-size: 1rem; opacity: .78; }
  .simbolo { background: var(--claro); aspect-ratio: 1; display: grid; place-items: center; } .simbolo svg { width: 58%; max-height: 62%; }
  /* Usos */
  .usos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(28px, 3vw, 40px) clamp(14px, 2vw, 24px); margin-top: 32px; }
  .usos figure:first-child, .usos figure:last-child { grid-column: 1 / -1; } .usos figcaption { margin-top: 10px; }
  /* Versões: uma faixa só, sem cartão. */
  .versoes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 32px; }
  .versoes > div { min-height: clamp(220px, 25vw, 340px); display: grid; place-items: center; padding: 32px; } .versoes svg { width: min(340px, 80%); }
  .versoes .tamanhos { display: flex; justify-content: center; align-items: flex-end; gap: clamp(20px, 3vw, 44px); padding-block: clamp(60px, 8vw, 110px); border: 1px solid color-mix(in srgb, var(--tinta) 18%, transparent); border-left: 0; } .tamanhos svg { flex: none; }
  /* Cores, na proporção em que a marca usa */
  .cores { display: flex; margin-top: 32px; min-height: 260px; } .cores button { flex: var(--parte) 1 0; min-width: 0; padding: 18px; display: flex; flex-direction: column; justify-content: flex-end; } .cores b { font-weight: 700; } .hex { font-variant-numeric: tabular-nums; }
  .cores button.clarinha { box-shadow: inset 0 0 0 1px rgba(0,0,0,.14); }
  .frase { font: ${m.letra.peso} clamp(2.6rem, 7.4vw, 6.4rem)/1.02 "${m.letra.nome}", sans-serif; letter-spacing: -.03em; margin-top: 28px; text-wrap: balance; color: ${m.claro.l1}; }
  /* Fim */
  .fim { padding-bottom: 72px; } .outras { list-style: none; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin-top: 26px; } .outras a { display: block; text-decoration: none; font-weight: 600; } .outras img { margin-bottom: 8px; } .outras a:hover span { text-decoration: underline; text-underline-offset: 4px; }
  .volta { display: inline-flex; align-items: center; min-height: 48px; margin-top: 22px; font-weight: 600; } .credito { margin-top: 10px; font-size: 1rem; opacity: .78; }
  @media (max-width: 860px) {
    .abre { min-height: 66svh; } .ideia { grid-template-columns: 1fr; } .simbolo { order: -1; aspect-ratio: 4 / 3; }
    .usos { grid-template-columns: 1fr; } .versoes { grid-template-columns: 1fr; } .versoes .tamanhos { border-left: 1px solid color-mix(in srgb, var(--tinta) 18%, transparent); border-top: 0; }
    .cores { flex-direction: column; } .cores button { flex: none; min-height: calc(64px + var(--parte) * 20px); }
    .outras { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 20px; } .outras li:last-child { grid-column: 1 / -1; }
  }
  /* O logo se monta uma vez, do jeito que a marca trabalha. Quem pede menos movimento vê pronto. */
  @media (prefers-reduced-motion: no-preference) {
    .palco .r { animation: pisca 1.3s steps(1) .25s both; } .palco .r2 { animation-delay: .55s; }
    @keyframes pisca { 0%, 12%, 24%, 46% { opacity: 0; } 6%, 18%, 40%, 60%, 100% { opacity: 1; } }
    .palco .b1, .palco .b2 { transform-box: fill-box; transform-origin: 50% 50%; animation: palpebra 1.5s cubic-bezier(.3,0,.1,1) .3s both; }
    @keyframes palpebra { from { transform: scaleY(.12); } to { transform: none; } }
    .palco .peca { animation: entra .75s cubic-bezier(.2,.9,.25,1) calc(var(--p) * .22s + .2s) both; } .palco .p1 { --p: 0; } .palco .p2 { --p: 1; } .palco .p3 { --p: 2; }
    @keyframes entra { from { transform: translateX(150px); opacity: 0; } 30% { opacity: 1; } to { transform: none; opacity: 1; } }
    .palco .px { animation: nada .9s cubic-bezier(.2,.8,.2,1) calc(var(--i) * .045s + .1s) both; } .palco .dia { animation-name: volta; animation-delay: 1s; }
    @keyframes nada { from { transform: translateX(-190px); opacity: 0; } to { transform: none; opacity: 1; } } @keyframes volta { from { transform: translateX(240px); opacity: 0; } to { transform: none; opacity: 1; } }
    .palco .lt { animation: borda .5s linear calc(var(--i) * .17s + .15s) both; } @keyframes borda { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
    .palco .linha, .palco .agulha { animation: surge .5s ease-out 1.9s both; } @keyframes surge { from { opacity: 0; } }
    .palco .tj { animation: assenta .4s cubic-bezier(.3,0,.3,1.25) calc(var(--i) * .13s + var(--c) * .05s + .1s) both; } @keyframes assenta { from { transform: translateY(-46px); opacity: 0; } to { transform: none; opacity: 1; } }
  }
</style>
</head>
<body>
<!-- Página montada por src/trabalhos/marcas.ts (npm run trabalhos). -->
<div class="abre"><header class="topo miolo"><a href="/trabalhos/marca/">← Logo e marca</a><span>exemplo</span></header><div class="palco">${logo(m, m.escuro, 'completo', `Logo ${m.nome}`)}</div></div>
<main>
  <section class="miolo ideia">
    <div><p class="ramo">${m.nome}, ${m.ramo.toLowerCase()}</p><h1>${m.titulo}</h1>${m.ideia.map((p) => `<p>${p}</p>`).join('')}<p class="nota">Marca inventada, feita para mostrar o trabalho.</p></div>
    <div class="simbolo">${logo(m, m.claro, 'simbolo')}</div>
  </section>
  <section class="miolo" id="usos">
    <h2>No mundo</h2>
    <div class="usos">${m.usos.map((u, i) => `<figure><img src="${i + 1}.webp" width="1200" height="800" loading="lazy" decoding="async" alt="${u.alt}"><figcaption>${u.legenda}</figcaption></figure>`).join('')}</div>
  </section>
  <section class="miolo" id="versoes">
    <h2>Em qualquer fundo e tamanho</h2>
    <p class="linha">Fundo claro, fundo escuro, uma tinta só para carimbo e bordado, e o símbolo até o tamanho do ícone do navegador.</p>
    <div class="versoes"><div style="background:${m.claro.fundo}">${logo(m, m.claro)}</div><div style="background:${m.escuro.fundo}">${logo(m, m.escuro)}</div><div style="background:${m.umaCor.fundo}">${logo(m, uma)}</div><div class="tamanhos">${[112, 56, 28].map((w) => logo(m, { ...m.claro, fundo: '#ffffff' }, w < 60 ? 'minimo' : 'simbolo').replace('<svg ', `<svg width="${w}" `).replace('style="', `style="width:${w}px;`)).join('')}</div></div>
  </section>
  <section class="miolo" id="cores">
    <h2>As cores, na medida do uso</h2>
    <p class="linha">Quanto mais larga a faixa, mais a cor aparece. Toque para copiar o código.</p>
    <div class="cores">${m.cores.map((c) => `<button type="button" data-hex="${c.hex}" style="--parte:${c.parte};background:${c.hex};color:${tintaSobre(c.hex)}"><b>${c.nome}</b><span class="hex" aria-live="polite">${c.hex}</span></button>`).join('')}</div>
  </section>
  <section class="miolo" id="letra">
    <h2>A letra</h2>
    <p class="linha">${m.letra.nome}, de uso livre. A marca não depende de comprar licença.</p>
    <p class="frase">${m.letra.frase}</p>
  </section>
  <section class="miolo fim">
    <h2>Outras marcas</h2>
    <ul class="outras">${MARCAS.filter((o) => o.id !== m.id).map((o) => `<li><a href="${hrefDaMarca(o.id)}"><img src="/trabalhos/img/mini/marca-${o.id}.webp" width="480" height="300" loading="lazy" decoding="async" alt=""><span>${o.nome}</span></a></li>`).join('')}</ul>
    <a class="volta" href="/trabalhos/marca/">Ver todas as marcas</a>
    <p class="credito">As fotos de fundo são de banco gratuito, com licença livre.</p>
  </section>
</main>
<script>${SCRIPT_DA_COR}</script>
</body>
</html>
`
}

/**
 * As páginas das seis marcas, para o gerador gravar junto com as outras.
 *
 * @returns o caminho e o HTML de cada uma.
 */
export function montarPaginasDasMarcas(): PaginaMontada[] {
  return MARCAS.map((m) => ({ arquivo: `public${hrefDaMarca(m.id)}index.html`, html: montarMarca(m) }))
}
