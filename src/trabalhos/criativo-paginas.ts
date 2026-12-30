// Monta o HTML de /trabalhos/criativo/ e das páginas de peça que têm `pagina` no mapa (10/12/2026).
// A fonte é src/trabalhos/criativo.ts; `npm run trabalhos` grava em public/trabalhos/criativo/ e o teste reprova
// página fora de dia. Antes: o índice era escrito à mão, com os 14 cartões em dois blocos. O visual é o mesmo de antes;
// entraram os atalhos, o selo, o "Ver mais" e o vídeo que toca no próprio cartão.
// Só funções puras: nada roda ao importar.
import { SITE } from '../lib/site'
import {
  MAXIMO_POR_SECAO, MELHORES, PECA_EM_DESTAQUE, contagemDosVideos, pecasDeVideo, secoesNoAr,
  type PaginaDoVideo, type PecaDeVideo, type SecaoDeVideo,
} from './criativo'
import { montarPaginasDeIlustracao } from './ilustracao'
import { montarPaginasDaApresentacao } from './apresentacao'
import { montarPaginasDoPlanner } from './planner'
import { montarPaginasDasMarcas } from './marcas'
import { montarPaginasDasRedes } from './redes'
import { montarPaginasDasRedesDeMarca } from './redes-marcas'
import type { PaginaMontada } from './paginas'

/** Pasta das peças, no endereço do site. */
const BASE = '/trabalhos/criativo/'

/** Origem pública do site, para o endereço canônico e a imagem de compartilhamento. */
const ORIGEM = `https://${SITE}`

/** Escapa um texto para dentro de HTML (conteúdo ou atributo entre aspas). */
function esc(texto: string): string {
  return texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c)
}

/** Aviso no topo de cada arquivo gravado, para ninguém editar o HTML à mão. */
const AVISO = '<!-- Página montada por src/trabalhos/criativo-paginas.ts (npm run trabalhos). Não edite à mão: mude criativo.ts. -->'

