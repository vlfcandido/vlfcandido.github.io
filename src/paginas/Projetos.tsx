import { useMemo } from 'react'
import { PaginaCase } from '../components/case/PaginaCase'
import { HASH_PROJETOS, projetoDoHash } from '../lib/rota'
import { listarProjetos, separarGaleria } from '../projetos'

/**
 * O case de um projeto (`#/projetos/<slug>`), em tela cheia e com link compartilhável.
 * 28/12/2026: a galeria que abria em `#/projetos` saiu, por decisão do dono; o App leva esse endereço para /trabalhos/.
 */
export function PaginaProjetos({ hash }: { hash: string }) {
  const itens = useMemo(listarProjetos, [])
  // Ordem do "anterior" e do "próximo" do case.
  const ordem = useMemo(() => {
    const s = separarGaleria(itens)
    return [...s.emEmpresas, ...s.clientes, ...s.proprios, ...s.outros]
  }, [itens])
  const slug = projetoDoHash(hash)
  const aberto = slug ? (itens.find((i) => i.slug === slug) ?? null) : null

  /** Sai do case para /trabalhos/ (o App faz a troca de página). */
  function voltar() {
    window.location.hash = HASH_PROJETOS
  }

  if (aberto) return <PaginaCase key={aberto.slug} item={aberto} itens={ordem} aoVoltar={voltar} />
  // Endereço de projeto que não existe: um caminho de saída em vez de tela vazia.
  return slug ? <p className="py-20"><a className="sublinha" href="/trabalhos/">Este projeto mudou de lugar. Ver todos os trabalhos</a></p> : null
}
