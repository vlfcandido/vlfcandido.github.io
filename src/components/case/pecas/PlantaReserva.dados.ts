// Dados da peça do Viveras Life (08/12/2026, pedido do dono: o case mostra o que o site faz por dentro).
// O que é real, lido na prévia do site em 08/12/2026: os 15 quartos, o tipo de cada um, os postos de cama,
// o andar, os preços e os passos da reserva. A posição dos quartos segue os pinos da planta da prévia.
// O que é de exemplo: o desenho (um esquema, não a planta de obra) e o estado de cada posto. A página diz
// isso no rótulo do case (`ficticio`).

/** Quarto de uma cama ou de duas, com o nome que o site usa em italiano. */
export type TipoQuarto = 'singola' | 'doppia'

/** Andar da residência. */
export type Andar = 'terreo' | 'primeiro'

/** Parede de um quarto: norte, sul, leste ou oeste do desenho. */
export type Lado = 'n' | 's' | 'l' | 'o'

/** Canto de um quarto, para o banheiro. */
export type Canto = 'no' | 'ne' | 'so' | 'se'

/** Cama desenhada na planta (30 x 15), com a posição medida a partir do canto de cima do quarto. */
export interface CamaNaPlanta {
  x: number
  y: number
}

/** Um quarto da planta: o que o site sabe dele e onde ele fica no desenho, que tem 600 de largura. */
export interface Quarto {
  numero: number
  andar: Andar
  tipo: TipoQuarto
  x: number
  y: number
  w: number
  h: number
  /** Porta: a parede e a distância do começo dela até a dobradiça. */
  porta: { lado: Lado; em: number }
  banho: Canto
  /** Uma cama por posto, na ordem A e B. */
  camas: CamaNaPlanta[]
}

/** Área que não é quarto: corredor, sala, cozinha ou serviço. */
export interface AreaComum {
  x: number
  y: number
  w: number
  h: number
  /** `servico` sai hachurado; `comum` sai liso. */
  uso: 'comum' | 'servico'
}

/** Rótulo de uma área comum, no centro que o desenho indica. */
export interface RotuloArea {
  texto: string
  x: number
  y: number
}

/** Um andar inteiro: o contorno do prédio, as áreas comuns, os móveis soltos e os rótulos. */
export interface DesenhoAndar {
  nome: string
  /** Faixa do desenho que o andar ocupa: onde começa e a altura. Cada andar mostra só a sua, sem sobra em branco. */
  quadro: { y: number; altura: number }
  /** Contorno externo do prédio, em caminho SVG. */
  contorno: string
  /** Paredes internas que não são de quarto nenhum, em caminho SVG. */
  paredes: string
  areas: AreaComum[]
  /** Traços finos de sofá e mesa, em caminho SVG. */
  moveis: string
  rotulos: RotuloArea[]
}

/** Largura do desenho da planta, em unidades do SVG. A altura é a do quadro de cada andar. */
export const LARGURA_DO_DESENHO = 600

/** Os dois andares, na ordem das abas. */
export const ANDARES: Record<Andar, DesenhoAndar> = {
  terreo: {
    nome: 'Térreo',
    quadro: { y: 0, altura: 400 },
    contorno: 'M14 14H586V274H424V386H238V274H14Z',
    // A parede entre a sala e a cozinha, com o vão da passagem.
    paredes: 'M238 274h22M298 274h40',
    areas: [
      { x: 132, y: 110, w: 106, h: 50, uso: 'comum' },
      { x: 238, y: 14, w: 100, h: 260, uso: 'comum' },
      { x: 338, y: 138, w: 248, h: 38, uso: 'comum' },
      { x: 338, y: 176, w: 148, h: 98, uso: 'servico' },
      { x: 238, y: 274, w: 186, h: 112, uso: 'comum' },
    ],
    // Sofá e mesa redonda com quatro cadeiras na sala do meio; as duas mesas de seis lugares da cozinha, com as
    // cadeiras em traço.
    moveis: [
      'M299 46h18a3 3 0 0 1 3 3v60a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3v-60a3 3 0 0 1 3-3zM314 46v66M296 54h18M296 104h18M296 79h18',
      'M261 196a11 11 0 1 0 22 0a11 11 0 1 0-22 0',
      'M268.4 179a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0M268.4 213a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0',
      'M251.4 196a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0M285.4 196a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0',
      'M262 304h50v24h-50zM270 298h8M283 298h8M296 298h8M270 334h8M283 334h8M296 334h8',
      'M350 304h50v24h-50zM358 298h8M371 298h8M384 298h8M358 334h8M371 334h8M384 334h8',
    ].join(''),
    rotulos: [{ texto: 'cozinha', x: 331, y: 362 }],
  },
  primeiro: {
    nome: 'Primeiro andar',
    quadro: { y: 56, altura: 288 },
    contorno: 'M14 72H586V328H14Z',
    paredes: '',
    areas: [
      { x: 14, y: 72, w: 48, h: 98, uso: 'servico' },
      { x: 14, y: 170, w: 572, h: 44, uso: 'comum' },
      { x: 318, y: 214, w: 124, h: 114, uso: 'comum' },
    ],
    // Sofá da sala, encostado na parede de fora.
    moveis: 'M349 298h62a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-62a3 3 0 0 1-3-3v-18a3 3 0 0 1 3-3zM346 316h68M354 298v18M406 298v18M380 298v18',
    rotulos: [{ texto: 'sala', x: 380, y: 262 }],
  },
}

