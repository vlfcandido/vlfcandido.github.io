// Cabeçalho do site novo (14/10/2026). Antes: régua de profundidade da Maré (níveis com cotas, fileira de chips
// no celular e régua lateral fixa em tela larga), apagada junto com src/lib/niveis.ts (ver git log).
import { useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { perfil } from '../conteudo'
import { NOME_TRABALHOS } from '../home/conteudo'
import { caminhoPublico } from '../lib/assets'
import { irParaSecao } from '../lib/destino'
import { HASH_PROJETOS, type Rota } from '../lib/rota'
import { SITE } from '../lib/site'
import { BotaoTema } from './BotaoTema'
import { AcaoPrincipal } from '../home/AcaoPrincipal'
import { ContatosTopo } from './ContatosTopo'

/**
 * Âncoras da home, na ordem de leitura. 18/10/2026: "IA e agentes" entrou logo depois de Projetos, porque é a
 * especialidade que a home passou a abrir. "Destaques" saiu em 18/10, porque era um terceiro nome para os casos
 * de trabalho; a seção passou a se chamar "Projetos", e o item "Projetos" leva à página completa.
 * 26/11/2026: exportada, para o teste conferir que o menu de /trabalhos/ (HTML estático) tem os mesmos itens.
 */
export const SECOES = [
  { id: 'categorias', rotulo: 'Categorias' },
  { id: 'quem', rotulo: 'Quem sou' },
] as const

/**
 * Diz qual seção da home está na faixa do meio da tela, para o item do menu ganhar o traço de marca-texto.
 * Fora da home, não observa nada.
 *
 * @param ativo `true` na home.
 * @returns o id da seção à vista (só as do menu) ou `null`.
 */
function useSecaoAVista(ativo: boolean): string | null {
  const [secao, setSecao] = useState<string | null>(null)
  useEffect(() => {
    setSecao(null)
    if (!ativo || !('IntersectionObserver' in window)) return
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setSecao(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    // As seções fora do menu entram na conta só para apagar o traço quando a pessoa sobe de volta.
    // 26/11/2026: o mural e os depoimentos entram na conta, senão "Criativo" e "Quem sou" ficavam acesos sobre eles.
    for (const id of ['inicio', 'categorias', 'depoimentos', ...SECOES.map((s) => s.id)]) {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    }
    return () => obs.disconnect()
  }, [ativo])
  return SECOES.some((s) => s.id === secao) ? secao : null
}

/**
 * Marcador único de marca-texto que desliza entre os itens do menu (21/10/2026, pedido dele: "dar vida pro menu"):
 * vai até o item sob o mouse e volta para o item da seção à vista. Escreve a posição e a largura em variáveis CSS da
 * lista (`--ind-x`, `--ind-y`, `--ind-w`) e o estado em `data-indicador` ("atual", "passando" ou ausente); o desenho e a mola
 * ficam em casca.css. No celular (menu em coluna) o CSS ignora o marcador e usa o traço de cada item.
 *
 * @param lista ref da `<ul>` do menu.
 * @param atual id do item da página ou seção atual (`data-id` do link), ou `null`.
 * @param passando id do item sob o mouse, ou `null`.
 */
function useMarcador(lista: RefObject<HTMLUListElement | null>, atual: string | null, passando: string | null) {
  const [largura, setLargura] = useState(0)
  useEffect(() => {
    const aoMudar = () => setLargura(window.innerWidth)
    window.addEventListener('resize', aoMudar)
    return () => window.removeEventListener('resize', aoMudar)
  }, [])
  useLayoutEffect(() => {
    const ul = lista.current
    if (!ul) return
    const alvo = passando ?? atual
    const link = alvo ? ul.querySelector<HTMLElement>(`a[data-id="${alvo}"]`) : null
    if (!link) {
      delete ul.dataset.indicador
      return
    }
    // Medido contra a própria lista: o `li` com animação de entrada vira o offsetParent e o offsetLeft dava 0.
    const caixa = link.getBoundingClientRect()
    const base = ul.getBoundingClientRect()
    ul.style.setProperty('--ind-x', `${caixa.left - base.left + 8}px`)
    ul.style.setProperty('--ind-w', `${caixa.width - 16}px`)
    ul.style.setProperty('--ind-y', `${caixa.bottom - base.top - 11}px`)
    ul.dataset.indicador = passando && passando !== atual ? 'passando' : 'atual'
  }, [lista, atual, passando, largura])
}

/**
 * Clique numa âncora que já está no endereço não dispara `hashchange`, e o item parecia quebrado (Task 10): a
 * rolagem é feita aqui mesmo, sem mexer no histórico.
 *
 * @param e evento do clique.
 * @param id seção de destino.
 */
function mesmaAncora(e: MouseEvent<HTMLAnchorElement>, id: string) {
  if (window.location.hash !== `#${id}` || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  irParaSecao(id, !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}

/**
 * Cabeçalho: o nome em Fraunces com o endereço do site, "Trabalhos", "Projetos", as âncoras da home,
 * o tema, o WhatsApp e o LinkedIn em ícone e o botão principal. Acompanha a rolagem em qualquer tela (sticky, ver
 * casca.css): 15/12/2026, dono: "os menus não aparecem, tem que ficar ativos com a rolagem também, tá precisando
 * subir até em cima". No celular a navegação fica num menu recolhível, aberto no próprio fluxo do cabeçalho
 * (empurra o conteúdo, nunca cobre); a partir do tablet ela fica sempre à vista.
 * Fix final (14/10/2026, revisor: "topo do celular pesado, menu em 2 linhas"): antes, no celular, o menu ocupava
 * duas linhas fixas sob a marca (≈ 153 px de cabeçalho); agora é uma linha de 56 px com o botão "Menu".
 *
 * @param props.rota página atual: na de projetos, as âncoras levam de volta à home.
 */
export function Cabecalho({ rota }: { rota: Rota }) {
  const secao = useSecaoAVista(rota === 'inicio')
  const [aberto, setAberto] = useState(false)
  const idNav = useId()
  // Troca de página fecha o menu; Esc também, devolvendo o foco ao botão.
  useEffect(() => setAberto(false), [rota])
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAberto(false)
      document.querySelector<HTMLButtonElement>('.cabecalho-menu')?.focus()
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto])
  const fechar = () => setAberto(false)
  const lista = useRef<HTMLUListElement>(null)
  const [passando, setPassando] = useState<string | null>(null)
  useMarcador(lista, rota === 'projetos' ? 'projetos' : secao, passando)
  return (
    <header className="cabecalho">
      <div className="cabecalho-grade mx-auto max-w-7xl px-4 sm:px-8">
        <a href="#/" className="cabecalho-marca toque">
          <span className="cabecalho-nome">{perfil.nome}</span>
          <span className="cabecalho-site">{SITE}</span>
        </a>
        <button
          type="button"
          className="cabecalho-menu toque"
          aria-expanded={aberto}
          aria-controls={idNav}
          onClick={() => setAberto((a) => !a)}
        >
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <path d={aberto ? 'M5 5l10 10M15 5L5 15' : 'M3 6h14M3 10h14M3 14h14'} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {/* 11/12/2026: em tela estreita o rótulo vira só para leitor de tela, para caber WhatsApp e LinkedIn. */}
          <span className="cabecalho-menu-texto">Menu</span>
        </button>
        <nav id={idNav} aria-label="Seções" className="cabecalho-nav" data-aberto={aberto}>
          <ul ref={lista} onMouseLeave={() => setPassando(null)}>
            {/* /trabalhos/ (HTML estático em public/trabalhos/), na mesma aba: as páginas de lá têm volta própria.
                02/12/2026: o item passou a se chamar "Trabalhos", porque a página virou portas por categoria, com
                trabalho de cliente e exemplo. Antes: "Experimente ao vivo" (NOME_PECAS), desde 18/10/2026. */}
            <li>
              <a href={caminhoPublico(import.meta.env.BASE_URL, 'trabalhos/')} data-id="exemplos" onMouseEnter={() => setPassando('exemplos')} onClick={fechar}>
                {NOME_TRABALHOS}
              </a>
            </li>
            {/* Casos de trabalho real: o nome "Projetos" é o mesmo da seção da home e do título de #/projetos. */}
            <li>
              <a href={HASH_PROJETOS} data-id="projetos" onMouseEnter={() => setPassando('projetos')} aria-current={rota === 'projetos' ? 'page' : undefined} onClick={fechar}>
                Projetos
              </a>
            </li>
            {SECOES.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} data-id={s.id} onMouseEnter={() => setPassando(s.id)} aria-current={secao === s.id ? 'location' : undefined} onClick={(e) => {
                    // 15/10/2026 (medir_site, check 13): o menu aberto empurra a página; a rolagem da mesma âncora
                    // era medida com ele aberto e o título parava ~200 px acima da tela. Fecha de forma síncrona antes.
                    flushSync(fechar)
                    mesmaAncora(e, s.id)
                  }}>
                  {s.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <BotaoTema />
        {/* 02/12/2026 (capa nova): o botão do topo é o mesmo da abertura, e ele sabe se o visitante veio do 99.
            11/12/2026: WhatsApp e LinkedIn entraram ao lado dele, só com o ícone (ContatosTopo). */}
        <div className="cabecalho-acoes">
          <ContatosTopo />
          <AcaoPrincipal variante="linha" />
        </div>
      </div>
    </header>
  )
}
