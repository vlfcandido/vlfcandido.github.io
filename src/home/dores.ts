// As quatro dores da abertura e o trabalho que prova cada uma (02/12/2026).
// A fonte do endereço é `CATEGORIAS`, em `src/trabalhos/categorias.ts`: o nome do trabalho é procurado lá e o
// `href` vem de lá, sem repetir endereço. Se um trabalho mudar de página, a dor acompanha sozinha.
import { CATEGORIAS, type Trabalho } from '../trabalhos/categorias'

/** Uma dor da abertura: a frase do cliente e o exemplo que a resolve. */
export interface Dor {
  /** A dor na língua de quem compra, curta e no presente. */
  frase: string
  /** O nome do trabalho ou da categoria que resolve a dor. */
  trabalho: string
  /** Endereço que o cartão abre, tirado de `CATEGORIAS`. */
  href: string
  /** `true` quando o trabalho foi feito para um cliente de verdade, e não é exemplo com dados inventados. */
  cliente: boolean
}

/** O texto de cada dor, na ordem do giro, sem o endereço: ele é procurado em `CATEGORIAS`. */
const TEXTO_DAS_DORES: readonly Pick<Dor, 'frase' | 'trabalho'>[] = [
  { frase: 'Respondo WhatsApp o dia todo e perco pedido.', trabalho: 'Pelo Solto' },
  { frase: 'O estoque do site não bate com o da loja.', trabalho: 'Limey Atacado' },
  { frase: 'Meu controle mora numa planilha.', trabalho: 'Sistema e painel' },
  { frase: 'Meu site não traz contato.', trabalho: 'Grupo Rocha Fernandes' },
]

/**
 * Procura o trabalho pelo nome, primeiro nas categorias, depois nos trabalhos de cada uma.
 *
 * @param nome nome do trabalho ou da categoria, como está em `CATEGORIAS`.
 * @returns endereço e origem do trabalho, ou `null` quando o nome não existe lá.
 */
function alvoDe(nome: string): { href: string; cliente: boolean; trabalho?: Trabalho } | null {
  for (const categoria of CATEGORIAS) {
    if (categoria.nome === nome) return { href: categoria.href, cliente: false }
    const trabalho = categoria.trabalhos.find((t) => t.nome === nome)
    if (trabalho) return { href: trabalho.href, cliente: trabalho.origem === 'cliente', trabalho }
  }
  return null
}

/**
 * As dores da abertura, cada uma com o endereço do exemplo que a resolve.
 *
 * Dor sem trabalho em `CATEGORIAS` sai da lista em vez de virar link morto, e o teste de `Abertura` reprova a lista
 * incompleta.
 */
export const DORES: readonly Dor[] = TEXTO_DAS_DORES.flatMap((d) => {
  const alvo = alvoDe(d.trabalho)
  return alvo ? [{ ...d, href: alvo.href, cliente: alvo.cliente }] : []
})
