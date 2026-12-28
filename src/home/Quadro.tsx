// Um trabalho na home: a imagem grande e uma legenda de duas linhas (28/12/2026). Sem caixa em volta: quem aparece é a peça.
import { ROTULO_DA_ORIGEM } from '../trabalhos/categorias'
import { pecaDaVitrine } from '../trabalhos/vitrine'

/**
 * Quadro clicável de um trabalho.
 *
 * @param props.slug slug da peça na vitrine.
 * @param props.href destino, quando não é a página da peça (o Viveras abre o case).
 * @param props.tamanhos atributo `sizes` da imagem naquele lugar da grade.
 * @param props.prioridade `true` na abertura: a imagem não espera a rolagem.
 * @param props.semLegenda `true` na abertura: o nome fica só para leitor de tela.
 */
export function Quadro({ slug, href, tamanhos, prioridade = false, semLegenda = false }: {
  slug: string; href?: string; tamanhos: string; prioridade?: boolean; semLegenda?: boolean
}) {
  const p = pecaDaVitrine(slug)
  const destino = href ?? p.href
  const fora = /^https?:/.test(destino)
  const base = `/trabalhos/img/vitrine/${slug}`
  const [l, a, lp] = p.emPe ? [720, 1280, 450] : [1000, 625, 560]
  return (
    <a className="quadro" data-slug={slug} href={destino} {...(fora ? { target: '_blank', rel: 'noopener' } : {})}>
      <span className="quadro-img">
        <img src={`${base}.webp`} srcSet={`${base}-p.webp ${lp}w, ${base}.webp ${l}w`} sizes={tamanhos} width={l} height={a}
          alt={p.alt} loading={prioridade ? 'eager' : 'lazy'} decoding="async" />
        {p.video && <span className="quadro-play" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 4.5v11l9-5.5z" fill="currentColor" /></svg></span>}
      </span>
      <span className={semLegenda ? 'sr-only' : 'quadro-legenda'}>
        <span className="quadro-nome">{p.nome}</span>{' '}
        <span className="quadro-ramo">{p.ramo} · {ROTULO_DA_ORIGEM[p.origem]}</span>
        {fora && <span className="sr-only"> (abre em nova aba)</span>}
      </span>
    </a>
  )
}
