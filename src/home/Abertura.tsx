// Abertura da capa (02/12/2026, decisão do dono: "o problema primeiro"; revista em 03/12/2026).
// O h1 é a dor do cliente, o subtítulo lista o que eu faço, um botão só e a prova de credencial. Ao lado, a tela
// real do Pelo Solto, em moldura de navegador, clicável: a primeira dobra prova trabalho em vez de prometer.
// Os quatro cartões que giram saíram em 03/12; as categorias logo abaixo fazem o papel de porta.
// 15/12/2026: a prova sobe para logo depois do botão. No celular ela ficava abaixo da animação, fora da 1ª tela.
// 08/12/2026, pedido do dono: a foto do IMOB GLOBAL sai e entra a animação desenhada do que a gente constrói.
import { empresasDiretas } from '../clientes'
import { logoClara } from '../components/Logo'
import { caminhoPublico } from '../lib/assets'
import { AcaoPrincipal } from './AcaoPrincipal'
import { Bancada } from './Bancada'
import { ABERTURA, MARCAS_TOPO, PROVA_99, numerosDeProva } from './conteudo'

/** Abertura: o resultado, um botão só, a prova de credencial e a animação do que a gente constrói. */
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
      <div className="abertura-tela">
        <Bancada />
      </div>
    </section>
  )
}
