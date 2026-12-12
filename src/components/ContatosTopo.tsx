// WhatsApp e LinkedIn no topo, ao lado do botão principal (11/12/2026, pedido do dono: "coloca nosso whatsapp e nosso
// linkedin no nosso portfolio, em cima perto do falar no 99"). Só ícone, no mesmo tamanho e cor do botão de tema,
// para não disputar com o botão principal. Os endereços vêm das fontes únicas: lib/whatsapp.ts e visuais.ts.
import { WHATSAPP } from '../lib/whatsapp'
import { LINKEDIN } from '../visuais'
import { IconeConversa } from './IconeConversa'

/** Glifo do LinkedIn, decorativo para leitor de tela: o nome do link vem do `aria-label`. */
function IconeLinkedin() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  )
}

/**
 * Dois acessos discretos do cabeçalho, WhatsApp e LinkedIn, cada um com 44 px de alvo e nome para leitor de tela.
 * Aparecem em todo tamanho de tela: no celular ocupam o lugar do botão principal, que lá fica escondido.
 */
export function ContatosTopo() {
  return (
    <>
      <a href={WHATSAPP} target="_blank" rel="noopener" className="cabecalho-contato toque" aria-label="WhatsApp (abre em nova aba)" title="WhatsApp">
        <IconeConversa tamanho={19} />
      </a>
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="cabecalho-contato toque" aria-label="LinkedIn (abre em nova aba)" title="LinkedIn">
        <IconeLinkedin />
      </a>
    </>
  )
}
