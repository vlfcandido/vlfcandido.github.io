// 08/12/2026, pedido do dono: "gostei, deixa esse case como principal na tela inicial, faz uma parte especial pra
// apresentar ele". A seção mostra o Viveras Life inteiro na capa, logo depois da abertura: o que era, o que fizemos,
// a planta interativa de verdade (a mesma peça do case) e quatro funções desenhadas. O case completo fica a um clique.
// O texto segue a regra de escrita do site: frase curta, sem travessão e sem dois-pontos no meio da frase.
import { casoDe } from '../casos'
import { OQueTemDentro } from '../components/case/OQueTemDentro'
import { PlantaReserva } from '../components/case/pecas/PlantaReserva'
import { listarProjetos } from '../projetos'

/** Slug do case em destaque na capa. */
export const SLUG_DESTAQUE = 'viveras-life'

/** As funções que aparecem na capa, um recorte das oito do case (a planta já está à vista). */
const FUNCOES_NA_CAPA = ['vista-3d', 'preco-posto', 'reserva-cartao', 'duas-linguas'] as const

/** Os três tempos do case, curtos para a capa. */
const TEMPOS = [
  { rotulo: 'O que era', texto: 'Uma residência nova, ainda em obra, com 22 camas para preencher antes de abrir.' },
  { rotulo: 'O que fizemos', texto: 'Site em italiano e inglês com a planta real. O aluno toca o quarto, vê a cama livre e pede a vaga.' },
  { rotulo: 'Como está', texto: 'Prévia no ar, com a reserva paga online. A residência abre em julho de 2027.' },
] as const

/**
 * Seção de destaque da capa com o case do Viveras Life e a planta interativa.
 * Sem o case ou o projeto cadastrados, não renderiza nada.
 */
export function CaseEmDestaque() {
  const caso = casoDe(SLUG_DESTAQUE)
  const item = listarProjetos().find((p) => p.slug === SLUG_DESTAQUE)
  if (!caso || !item) return null
  const funcoes = (caso.funcionalidades ?? []).filter((f) =>
    (FUNCOES_NA_CAPA as readonly string[]).includes(f.desenho),
  )
  return (
    <section id="destaque" data-numero="02" data-secao="case em destaque" className="secao destaque"
      aria-labelledby="destaque-titulo">
      <div className="destaque-cabeca">
        <div>
          <p className="destaque-ramo">Residência de estudantes em Dalmine, na Itália</p>
          <h2 id="destaque-titulo" className="destaque-titulo">Viveras Life</h2>
          <p className="destaque-sub">Um site que mostra a residência por dentro e vende a vaga cama por cama.</p>
        </div>
        <dl className="destaque-tempos">
          {TEMPOS.map((t) => (
            <div key={t.rotulo}>
              <dt>{t.rotulo}</dt>
              <dd>{t.texto}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="destaque-peca">
        <p className="destaque-dica">Toque um quarto da planta. Esta é a peça do site, feita para você testar aqui.</p>
        <PlantaReserva item={item} caso={caso} />
      </div>

      <div className="destaque-dentro">
        <OQueTemDentro funcionalidades={funcoes} />
      </div>

      <div className="destaque-acoes">
        <a className="acao-principal" href={`#/projetos/${SLUG_DESTAQUE}`}>Ver o case completo</a>
        {item.site ? (
          <a className="acao-linha" href={item.site.url} target="_blank" rel="noopener noreferrer">
            Abrir o site
          </a>
        ) : null}
      </div>
    </section>
  )
}
