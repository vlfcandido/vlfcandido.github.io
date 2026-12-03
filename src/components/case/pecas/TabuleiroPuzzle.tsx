// Peça do case Puzzle5 (03/12/2026): o encaixe do jogo, do celular ao telão. Duas peças de participantes
// diferentes se encontram pela ponta, e o tabuleiro do evento recebe os pares que já fecharam.
// Os nomes e as bandeiras são inventados e a página diz isso no rótulo (`ficticio` do case).
import type { PecaProps } from './tipos'

/** Peça de quebra-cabeça vista de cima, com encaixe à direita e encaixe à esquerda (desenho de 100 x 100). */
const FORMA_DA_PECA =
  'M10,10 H90 V36 C104,36 104,64 90,64 V90 H10 V64 C-4,64 -4,36 10,36 Z'

/** Um participante do evento: a peça, o crachá do evento e o país de onde veio. */
interface Participante {
  peca: string
  nome: string
  esporte: string
  pais: string
  bandeira: string
}

const PARTICIPANTES: [Participante, Participante] = [
  { peca: '084', nome: 'Ana S.', esporte: 'Ginástica', pais: 'Brasil', bandeira: '🇧🇷' },
  { peca: '217', nome: 'Jonas K.', esporte: 'Ginástica', pais: 'Alemanha', bandeira: '🇩🇪' },
]

/** As três regras que o encaixe respeita, na ordem em que o sistema confere. */
const REGRAS = [
  { titulo: 'Uma peça por pessoa', texto: 'O cadastro pelo QR code entrega uma peça só, e ela não se repete no evento.' },
  { titulo: 'Encaixe com vizinho de outro país', texto: 'A ponta livre só aceita quem veio de fora da mesma delegação.' },
  { titulo: 'Coringa por último', texto: 'A peça coringa entra quando os vizinhos de verdade já fecharam par.' },
]

/** Quais células do tabuleiro já têm peça, quais estão na borda do encaixe e quais ainda estão vazias. */
const TABULEIRO: ('peca' | 'encaixe' | 'vazia')[] = [
  'peca', 'peca', 'vazia', 'peca', 'peca', 'vazia', 'vazia', 'vazia',
  'vazia', 'peca', 'encaixe', 'peca', 'peca', 'peca', 'vazia', 'vazia',
  'vazia', 'vazia', 'peca', 'peca', 'vazia', 'vazia', 'vazia', 'vazia',
]

/** Cartão de um participante: a peça desenhada, o crachá e o país. */
function CartaoDoParticipante({ pessoa, lado }: { pessoa: Participante; lado: 'esquerda' | 'direita' }) {
  return (
    <div className={`tabuleiro-cartao tabuleiro-cartao--${lado}`}>
      <svg viewBox="-6 -2 112 104" className="tabuleiro-forma" aria-hidden="true">
        <path d={FORMA_DA_PECA} />
      </svg>
      <p className="tabuleiro-peca">Peça {pessoa.peca}</p>
      <p className="tabuleiro-nome">
        <span aria-hidden="true">{pessoa.bandeira}</span> {pessoa.nome}
      </p>
      <p className="tabuleiro-cracha">
        {pessoa.esporte} · {pessoa.pais}
      </p>
    </div>
  )
}

/**
 * Peça do Puzzle5: o encontro de duas peças na ponta e o tabuleiro do evento recebendo os pares,
 * com as três regras do encaixe logo abaixo.
 */
export function TabuleiroPuzzle(_: PecaProps) {
  return (
    <div className="tabuleiro">
      <div className="tabuleiro-encontro">
        <CartaoDoParticipante pessoa={PARTICIPANTES[0]} lado="esquerda" />
        <div className="tabuleiro-encaixe" aria-hidden="true">
          <span className="tabuleiro-encaixe-linha" />
          <span className="tabuleiro-encaixe-rotulo">encaixe na ponta</span>
        </div>
        <CartaoDoParticipante pessoa={PARTICIPANTES[1]} lado="direita" />
      </div>

      <div className="tabuleiro-palco">
        <div className="tabuleiro-palco-topo">
          <p className="tabuleiro-palco-titulo">Telão do evento</p>
          <p className="tabuleiro-palco-conta">
            <strong>192</strong> de 450 peças no tabuleiro
          </p>
        </div>
        <div className="tabuleiro-grade" aria-hidden="true">
          {TABULEIRO.map((tipo, i) => (
            <span key={i} className={`tabuleiro-celula tabuleiro-celula--${tipo}`} />
          ))}
        </div>
      </div>

      <ul className="tabuleiro-regras">
        {REGRAS.map((r) => (
          <li key={r.titulo} className="tabuleiro-regra">
            <p className="tabuleiro-regra-titulo">{r.titulo}</p>
            <p className="tabuleiro-regra-texto">{r.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
