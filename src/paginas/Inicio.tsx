// Página principal. 28/12/2026, dono: "refazer a tela principal, tem muita coisa feia lá". São cinco blocos: abertura com
// trabalho de verdade, os escolhidos, os tipos, as avaliações e quem sou. Antes eram sete, e os trabalhos apareciam em
// quatro deles (case em destaque, faixa, protótipos e categorias). Tudo o que saiu continua em /trabalhos/ e nos cases.
import { Abertura } from '../home/Abertura'
import { Depoimentos } from '../home/Depoimentos'
import { QuemSou } from '../home/QuemSou'
import { Selecionados, Tipos } from '../home/Selecionados'

/** Página principal, na ordem de leitura do celular. */
export function PaginaInicio() {
  return (
    <div className="home">
      <Abertura />
      <Selecionados />
      <Tipos />
      <Depoimentos />
      <QuemSou />
    </div>
  )
}
