import { useMemo, useState, type CSSProperties } from 'react'
import { ONDE_TRABALHEI, empresasDiretas, gruposClientes } from '../clientes'
import { filtrarProjetos, listarProjetos, separarGaleria, tiposProjeto, type ItemProjeto, type TipoProjeto } from '../projetos'
import { CapaProjeto } from './CapaProjeto'
import { DiagramaMare } from './DiagramaMare'
import { Logo, logoClara } from './Logo'
import { Print, SeloFicticio } from './Print'
import { comTransicao } from '../lib/transicao'
import { caminhoPublico } from '../lib/assets'
import { NOME_PECAS } from '../home/conteudo'
import type { Peca } from '../home/lib/universo'

type Filtro = TipoProjeto | 'todos'

interface CartaoProps {
  item: ItemProjeto
  aoAbrir: (slug: string) => void
}

/** Logo de uma empresa, entre as diretas e as dos grupos de clientes. */
const logoDe = (slug?: string) =>
  slug ? [...empresasDiretas, ...gruposClientes.flatMap((g) => g.clientes)].find((e) => e.slug === slug) : undefined

/**
 * Card da galeria. O botão está no título (leitor de tela ouve o nome) e se estende pelo card
 * inteiro com um pseudo-elemento, então o clique vale em qualquer ponto. Quando o projeto tem tela
 * (ou logo) e desenho, um botão pequeno alterna entre os dois sem abrir o painel.
 */
function Cartao({ item, aoAbrir }: CartaoProps) {
  const empresa = logoDe(item.empresa)
  const contratante = item.contratante && item.contratante !== item.empresa ? logoDe(item.contratante) : undefined
  // Frente: capa ilustrada, senão a tela, senão a logo. Verso: o diagrama; sem ele, a tela/logo atrás da capa.
  const temTelaOuLogo = Boolean(item.print || empresa)
  const temFrente = Boolean(item.capa) || temTelaOuLogo
  const verso: 'diagrama' | 'tela' | null = item.diagrama ? 'diagrama' : item.capa && temTelaOuLogo ? 'tela' : null
  const [noVerso, setNoVerso] = useState(!temFrente)
  const mostra = noVerso && verso ? verso : item.capa ? 'capa' : 'tela'
  const rotuloFrente = item.capa ? 'Ver a ilustração' : item.print ? 'Ver a tela' : 'Ver a logo'
  const rotuloVerso = verso === 'diagrama' ? 'Ver o desenho' : item.print ? 'Ver a tela' : 'Ver a logo'
  const moldura = 'moldura-logo overflow-hidden rounded-md border border-linha bg-folha shadow-[6px_6px_0_var(--linha)]'
  return (
    <article className="cartao-projeto group relative flex h-full flex-col">
      {/* 23/10/2026: trabalho para cliente entra sem print, sem logo, sem capa e sem desenho. Sem nada para mostrar,
          o quadro sai de cena; um quadro vazio lia como imagem que não carregou. */}
      {temFrente && (
        <div className="relative">
          {mostra === 'diagrama' && item.diagrama ? (
            <div className={`${moldura} flex aspect-[16/10] items-center px-2`}>
              <DiagramaMare id={item.diagrama} modo="largo" className="w-full" />
            </div>
          ) : mostra === 'capa' && item.capa ? (
            <div className={`${moldura} relative aspect-[16/10]`}>
              <CapaProjeto capa={item.capa} sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw" className="h-full" />
              {item.capa.ficticio && <SeloFicticio />}
            </div>
          ) : item.print ? (
            <Print print={item.print} />
          ) : (
            // 14/10/2026 (fix final): a logo também em 16/10 (antes 16/7 sem capa), para toda imagem de cartão ter a mesma
            // proporção e os títulos de uma linha da grade alinharem.
            // 15/10/2026 (revisor, rodada 2: "logo pequeno num quadro vazio parece capa que não carregou"): a logo cresce
            // para ~55% do quadro. Antes: className "max-h-11 max-w-[170px]".
            <div className={`${moldura} flex aspect-[16/10] items-center justify-center px-8`}>
              {empresa && <Logo cliente={empresa} className="logo-cartao h-16 max-w-[55%] sm:h-20" />}
            </div>
          )}
          {verso && (
            <button
              type="button"
              aria-pressed={noVerso}
              onClick={() => setNoVerso((v) => !v)}
              className="absolute right-2 bottom-2 z-10 rounded-full border border-linha bg-folha/95 px-3 py-1.5 text-[0.85rem] leading-none font-semibold text-tinta hover:border-tinta hover:text-tinta"
            >
              {noVerso ? rotuloFrente : rotuloVerso}
            </button>
          )}
        </div>
      )}
      {/* 15/10/2026: caso de cliente atendido por uma empresa onde ele trabalhava (fonte única ONDE_TRABALHEI). */}
      {contratante && (
        <p className="mt-5 text-[0.85rem] font-semibold tracking-[0.02em] text-grafite">Cliente da {contratante.nome}</p>
      )}
      <h3 className={`${contratante ? 'mt-1' : 'mt-5'} text-[1.3rem] leading-[1.25] font-semibold tracking-[0.004em]`}>
        <button
          type="button"
          id={`card-${item.slug}`}
          onClick={() => aoAbrir(item.slug)}
          className="text-left group-hover:text-tinta after:absolute after:inset-0 after:rounded-md after:content-[''] focus-visible:outline-none"
        >
          {item.nome}
        </button>
      </h3>
      <p className="prosa mt-1.5 text-[1.06rem] leading-[1.55] text-grafite">{item.resultado}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4" aria-label="Tecnologias">
        {item.etiquetas.map((t) => (
          <li key={t} className="rounded-full bg-tinta/[0.06] px-2.5 py-1 text-[0.82rem] leading-none font-medium text-grafite">
            {t}
          </li>
        ))}
      </ul>
    </article>
  )
}

