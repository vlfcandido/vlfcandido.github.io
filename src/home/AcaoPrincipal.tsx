// Botão principal da capa nova (02/12/2026): um só, e ele sabe de onde o visitante veio.
// A capa é pré-renderizada, então o servidor não vê referrer nem endereço: a primeira pintura sai com o texto de
// WhatsApp e a troca para o 99 acontece no cliente, depois da hidratação. Quem vem do 99 abre o link da proposta,
// nunca o WhatsApp (termos do 99 e regra do dono de 26/11).
import { useEffect, useState } from 'react'
import { acaoPrincipal, veioDo99, type Acao } from '../lib/origem'

/** Ação da primeira pintura: a mesma que o servidor escreve no HTML. */
const PADRAO: Acao = acaoPrincipal(false, '')

/**
 * Botão principal da capa, no topo, na abertura e no fim.
 *
 * @param props.variante `cheio` é o botão grande da abertura e do fim; `linha` é o do cabeçalho.
 */
export function AcaoPrincipal({ variante = 'cheio' }: { variante?: 'cheio' | 'linha' }) {
  const [acao, setAcao] = useState<Acao>(PADRAO)
  useEffect(() => {
    if (veioDo99(document.referrer, location.href)) setAcao(acaoPrincipal(true, document.referrer))
  }, [])
  const classe = variante === 'cheio' ? 'cta toque acao-principal' : 'acao-linha toque'
  return (
    <a className={classe} href={acao.href} target="_blank" rel="noopener">
      {acao.texto}
    </a>
  )
}
