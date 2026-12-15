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
      // 15/12/2026, dono: "a home do nosso site ficou bonita? adaptou ou não?". Uma rede e uma marca entram no lugar do
      // documentário e do vigia, que seguem em /trabalhos/criativo/ e /trabalhos/arte/.
      {
        id: 'rede',
        nome: 'Brasa Baixa',
        ramo: 'Rede social de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/redes-brasa-baixa.jpg',
        alt: 'Três posts da hamburgueria Brasa Baixa, com hambúrguer na brasa e uma frase em cada um',
        href: 'trabalhos/redes/brasa-baixa/',
        externo: false,
        quadro: 'imagem',
        problema: 'Perfil de comida em que todo post parece igual ao do vizinho.',
        feito: 'Nove posts que formam uma grelha, com a legenda de cada um, um carrossel e um roteiro de reel.',
        resultado: 'A grade inteira, para abrir e ler.',
        legenda: 'Instagram de uma hamburgueria.',
      },
      {
        id: 'marca',
        nome: 'Cardume',
        ramo: 'Logo e marca de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/marca-cardume.jpg',
        alt: 'Logo da peixaria Cardume num cartão branco, sobre papel de embrulho com peixes azuis',
        href: 'trabalhos/marca/cardume/',
        externo: false,
        quadro: 'imagem',
        problema: 'Peixaria quase sempre usa um peixe só, e todas acabam parecidas.',
        feito: 'Um C desenhado com peixes, o papel de embrulho, a placa, a lista do dia e a sacola.',
        resultado: 'A marca completa, com cores e letra.',
        legenda: 'Logo e marca de uma peixaria.',
      },
    ],
  }
}
