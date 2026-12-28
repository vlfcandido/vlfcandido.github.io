// Conteúdo da abertura e da faixa de trabalhos da capa nova (03/12/2026). Função em vez de constante para nada
// rodar ao importar.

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
  return {
    faixa: [
      // 27/12/2026, dono: "pegasse nossos melhores e mais bonitos trabalhos, os mais bonitos mesmo". Escolha pela
      // imagem: um aplicativo, uma embalagem em vídeo, uma marca, uma rede, um site e um documentário. As capas são
      // novas, 16:10, com a peça inteira. Limey e Stylehome seguem em /trabalhos/.
      {
        id: 'imob-global',
        nome: 'IMOB GLOBAL',
        ramo: 'Aplicativo de imóveis',
        origem: 'cliente',
        imagem: 'trabalhos/img/home/imob-global.webp',
        alt: 'Três telas do aplicativo IMOB GLOBAL: a busca, a entrada e os imóveis',
        href: 'https://imob-global-prototipo.pages.dev/',
        externo: true,
        quadro: 'imagem',
        problema: 'Quem procura imóvel não sabe qual corretor está autorizado a atender.',
        feito: 'Protótipo do aplicativo que junta imobiliárias e corretores da cidade, com a busca e a escolha de quem atende.',
        resultado: 'No ar, para abrir e testar.',
        legenda: 'Imobiliárias e corretores da cidade num app só.',
      },
      {
        id: 'croqui',
        nome: 'Croqui',
        ramo: 'Embalagem e vídeo de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/home/croqui.webp',
        alt: 'Duas cenas do vídeo dos chips Croqui: o pacote estoura chips de batata-doce e uma pessoa prova um',
        href: 'trabalhos/criativo/chips-croqui/',
        externo: false,
        quadro: 'video',
        problema: 'Mostrar a crocância de um snack em poucos segundos.',
        feito: 'A embalagem, as cenas, o som do croc e o cartão da marca, num vídeo de 11 segundos.',
        resultado: 'O pacote sai igual em todas as cenas.',
        legenda: 'Vídeo de um snack de batata-doce.',
      },
      {
        id: 'ponto-cheio',
        nome: 'Ponto Cheio',
        ramo: 'Logo e marca de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/home/ponto-cheio.webp',
        alt: 'Logo Ponto Cheio bordado em rosa sobre tecido cru, com a agulha no fim da linha',
        href: 'trabalhos/marca/ponto-cheio/',
        externo: false,
        quadro: 'imagem',
        problema: 'Ateliê de bordado com o nome escrito numa letra comum.',
        feito: 'Letras preenchidas fio a fio, com a linha que termina na agulha.',
        resultado: 'A marca completa, com cores e letra.',
        legenda: 'Logo e marca de um ateliê de bordado.',
      },
      {
        id: 'brasa-baixa',
        nome: 'Brasa Baixa',
        ramo: 'Rede social de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/home/brasa-baixa.webp',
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
        id: 'ana-penteado',
        nome: 'Ana Penteado',
        ramo: 'Site de psicóloga',
        origem: 'cliente',
        imagem: 'trabalhos/img/home/ana-penteado.webp',
        alt: 'Site da psicóloga Ana Penteado, com a foto dela e o botão para falar no WhatsApp',
        href: 'https://anapenteado.com.br/',
        externo: true,
        quadro: 'imagem',
        problema: 'Quem procurava terapia não entendia como cada atendimento funciona.',
        feito: 'Site com cada atendimento explicado e o agendamento no WhatsApp a um toque.',
        resultado: 'No ar em anapenteado.com.br.',
        legenda: 'Psicoterapia explicada, com o agendamento a um toque.',
      },
      {
        id: 'rio-saara',
        nome: 'O rio sob o Saara',
        ramo: 'Documentário de exemplo',
        origem: 'exemplo',
        imagem: 'trabalhos/img/home/rio-saara.webp',
        alt: 'Homem caminha ao lado de tubos gigantes de concreto no deserto do Saara',
        href: 'trabalhos/criativo/documentario-rio-saara/',
        externo: false,
        quadro: 'video',
        problema: 'Contar em meio minuto uma obra que quase ninguém conhece.',
        feito: 'Roteiro, cenas e narração em espanhol, da duna vazia à água chegando à cidade.',
        resultado: 'Vídeo pronto, com 26 segundos.',
        legenda: 'Mini documentário narrado em espanhol.',
      },
    ],
  }
}
