// Peça do case Viveras Life (08/12/2026, pedido do dono: "o projeto do viveras tem 3d, locação de quartos…
// tudo isso precisa de alguma forma limpa com svg… estar no site"). A planta dos dois andares, o painel do
// quarto escolhido com a vista isométrica e os postos de cama, e a faixa dos passos da reserva.
// Só SVG e HTML, sem imagem. Os quartos são botões de verdade por cima do desenho, para o teclado e o leitor
// de tela funcionarem sem truque. Nada se move sozinho: o que muda responde a um clique, e a transição usa
// as durações de identidade.css, que zeram com `prefers-reduced-motion`.
import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import {
  ANDARES,
  AVISOS,
  LARGURA_DO_DESENHO,
  NOME_TIPO,
  PASSOS,
  PRECOS,
  QUARTOS,
  RESERVADOS_NO_EXEMPLO,
  contar,
  estadoDoPosto,
  postoInicial,
  postosDe,
  proximoPasso,
  rotuloDoBotao,
  type Andar,
  type Canto,
  type DesenhoAndar,
  type Quarto,
  type TipoQuarto,
} from './PlantaReserva.dados'
import { QuartoIsometrico } from './QuartoIsometrico'
import type { PecaProps } from './tipos'

type Filtro = TipoQuarto | 'todos'

const ORDEM_ANDARES: Andar[] = ['terreo', 'primeiro']
/** Quarto que abre escolhido em cada andar: uma doppia, para os dois postos aparecerem logo. */
const QUARTO_INICIAL: Record<Andar, number> = { terreo: 2, primeiro: 9 }
/** Chips do filtro. A explicação some em tela estreita, onde os três precisam caber numa linha. */
const FILTROS: { valor: Filtro; rotulo: string; explica?: string }[] = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 'singola', rotulo: 'Singola', explica: ', uma cama' },
  { valor: 'doppia', rotulo: 'Doppia', explica: ', duas camas' },
]
const NO_ANDAR: Record<Andar, string> = { terreo: 'no térreo', primeiro: 'no primeiro andar' }

const VAO_DA_PORTA = 16
const BANHO = { w: 26, h: 24 }

/** Posição de um retângulo do desenho em porcentagem do quadro do andar, para o botão cair em cima do quarto. */
function emPorcento(quadro: DesenhoAndar['quadro'], x: number, y: number, w: number, h: number): CSSProperties {
  const pct = (valor: number, total: number) => `${((valor / total) * 100).toFixed(3)}%`
  return {
    left: pct(x, LARGURA_DO_DESENHO),
    top: pct(y - quadro.y, quadro.altura),
    width: pct(w, LARGURA_DO_DESENHO),
    height: pct(h, quadro.altura),
  }
}

/** Caminhos da porta de um quarto: o vão aberto na parede e a folha com o arco do giro. */
function porta(q: Quarto): { vao: string; folha: string } {
  const v = VAO_DA_PORTA
  const { lado, em } = q.porta
  if (lado === 's') return { vao: `M${q.x + em} ${q.y + q.h}h${v}`, folha: `M${q.x + em} ${q.y + q.h}v${-v}a${v} ${v} 0 0 1 ${v} ${v}` }
  if (lado === 'n') return { vao: `M${q.x + em} ${q.y}h${v}`, folha: `M${q.x + em} ${q.y}v${v}a${v} ${v} 0 0 0 ${v} ${-v}` }
  if (lado === 'o') return { vao: `M${q.x} ${q.y + em}v${v}`, folha: `M${q.x} ${q.y + em}h${v}a${v} ${v} 0 0 1 ${-v} ${v}` }
  return { vao: `M${q.x + q.w} ${q.y + em}v${v}`, folha: `M${q.x + q.w} ${q.y + em}h${-v}a${v} ${v} 0 0 0 ${v} ${v}` }
}

/** Canto de cima do banheiro dentro do quarto. */
function cantoDoBanho(q: Quarto, canto: Canto): { x: number; y: number } {
  return {
    x: canto === 'no' || canto === 'so' ? q.x : q.x + q.w - BANHO.w,
    y: canto === 'no' || canto === 'ne' ? q.y : q.y + q.h - BANHO.h,
  }
}

