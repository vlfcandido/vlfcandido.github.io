// Origem do visitante e ação principal da capa (02/12/2026).
// Quase todo visitante do site é cliente do 99Freelas que abre o link da proposta: 118 de 345 sessões no Clarity.
// Para esse cliente o botão da capa volta para a proposta, e não abre o WhatsApp, que os termos do 99 proíbem antes
// do pagamento. Para os outros, o botão abre o WhatsApp. Só funções puras: nada roda ao importar.
import { WHATSAPP } from './whatsapp'

/** Texto e destino do botão principal, já decididos. */
export interface Acao {
  texto: string
  href: string
  externo: boolean
}

/** Domínio do 99Freelas, sem `www.` e comparado ao host inteiro, nunca por trecho solto. */
const HOST_99 = '99freelas.com.br'

/**
 * Caixa de mensagens do 99Freelas, onde o cliente encontra a conversa da proposta. É o destino quando o endereço da
 * proposta não chegou no referrer, o que é o normal: o navegador manda só `https://www.99freelas.com.br/`.
 * 15/12/2026: antes o botão levava à página inicial do 99.
 */
const MENSAGENS_99 = `https://www.${HOST_99}/messages/inbox`

/**
 * Lê o host de um endereço sem quebrar quando ele é vazio ou inválido.
 *
 * @param endereco URL completa ou vazia, como vem em `document.referrer`.
 * @returns o host em minúsculas, ou `null` quando não é um endereço válido.
 */
function hostDe(endereco: string): string | null {
  if (!endereco) return null
  try {
    return new URL(endereco).hostname.toLowerCase()
  } catch {
    return null
  }
}

/**
 * Diz se o host é o do 99Freelas ou de um subdomínio dele.
 *
 * O teste do fim do domínio existe para `www.99freelas.com.br` passar e `99freelas.com.br.golpe.io` não.
 *
 * @param host host já em minúsculas, ou `null`.
 * @returns `true` quando é o 99Freelas.
 */
function ehHostDo99(host: string | null): boolean {
  return host === HOST_99 || (host?.endsWith(`.${HOST_99}`) ?? false)
}

/**
 * Procura o marcador `de=99` na busca do endereço, inclusive quando ele vem depois do `#`.
 *
 * O site usa rota por hash (`#/projetos?de=99`), e nesse caso o parâmetro mora dentro do hash. O 99 abre o link com
 * `noopener`, então o referrer pode chegar vazio e o `?de=99` precisa bastar.
 *
 * @param url endereço completo do visitante.
 * @returns `true` quando o marcador está presente.
 */
function temMarcadorDe99(url: string): boolean {
  try {
    const u = new URL(url)
    if (u.searchParams.get('de') === '99') return true
    const i = u.hash.indexOf('?')
    return i >= 0 && new URLSearchParams(u.hash.slice(i + 1)).get('de') === '99'
  } catch {
    return false
  }
}

/**
 * Diz se a visita chegou do 99Freelas.
 *
 * @param referrer valor de `document.referrer` (pode ser vazio).
 * @param url endereço da página aberta, com a busca e o hash.
 * @returns `true` quando o referrer é do 99Freelas ou o endereço traz `de=99`.
 */
export function veioDo99(referrer: string, url: string): boolean {
  return ehHostDo99(hostDe(referrer)) || temMarcadorDe99(url)
}

/**
 * Diz se o referrer traz uma página do 99Freelas, e não só o domínio.
 *
 * @param referrer valor de `document.referrer`.
 * @returns `true` quando dá para voltar à página de onde a pessoa saiu.
 */
function temEnderecoDaProposta(referrer: string): boolean {
  return ehHostDo99(hostDe(referrer)) && new URL(referrer).pathname !== '/'
}

/**
 * Decide o texto e o destino do botão principal da capa.
 *
 * Para quem vem do 99, o botão volta à proposta de onde a pessoa saiu, quando o referrer traz o endereço dela; sem
 * esse endereço, abre as mensagens do 99.
 *
 * @param veio99 resultado de `veioDo99`.
 * @param referrer valor de `document.referrer`, usado como destino quando é do 99Freelas.
 * @returns o texto, o endereço e se ele abre fora do site.
 */
export function acaoPrincipal(veio99: boolean, referrer: string): Acao {
  if (!veio99) return { texto: 'Me conta o que está travando', href: WHATSAPP, externo: true }
  return {
    texto: 'Responder no chat do 99',
    href: temEnderecoDaProposta(referrer) ? referrer : MENSAGENS_99,
    externo: true,
  }
}
