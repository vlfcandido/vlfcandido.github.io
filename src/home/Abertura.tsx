// Abertura da capa nova (02/12/2026, decisão do dono: "o problema primeiro").
// O h1 é a dor do cliente, o subtítulo lista o que eu faço, um botão só e a prova colada na promessa. Ao lado,
// quatro cartões de dor que giram sozinhos e levam ao exemplo que resolve cada uma; a dor é o caminho mais curto
// para o exemplo, que é o clique número 1 do Clarity.
// 03/12/2026: o giro pára quando a pessoa põe o mouse ou o foco no cartão, quando ela aperta a pausa e para quem
// pediu menos movimento no sistema. Só o cartão da vez fica no fluxo de foco e na árvore do leitor de tela.
import { useEffect, useState } from 'react'
import { empresasDiretas } from '../clientes'
import { logoClara } from '../components/Logo'
import { caminhoPublico } from '../lib/assets'
import { AcaoPrincipal } from './AcaoPrincipal'
import { DORES } from './dores'
import { ABERTURA, MARCAS_TOPO, PROVA_99, numerosDeProva } from './conteudo'

/** Tempo de cada cartão na tela, em milissegundos. */
const GIRO_MS = 6000

/**
 * Abertura: dor, um botão só, prova e os quatro cartões que giram.
 *
 * O giro começa depois da hidratação, para o HTML pré-renderizado não depender de `window`; no servidor sai o
 * primeiro cartão, que é o mesmo da primeira pintura no navegador.
 */
export function Abertura() {
  const [vez, setVez] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [semMovimento, setSemMovimento] = useState(false)
  const [sobOCursor, setSobOCursor] = useState(false)
  useEffect(() => {
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)')
    setSemMovimento(consulta.matches)
    const ouvir = (e: MediaQueryListEvent) => setSemMovimento(e.matches)
    consulta.addEventListener('change', ouvir)
    return () => consulta.removeEventListener('change', ouvir)
  }, [])
  const parado = pausado || semMovimento || sobOCursor
  useEffect(() => {
    if (parado || DORES.length < 2) return
    const t = window.setInterval(() => setVez((v) => (v + 1) % DORES.length), GIRO_MS)
    return () => window.clearInterval(t)
  }, [parado])

  const numeros = numerosDeProva()
  const base = import.meta.env.BASE_URL
  const marcas = MARCAS_TOPO.map((slug) => empresasDiretas.find((e) => e.slug === slug)).filter(
    (e): e is (typeof empresasDiretas)[number] & { logo: string } => Boolean(e?.logo),
  )

  return (
    <section id="inicio" className="secao abertura">
      <div className="abertura-texto">
        <h1 className="abertura-titulo">{ABERTURA.titulo}</h1>
        <p className="abertura-subtitulo">{ABERTURA.subtitulo}</p>
        <div className="abertura-acao">
          <AcaoPrincipal />
        </div>
        <p className="prova-linha">
          <span className="prova-marcas">
            {marcas.map((e) => (
              <img key={e.slug} className="logo-empresa" data-slug={e.slug} data-clara={logoClara(e.slug)}
                src={caminhoPublico(base, e.logo)} alt={e.nome} height={24} decoding="async" />
            ))}
          </span>
          <span className="prova-numeros">
            <a className="prova-numero-link" href={PROVA_99.perfil} target="_blank" rel="noopener">
              {PROVA_99.nota} no 99Freelas
              <span className="sr-only"> (abre o perfil em nova aba)</span>
            </a>
            <span aria-hidden="true"> · </span>
            {PROVA_99.concluidos} projetos
            <span aria-hidden="true"> · </span>
            {numeros.anos} anos
          </span>
        </p>
      </div>
      <div className="abertura-dores" onMouseEnter={() => setSobOCursor(true)} onMouseLeave={() => setSobOCursor(false)}
        onFocusCapture={() => setSobOCursor(true)} onBlurCapture={() => setSobOCursor(false)}>
        <ul className="dores-lista">
          {DORES.map((dor, i) => {
            const daVez = i === vez
            const externo = dor.href.startsWith('http')
            return (
              <li key={dor.trabalho}>
                <a className="dor" href={dor.href} tabIndex={daVez ? undefined : -1} aria-hidden={daVez ? undefined : true}
                  data-vez={daVez || undefined}
                  {...(externo ? { target: '_blank', rel: 'noopener' } : {})}>
                  <span className="dor-frase">{dor.frase}</span>
                  <span className="dor-exemplo">ver {dor.trabalho}</span>
                </a>
              </li>
            )
          })}
        </ul>
        <div className="dores-controle">
          <div className="dores-bolinhas">
            {DORES.map((dor, i) => (
              <button key={dor.trabalho} type="button" className="dor-bolinha" aria-current={i === vez ? 'true' : undefined}
                aria-label={`Ver a dor ${i + 1} de ${DORES.length}`} onClick={() => setVez(i)} />
            ))}
          </div>
          <button type="button" className="dores-pausa" aria-pressed={pausado}
            aria-label={pausado ? 'Continuar o giro dos cartões' : 'Pausar o giro dos cartões'}
            onClick={() => setPausado((p) => !p)}>
            {pausado ? 'Seguir' : 'Pausar'}
          </button>
        </div>
      </div>
    </section>
  )
}