const ESTILO_DO_INDICE = `  :root { --fundo: #14161a; --texto: #f2efe8; --linha: rgba(242,239,232,.18); --azul: #6d80ff; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--fundo); color: var(--texto); font-family: "Public Sans", system-ui, sans-serif; line-height: 1.55; }
  a { color: inherit; }
  a:focus-visible, summary:focus-visible { outline: 3px solid var(--azul); outline-offset: 3px; }
  .topo { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px clamp(20px, 5vw, 56px);
    border-bottom: 2px solid var(--linha); font-size: .92rem; }
  .topo a { text-decoration: none; font-weight: 600; }
  .topo span { color: #a5a8b3; }
  main { max-width: 1080px; margin: 0 auto; padding: clamp(36px, 7vw, 84px) clamp(20px, 5vw, 56px) 72px; }
  .abre { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-size: clamp(1.2rem, 2.2vw, 1.6rem); color: var(--azul); }
  h1 { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: clamp(2.6rem, 7vw, 4.6rem);
    line-height: .92; margin-top: 12px; letter-spacing: -.01em; }
  .abre-texto { margin-top: 22px; max-width: 62ch; color: #c9ccd3; font-size: 1.02rem; }
  /* Os tipos: quadros com foto enquanto ninguém escolheu; depois da escolha, viram uma linha de botões. */
  .atalhos { margin-top: 28px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; list-style: none; }
  .atalhos img { display: none; }
  html:not(.com-tipo) .atalhos .quadro { position: relative; display: block; padding: 0; border-radius: 18px; overflow: hidden; aspect-ratio: 1; }
  html:not(.com-tipo) .atalhos .quadro img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 45%; transition: transform .35s; }
  html:not(.com-tipo) .atalhos .em-pe img { object-position: 50% 17%; }
  html:not(.com-tipo) .atalhos [href="#servico-local"] img { object-position: 50% 82%; }
  html:not(.com-tipo) .atalhos [href="#app"] img { object-position: 50% 8%; }
  html:not(.com-tipo) .atalhos .quadro:hover img { transform: scale(1.04); }
  html:not(.com-tipo) .atalhos .quadro span { position: absolute; left: 0; right: 0; bottom: 0; padding: 56px 16px 13px; background: linear-gradient(180deg, transparent, rgba(12,14,18,.93) 62%); line-height: 1.2; font-size: 1.05rem; }
  .atalhos .quadro small { display: block; margin-top: 2px; font-size: .82rem; font-weight: 400; color: #c9ccd3; }
  html:not(.com-tipo) .atalhos .tudo { grid-column: 1 / -1; justify-self: start; }
  .com-tipo .atalhos { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 0; }
  .com-tipo .atalhos small { display: none; }
  .com-tipo .atalhos a[aria-current] { background: #f2efe8; border-color: #f2efe8; color: #14161a; }
  .com-filtro .tipo { display: none; }
  .com-filtro .tipo.aberto { display: block; }
  .com-tipo .destaque, .com-tipo .melhores, .com-tipo .escolha, .com-tipo .abre-texto { display: none; }
  .com-tipo nav { margin-top: 30px; }
  .com-tipo .tipo { margin-top: 44px; }
  @media (max-width: 860px) { .atalhos { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } }
  .atalhos a { display: inline-flex; align-items: center; min-height: 44px; padding: 8px 18px; border: 2px solid var(--linha);
    border-radius: 999px; background: #191c22; text-decoration: none; font-weight: 600; font-size: .92rem; transition: border-color .2s; }
  .atalhos a:hover { border-color: var(--azul); }
  .tipo { margin-top: 60px; scroll-margin-top: 20px; }
  .titulo-grade { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase;
    font-size: clamp(1.5rem, 3vw, 2.2rem); line-height: 1.1; color: #f2efe8; letter-spacing: -.01em; }
  .tipo-linha { margin-top: 8px; color: #a5a8b3; font-size: .98rem; }
  .grade { margin-top: 24px; display: grid; gap: 26px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); }
  .peca { display: grid; grid-template-columns: 148px 1fr; gap: 22px; padding: 20px; scroll-margin-top: 20px; align-content: start;
    border: 2px solid var(--linha); border-radius: 22px; background: #191c22; transition: border-color .2s; }
  .peca:hover, .peca:target { border-color: var(--azul); }
  .capa { position: relative; display: block; align-self: start; border-radius: 12px; overflow: hidden; }
  .capa img { width: 100%; height: auto; display: block; aspect-ratio: 9 / 16; object-fit: cover; }
  .capa::before { content: ""; position: absolute; left: 50%; top: 50%; width: 52px; height: 52px; margin: -26px 0 0 -26px;
    border-radius: 50%; background: rgba(20,22,26,.78); border: 2px solid rgba(242,239,232,.85); }
  .capa::after { content: ""; position: absolute; left: 50%; top: 50%; margin: -10px 0 0 -6px;
    border-left: 17px solid #f2efe8; border-top: 10px solid transparent; border-bottom: 10px solid transparent; }
  .capa:hover::before { background: var(--azul); }
  .peca-larga { grid-column: 1 / -1; grid-template-columns: minmax(0, 420px) 1fr; }
  .peca-larga .capa img { aspect-ratio: 16 / 9; }
  .peca.tocando { grid-template-columns: 1fr; }
  .tocando .tela { display: flex; justify-content: center; }
  .tela video { display: block; max-width: 100%; max-height: 80vh; width: auto; height: auto; border-radius: 12px; background: #000; }
  .tela .deitado { width: 100%; aspect-ratio: 16 / 9; }
  .tela .em-pe { width: min(100%, 45vh); min-width: min(100%, 260px); aspect-ratio: 9 / 16; }
  @media (max-width: 640px) { .peca { grid-template-columns: 112px 1fr; gap: 16px; padding: 16px; } .peca-larga { grid-template-columns: 1fr; } }
  .destaque { margin-top: 34px; grid-template-columns: minmax(0, 300px) 1fr; gap: clamp(22px, 4vw, 48px); align-items: center; padding: clamp(18px, 3vw, 30px); }
  .destaque .capa { align-self: center; border-radius: 18px; }
  .destaque h2 { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: clamp(2.2rem, 5vw, 3.4rem); line-height: 1; margin-top: 14px; }
  .destaque .peca-linha { font-size: 1.05rem; max-width: 46ch; }
  .destaque .assistir { padding: 10px 24px; min-height: 48px; border-radius: 999px; background: var(--azul); color: #0d0f14; text-decoration: none; }
  .destaque .acoes { margin-top: 22px; align-items: center; }
  .melhores { margin-top: 22px; }
  .vitrine { display: flex; flex-wrap: wrap; gap: 14px; }
  .melhor { position: relative; display: block; padding: 0; border: 0; border-radius: 18px; overflow: hidden; background: #191c22; }
  .melhor-deitado { flex: 1.7778 1 520px; }
  .melhor-em-pe { flex: .5625 1 165px; }
  .melhor .capa { border-radius: 18px; height: 100%; }
  .melhor .capa img { height: 100%; transition: transform .35s; }
  .melhor-deitado .capa img { aspect-ratio: 16 / 9; }
  .melhor .capa:hover img { transform: scale(1.03); }
  .melhor-nome { position: absolute; left: 0; right: 0; bottom: 0; padding: 46px 16px 14px; pointer-events: none;
    background: linear-gradient(180deg, transparent, rgba(12,14,18,.92)); display: flex; flex-direction: column; }
  .melhor-nome b { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: 1.3rem; line-height: 1.1; }
  .melhor-nome span { font-size: .8rem; color: #c9ccd3; }
  .melhor.tocando { flex: 1 1 100%; background: none; }
  .melhor.tocando .melhor-nome { position: static; background: none; padding: 12px 2px 4px; text-align: center; }
  .escolha { margin-top: 56px; }
  .escolha + nav .atalhos { margin-top: 18px; }
  @media (max-width: 640px) { .vitrine { gap: 10px; } .melhor-deitado { flex-basis: 260px; } .melhor-em-pe { flex-basis: 96px; } .melhor-nome { padding: 34px 9px 9px; } .melhor-em-pe .melhor-nome b { font-size: 1rem; } .melhor-em-pe .melhor-nome span { display: none; } }
  @media (max-width: 640px) { .destaque { grid-template-columns: 1fr; } .destaque .capa { width: min(100%, 300px); justify-self: center; } }
  .marca { font-size: .78rem; letter-spacing: .02em; color: #a5a8b3; }
  .selo { display: inline-block; margin-right: 6px; padding: 2px 10px; border: 1.5px solid var(--linha); border-radius: 999px;
    font-size: .74rem; font-weight: 600; color: #f2efe8; }
  .selo-cliente { background: #f2efe8; border-color: #f2efe8; color: #14161a; }
  .peca h3 { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: 1.6rem; line-height: 1.05; margin-top: 10px; }
  .peca-linha { margin-top: 10px; font-size: .92rem; color: #c9ccd3; }
  .peca ul { margin-top: 14px; display: flex; flex-wrap: wrap; gap: 6px; list-style: none; }
  .peca li { border: 1.5px solid var(--linha); border-radius: 999px; padding: 4px 10px; font-size: .74rem; color: #b9bcc6; }
  .acoes { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 0 20px; font-size: .88rem; font-weight: 600; }
  .acoes a { display: inline-flex; align-items: center; min-height: 40px; text-decoration-color: var(--azul); text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .mais { margin-top: 26px; }
  .mais summary { display: inline-flex; align-items: center; min-height: 48px; padding: 10px 22px; border: 2px solid var(--linha);
    border-radius: 999px; font-weight: 600; font-size: .95rem; cursor: pointer; list-style: none; transition: border-color .2s; }
  .mais summary::-webkit-details-marker { display: none; }
  .mais summary:hover { border-color: var(--azul); }
  .mais[open] .fechado { display: none; }
  .mais:not([open]) .aberto { display: none; }
  .veja { margin-top: 20px; font-size: .92rem; color: #a5a8b3; }
  .veja a { display: inline-block; padding: 6px 0; color: #f2efe8; text-decoration-color: var(--azul); text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .nota { margin-top: 64px; padding-top: 22px; border-top: 2px solid var(--linha); font-size: .88rem; color: #a5a8b3; max-width: 76ch; }
  .nota p + p { margin-top: 8px; }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }`