/** Cama pequena da legenda, no mesmo traço da planta. */
function CamaDaLegenda({ estado }: { estado: 'livre' | 'reservado' }) {
  return (
    <svg viewBox="0 0 34 19" width="34" height="19" aria-hidden="true" className="planta-legenda-cama">
      <g className="planta-cama" data-estado={estado}>
        <rect x="2" y="2" width="30" height="15" rx="2" />
        <path d="M9 4.5v10" />
      </g>
    </svg>
  )
}

/** Um quarto no desenho: a forma, o banheiro, uma cama por posto e a porta. */
function QuartoNoDesenho({ q, escolhido, fora }: { q: Quarto; escolhido: boolean; fora: boolean }) {
  const banho = cantoDoBanho(q, q.banho)
  const p = porta(q)
  const postos = postosDe(q)
  return (
    <g className="planta-g" data-escolhido={escolhido || undefined} data-fora={fora || undefined}>
      <rect className="planta-forma" x={q.x} y={q.y} width={q.w} height={q.h} />
      <rect className="planta-banho" x={banho.x} y={banho.y} width={BANHO.w} height={BANHO.h} />
      <circle className="planta-banho" cx={banho.x + BANHO.w / 2} cy={banho.y + BANHO.h / 2} r="3" />
      {q.camas.map((c, i) => (
        <g key={postos[i]} className="planta-cama" data-estado={RESERVADOS_NO_EXEMPLO.has(postos[i]) ? 'reservado' : 'livre'}>
          <rect x={q.x + c.x} y={q.y + c.y} width="30" height="15" rx="2" />
          <path d={`M${q.x + c.x + 7} ${q.y + c.y + 2.5}v10`} />
        </g>
      ))}
      <path className="planta-vao" d={p.vao} />
      <path className="planta-porta" d={p.folha} />
    </g>
  )
}

