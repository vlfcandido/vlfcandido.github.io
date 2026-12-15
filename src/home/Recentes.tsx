// Faixa "Protótipos recentes" da capa (09/12/2026, pedido do dono: "eles podem ir entrando na home e ir atualizando
// os 6 últimos"). Lê `prototiposRecentes` de categorias.ts: o protótipo que entra no portfólio com data aparece na
// frente, e o sétimo mais novo sai da faixa (continua na página da categoria dele).
import { prototiposRecentes } from '../trabalhos/categorias'

/** Os seis protótipos mais novos, com a miniatura, o nome, o ramo e o link para abrir e testar. */
export function Recentes() {
  const recentes = prototiposRecentes()
  if (recentes.length === 0) return null
  return (
    <section id="recentes" data-numero="04" data-secao="protótipos recentes" className="secao recentes"
      aria-labelledby="recentes-titulo">
      <h2 id="recentes-titulo" className="recentes-titulo">Protótipos recentes</h2>
      <p className="recentes-sub">Montados para pedidos dos últimos dias. Nomes e dados são de exemplo, e dá para clicar em tudo.</p>
      <p className="carrossel-dica" aria-hidden="true">Arraste para o lado e veja os outros →</p>
      <ul className="recentes-lista">
        {recentes.map(({ trabalho: t, categoria }) => {
          const fora = /^https?:/.test(t.href)
          return (
            <li key={t.slug}>
              <a className="recente toque" href={t.href} {...(fora ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className="recente-img">
                  <img src={`/trabalhos/img/mini/${t.slug}.webp`} alt={t.alt} width={480} height={300} loading="lazy" decoding="async" />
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
