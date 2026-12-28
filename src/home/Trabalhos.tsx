// Faixa de trabalhos da capa (03/12/2026): seis trabalhos, cada um com a tela, que é o link, e o que foi feito.
// 27/12/2026, dono: "os mais bonitos mesmo, e deixasse mais bonito essa parte". A imagem vai de ponta a ponta do cartão,
// inteira, e o texto encurtou para o que fiz e o resultado; o problema fica na página do trabalho.
import { TelaDoTrabalho } from './TelaDoTrabalho'
import { telasDaLoja } from './telas'

/** Os seis trabalhos da faixa: a tela, o ramo, o nome, o que foi feito e o resultado. */
export function Trabalhos() {
  const { faixa } = telasDaLoja()
  return (
    <section id="trabalhos" data-numero="02" data-secao="o que já entreguei" className="secao trabalhos"
      aria-labelledby="trabalhos-titulo">
      <h2 id="trabalhos-titulo" className="trabalhos-titulo">Trabalhos</h2>
      {/* 15/12/2026: no celular a faixa vira carrossel que arrasta; a dica some no computador (home.css). */}
      <p className="carrossel-dica" aria-hidden="true">Arraste para o lado e veja os outros →</p>
      <ul className="trabalhos-lista">
        {faixa.map((t) => (
          <li key={t.id}>
            <article className="trabalho">
              <TelaDoTrabalho tela={t} />
              <p className="trabalho-ramo">{t.ramo}</p>
              <h3 className="trabalho-nome">{t.nome}</h3>
              <dl className="trabalho-tempos">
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
