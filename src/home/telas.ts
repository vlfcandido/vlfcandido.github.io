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
  /** Como a tela aparece: num navegador (padrão), só a imagem, ou a imagem com o botão de play do vídeo. */
  quadro?: 'navegador' | 'imagem' | 'video'
}

/** Um trabalho da faixa: a tela e os três tempos do case em miniatura. */
export interface TrabalhoDaLoja extends TelaDaLoja {
  id: string
  nome: string
  ramo: string
  origem: 'cliente' | 'exemplo'
  problema: string
  feito: string
  resultado: string
}

/**
 * Monta o que a abertura e a faixa mostram.
 *
 * @returns os seis trabalhos da faixa, na ordem de exibição. A abertura virou desenho (Bancada.tsx, 08/12/2026).
 */
export function telasDaLoja(): { faixa: readonly TrabalhoDaLoja[] } {
  const produtosALavenda = casoDe('limey-atacado')?.regua[0]?.valor ?? '1.033'
  return {
    faixa: [
      // 15/12/2026, dono: "veja por tela se os projetos da primeira página tão bonitos, se dá pra trocar por outros
      // mais chamativos". A Limey abre, porque tem o resultado mais forte. Entram um vídeo e uma arte, que a capa não
      // mostrava. Saíram o Acervo (a imagem era só um título) e o Grupo Rocha Fernandes; os dois seguem em /trabalhos/.
      {
        id: 'limey',
        nome: 'Limey Atacado',
        ramo: 'Moda atacado',
        origem: 'cliente',
        imagem: 'trabalhos/img/capa/limey.webp',
        alt: 'Loja Limey Atacado com as dez categorias de moda em foto',
        href: 'https://limeyatacado.com/',
        externo: true,
        problema: 'A loja estava no ar e não vinha vendendo.',
        feito: 'Estoque ligado na empresa certa, catálogo puxado do outro site, tema próprio e frete no carrinho.',
        resultado: `${produtosALavenda} produtos à venda, contra 11 no começo.`,
        legenda: 'Loja de atacado no ar.',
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
      {
        // O texto segue o de categorias.ts.
        id: 'imob-global',
        nome: 'IMOB GLOBAL',
        ramo: 'Rede de imobiliárias',
        origem: 'cliente',
        imagem: 'trabalhos/img/capa/imob.webp',
        alt: 'Três telas do aplicativo IMOB GLOBAL: a entrada, a busca e os imóveis',
        href: 'https://imob-global-prototipo.pages.dev/',
        externo: true,
        quadro: 'imagem',
        problema: 'Quem procura imóvel não sabe qual corretor está autorizado a atender.',
        feito: 'Protótipo do aplicativo que junta imobiliárias e corretores da cidade, com a busca e a escolha de quem atende.',
        resultado: 'Protótipo no ar, para abrir e testar.',
        legenda: 'Imobiliárias e corretores da cidade num app só.',
      },
      {
        id: 'documentario',
        nome: 'O rio sob o Saara',
        ramo: 'Vídeo de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/capa/documentario.webp',
        alt: 'Homem andando no deserto ao lado de tubos gigantes de concreto, no mini documentário O rio sob o Saara',
        href: 'trabalhos/criativo/documentario-rio-saara/',
        externo: false,
        quadro: 'video',
        problema: 'Um fato enorme para contar antes de a pessoa passar para o próximo vídeo.',
        feito: 'Mini documentário com roteiro, narração em espanhol e trilha.',
        resultado: '26 segundos, pronto para assistir.',
        legenda: 'Mini documentário com narração.',
      },
      {
        id: 'vigia',
        nome: 'O vigia da noite',
        ramo: 'Ilustração de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/capa/vigia.webp',
        alt: 'Vigia medieval de capuz, com a lanterna acesa numa rua de pedra à noite',
        href: 'trabalhos/criativo/vigia-da-noite/',
        externo: false,
        quadro: 'imagem',
        problema: 'O personagem do livro mudava de rosto a cada cena.',
        feito: 'O mesmo homem em duas cenas, com a cicatriz, a roupa e a lanterna iguais, e a cidade dele.',
        resultado: 'Três ilustrações, para abrir e comparar.',
        legenda: 'Personagem e cenário de livro.',
      },
    ],
  }
}