/**
 * Os 15 quartos, na numeração do site. Tipo e postos vêm da prévia: 8 singolas e 7 doppias somam 22 camas.
 * A posição acompanha os pinos da planta real, em retângulos simples.
 */
export const QUARTOS: Quarto[] = [
  { numero: 1, andar: 'terreo', tipo: 'singola', x: 132, y: 14, w: 106, h: 96, porta: { lado: 's', em: 74 }, banho: 'so', camas: [{ x: 12, y: 9 }] },
  { numero: 2, andar: 'terreo', tipo: 'doppia', x: 14, y: 14, w: 118, h: 120, porta: { lado: 'l', em: 98 }, banho: 'so', camas: [{ x: 10, y: 9 }, { x: 68, y: 9 }] },
  { numero: 3, andar: 'terreo', tipo: 'doppia', x: 14, y: 134, w: 118, h: 140, porta: { lado: 'l', em: 6 }, banho: 'no', camas: [{ x: 10, y: 116 }, { x: 68, y: 116 }] },
  { numero: 4, andar: 'terreo', tipo: 'singola', x: 132, y: 160, w: 106, h: 114, porta: { lado: 'n', em: 74 }, banho: 'so', camas: [{ x: 46, y: 90 }] },
  { numero: 5, andar: 'terreo', tipo: 'singola', x: 486, y: 176, w: 100, h: 98, porta: { lado: 'n', em: 10 }, banho: 'ne', camas: [{ x: 38, y: 74 }] },
  { numero: 6, andar: 'terreo', tipo: 'doppia', x: 450, y: 14, w: 136, h: 124, porta: { lado: 's', em: 14 }, banho: 'se', camas: [{ x: 12, y: 9 }, { x: 78, y: 9 }] },
  { numero: 7, andar: 'terreo', tipo: 'doppia', x: 338, y: 14, w: 112, h: 124, porta: { lado: 's', em: 12 }, banho: 'se', camas: [{ x: 10, y: 9 }, { x: 64, y: 9 }] },
  { numero: 8, andar: 'primeiro', tipo: 'singola', x: 442, y: 214, w: 144, h: 114, porta: { lado: 'n', em: 12 }, banho: 'ne', camas: [{ x: 58, y: 90 }] },
  { numero: 9, andar: 'primeiro', tipo: 'doppia', x: 454, y: 72, w: 132, h: 98, porta: { lado: 's', em: 12 }, banho: 'se', camas: [{ x: 12, y: 9 }, { x: 74, y: 9 }] },
  { numero: 10, andar: 'primeiro', tipo: 'singola', x: 368, y: 72, w: 86, h: 98, porta: { lado: 's', em: 10 }, banho: 'se', camas: [{ x: 10, y: 9 }] },
  { numero: 11, andar: 'primeiro', tipo: 'singola', x: 268, y: 72, w: 100, h: 98, porta: { lado: 's', em: 10 }, banho: 'se', camas: [{ x: 12, y: 9 }] },
  { numero: 12, andar: 'primeiro', tipo: 'singola', x: 164, y: 72, w: 104, h: 98, porta: { lado: 's', em: 10 }, banho: 'se', camas: [{ x: 14, y: 9 }] },
  { numero: 13, andar: 'primeiro', tipo: 'singola', x: 62, y: 72, w: 102, h: 98, porta: { lado: 's', em: 72 }, banho: 'so', camas: [{ x: 12, y: 9 }] },
  { numero: 14, andar: 'primeiro', tipo: 'doppia', x: 14, y: 214, w: 136, h: 114, porta: { lado: 'n', em: 104 }, banho: 'no', camas: [{ x: 12, y: 90 }, { x: 74, y: 90 }] },
  { numero: 15, andar: 'primeiro', tipo: 'doppia', x: 150, y: 214, w: 168, h: 114, porta: { lado: 'n', em: 12 }, banho: 'ne', camas: [{ x: 16, y: 90 }, { x: 104, y: 90 }] },
]

