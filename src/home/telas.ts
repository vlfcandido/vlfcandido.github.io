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
      imagem: 'trabalhos/img/capa/pelo-solto-celular.jpg',
      alt: 'Pelo Solto: a conversa no WhatsApp com o agendamento do Tofu confirmado',
      href: 'trabalhos/pet-shop-whatsapp-ia-exemplo/',
      legenda: 'Exemplo que você abre e testa. O WhatsApp responde sozinho e passa para a equipe quando o assunto é de gente.',
      externo: false,
    },
    faixa: [
      {
        id: 'match5',
        nome: 'Match5',
        ramo: 'Evento esportivo',
        origem: 'cliente',
        imagem: 'trabalhos/criativo/match5/poster.jpg',
        alt: 'Match5: os aplicativos do atleta e do público e o painel do organizador',
        href: 'trabalhos/criativo/match5/',
        externo: false,
        problema: 'O app do atleta, o do público e o painel de quem organiza não cabiam em um anúncio.',
        feito: 'Roteiro, telas próprias e narração em 30 segundos, com legenda em português.',
        resultado: 'O evento se explica sozinho antes da primeira inscrição.',
        legenda: 'Vídeo de apresentação da plataforma.',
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
        imagem: 'trabalhos/criativo/acervo-da-familia/poster.jpg',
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
