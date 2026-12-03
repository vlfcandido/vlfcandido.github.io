// Conteúdo da abertura e da faixa de trabalhos da capa nova (03/12/2026). Função em vez de constante para nada
// rodar ao importar. O número da Limey vem da régua do case: número de resultado não se digita duas vezes.
import { casoDe } from '../casos'

/** Uma tela de trabalho na capa: a imagem, a legenda, o destino e se abre fora do site. */
export interface TelaDaLoja {
  imagem: string
  alt: string
  href: string
  legenda: string
  externo: boolean
}

/** Um trabalho da faixa: a tela e os três tempos do case em miniatura. */
export interface TrabalhoDaLoja extends TelaDaLoja {
  id: string
  nome: string
  ramo: string
  origem: 'cliente'
  problema: string
  feito: string
  resultado: string
}

/**
 * Monta o que a abertura e a faixa mostram.
 *
 * @returns a tela da abertura e os três trabalhos da faixa, na ordem de exibição.
 */
export function telasDaLoja(): { capa: TelaDaLoja; faixa: readonly TrabalhoDaLoja[] } {
  const produtosALavenda = casoDe('limey-atacado')?.regua[0]?.valor ?? '1.033'
  return {
    capa: {
      // 03/12/2026, pedido do dono: "imob global pode ir pra primeira tela tá lindo o projeto". A abertura passa a
      // provar com o protótipo de imobiliária, que abre fora do site.
      imagem: 'trabalhos/img/capa/imob-global-celular.jpg',
      alt: 'IMOB GLOBAL: a tela de busca de imóvel da rede de imobiliárias, com a foto da casa e o corretor autorizado a atender',
      href: 'https://imob-global-prototipo.pages.dev/',
      legenda: 'Exemplo que você abre e testa. Quem busca vê o imóvel e fala só com o corretor autorizado a atender.',
      externo: true,
    },
    faixa: [
      {
        // 03/12/2026: o cartão do Match5 vira o case do Puzzle5, com a história que veio da conversa da cliente.
        id: 'puzzle5',
        nome: 'Puzzle5',
        ramo: 'Evento esportivo',
        origem: 'cliente',
        imagem: 'trabalhos/criativo/match5/poster.jpg',
        alt: 'Puzzle5: os aplicativos do atleta e do público e o painel do organizador',
        href: '#/projetos/puzzle5',
        externo: false,
        problema: 'Evento internacional onde as pessoas não se conhecem e não têm com quem falar.',
        feito: 'Protótipo na mesma noite, peça única por participante, painel da organizadora, telão e oito idiomas.',
        resultado: '282 pessoas e 71 pares no evento de Thessaloniki.',
        legenda: 'O app do atleta, o app do público e o painel de quem organiza.',
      },
      {
        id: 'limey',
        nome: 'Limey Atacado',
        ramo: 'Moda atacado',
        origem: 'cliente',
        imagem: 'trabalhos/img/capa/limey-atacado.jpg',
        alt: 'Limey Atacado: a vitrine com as peças que mais saem',
        href: 'https://limeyatacado.com/',
        externo: true,
        problema: 'A loja estava no ar e não vinha vendendo.',
        feito: 'Estoque ligado na empresa certa, catálogo puxado do outro site, tema próprio e frete no carrinho.',
        resultado: `${produtosALavenda} produtos à venda, contra 11 no começo.`,
        legenda: 'Loja de atacado no ar.',
      },
      {
        id: 'acervo',
        nome: 'Acervo',
        ramo: 'Livro de família',
        origem: 'cliente',
        imagem: 'trabalhos/img/capa/acervo-capitulo.jpg',
        alt: 'Acervo: o livro da família aberto no sistema',
        href: 'trabalhos/criativo/acervo-da-familia/',
        externo: false,
        problema: 'Conversas, fotos e documentos da família viviam espalhados, sem ordem e sem lugar.',
        feito: 'Capítulos do livro com a conversa transcrita, o áudio no lugar e o documento junto.',
        resultado: 'Tudo em um livro só, com a Didi no meio.',
        legenda: 'Tutorial de tela em 30 segundos.',
      },
    ],
  }
}
