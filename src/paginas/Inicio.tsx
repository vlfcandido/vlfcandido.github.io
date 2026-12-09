// Página principal da capa nova (02/12/2026, decisão do dono: "o problema primeiro").
// Histórico: 23/11/2026 a home ficou enxuta em cinco blocos, e 26/11/2026 ganhou o mural das oito demandas. Agora
// ela abre pela dor do cliente, mostra a tela do Pelo Solto e a faixa de trabalhos, tem um botão só.
// Saíram da capa o mural, "Experimente ao vivo", a vitrine, as empresas, o grifo e a coluna do "quem vai fazer":
// esses caminhos continuam em /trabalhos/, em #/projetos e nos cases.
import { Abertura } from '../home/Abertura'
import { CaseEmDestaque } from '../home/CaseEmDestaque'
import { Categorias } from '../home/Categorias'
import { Depoimentos } from '../home/Depoimentos'
import { QuemSou } from '../home/QuemSou'
import { Recentes } from '../home/Recentes'
import { Trabalhos } from '../home/Trabalhos'

/** Página principal: a dor, as cinco portas, duas avaliações e quem sou, na ordem de leitura do celular. */
export function PaginaInicio() {
  return (
    <div className="home">
      <Abertura />
      <CaseEmDestaque />
      <Trabalhos />
      <Recentes />
      <Categorias />
      <Depoimentos />
      <QuemSou />
    </div>
  )
}