/**
 * Faixa "Onde trabalhei" de #/projetos (15/10/2026): as mesmas empresas e a mesma ordem do bloco "Onde já trabalhei"
 * da home, lidas da fonte única `ONDE_TRABALHEI`. Antes a página só mostrava as logos dos casos (clientes como a
 * Prefeitura de Franca) e a home mostrava outras empresas.
 */
function OndeTrabalhei() {
  const base = import.meta.env.BASE_URL
  const empresas = ONDE_TRABALHEI.map((slug) => empresasDiretas.find((e) => e.slug === slug)).filter((e) => e !== undefined)
  return (
    <div className="mt-8 border-y border-linha py-5">
      <p className="text-[0.85rem] font-semibold tracking-[0.02em] text-grafite">Onde trabalhei</p>
      <ul className="mt-3 grid grid-cols-3 items-center gap-x-6 gap-y-4 sm:grid-cols-5">
        {empresas.map((e) => (
          <li key={e.slug} className="empresa flex min-h-10 flex-col justify-center">
            {e.logo ? (
              <img className="logo-empresa max-w-[min(100%,128px)]" data-slug={e.slug} data-clara={logoClara(e.slug)} src={caminhoPublico(base, e.logo)} alt={e.via ? `${e.nome}, pela ${e.via}` : e.nome} height={32} loading="lazy" decoding="async" />
            ) : (
              <span className="text-sm font-semibold">{e.nome}</span>
            )}
            {e.via && <span className="mt-1 text-[0.75rem] leading-tight text-grafite">pela {e.via}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Quantos cartões cada seção da galeria mostra no celular antes do botão "Ver mais" (15/12/2026). */
const LIMITE_CELULAR = 4

/**
 * Botão "Ver mais" da galeria no celular (15/12/2026, dono: "o site no celular tá muuuuito comprido"): cada
 * seção mostra até LIMITE_CELULAR cartões e o resto fica escondido por CSS até o toque. No computador o botão
 * não aparece e todos os cartões estão à vista, como antes.
 */
function Mais({ id, total, aberto, aoAlternar }: { id: string; total: number; aberto: boolean; aoAlternar: () => void }) {
  const resto = total - LIMITE_CELULAR
  if (resto <= 0) return null
  return (
    <button
      type="button"
      className="galeria-mais toque"
      aria-expanded={aberto}
      aria-controls={id}
      aria-label={aberto ? 'Ver menos' : `Ver mais ${resto} ${resto === 1 ? 'cartão' : 'cartões'}`}
      onClick={aoAlternar}
    >
      {aberto ? 'Ver menos' : `Ver mais ${resto}`}
    </button>
  )
}

/** Grade de cards; cada card tem nome de transição para a grade se reorganizar animada no filtro. */
function Grade({ itens, aoAbrir, id }: { itens: ItemProjeto[]; aoAbrir: (slug: string) => void; id: string }) {
  const [verTudo, setVerTudo] = useState(false)
  const limitada = itens.length > LIMITE_CELULAR
  return (
    <>
      <ul
        id={id}
        className="galeria-grade grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        {...(limitada ? { 'data-ver-tudo': verTudo } : {})}
      >
        {itens.map((p) => (
          <li key={p.slug} style={{ viewTransitionName: `projeto-${p.slug}` } as CSSProperties}>
            <Cartao item={p} aoAbrir={aoAbrir} />
          </li>
        ))}
      </ul>
      <Mais id={id} total={itens.length} aberto={verTudo} aoAlternar={() => setVerTudo((v) => !v)} />
    </>
  )
}

/**
 * Cartão de uma peça navegável de /trabalhos/ (14/10/2026): abre a peça na mesma aba, porque ela tem o
 * próprio cabeçalho com volta.
 */
function CartaoPeca({ peca }: { peca: Peca }) {
  const base = import.meta.env.BASE_URL
  return (
    <article className="cartao-projeto group relative flex h-full flex-col">
      <div className="moldura-logo relative aspect-[16/10] overflow-hidden rounded-md border border-linha bg-folha shadow-[6px_6px_0_var(--linha)]">
        <img src={caminhoPublico(base, peca.imagem)} width={1000} height={625} alt={peca.alt} loading="lazy" decoding="async" className="block h-full w-full object-cover object-top" />
        <SeloFicticio />
      </div>
      <h3 className="mt-5 text-[1.3rem] leading-[1.25] font-semibold tracking-[0.004em]">
        {/* 18/10/2026: o cartão diz o que acontece ao clicar, com a mesma ação da vitrine e da página /trabalhos/. */}
        <a href={caminhoPublico(base, peca.href)} aria-label={`${peca.nome}: abrir e testar`} className="text-left group-hover:text-tinta after:absolute after:inset-0 after:rounded-md after:content-[''] focus-visible:outline-none">
          {peca.nome}
        </a>
      </h3>
      {/* Task 10: antes as duas peças repetiam 'Exemplo navegável: dá para clicar e testar.' */}
      <p className="prosa mt-1.5 text-[1.06rem] leading-[1.55] text-grafite">{peca.resumo}</p>
      <span className="peca-cta mt-4" aria-hidden="true">
        Abrir e testar
        <span className="seta">→</span>
      </span>
    </article>
  )
}

/**
 * Galeria da página de projetos: chips de filtro por tipo e quatro seções no mesmo padrão de card:
 * "Em empresas", "Para clientes", "Projetos próprios" e, no fim, "Outros projetos em empresas" (só participação).
 * O clique abre o case do projeto (quem chama cuida do hash).
 */
export function GaleriaProjetos({
  aoAbrir,
  filtroInicial,
  pecas = [],
}: {
  aoAbrir: (slug: string) => void
  filtroInicial?: TipoProjeto
  /** Peças navegáveis, no topo e só em "Todos" (não têm tipo). Entram na contagem de "Todos". */
  pecas?: readonly Peca[]
}) {
  const todos = useMemo(listarProjetos, [])
  const [filtro, setFiltro] = useState<Filtro>(filtroInicial ?? 'todos')
  // 15/12/2026: no celular a lista de sites para testar também começa com LIMITE_CELULAR cartões.
  const [verPecas, setVerPecas] = useState(false)
  const lista = filtrarProjetos(todos, filtro)
  const { emEmpresas, clientes, proprios, outros } = separarGaleria(lista)
  const pecasVisiveis = filtro === 'todos' ? pecas : []
  const doisNaFrente = pecasVisiveis.length >= 6 && (pecasVisiveis.length - 2) % 4 === 0
  const chips: { valor: Filtro; rotulo: string; total: number }[] = [
    // 18/10/2026 (revisor, rodada 1): o chip conta só os casos; as peças têm a seção própria e não entram no filtro
    // de tipo. Antes "Todos 25" somava 17 casos + 8 peças, o que fazia as peças parecerem projetos de cliente.
    { valor: 'todos', rotulo: 'Todos', total: todos.length },
    ...(Object.keys(tiposProjeto) as TipoProjeto[]).map((t) => ({
      valor: t,
      rotulo: tiposProjeto[t],
      total: filtrarProjetos(todos, t).length,
    })),
  ]

  return (
    <>
      <div
        role="group"
        aria-label="Filtrar por tipo de projeto"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {chips.map((c) => {
          const marcado = filtro === c.valor
          return (
            <button
              key={c.valor}
              type="button"
              aria-pressed={marcado}
              onClick={() => c.valor !== filtro && comTransicao(() => setFiltro(c.valor))}
              className={`chip inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[0.95rem] font-medium whitespace-nowrap ${
                marcado ? 'border-tinta bg-tinta text-nevoa' : 'border-linha bg-folha text-tinta hover:border-tinta hover:text-tinta'
              }`}
            >
              {/* 14/10/2026 (fix final): saiu o ponto coral do chip ativo; o destaque do site é um só (marca-texto). */}
              <span>
                {c.rotulo} <span className={marcado ? 'opacity-80' : 'text-grafite'}>{c.total}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        {lista.length} projetos
        {pecasVisiveis.length > 0 ? ` e ${pecasVisiveis.length} sites para testar` : ''}
      </p>

      {pecasVisiveis.length > 0 && (
        <section aria-labelledby="pecas-titulo" className="galeria-secao mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h2 id="pecas-titulo" className="text-[1.9rem] leading-[1.15] font-bold tracking-[0.004em] sm:text-[2.3rem]">
              {NOME_PECAS}
            </h2>
            {/* 18/10/2026: a seção diz em uma linha que estas peças não são casos de cliente, para não confundir com a
                galeria de projetos logo abaixo. */}
            <p className="prosa max-w-[46ch] text-[1.08rem] text-grafite">Sites de exemplo, com dados inventados. Abra e mexa. Não são casos de cliente.</p>
          </div>
          {/* 15/10/2026 (revisor, rodada 2): com 2 peças, 2 colunas (antes sempre 3, e a 3ª ficava vazia). */}
          {/* 26/11/2026: com dez peças, três colunas deixavam uma sozinha na última fileira. Quando a conta fecha
              (duas na frente e fileiras de quatro), as duas primeiras ocupam meia largura e o resto um quarto. */}
          <ul
            id="grade-pecas"
            className={`galeria-grade mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 ${doisNaFrente ? 'lg:grid-cols-12' : pecasVisiveis.length >= 3 ? 'lg:grid-cols-3' : ''}`}
            {...(pecasVisiveis.length > LIMITE_CELULAR ? { 'data-ver-tudo': verPecas } : {})}
          >
            {pecasVisiveis.map((p, i) => (
              <li key={p.slug} className={doisNaFrente ? (i < 2 ? 'lg:col-span-6' : 'lg:col-span-3') : undefined}>
                <CartaoPeca peca={p} />
              </li>
            ))}
          </ul>
          <Mais id="grade-pecas" total={pecasVisiveis.length} aberto={verPecas} aoAlternar={() => setVerPecas((v) => !v)} />
        </section>
      )}

      {/* Ordem trocada em 08/10/2026 (M11): "Em empresas" sobe e ganha o lugar de primeira seção; os próprios
          descem com título visível; Ecovita e Minu (só participação) ficam no fim, sem destaque. */}
      {emEmpresas.length > 0 && (
        <section aria-labelledby="empresas-titulo" className={`galeria-secao ${pecasVisiveis.length > 0 ? 'mt-24 border-t border-linha pt-14' : 'mt-12'}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h2 id="empresas-titulo" className="text-[1.9rem] leading-[1.15] font-bold tracking-[0.004em] sm:text-[2.3rem]">
              {/* 14/10/2026 (fix final): antes "Em empresas"; a home tem "Onde já trabalhei" (empregos), aqui são casos. */}
              Casos em empresas
            </h2>
            <p className="prosa max-w-[44ch] text-[1.08rem] text-grafite">Projetos que fiz ou liderei como contratado. O desenho mostra como as peças conversam.</p>
          </div>
          <OndeTrabalhei />
          <div className="mt-10">
            <Grade id="grade-empresas" itens={emEmpresas} aoAbrir={aoAbrir} />
          </div>
        </section>
      )}

      {/* 23/10/2026: "Para clientes" entre as empresas e os próprios: trabalho feito para cliente, por fora de
          empresa, com o mesmo card das outras seções. */}
      {clientes.length > 0 && (
        <section aria-labelledby="clientes-titulo" className={`galeria-secao ${emEmpresas.length > 0 ? 'mt-24 border-t border-linha pt-14' : 'mt-12'}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h2 id="clientes-titulo" className="text-[1.9rem] leading-[1.15] font-bold tracking-[0.004em] sm:text-[2.3rem]">
              Para clientes
            </h2>
            <p className="prosa max-w-[44ch] text-[1.08rem] text-grafite">
              Trabalhos entregues direto para quem é dono do negócio, fora de uma empresa.
            </p>
          </div>
          <div className="mt-10">
            <Grade id="grade-clientes" itens={clientes} aoAbrir={aoAbrir} />
          </div>
        </section>
      )}

      {proprios.length > 0 && (
        <section aria-labelledby="proprios-titulo" className={`galeria-secao ${emEmpresas.length > 0 || clientes.length > 0 ? 'mt-24 border-t border-linha pt-14' : 'mt-12'}`}>
          <h2 id="proprios-titulo" className="text-[1.9rem] leading-[1.15] font-bold tracking-[0.004em] sm:text-[2.3rem]">
            Projetos próprios
          </h2>
          <div className="mt-10">
            <Grade id="grade-proprios" itens={proprios} aoAbrir={aoAbrir} />
          </div>
        </section>
      )}

      {outros.length > 0 && (
        <section aria-labelledby="outros-titulo" className="galeria-secao mt-20 border-t border-linha pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h2 id="outros-titulo" className="text-[1.35rem] leading-[1.2] font-semibold sm:text-[1.5rem]">
              Outros projetos em empresas
            </h2>
            <p className="prosa max-w-[44ch] text-[1rem] text-grafite">Projetos de que participei, sem liderar.</p>
          </div>
          <div className="mt-8">
            <Grade id="grade-outros" itens={outros} aoAbrir={aoAbrir} />
          </div>
        </section>
      )}
    </>
  )
}
