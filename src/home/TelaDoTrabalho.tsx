// Moldura de navegador com a tela de um trabalho (03/12/2026). A imagem é mais alta que o quadro e anda devagar
// com a rolagem, dentro do quadro, sem transformar a página num carrossel. Desliga em `prefers-reduced-motion`,
// usa listener passivo e um cálculo por quadro, para a rolagem do celular não engasgar.
import { useEffect, useRef } from 'react'
import { caminhoPublico } from '../lib/assets'
import type { TelaDaLoja } from './telas'

/** Props da moldura: a tela e se ela abre a página (carrega sem esperar). */
export interface PropsTela {
  tela: TelaDaLoja
  prioridade?: boolean
}

/**
 * Moldura clicável com a tela do trabalho, barra de navegador e legenda.
 *
 * @param props.tela a imagem, o texto alternativo, o destino e a legenda.
 * @param props.prioridade quando é a tela da abertura, carrega com prioridade alta.
 */
export function TelaDoTrabalho({ tela, prioridade = false }: PropsTela) {
  const moldura = useRef<HTMLSpanElement>(null)
  const imagem = useRef<HTMLImageElement>(null)
  const base = import.meta.env.BASE_URL
  // 15/12/2026: vídeo e ilustração entram sem a barra de navegador, que não é deles.
  const quadro = tela.quadro ?? 'navegador'

  useEffect(() => {
    const caixaDaTela = moldura.current
    const foto = imagem.current
    if (!caixaDaTela || !foto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Sem movimento, a imagem fica parada no meio: o topo do print costuma ser barra de navegador, não a tela.
      caixaDaTela.dataset.pan = 'desligado'
      foto.style.transform = ''
      return
    }
    let pedido = 0
    const calcular = () => {
      pedido = 0
      const sobra = foto.offsetHeight - caixaDaTela.clientHeight
      if (sobra <= 0) return
      const caixa = caixaDaTela.getBoundingClientRect()
      const progresso = Math.min(1, Math.max(0, (window.innerHeight - caixa.top) / (window.innerHeight + caixa.height)))
      foto.style.transform = `translateY(${(-sobra * progresso).toFixed(1)}px)`
    }
    const aoMover = () => {
      if (!pedido) pedido = window.requestAnimationFrame(calcular)
    }
    calcular()
    window.addEventListener('scroll', aoMover, { passive: true })
    window.addEventListener('resize', aoMover, { passive: true })
    return () => {
      window.removeEventListener('scroll', aoMover)
      window.removeEventListener('resize', aoMover)
      if (pedido) window.cancelAnimationFrame(pedido)
    }
  }, [])

  // Rota interna da própria página (case em `#/projetos/<slug>`) vai como está; o resto ganha a base do site.
  const destino = tela.externo || tela.href.startsWith('#') ? tela.href : caminhoPublico(base, tela.href)
  const externo = tela.externo ? { target: '_blank', rel: 'noopener' } : {}
  return (
    <a className="tela-trabalho toque" href={destino} {...externo}>
      <span className="tela-moldura" ref={moldura} data-pan="ligado">
        {quadro === 'navegador' && (
          <span className="tela-barra" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
        <img
          ref={imagem}
          className="tela-imagem"
          src={caminhoPublico(base, tela.imagem)}
          alt={tela.alt}
          loading={prioridade ? 'eager' : 'lazy'}
          decoding="async"
        />
        {quadro === 'video' && <span className="tela-play" aria-hidden="true" />}
      </span>
      <span className="tela-legenda">{tela.legenda}</span>
    </a>
  )
}