/** Toca o vídeo no próprio cartão. Sem script, a capa abre a página da peça, que também tem o vídeo. */
const SCRIPT_DO_VIDEO = `// O vídeo só existe na página depois do toque: até lá o cartão tem apenas a capa.
(function(){
  function tocar(link){
    var peca=link.closest('.peca'),tela=peca.querySelector('.capa,.tela'),foto=peca.querySelector('.capa img');
    document.querySelectorAll('.tela video').forEach(function(v){v.pause()});
    var v=document.createElement('video');
    v.controls=true;v.playsInline=true;v.preload='none';v.className=link.dataset.formato;
    v.setAttribute('aria-label',link.dataset.titulo);
    v.poster=link.dataset.poster||(foto?foto.currentSrc||foto.src:'');v.src=link.dataset.video;
    var caixa=document.createElement('div');caixa.className='tela';caixa.appendChild(v);
    tela.replaceWith(caixa);peca.classList.add('tocando');
    caixa.scrollIntoView({block:'nearest'});v.focus({preventScroll:true});
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  }
  document.addEventListener('click',function(e){
    var link=e.target.closest('a[data-video]');
    if(!link||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();tocar(link);
  });
  // Um vídeo por vez, também quando a pessoa volta a um que já tinha aberto.
  document.addEventListener('play',function(e){document.querySelectorAll('.tela video').forEach(function(v){if(v!==e.target)v.pause()})},true);
  // Os tipos: sem escolha, a página mostra os quadros; com #ugc, só a seção de UGC; com #<peça>, a seção dela; com #tudo, todas.
  var raiz=document.documentElement,secoes=[].slice.call(document.querySelectorAll('.tipo')),atalhos=[].slice.call(document.querySelectorAll('.atalhos a'));
  function escolher(){
    var h=decodeURIComponent(location.hash.slice(1));
    if(h==='ilustracao'){location.replace('/trabalhos/arte/');return}
    var alvo=h&&document.getElementById(h),tipo=alvo&&alvo.closest('.tipo'),id=h==='tudo'?'tudo':tipo?tipo.id:'';
    raiz.classList.toggle('com-tipo',!!id);
    secoes.forEach(function(s){s.classList.toggle('aberto',id==='tudo'||s.id===id)});
    atalhos.forEach(function(a){a.hash==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
    document.querySelectorAll('.tela video').forEach(function(v){v.pause()});
    if(id&&(h==='tudo'||h===id))scrollTo(0,0);else if(alvo)alvo.scrollIntoView();
  }
  addEventListener('hashchange',escolher);escolher();
  // Link para uma peça que está dentro do "Ver mais": abre o bloco antes de ir até ela.
  function abrirAlvo(){var a=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1))),m=a&&a.closest('details');if(m&&!m.open){m.open=true;a.scrollIntoView()}}
  addEventListener('hashchange',abrirAlvo);abrirAlvo();
})();
`