/** A planta de um andar: o desenho em SVG e, por cima, um botão por quarto. */
function PlantaDoAndar({
  andar,
  escolhido,
  filtro,
  aoEscolher,
}: {
  andar: Andar
  escolhido: number
  filtro: Filtro
  aoEscolher: (q: Quarto) => void
}) {
  const desenho = ANDARES[andar]
  const quartos = QUARTOS.filter((q) => q.andar === andar)
  const hachura = `planta-hachura-${andar}`
  const foraDoFiltro = (q: Quarto) => filtro !== 'todos' && q.tipo !== filtro
  return (
    <div className="planta-quadro" style={{ aspectRatio: `${LARGURA_DO_DESENHO} / ${desenho.quadro.altura}` }}>
      <svg viewBox={`0 ${desenho.quadro.y} ${LARGURA_DO_DESENHO} ${desenho.quadro.altura}`} className="planta-desenho" aria-hidden="true">
        <defs>
          <pattern id={hachura} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M0 0v7" className="planta-hachura" />
          </pattern>
        </defs>
        {desenho.areas.map((a) => (
          <g key={`${a.x}-${a.y}`}>
            <rect className="planta-area" x={a.x} y={a.y} width={a.w} height={a.h} />
            {a.uso === 'servico' && <rect className="planta-servico" x={a.x} y={a.y} width={a.w} height={a.h} fill={`url(#${hachura})`} />}
          </g>
        ))}
        <path className="planta-movel" d={desenho.moveis} />
        {quartos.map((q) => (
          <QuartoNoDesenho key={q.numero} q={q} escolhido={q.numero === escolhido} fora={foraDoFiltro(q)} />
        ))}
        {desenho.paredes && <path className="planta-parede" d={desenho.paredes} />}
        <path className="planta-contorno" d={desenho.contorno} />
      </svg>
      {desenho.rotulos.map((r) => (
        <span key={r.texto} className="planta-rotulo" style={emPorcento(desenho.quadro, r.x, r.y, 0, 0)}>
          {r.texto}
        </span>
      ))}
      {quartos.map((q) => {
        const tipo = NOME_TIPO[q.tipo]
        const postos = postosDe(q)
        return (
          <button
            key={q.numero}
            type="button"
            className="planta-quarto"
            style={emPorcento(desenho.quadro, q.x, q.y, q.w, q.h)}
            data-quarto={q.numero}
            data-tipo={q.tipo}
            data-fora={foraDoFiltro(q) || undefined}
            aria-pressed={q.numero === escolhido}
            aria-label={`Quarto ${q.numero}, ${tipo.nome.toLowerCase()} com ${tipo.explica}, ${postos.length > 1 ? 'postos' : 'posto'} ${postos.join(' e ')}`}
            onClick={() => aoEscolher(q)}
          >
            <span className="planta-numero">{q.numero}</span>
            <span className="planta-postos">{postos.join(' ')}</span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * Peça do Viveras Life: a planta dos dois andares com um botão por quarto, o painel do quarto escolhido
 * (vista isométrica, postos de cama, preço e o botão de pedir) e a faixa dos quatro passos da reserva.
 * O botão não envia nada: cada clique acende o passo seguinte.
 *
 * @param _props projeto e case do item (a peça não lê os dois: o conteúdo é o da prévia do site).
 */
export function PlantaReserva(_props: PecaProps) {
  const [andar, setAndar] = useState<Andar>('terreo')
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const [numero, setNumero] = useState(QUARTO_INICIAL.terreo)
  const [posto, setPosto] = useState(() => postoInicial(QUARTOS.find((q) => q.numero === QUARTO_INICIAL.terreo)!))
  const [passo, setPasso] = useState(0)

  const quarto = QUARTOS.find((q) => q.numero === numero)!
  const tipo = NOME_TIPO[quarto.tipo]
  const preco = PRECOS[quarto.tipo]
  const postos = postosDe(quarto)
  const reservado = RESERVADOS_NO_EXEMPLO.has(posto)
  const conta = contar(filtro)

  /** Escolhe um quarto e volta o exemplo da reserva para o começo. */
  function escolher(q: Quarto) {
    setNumero(q.numero)
    setPosto(postoInicial(q))
    setPasso(0)
  }

  /** Troca de andar e leva a escolha para um quarto dele. */
  function trocarAndar(a: Andar) {
    if (a === andar) return
    setAndar(a)
    escolher(QUARTOS.find((q) => q.numero === QUARTO_INICIAL[a])!)
  }

  /** Setas e Home/End andam entre as abas, como o leitor de tela espera de um `tablist`. */
  function teclaNaAba(e: KeyboardEvent<HTMLButtonElement>) {
    const teclas: Record<string, Andar> = { ArrowLeft: 'terreo', Home: 'terreo', ArrowRight: 'primeiro', End: 'primeiro' }
    const destino = teclas[e.key]
    if (!destino) return
    e.preventDefault()
    trocarAndar(destino)
    document.getElementById(`planta-aba-${destino}`)?.focus()
  }

  return (
    <div className="planta">
      <div className="planta-topo">
        <div role="tablist" aria-label="Andar" className="planta-abas">
          {ORDEM_ANDARES.map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              id={`planta-aba-${a}`}
              aria-selected={a === andar}
              aria-controls={`planta-painel-${a}`}
              tabIndex={a === andar ? 0 : -1}
              onClick={() => trocarAndar(a)}
              onKeyDown={teclaNaAba}
              className="planta-aba"
            >
              {ANDARES[a].nome}
              <small>{QUARTOS.filter((q) => q.andar === a).length} quartos</small>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filtrar por tipo de quarto" className="planta-filtro">
          {FILTROS.map((f) => (
            <button key={f.valor} type="button" aria-pressed={filtro === f.valor} onClick={() => setFiltro(f.valor)} className="planta-chip">
              {f.rotulo}
              {f.explica && <span className="planta-chip-explica">{f.explica}</span>}
            </button>
          ))}
          <output className="planta-conta">
            {conta.postos} postos em {conta.quartos} quartos
          </output>
        </div>
      </div>

      <div className="planta-corpo">
        <div className="planta-folha">
          {ORDEM_ANDARES.map((a) => (
            <div key={a} role="tabpanel" id={`planta-painel-${a}`} aria-labelledby={`planta-aba-${a}`} hidden={a !== andar}>
              <PlantaDoAndar andar={a} escolhido={numero} filtro={filtro} aoEscolher={escolher} />
            </div>
          ))}
          <ul className="planta-legenda" aria-label="Legenda da planta">
            <li>
              <CamaDaLegenda estado="livre" />
              posto livre
            </li>
            <li>
              <CamaDaLegenda estado="reservado" />
              posto reservado
            </li>
            <li>
              <svg viewBox="0 0 22 19" width="22" height="19" aria-hidden="true" className="planta-legenda-cama">
                <rect className="planta-banho" x="2" y="2" width="18" height="15" />
                <circle className="planta-banho" cx="11" cy="9.5" r="3" />
              </svg>
              banheiro do quarto
            </li>
          </ul>
        </div>

        <section aria-labelledby="planta-quarto-titulo" className="planta-painel">
          <div className="planta-vista">
            <QuartoIsometrico
              tipo={quarto.tipo}
              posto={posto.slice(-1)}
              descricao={`Vista indicativa do quarto ${quarto.numero}, com ${tipo.explica}, escrivaninha e armário. A cama do posto ${posto} está em destaque.`}
            />
            <span className="planta-selo">vista indicativa</span>
          </div>
          <div className="planta-ficha">
            <p className="planta-ficha-tipo">
              {tipo.nome} com {tipo.explica}, {NO_ANDAR[quarto.andar]}
            </p>
            <h3 id="planta-quarto-titulo" className="planta-ficha-titulo">
              Quarto {quarto.numero}
            </h3>

            <div role="group" aria-label={`Postos do quarto ${quarto.numero}`} className="planta-ficha-postos">
              {postos.map((p) => (
                <button
                  key={p}
                  type="button"
                  className="planta-posto"
                  data-posto={p}
                  data-estado={RESERVADOS_NO_EXEMPLO.has(p) ? 'reservado' : 'livre'}
                  aria-pressed={p === posto}
                  disabled={RESERVADOS_NO_EXEMPLO.has(p)}
                  onClick={() => {
                    setPosto(p)
                    setPasso(0)
                  }}
                >
                  <span className="planta-posto-placa">{p}</span>
                  <span className="planta-posto-estado">{estadoDoPosto(p, posto, passo)}</span>
                </button>
              ))}
            </div>
            <p className="planta-ficha-nota">O estado de cada posto aqui é de exemplo.</p>

            <p className="planta-preco">
              <strong>{preco.cheio}</strong> {preco.unidade}
            </p>
            <p className="planta-ficha-nota">
              Com bolsa DSU, {preco.comBolsa}. Banheiro próprio e contas incluídas.
            </p>

            <button
              type="button"
              className="reserva-botao"
              disabled={reservado}
              onClick={() => setPasso(proximoPasso)}
            >
              {rotuloDoBotao(passo)}
            </button>
            <p role="status" className="reserva-aviso">
              {reservado ? 'Este posto já está reservado no exemplo. Escolha outro quarto.' : AVISOS[passo]}
            </p>
          </div>
        </section>
      </div>

      <ol className="reserva-passos" aria-label="Passos da reserva">
        {PASSOS.map((p, i) => {
          const estado = i < passo ? 'feito' : i === passo ? 'ativo' : 'espera'
          return (
            <li key={p.titulo} className="reserva-passo" data-estado={estado} aria-current={estado === 'ativo' ? 'step' : undefined}>
              <span className="reserva-marco" aria-hidden="true">
                {estado === 'feito' ? (
                  <svg viewBox="0 0 16 16" width="14" height="14">
                    <path d="M3.5 8.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className="reserva-passo-titulo">{p.titulo}</span>
              <span className="reserva-passo-linha">{p.linha}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
