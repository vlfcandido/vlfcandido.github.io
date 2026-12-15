// Faixa de protótipos da capa. Nasceu em 09/12/2026 com os seis mais novos; em 15/12/2026 o dono escolheu "os mais
// bonitos", e a lista passou a ser feita à mão em `PROTOTIPOS_NA_HOME` (categorias.ts). A tela ocupa o cartão inteiro;
// antes era um celular pequeno no meio de um quadro vazio.
import { prototiposDaHome } from '../trabalhos/categorias'

/** Os seis protótipos escolhidos, com a tela, o nome, o ramo e o link para abrir e testar. */
export function Recentes() {
  const prototipos = prototiposDaHome()
  return (
    <section id="recentes" data-numero="04" data-secao="protótipos" className="secao recentes"
      aria-labelledby="recentes-titulo">
      <h2 id="recentes-titulo" className="recentes-titulo">Protótipos para testar</h2>
      <p className="recentes-sub">Abra e clique em tudo. Os nomes e os dados são de exemplo.</p>
      <p className="carrossel-dica" aria-hidden="true">Arraste para o lado e veja os outros →</p>
      <ul className="recentes-lista">
        {prototipos.map(({ trabalho: t, categoria }) => {
          const fora = /^https?:/.test(t.href)
          return (
            <li key={t.slug}>
              <a className="recente toque" href={t.href} {...(fora ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className="recente-img">
                  <img src={`/trabalhos/img/capa/${t.slug}.webp`} alt={t.alt} width={960} height={600} loading="lazy" decoding="async" />
                </span>
                <span className="recente-ramo">{t.ramo} · {categoria.nome}</span>
                <span className="recente-nome">{t.nome}</span>
                <span className="recente-linha">{t.linha}</span>
                <span className="recente-abrir" aria-hidden="true">{t.botao}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
