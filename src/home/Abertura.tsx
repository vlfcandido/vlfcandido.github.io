// Abertura da home. 02/12/2026: o resultado no título, um botão só e a prova de credencial.
// 28/12/2026, dono: "refazer a tela principal, tem muita coisa feia". O desenho de telas (Bancada) saiu e entram três
// trabalhos de verdade, de tipos diferentes: vídeo, rede social e marca.
import { empresasDiretas } from '../clientes'
import { logoClara } from '../components/Logo'
import { caminhoPublico } from '../lib/assets'
import { AcaoPrincipal } from './AcaoPrincipal'
import { NA_ABERTURA } from '../trabalhos/vitrine'
import { Quadro } from './Quadro'
import { ABERTURA, MARCAS_TOPO, PROVA_99, numerosDeProva } from './conteudo'

/** Abertura: o resultado, um botão só, a prova de credencial e três trabalhos. */
export function Abertura() {
  const numeros = numerosDeProva()
  const base = import.meta.env.BASE_URL
  const marcas = MARCAS_TOPO.map((slug) => empresasDiretas.find((e) => e.slug === slug)).filter(
    (e): e is (typeof empresasDiretas)[number] & { logo: string } => Boolean(e?.logo),
  )
  return (
    <section id="inicio" className="vt-abertura">
      <div className="vt-texto">
      <div>
        <h1 className="abertura-titulo">
          {ABERTURA.linhas.map((linha) => (
            <span key={linha} className="abertura-linha">
              {linha}
            </span>
          ))}
        </h1>
        <p className="abertura-subtitulo">{ABERTURA.subtitulo}</p>
        <div className="abertura-acao">
          <AcaoPrincipal />
        </div>
      </div>
      <div className="prova-linha">
        <ul className="prova-numeros">
          <li>
            <a className="prova-numero-link" href={PROVA_99.perfil} target="_blank" rel="noopener">
              <strong>{PROVA_99.nota}</strong>
              <span>em {PROVA_99.avaliacoes} avaliações no 99</span>
              <span className="sr-only"> (abre o perfil em nova aba)</span>
            </a>
          </li>
          <li>
            <strong>{PROVA_99.concluidos}</strong>
            <span>projetos entregues</span>
          </li>
          <li>
            <strong>{numeros.anos}</strong>
            <span>anos de programação</span>
          </li>
        </ul>
        <p className="prova-marcas">
          {/* 15/12/2026: o Sicoob é o emprego de hoje; o rótulo único "Já passei por" dizia que era passado. */}
          {marcas.map((e, i) => (
            <span key={e.slug} className="prova-marca">
              {i < 2 && <span className="prova-marcas-rotulo">{i === 0 ? 'Hoje no' : 'Antes'}</span>}
              <img className="logo-empresa" data-slug={e.slug} data-clara={logoClara(e.slug)}
                src={caminhoPublico(base, e.logo)} alt={e.nome} height={24} decoding="async" />
            </span>
          ))}
        </p>
      </div>
      </div>
      <ul className="vt-mosaico" aria-label="Alguns trabalhos">
        {NA_ABERTURA.map((slug) => (
          <li key={slug}>
            <Quadro slug={slug} tamanhos="(min-width: 1024px) 34vw, 60vw" prioridade semLegenda />
          </li>
        ))}
      </ul>
    </section>
  )
}