/** Atributos do link que toca um vídeo no cartão. */
function dadosDoVideo(p: PecaDeVideo, vertical = false): string {
  const formato = vertical || p.formato === '9:16' ? 'em-pe' : 'deitado'
  const arquivo = vertical ? 'video-vertical.mp4' : 'video.mp4'
  const poster = vertical ? ` data-poster="${p.slug}/poster-vertical.jpg"` : ''
  return `data-video="${p.slug}/${arquivo}" data-formato="${formato}"${poster} data-titulo="${esc(`Vídeo: ${p.nome}${vertical ? ', versão vertical' : ''}`)}"`
}

/** Um cartão: a capa que toca o vídeo, o selo, o nome, a linha, as etiquetas e o link para a página da peça. */
function cartao(p: PecaDeVideo): string {
  const vertical = p.temVertical
    ? `<a href="${p.slug}/video-vertical.mp4" ${dadosDoVideo(p, true)}>Ver na vertical</a>`
    : ''
  return `      <article class="peca${p.formato === '16:9' ? ' peca-larga' : ''}" id="${p.slug}">
        <a class="capa" href="${p.slug}/" ${dadosDoVideo(p)} aria-label="${esc(`Assistir: ${p.nome}`)}"><img src="${p.slug}/poster.jpg" alt="${esc(p.alt)}" width="${p.poster[0]}" height="${p.poster[1]}" loading="lazy" decoding="async"></a>
        <div>
          <p class="marca"><span class="selo selo-${p.origem}">${p.origem}</span> ${esc(p.ramo)}</p>
          <h3>${esc(p.nome)}</h3>
          <p class="peca-linha">${esc(p.linha)}</p>
          <ul>${p.etiquetas.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
          <p class="acoes">${vertical}<a href="${p.slug}/" aria-label="${esc(`Como foi feito: ${p.nome}`)}">Como foi feito</a></p>
        </div>
      </article>`
}

