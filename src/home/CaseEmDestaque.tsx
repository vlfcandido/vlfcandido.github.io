// 08/12/2026, pedido do dono: "gostei, deixa esse case como principal na tela inicial, faz uma parte especial pra
// apresentar ele". A seção mostra o Viveras Life inteiro na capa, logo depois da abertura: o que era, o que fizemos,
// a planta interativa de verdade (a mesma peça do case) e quatro funções desenhadas. O case completo fica a um clique.
// O texto segue a regra de escrita do site: frase curta, sem travessão e sem dois-pontos no meio da frase.
import { useState } from 'react'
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
  // 15/12/2026, dono: "nosso site no celular tá muuuuito comprido". No celular a planta e as quatro funções ficam
  // atrás deste botão (a prévia mostra a identidade, os três tempos e o convite); no computador seguem abertas,
  // como antes, e o botão some por CSS. O estado começa fechado: o HTML do servidor sai igual ao do cliente.
  const [aberto, setAberto] = useState(false)
  const caso = casoDe(SLUG_DESTAQUE)
  const item = listarProjetos().find((p) => p.slug === SLUG_DESTAQUE)
  if (!caso || !item) return null
  const funcoes = (caso.funcionalidades ?? []).filter((f) =>
    (FUNCOES_NA_CAPA as readonly string[]).includes(f.desenho),
  )
  return (
    <section id="destaque" data-numero="02" data-secao="case em destaque" className="secao destaque"
      aria-labelledby="destaque-titulo">
      {/* 09/12/2026, dono: "ficou parecendo nosso site ao invés de case, se misturou". A abertura da seção fica na
          nossa voz, e o case entra num palco com a identidade do Viveras (logo, petróleo, creme e a letra do site
          deles), dentro de uma moldura de navegador. Quem olha vê que ali é o trabalho de um cliente. */}
      <div className="destaque-nosso">
        <h2 id="destaque-titulo" className="destaque-chamada">Case em destaque</h2>
        <p className="destaque-sub">Um site que mostra a residência por dentro e vende a vaga cama por cama.</p>
      </div>

      <div className="palco" data-marca="viveras">
        <div className="palco-barra" aria-hidden="true">
          <i></i><i></i><i></i>
          <span className="palco-endereco">viveras.it</span>
        </div>
        <div className="palco-corpo">
          {/* 15/12/2026, dono: "a parte da viveras na tela home no celular tá muito grande". No celular o palco mostra
              a tela do site e o botão; a cabeça com os três tempos abre junto com a planta. No computador nada muda. */}
          <img className="destaque-tela" src="trabalhos/img/viveras-life-site.jpg" width="1000" height="625"
            alt="Tela inicial do site da Viveras Life, com a residência de estudantes" loading="lazy" decoding="async" />
          <div className="destaque-cabeca" data-aberto={aberto}>
            <div>
              <img className="palco-logo" src="trabalhos/img/marca/viveras-life-logo.svg" width="220" height="68"
                alt="Viveras Life, Residenza Universitaria" loading="lazy" decoding="async" />
              <p className="destaque-ramo">Residência de estudantes em Dalmine, na Itália</p>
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

          <button type="button" className="destaque-testar" aria-expanded={aberto} aria-controls="destaque-planta"
            onClick={() => setAberto((a) => !a)}>
            {aberto ? 'Recolher a planta' : 'Testar a planta do Viveras'}
            <span className="destaque-testar-sinal" aria-hidden="true">{aberto ? '↑' : '↓'}</span>
          </button>

          <div id="destaque-planta" className="destaque-interativo" data-aberto={aberto}>
            <div className="destaque-peca">
              <p className="destaque-dica">Toque um quarto da planta. Esta é a peça do site, feita para você testar aqui.</p>
              <PlantaReserva item={item} caso={caso} />
            </div>

            <div className="destaque-dentro">
              <OQueTemDentro funcionalidades={funcoes} />
            </div>
          </div>
        </div>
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
