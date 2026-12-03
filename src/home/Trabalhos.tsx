// Faixa de trabalhos da capa (03/12/2026): três trabalhos de cliente, cada um com a tela e os três tempos do
// case em miniatura, problema, o que fiz e resultado. A tela é o link para a página da peça.
// Substitui o antigo bloco de destaques com carrossel, que saiu da home no corte de 02/12.
import { TelaDoTrabalho } from './TelaDoTrabalho'
import { telasDaLoja } from './telas'

/** Os três trabalhos da faixa: a tela, o nome, o ramo e os três tempos. */
export function Trabalhos() {
  const { faixa } = telasDaLoja()
  return (
    <section id="trabalhos" data-numero="02" data-secao="o que já entreguei" className="secao trabalhos"
      aria-labelledby="trabalhos-titulo">
      <h2 id="trabalhos-titulo" className="trabalhos-titulo">Trabalhos</h2>
      <ul className="trabalhos-lista">
        {faixa.map((t) => (
          <li key={t.id}>
            <article className="trabalho">
              <TelaDoTrabalho tela={t} />
              <h3 className="trabalho-nome">{t.nome}</h3>
              <p className="trabalho-ramo">{t.ramo}</p>
              <dl className="trabalho-tempos">
                <div>
                  <dt>O problema</dt>
                  <dd>{t.problema}</dd>
                </div>
                <div>
                  <dt>O que fiz</dt>
                  <dd>{t.feito}</dd>
                </div>
                <div>
                  <dt>O resultado</dt>
                  <dd className="trabalho-resultado">{t.resultado}</dd>
                </div>
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