/** Preço por posto e por mês, em euro, como está na prévia em 08/12/2026. */
export const PRECOS: Record<TipoQuarto, { cheio: string; comBolsa: string; unidade: string }> = {
  singola: { cheio: '€595', comBolsa: '€525', unidade: 'por mês' },
  doppia: { cheio: '€435', comBolsa: '€383,83', unidade: 'por mês, por posto' },
}

/** Como cada tipo aparece na página: o nome italiano do site e a explicação em português. */
export const NOME_TIPO: Record<TipoQuarto, { nome: string; explica: string }> = {
  singola: { nome: 'Singola', explica: 'uma cama' },
  doppia: { nome: 'Doppia', explica: 'duas camas' },
}

/** Postos reservados no exemplo. O site calcula isso por posto e por período; aqui é dado inventado. */
export const RESERVADOS_NO_EXEMPLO: ReadonlySet<string> = new Set(['2B', '4A', '7A', '11A', '15B'])

/** Os quatro passos da reserva, na ordem do site. */
export const PASSOS: { titulo: string; linha: string }[] = [
  { titulo: 'Escolhe o posto', linha: 'Pela planta ou pela lista, com os livres à vista.' },
  { titulo: 'Paga no Stripe', linha: 'Cartão na página segura, com o valor na tela antes de pagar.' },
  { titulo: 'A equipe verifica', linha: 'Alguém da residência confere o pedido e escreve para o estudante.' },
  { titulo: 'Confirmado no e-mail', linha: 'Pedidos e recibos ficam na área do cliente.' },
]

/** O que o aviso embaixo do botão diz em cada passo, na mesma ordem de `PASSOS`. */
export const AVISOS: string[] = [
  'O botão é de exemplo e não envia pedido nenhum.',
  'No site, o pedido bloqueia o posto por 72 horas.',
  'A equipe confere o pedido antes de confirmar.',
  'A confirmação chega por e-mail, com o recibo.',
]

/**
 * Passo que acende quando a pessoa clica no botão. Depois do último, o exemplo volta ao começo.
 *
 * @param passo índice do passo ativo, de 0 a 3.
 * @returns o índice do passo seguinte.
 */
export function proximoPasso(passo: number): number {
  return (passo + 1) % PASSOS.length
}

/**
 * Texto do botão principal em cada passo.
 *
 * @param passo índice do passo ativo.
 * @returns "Pedir este posto" no começo, "Ver o próximo passo" no meio e "Recomeçar o exemplo" no fim.
 */
export function rotuloDoBotao(passo: number): string {
  if (passo === 0) return 'Pedir este posto'
  return passo < PASSOS.length - 1 ? 'Ver o próximo passo' : 'Recomeçar o exemplo'
}

/**
 * Estado que aparece ao lado de um posto. O reservado do exemplo não muda; o escolhido acompanha o pedido.
 *
 * @param posto posto a descrever, por exemplo `2A`.
 * @param escolhido posto que a pessoa escolheu.
 * @param passo índice do passo ativo.
 * @returns `reservado`, `livre`, `bloqueado por 72 h` ou `confirmado`.
 */
export function estadoDoPosto(posto: string, escolhido: string, passo: number): string {
  if (RESERVADOS_NO_EXEMPLO.has(posto)) return 'reservado'
  if (posto !== escolhido || passo === 0) return 'livre'
  return passo === PASSOS.length - 1 ? 'confirmado' : 'bloqueado por 72 h'
}

/**
 * Primeiro posto livre de um quarto, para o painel abrir com ele escolhido.
 *
 * @param quarto quarto da planta.
 * @returns o primeiro posto livre; sem nenhum livre, o primeiro posto.
 */
export function postoInicial(quarto: Quarto): string {
  const postos = postosDe(quarto)
  return postos.find((p) => !RESERVADOS_NO_EXEMPLO.has(p)) ?? postos[0]
}

/**
 * Lista os postos de cama de um quarto.
 *
 * @param quarto quarto da planta.
 * @returns `['2A', '2B']` para uma doppia e `['1A']` para uma singola.
 */
export function postosDe(quarto: Quarto): string[] {
  return (quarto.tipo === 'doppia' ? ['A', 'B'] : ['A']).map((letra) => `${quarto.numero}${letra}`)
}

/**
 * Conta quartos e postos de um tipo, para a linha ao lado do filtro.
 *
 * @param tipo `singola`, `doppia` ou `todos`.
 * @returns o total de quartos e o total de postos de cama.
 */
export function contar(tipo: TipoQuarto | 'todos'): { quartos: number; postos: number } {
  const lista = QUARTOS.filter((q) => tipo === 'todos' || q.tipo === tipo)
  return { quartos: lista.length, postos: lista.reduce((soma, q) => soma + postosDe(q).length, 0) }
}
