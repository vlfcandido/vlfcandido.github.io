// Bloco "Quem sou" da capa nova (02/12/2026): foto, três linhas, a trajetória numa linha de logos e o botão
// principal no fim. O LinkedIn desceu da abertura para cá, como link e não como botão, e o currículo em PDF
// continua ao lado dele. O texto de cada linha vem de `conteudoHome().quemSou`.
import { empresasDiretas } from '../clientes'
import { logoClara } from '../components/Logo'
import { caminhoPublico } from '../lib/assets'
import { LINKEDIN } from '../visuais'
import { CURRICULO_PDF, FOTO_BASE, FOTO_LARGURAS, FOTO_PRONTA, MARCAS_TOPO, conteudoHome } from './conteudo'
import { AcaoPrincipal } from './AcaoPrincipal'

/**
 * Retrato do "Quem sou": a foto do LinkedIn em AVIF, WebP e JPEG, sem ampliar.
 *
 * @param props.alt texto alternativo da foto.
 */
function Retrato({ alt }: { alt: string }) {
  const base = import.meta.env.BASE_URL
  if (!FOTO_PRONTA) {
    return (
      <div className="retrato-vazio" role="img" aria-label="Monograma VC, de Vinicius Candido">
        <span aria-hidden="true">VC</span>
      </div>
    )
  }
  const conjunto = (ext: string) =>
    FOTO_LARGURAS.map((l) => `${caminhoPublico(base, `${FOTO_BASE}-${l}.${ext}`)} ${l}w`).join(', ')
  const tamanhos = '(min-width: 1024px) 80px, 96px'
  return (
    <picture className="retrato">
      <source type="image/avif" srcSet={conjunto('avif')} sizes={tamanhos} />
      <source type="image/webp" srcSet={conjunto('webp')} sizes={tamanhos} />
      <img src={caminhoPublico(base, `${FOTO_BASE}-210.jpg`)} srcSet={conjunto('jpg')} sizes={tamanhos} width={210}
        height={210} alt={alt} loading="lazy" decoding="async" />
    </picture>
  )
}

/** Quem sou, a trajetória em logos, os dois links de conferência e o botão principal no fim da capa. */
export function QuemSou() {
  const { quemSou, promessa } = conteudoHome()
  const base = import.meta.env.BASE_URL
  const marcas = MARCAS_TOPO.map((slug) => empresasDiretas.find((e) => e.slug === slug)).filter(
    (e): e is (typeof empresasDiretas)[number] & { logo: string } => Boolean(e?.logo),
  )
  return (
    <section id="quem" data-numero="05" data-secao="quem sou" className="secao quem-sou tela" aria-labelledby="quem-titulo">
      <div className="quem-cabeca">
        <Retrato alt={quemSou.alt} />
        <h2 id="quem-titulo" className="quem-titulo">{quemSou.titulo}</h2>
      </div>
      <div className="quem-texto">
        {quemSou.texto.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
      {/* A credencial com as três empresas fica aqui: é o que o JSON-LD publica e o buscador precisa ler na página. */}
      <p className="quem-credencial">{promessa.credencial}</p>
      <ul className="quem-marcas" aria-label="Onde trabalhei">
        {marcas.map((e) => (
          <li key={e.slug}>
            <img className="logo-empresa" data-slug={e.slug} data-clara={logoClara(e.slug)}
              src={caminhoPublico(base, e.logo)} alt={e.nome} height={22} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      <div className="quem-links">
        <a className="link-secundario toque" href={LINKEDIN} target="_blank" rel="noopener">
          LinkedIn
          <span className="seta" aria-hidden="true">↗</span>
        </a>
        <a className="link-secundario toque" href={caminhoPublico(base, CURRICULO_PDF)} target="_blank" rel="noopener">
          Currículo em PDF
          <span className="seta" aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="quem-acao">
        <AcaoPrincipal />
      </div>
    </section>
  )
}