/**
 * O vídeo que abre a página: capa grande, na primeira dobra, que toca ali mesmo.
 *
 * @returns o cartão da peça em destaque, sem id, porque a âncora é a do cartão da seção.
 */
export function montarDestaque(): string {
  const p = pecasDeVideo().find((x) => x.slug === PECA_EM_DESTAQUE)
  if (!p) throw new Error(`criativo: ${PECA_EM_DESTAQUE} está em destaque, mas não está no mapa`)
  return `  <article class="peca destaque">
    <a class="capa" href="${p.slug}/" ${dadosDoVideo(p)} aria-label="${esc(`Assistir: ${p.nome}`)}"><img src="${p.slug}/poster.jpg" alt="${esc(p.alt)}" width="${p.poster[0]}" height="${p.poster[1]}" fetchpriority="high" decoding="async"></a>
    <div>
      <p class="marca"><span class="selo selo-${p.origem}">${p.origem}</span> ${esc(p.ramo)}</p>
      <h2>${esc(p.nome)}</h2>
      <p class="peca-linha">${esc(p.linha)}</p>
      <ul>${p.etiquetas.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
      <p class="acoes"><a class="assistir" href="${p.slug}/" ${dadosDoVideo(p)}>Assistir agora</a><a href="${p.slug}/" aria-label="${esc(`Como foi feito: ${p.nome}`)}">Como foi feito</a></p>
    </div>
  </article>`
}

/**
 * A vitrine dos melhores: só a capa com o nome por cima, para o cliente bater o olho. O toque abre o vídeo na largura toda.
 *
 * @returns a `<section>` da vitrine, sem id nos cartões, porque a âncora é a do cartão da seção.
 */
export function montarMelhores(): string {
  const cartoes = MELHORES.map((slug) => {
    const p = pecasDeVideo().find((x) => x.slug === slug)
    if (!p) throw new Error(`criativo: ${slug} está entre os melhores, mas não está no mapa`)
    return `      <article class="peca melhor ${p.formato === '16:9' ? 'melhor-deitado' : 'melhor-em-pe'}">
        <a class="capa" href="${p.slug}/" ${dadosDoVideo(p)} aria-label="${esc(`Assistir: ${p.nome}`)}"><img src="${p.slug}/poster.jpg" alt="${esc(p.alt)}" width="${p.poster[0]}" height="${p.poster[1]}" decoding="async"></a>
        <p class="melhor-nome"><b>${esc(p.nome)}</b><span>${esc(p.ramo.split(' · ')[0])}</span></p>
      </article>`
  })
  return `  <section class="melhores" aria-label="Os melhores vídeos">
    <div class="vitrine">
${cartoes.join('\n')}
    </div>
  </section>`
}

/** Frase com os links para peças de outra seção, ou nada. */
function vejaTambem(s: SecaoDeVideo): string {
  const pecas = (s.vejaTambem ?? []).map((slug) => {
    const peca = pecasDeVideo().find((p) => p.slug === slug)
    if (!peca) throw new Error(`criativo: ${s.id} aponta para ${slug}, que não está no mapa`)
    return `<a href="#${peca.slug}">${esc(peca.nome)}</a>`
  })
  return pecas.length ? `\n    <p class="veja">Veja também: ${pecas.join(', ')}</p>` : ''
}

/**
 * Monta uma seção: título, linha, até quatro cartões à vista e o resto em "Ver mais".
 *
 * @param s uma seção com pelo menos uma peça.
 * @returns o `<section>`, com o id que as propostas usam como âncora.
 */
export function montarSecao(s: SecaoDeVideo): string {
  const resto = s.pecas.slice(MAXIMO_POR_SECAO)
  const quantos = `${resto.length} ${resto.length === 1 ? 'vídeo' : 'vídeos'}`
  const mais = resto.length
    ? `
    <details class="mais">
      <summary><span class="fechado">Ver mais ${quantos}</span><span class="aberto">Mostrar menos</span></summary>
      <div class="grade">
${resto.map(cartao).join('\n')}
      </div>
    </details>`
    : ''
  return `  <section class="tipo" id="${s.id}">
    <h2 class="titulo-grade">${esc(s.nome)}</h2>
    <p class="tipo-linha">${esc(s.linha)}</p>
    <div class="grade">
${s.pecas.slice(0, MAXIMO_POR_SECAO).map(cartao).join('\n')}
    </div>${mais}${vejaTambem(s)}
  </section>`
}

