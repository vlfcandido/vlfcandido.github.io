// Vista isométrica do quarto escolhido na peça do Viveras Life (08/12/2026, pedido do dono: mostrar a vista 3D
// do site num desenho limpo). É um desenho só de linha e cor de token, sem imagem: cada móvel é uma caixa com
// três faces. O site real mostra o render de cada quarto; aqui há um desenho para a singola e um para a doppia.
import type { TipoQuarto } from './PlantaReserva.dados'

const COS = 0.866
const SEN = 0.5

/** Projeta um ponto do quarto (x para a direita, y para a esquerda, z para cima) no papel. */
function ponto(x: number, y: number, z = 0): string {
  return `${((x - y) * COS).toFixed(1)},${((x + y) * SEN - z).toFixed(1)}`
}

/** Caixa em pé no chão do quarto: canto de trás, tamanho e, se houver, a altura de onde ela parte. */
interface Medidas {
  x: number
  y: number
  z?: number
  w: number
  d: number
  h: number
}

/** Uma caixa com as três faces que se veem de cima: o topo, a face da direita e a da esquerda. */
function Caixa({ x, y, z = 0, w, d, h, tom = 'movel' }: Medidas & { tom?: 'movel' | 'parede' | 'escolhida' | 'travesseiro' }) {
  const t = z + h
  return (
    <g className={`iso-caixa iso-${tom}`}>
      <polygon className="iso-esq" points={[ponto(x, y + d, t), ponto(x + w, y + d, t), ponto(x + w, y + d, z), ponto(x, y + d, z)].join(' ')} />
      <polygon className="iso-dir" points={[ponto(x + w, y, t), ponto(x + w, y + d, t), ponto(x + w, y + d, z), ponto(x + w, y, z)].join(' ')} />
      <polygon className="iso-topo" points={[ponto(x, y, t), ponto(x + w, y, t), ponto(x + w, y + d, t), ponto(x, y + d, t)].join(' ')} />
    </g>
  )
}

/** Cama com o travesseiro; a do posto escolhido sai na cor de destaque. */
function Cama({ x, y, escolhida, cabeceiraNaFrente }: { x: number; y: number; escolhida: boolean; cabeceiraNaFrente?: boolean }) {
  return (
    <>
      <Caixa x={x} y={y} w={28} d={60} h={10} tom={escolhida ? 'escolhida' : 'movel'} />
      <Caixa x={x + 3} y={cabeceiraNaFrente ? y + 44 : y + 3} z={10} w={22} d={13} h={4} tom="travesseiro" />
    </>
  )
}

/** Escrivaninha encostada na parede do fundo, com o banco na frente. */
function Escrivaninha({ x }: { x: number }) {
  return (
    <>
      <Caixa x={x} y={2} w={25} d={15} h={17} />
      <Caixa x={x + 7} y={21} w={11} d={10} h={9} />
    </>
  )
}

const FUNDO = 96
const ALTURA = 50
const LARGURA: Record<TipoQuarto, number> = { singola: 104, doppia: 134 }

/**
 * Desenho isométrico de um quarto mobiliado, com cama, escrivaninha e armário para cada posto.
 *
 * @param props.tipo `singola` (uma cama) ou `doppia` (duas).
 * @param props.posto letra do posto escolhido (`A` ou `B`), que acende a cama dele.
 * @param props.descricao texto lido pelo leitor de tela no lugar do desenho.
 */
export function QuartoIsometrico({ tipo, posto, descricao }: { tipo: TipoQuarto; posto: string; descricao: string }) {
  const largura = LARGURA[tipo]
  const caixa = [
    (-FUNDO * COS - 10).toFixed(0),
    -ALTURA - 12,
    ((largura + FUNDO) * COS + 20).toFixed(0),
    ((largura + FUNDO) * SEN + ALTURA + 22).toFixed(0),
  ].join(' ')
  return (
    <svg viewBox={caixa} role="img" aria-label={descricao} className="iso">
      <polygon className="iso-chao" points={[ponto(0, 0), ponto(largura, 0), ponto(largura, FUNDO), ponto(0, FUNDO)].join(' ')} />
      {/* As duas paredes do fundo têm espessura; as da frente saem de cena para o quarto aparecer. */}
      <Caixa x={-4} y={-4} w={largura + 4} d={4} h={ALTURA} tom="parede" />
      <Caixa x={-4} y={0} w={4} d={FUNDO} h={ALTURA} tom="parede" />
      {/* Janela na parede da esquerda. */}
      <polygon className="iso-janela" points={[ponto(0, 30, 20), ponto(0, 68, 20), ponto(0, 68, 40), ponto(0, 30, 40)].join(' ')} />
      <polyline className="iso-janela" points={[ponto(0, 49, 20), ponto(0, 49, 40)].join(' ')} />

      <Cama x={5} y={20} escolhida={posto === 'A'} />
      <Escrivaninha x={39} />
      {/* Armário alto, no fundo. Na doppia ele fica entre as duas escrivaninhas. */}
      <Caixa x={70} y={2} w={26} d={18} h={44} />
      {tipo === 'doppia' && (
        <>
          <Escrivaninha x={103} />
          <Cama x={101} y={33} escolhida={posto === 'B'} cabeceiraNaFrente />
        </>
      )}
    </svg>
  )
}
