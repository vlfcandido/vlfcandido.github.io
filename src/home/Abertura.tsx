// Abertura da capa (02/12/2026, decisão do dono: "o problema primeiro"; revista em 03/12/2026).
// O h1 é a dor do cliente, o subtítulo lista o que eu faço, um botão só e a prova de credencial. Ao lado, a tela
// real do Pelo Solto, em moldura de navegador, clicável: a primeira dobra prova trabalho em vez de prometer.
// Os quatro cartões que giram saíram em 03/12; as categorias logo abaixo fazem o papel de porta.
// 08/12/2026, pedido do dono: a foto do IMOB GLOBAL sai e entra a animação desenhada do que a gente constrói.
import { empresasDiretas } from '../clientes'
import { logoClara } from '../components/Logo'
import { caminhoPublico } from '../lib/assets'
import { AcaoPrincipal } from './AcaoPrincipal'
import { Bancada } from './Bancada'
import { ABERTURA, MARCAS_TOPO, PROVA_99, numerosDeProva } from './conteudo'

/** Abertura: o resultado, um botão só, a animação do que a gente constrói e a prova de credencial. */
export function Abertura() {
  const numeros = numerosDeProva()
  const base = import.meta.env.BASE_URL
  const marcas = MARCAS_TOPO.map((slug) => empresasDiretas.find((e) => e.slug === slug)).filter(
    (e): e is (typeof empresasDiretas)[number] & { logo: string } => Boolean(e?.logo),
  )
  return (
    <section id="inicio" data-numero="01" data-secao="abertura" className="secao abertura">
      <div className="abertura-texto">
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
      <div className="abertura-tela">
        <Bancada />
      </div>
      <div className="prova-linha">
        <ul className="prova-numeros">
          <li>
            <a className="prova-numero-link" href={PROVA_99.perfil} target="_blank" rel="noopener">
              <strong>{PROVA_99.nota}</strong>
              <span>nota no 99Freelas</span>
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
          <span className="prova-marcas-rotulo">Já passei por</span>
          {marcas.map((e) => (
            <img key={e.slug} className="logo-empresa" data-slug={e.slug} data-clara={logoClara(e.slug)}
              src={caminhoPublico(base, e.logo)} alt={e.nome} height={24} decoding="async" />
          ))}
        </p>
      </div>
    </section>
  )
}