/**
 * O quadro de um tipo: a capa da primeira peça, o nome e quantos vídeos há. É um link com âncora, então serve para
 * mandar na conversa e funciona sem script.
 */
function quadroDoTipo(s: SecaoDeVideo): string {
  const p = s.pecas[0]
  return `      <li><a class="quadro${p.formato === '9:16' ? ' em-pe' : ''}" href="#${s.id}"><img src="${p.slug}/poster.jpg" alt="" width="${p.poster[0]}" height="${p.poster[1]}" loading="lazy" decoding="async"><span>${esc(s.atalho)}<small>${s.pecas.length} ${s.pecas.length === 1 ? 'vídeo' : 'vídeos'}</small></span></a></li>`
}

/**
 * Monta o índice /trabalhos/criativo/: os atalhos e uma seção por tipo de pedido que já tem peça.
 *
 * @returns o HTML inteiro da página.
 */
export function montarIndiceDeVideo(): string {
  const secoes = secoesNoAr()
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vídeo · Vinicius Candido</title>
<meta name="description" content="Vídeos separados por tipo de pedido: UGC, serviço local, institucional, app e sistema, documentário, tutorial e edição. São ${contagemDosVideos()}, e os outros são exemplos feitos do zero.">
<link rel="canonical" href="${ORIGEM}${BASE}">
<meta property="og:type" content="website">
<meta property="og:title" content="Vídeo · Vinicius Candido">
<meta property="og:description" content="Vídeos por tipo de pedido: trabalhos de cliente e exemplos feitos do zero, do roteiro ao arquivo final.">
<meta property="og:image" content="${ORIGEM}${BASE}${PECA_EM_DESTAQUE}/poster.jpg">
<meta name="theme-color" content="#14161a">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Public+Sans:wght@400;600;800&display=swap">
<style>
${ESTILO_DO_INDICE}
</style>
</head>
<body>
<script>document.documentElement.classList.add('com-filtro')</script>
<header class="topo">
  <a href="/trabalhos/">← Trabalhos</a>
  <span>vídeo</span>
</header>
<main>
  ${AVISO}
  <p class="abre">anúncio, reel e vídeo de produto</p>
  <h1>vídeos que explicam <br>e vendem</h1>
  <p class="abre-texto">Cada peça leva um selo: <b>cliente</b> é trabalho encomendado por um cliente, <b>exemplo</b> é peça feita por minha conta para mostrar o formato. Toque na capa para assistir.</p>
${montarDestaque()}
${montarMelhores()}
  <h2 class="titulo-grade escolha">ou escolha pelo tipo de vídeo</h2>
  <nav aria-label="Tipos de vídeo">
    <ul class="atalhos">
${secoes.map(quadroDoTipo).join('\n')}
      <li class="tudo"><a href="#tudo">Ver os ${pecasDeVideo().length} vídeos</a></li>
    </ul>
  </nav>
${secoes.map(montarSecao).join('\n')}
  <p class="veja">Procura ilustração? <a href="/trabalhos/arte/">Ver Arte e design</a></p>
  <footer class="nota">
    <p><b>Cliente:</b> vídeo encomendado por um cliente.</p>
    <p><b>Exemplo:</b> marca inventada, produto meu ou prévia para mostrar uma ideia. Nas marcas inventadas, os horários, os preços e as pessoas são de exemplo, e as pessoas dos vídeos não são reais.</p>
  </footer>
</main>
<script>
${SCRIPT_DO_VIDEO}</script>
</body>
</html>
`
}

/** O `<video>` de uma página de peça: nada carrega antes do toque, só a capa. */
function video(arquivo: string, poster: string, [largura, altura]: readonly [number, number], titulo: string): string {
  return `<video src="${arquivo}" poster="${poster}" width="${largura}" height="${altura}" controls playsinline preload="none" aria-label="${esc(titulo)}"></video>`
}

/**
 * Monta a página de uma peça, no mesmo desenho das que já existiam (a do Viveras Life serviu de molde).
 *
 * @param p a peça; precisa ter `pagina`.
 * @returns o HTML inteiro da página.
 */
export function montarPaginaDaPeca(p: PecaDeVideo & { pagina: PaginaDoVideo }): string {
  const g = p.pagina
  const url = `${ORIGEM}${BASE}${p.slug}/`
  const emPe = p.formato === '9:16'
  const vertical = p.temVertical
    ? `
    <div class="tela em-pe" id="vertical">
      ${video('video-vertical.mp4', 'poster-vertical.jpg', [720, 1280], `${p.nome}, versão vertical`)}
    </div>
    <p class="legenda">a mesma peça em 9:16, para Instagram e TikTok</p>`
    : ''
  const serie = g.serie?.length
    ? `
<section class="serie" aria-label="Os outros vídeos da série">
  <h2>os outros da série</h2>
  <div class="grade">
${g.serie.map((v) => `    <figure><div class="tela">${video(`${v.arquivo}.mp4`, `${v.arquivo}.jpg`, emPe ? [540, 960] : [960, 540], v.nome)}</div><figcaption><b>${esc(v.nome)}</b>${esc(v.linha)}</figcaption></figure>`).join('\n')}
  </div>
</section>`
    : ''
  const convite = g.convite ? `
    <p class="convite">${esc(g.convite)}</p>` : ''
  const estiloDoConvite = g.convite ? '\n  .convite { margin-top: 34px; font-size: 1.1rem; font-weight: 700; }' : ''
  const estiloDaSerie = g.serie?.length
    ? `
  .serie { max-width: 1200px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 56px) 72px; }
  .serie h2 { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: clamp(1.6rem, 3vw, 2.2rem); color: var(--marca); }
  .grade { margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${emPe ? '220px' : '420px'}), 1fr)); gap: 28px 24px; }
  .serie figcaption { margin-top: 14px; font-size: .92rem; color: #33363d; }
  .serie figcaption b { display: block; color: var(--tinta); font-size: 1rem; }
  ${emPe ? '@media (max-width: 560px) { .grade { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 14px; } }' : ''}`
    : ''
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(`${p.nome} · ${p.ramo} · Vinicius Candido`)}</title>
<meta name="description" content="${esc(g.descricao)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="video.other">
<meta property="og:title" content="${esc(p.nome)}">
<meta property="og:description" content="${esc(g.descricao)}">
<meta property="og:image" content="${url}poster.jpg">
<meta property="og:video" content="${url}video.mp4">
<meta name="theme-color" content="${g.cores.fundo}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;700&display=swap">
<style>
  :root { --fundo: ${g.cores.fundo}; --tinta: ${g.cores.tinta}; --marca: ${g.cores.marca}; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--fundo); color: var(--tinta); font-family: "Inter Tight", system-ui, sans-serif; line-height: 1.55; }
  a { color: inherit; }
  .topo { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px clamp(20px, 5vw, 56px);
    border-bottom: 2px solid rgba(0,0,0,.14); font-size: .92rem; }
  .topo a { text-decoration: none; font-weight: 600; }
  .topo span { color: #5f5f5f; }
  main { display: grid; grid-template-columns: minmax(280px, ${emPe ? '420px' : '560px'}) minmax(0, 1fr); gap: clamp(28px, 5vw, 72px);
    align-items: start; padding: clamp(28px, 6vw, 80px) clamp(20px, 5vw, 56px) 64px; max-width: 1200px; margin: 0 auto; }
  .tela { position: relative; border-radius: 22px; overflow: hidden; background: var(--tinta);
    box-shadow: 0 2px 0 rgba(0,0,0,.06), 0 30px 60px -24px rgba(0,0,0,.45); }
  .tela video { display: block; width: 100%; height: auto; }
  .em-pe { max-width: 360px; margin-left: auto; margin-right: auto; }
  .tela + .legenda { margin-bottom: 32px; }
  .legenda { margin-top: 12px; font-size: .82rem; letter-spacing: .04em; color: #5f5f5f; text-align: center; }
  .sobre { font-family: "Anton", Impact, sans-serif; text-transform: lowercase; font-size: clamp(1.1rem, 2vw, 1.5rem); color: var(--marca); }
  h1 { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: clamp(2.2rem, 5vw, 3.4rem);
    line-height: .95; margin-top: 12px; letter-spacing: -.01em; }
  h1 em { font-style: normal; color: var(--marca); }
  .pedido { margin-top: 26px; padding: 20px 24px; border-left: 8px solid var(--marca); background: rgba(255,255,255,.55); font-size: .98rem; }
  .pedido b, dl dt { display: block; font-size: .78rem; letter-spacing: .12em; text-transform: uppercase; font-weight: 700; }
  .pedido b { color: #5f5f5f; margin-bottom: 8px; }
  dl { margin-top: 30px; display: grid; gap: 22px; }
  dl dt { color: var(--marca); }
  dd { margin-top: 4px; font-size: .98rem; color: #33363d; }
  .roteiro { margin-top: 30px; border: 2px solid rgba(0,0,0,.16); border-radius: 18px; overflow: hidden; }
  .roteiro div { display: grid; grid-template-columns: 92px 1fr; gap: 14px; padding: 14px 18px; font-size: .92rem; }
  .roteiro div + div { border-top: 2px solid rgba(0,0,0,.1); }
  .roteiro b { font-variant-numeric: tabular-nums; color: var(--marca); }
  .ficha { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 8px; }
  .ficha span { border: 2px solid rgba(0,0,0,.2); border-radius: 999px; padding: 6px 14px; font-size: .8rem; font-weight: 600; }
  .acoes { margin-top: 34px; display: flex; flex-wrap: wrap; gap: 12px; }
  .btn { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 700; padding: 14px 22px;
    border-radius: 999px; background: var(--marca); color: #fff; font-size: .95rem; }
  .btn.sec { background: transparent; color: var(--tinta); border: 2px solid rgba(0,0,0,.35); }
  .rodape { border-top: 2px solid rgba(0,0,0,.14); padding: 24px clamp(20px, 5vw, 56px); font-size: .86rem; color: #5f5f5f; text-align: center; }
  @media (max-width: 780px) { main { grid-template-columns: minmax(0, 1fr); } }${estiloDoConvite}${estiloDaSerie}
</style>
</head>
<body>
${AVISO}
<header class="topo">
  <a href="${BASE}">← Peças de vídeo</a>
  <span>${p.origem === 'cliente' ? 'trabalho de cliente' : 'exemplo'}</span>
</header>
<main>
  <div class="midia">
    <div class="tela${emPe ? ' em-pe' : ''}">
      ${video('video.mp4', 'poster.jpg', p.poster, p.nome)}
    </div>
    <p class="legenda">${esc(g.legenda)}</p>${vertical}
  </div>
  <div class="texto">
    <p class="sobre">${esc(g.sobre)}</p>
    <h1>${esc(g.titulo[0])} <em>${esc(g.titulo[1])}</em></h1>
    <div class="pedido">
      <b>o desafio</b>
      ${esc(g.desafio)}
    </div>
    <dl>
      <div>
        <dt>A ideia</dt>
        <dd>${esc(g.ideia)}</dd>
      </div>
      <div>
        <dt>O que foi feito</dt>
        <dd>${esc(g.feito)}</dd>
      </div>
    </dl>
    <div class="roteiro">
${g.roteiro.map(([quando, oQue]) => `      <div><b>${esc(quando)}</b><span>${esc(oQue)}</span></div>`).join('\n')}
    </div>
    <div class="ficha">${g.ficha.map((f) => `<span>${esc(f)}</span>`).join('')}</div>${convite}
    <div class="acoes">
      <a class="btn" href="${BASE}">Ver as outras peças</a>
    </div>
  </div>
</main>${serie}
<footer class="rodape">${esc(g.rodape)}</footer>
</body>
</html>
`
}

/**
 * Monta as páginas que este módulo governa: o índice e a página de cada peça com `pagina`.
 *
 * @returns cada página com o caminho do arquivo em public/.
 */
export function montarPaginasDeVideo(): PaginaMontada[] {
  return [
    { arquivo: `public${BASE}index.html`, html: montarIndiceDeVideo() },
    ...pecasDeVideo().flatMap((p) => (p.pagina
      ? [{ arquivo: `public${BASE}${p.slug}/index.html`, html: montarPaginaDaPeca({ ...p, pagina: p.pagina }) }]
      : [])),
    ...montarPaginasDeIlustracao(),
    ...montarPaginasDoPlanner(),
    ...montarPaginasDaApresentacao(),
    ...montarPaginasDasRedes(),
    ...montarPaginasDasRedesDeMarca(),
    ...montarPaginasDasMarcas(),
  ]
}
