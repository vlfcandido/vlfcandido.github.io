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
 * @returns os três trabalhos da faixa, na ordem de exibição. A abertura virou desenho (Bancada.tsx, 08/12/2026).
 */
export function telasDaLoja(): { faixa: readonly TrabalhoDaLoja[] } {
  const produtosALavenda = casoDe('limey-atacado')?.regua[0]?.valor ?? '1.033'
  return {
    faixa: [
      // 08/12/2026, dono: "viveras e style home não estão na tela inicial em trabalhos, podiam estar". Entram na
      // frente, com a Ana Penteado no fim; a faixa passa de três para seis (3 x 2 no PC).
      {
        id: 'viveras-life',
        nome: 'Viveras Life',
        ramo: 'Residência de estudantes, Itália',
        origem: 'cliente',
        imagem: 'trabalhos/img/viveras-life-site.jpg',
        alt: 'Site do Viveras Life, residência universitária em Dalmine, com o botão de pedir uma vaga',
        // 08/12/2026: abre o case com a planta interativa; a prévia fica no botão do rodapé do case.
        href: '#/projetos/viveras-life',
        externo: false,
        problema: 'Residência nova, ainda em obra, com 22 vagas para preencher antes de abrir.',
        feito: 'Site em italiano e inglês com a planta real. O aluno toca no quarto, vê o posto livre e pede a vaga.',
        resultado: 'Prévia no ar, com a reserva paga online. Abre em julho de 2027.',
        legenda: 'A planta dos quartos, em italiano e inglês.',
      },
      {
        id: 'stylehome',
        nome: 'Stylehome Impianti',
        ramo: 'Instalações e reforma, Itália',
        origem: 'cliente',
        imagem: 'trabalhos/img/stylehome-impianti.jpg',
        alt: 'Site da Stylehome Impianti, com a casa de energia solar e o botão de pedir orçamento',
        href: 'https://stylehome-previa.vlfcandido.workers.dev/',
        externo: true,
        problema: 'Muitos serviços de obra difíceis de explicar num lugar só.',
        feito: 'Site com energia solar, domótica e hidráulica sob um responsável só e o orçamento a um clique.',
        resultado: 'Prévia no ar, a caminho do domínio da empresa.',
        legenda: 'Instalações e reforma, com o orçamento a um clique.',
      },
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
      {
        id: 'ana-penteado',
        nome: 'Ana Penteado',
        ramo: 'Psicóloga',
        origem: 'cliente',
        imagem: 'trabalhos/img/ana-penteado.jpg',
        alt: 'Site da psicóloga Ana Penteado, com o agendamento no WhatsApp',
        href: 'https://anapenteado.com.br/',
        externo: true,
        problema: 'Quem procurava terapia não entendia como cada atendimento funciona.',
        feito: 'Site com cada atendimento explicado e o agendamento no WhatsApp a um toque.',
        resultado: 'No ar em anapenteado.com.br.',
        legenda: 'Psicoterapia explicada, com o agendamento a um toque.',
      },
    ],
  }
}
