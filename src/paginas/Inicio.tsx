// Página principal da capa nova (02/12/2026, decisão do dono: "o problema primeiro").
// Histórico: 23/11/2026 a home ficou enxuta em cinco blocos, e 26/11/2026 ganhou o mural das oito demandas. Agora
// ela abre pela dor do cliente, tem um botão só e cabe em três telas no PC e cinco no celular (antes 5,7 e 8,1).
// Saíram da capa o mural, "Experimente ao vivo", a vitrine, as empresas, o grifo e a coluna do "quem vai fazer":
// esses caminhos continuam em /trabalhos/, em #/projetos e nos cases.
import { Abertura } from '../home/Abertura'
import { Categorias } from '../home/Categorias'
import { Depoimentos } from '../home/Depoimentos'
import { QuemSou } from '../home/QuemSou'

/** Página principal: a dor, as cinco portas, duas avaliações e quem sou, na ordem de leitura do celular. */
export function PaginaInicio() {
  return (
    <div className="home">
      <Abertura />
      <Categorias />
      <Depoimentos />
      <QuemSou />
    </div>
  )
}
