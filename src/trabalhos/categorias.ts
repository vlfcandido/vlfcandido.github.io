// Mapa de /trabalhos/ por categoria (02/12/2026, prévia). O Clarity mostrou que 79% saíam de /trabalhos/ antes de
// rolar 20%: a página tinha 22 cartões altos em três blocos e as peças de cliente ficavam depois dos exemplos.
// Agora /trabalhos/ é uma página de portas, uma por categoria, e cada categoria tem página curta própria.
// As páginas são HTML estático em public/trabalhos/; este módulo é a fonte que o teste confere contra elas.
// Só constantes e funções puras: nada roda ao importar.
import { DEPOIMENTOS, PECAS, type Depoimento } from '../home/conteudo'

/** De onde veio o trabalho: feito para cliente, exemplo com dados inventados ou produto próprio. */
export type Origem = 'cliente' | 'exemplo' | 'proprio'

/** Um trabalho dentro de uma categoria. */
export interface Trabalho {
  /** Identificador estável: a pasta da peça ou o nome do arquivo da miniatura. */
  slug: string
  nome: string
  origem: Origem
  /** O ramo do negócio, em duas ou três palavras, ao lado do selo de origem. */
  ramo: string
  /** Endereço que o cartão abre: caminho a partir da raiz do site ou URL completa de site de cliente. */
  href: string
  /** Uma linha com o problema que o trabalho resolve. */
  linha: string
  /** O que o botão do cartão diz. */
  botao: string
}

/** Uma avaliação do 99Freelas ligada a uma categoria: o depoimento da home e a nota daquela avaliação. */
export interface AvaliacaoDaCategoria {
  /** `projeto` de uma entrada de `DEPOIMENTOS` (a frase vem de lá, nunca é reescrita aqui). */
  projeto: Depoimento['projeto']
  /** Nota daquela avaliação no perfil público, como o 99 mostra. */
  nota: string
}

/** Uma porta de /trabalhos/. */
export interface Categoria {
  id: 'ia' | 'loja' | 'sistema' | 'site' | 'video'
  nome: string
  /** Uma linha do que a categoria resolve, na língua de quem compra. */
  resolve: string
  /** Página da categoria, a partir da raiz do site. É o endereço que a proposta manda direto. */
  href: string
  /** `true` quando a página da categoria já existe em public/. Nesta prévia, só "Sistema e painel". */
  pronta: boolean
  /** Os trabalhos que a página mostra, na ordem dos cartões: de 3 a 5, cliente na frente (a de vídeo não tem teto). */
  trabalhos: readonly Trabalho[]
  /** Três miniaturas da porta (slugs de public/trabalhos/img/mini/). */
  miniaturas: readonly [string, string, string]
  /** Uma ou duas avaliações do 99 que falam de trabalho desta categoria. Vazio quando nenhuma cabe. */
  avaliacoes: readonly AvaliacaoDaCategoria[]
  /**
   * Contagem escrita à mão, só para a porta que leva a uma página que este módulo não governa
   * (/trabalhos/criativo/ mostra todos os vídeos, inclusive os de sistema). O teste confere contra a página.
   */
  contagem?: string
}

/** Limites de trabalhos por página de categoria (decisão do dono: página curta). */
export const MINIMO_POR_CATEGORIA = 3
export const MAXIMO_POR_CATEGORIA = 5

/**
 * Monta o trabalho de um exemplo navegável a partir de `PECAS`: nome, endereço e linha vêm de lá.
 *
 * @param slug slug de uma peça de `PECAS`.
 * @param ramo o ramo do negócio do exemplo.
 * @returns o trabalho pronto para o cartão.
 */
function exemplo(slug: (typeof PECAS)[number]['slug'], ramo: string): Trabalho {
  const peca = PECAS.find((p) => p.slug === slug)
  if (!peca) throw new Error(`categorias: a peça ${slug} não está em PECAS`)
  return { slug, nome: peca.nome, origem: 'exemplo', ramo, href: `/${peca.href}`, linha: peca.resumo, botao: 'Abrir e testar' }
}

/**
 * Monta o trabalho de uma peça de vídeo de /trabalhos/criativo/.
 *
 * @param slug pasta da peça em public/trabalhos/criativo/.
 * @param dados nome, origem, ramo, linha e o texto do botão (com a duração do vídeo).
 * @returns o trabalho pronto para o cartão.
 */
function video(slug: string, dados: Omit<Trabalho, 'slug' | 'href'>): Trabalho {
  return { slug, href: `/trabalhos/criativo/${slug}/`, ...dados }
}

/**
 * As cinco portas, na ordem da página. Cada trabalho aparece em uma categoria só.
 * O mapa completo, com o que ficou fora das páginas e o que ainda não tem print, está em docs/categorias.md.
 */
export const CATEGORIAS: readonly Categoria[] = [
  {
    id: 'ia', nome: 'Atendimento com IA', href: '/trabalhos/ia/', pronta: false,
    resolve: 'O WhatsApp responde na hora, marca o horário e chama você quando precisa.',
    miniaturas: ['pet-shop-whatsapp-ia-exemplo', 'seu-buscador', 'anuncio-temagente'],
    avaliacoes: [{ projeto: 'Agentes de IA em Python', nota: '5,0' }],
    trabalhos: [
      video('seu-buscador', {
        nome: 'Seu Buscador', origem: 'cliente', ramo: 'Preço de fornecedor', botao: 'Ver o vídeo de 30 s',
        linha: 'A lista que chega no WhatsApp é lida e o mesmo item aparece lado a lado, com o preço de cada fornecedor.',
      }),
      exemplo('pet-shop-whatsapp-ia-exemplo', 'Pet shop'),
      video('tutorial-petshop', {
        nome: 'Pelo Solto em 30 segundos', origem: 'exemplo', ramo: 'Pet shop', botao: 'Ver o vídeo de 30 s',
        linha: 'O atendimento do pet shop na própria tela: o banho marcado, o caso que vai para a equipe e o painel do dono.',
      }),
      video('anuncio-temagente', {
        nome: 'Tem Agente', origem: 'proprio', ramo: 'Agente de atendimento', botao: 'Ver o vídeo de 21 s',
        linha: 'A mesma mensagem duas vezes: sem resposta o cliente vai embora; com o agente, o horário fica marcado.',
      }),
    ],
  },
  {
    id: 'loja', nome: 'Loja e catálogo', href: '/trabalhos/loja/', pronta: false,
    resolve: 'O cliente escolhe sozinho e o pedido chega pronto, com o estoque certo.',
    miniaturas: ['loja-woocommerce-exemplo', 'catalogo-whatsapp-exemplo', 'consignacao-veiculos-exemplo'],
    avaliacoes: [{ projeto: 'Correção de loja WooCommerce', nota: '5,0' }],
    // A loja Limey Atacado (cliente, no ar) entra na frente quando tiver print: ver docs/categorias.md.
    trabalhos: [
      exemplo('loja-woocommerce-exemplo', 'Atacado de moda'),
      exemplo('catalogo-whatsapp-exemplo', 'Loja de novelos'),
      exemplo('consignacao-veiculos-exemplo', 'Carros usados'),
    ],
  },
  {
    id: 'sistema', nome: 'Sistema e painel', href: '/trabalhos/sistema/', pronta: true,
    resolve: 'O controle que hoje vive na planilha e no caderno, numa tela só.',
    miniaturas: ['match5', 'escritorio-arquitetura-exemplo', 'imob-global'],
    // Nota 5,0 nas duas, lida do perfil público (freelas-99/conhecimento/perfil/avaliacoes-99.md, 17/11/2026).
    avaliacoes: [
      { projeto: 'Web app para eventos', nota: '5,0' },
      { projeto: 'Planilha online com acesso restrito', nota: '5,0' },
    ],
    trabalhos: [
      video('match5', {
        nome: 'Match5', origem: 'cliente', ramo: 'Evento esportivo', botao: 'Ver o vídeo de 30 s',
        linha: 'O campeonato de ginástica num lugar só: app do atleta, app do público e o painel de quem organiza.',
      }),
      video('acervo-da-familia', {
        nome: 'Acervo', origem: 'cliente', ramo: 'Livro de família', botao: 'Ver o vídeo de 30 s',
        linha: 'Conversas, fotos e documentos da família viram capítulos de um livro, sem perder ninguém em menus.',
      }),
      {
        slug: 'imob-global', nome: 'IMOB GLOBAL', origem: 'cliente', ramo: 'Rede de imobiliárias',
        href: 'https://imob-global-prototipo.pages.dev/', botao: 'Abrir o protótipo',
        linha: 'Imobiliárias e corretores da cidade num app só: quem procura acha o imóvel autorizado e escolhe quem atende.',
      },
      exemplo('escritorio-arquitetura-exemplo', 'Escritório de arquitetura'),
      exemplo('consultorio-exemplo', 'Terapia online'),
    ],
  },
  {
    id: 'site', nome: 'Site e página', href: '/trabalhos/site/', pronta: false,
    resolve: 'Rápido no celular, com o assunto na primeira tela e o contato a dois toques.',
    miniaturas: ['viveras-life', 'site-contabilidade-exemplo', 'plataforma-astrologia-exemplo'],
    avaliacoes: [],
    // Os sites de cliente novos (Stylehome, Ana Penteado, Rocha Fernandes) entram quando tiverem print.
    trabalhos: [
      video('viveras-life', {
        nome: 'Viveras Life', origem: 'cliente', ramo: 'Imóveis para estudantes', botao: 'Ver o vídeo de 28 s',
        linha: 'Quem procura quarto na Itália vê o apartamento em 3D, simula o preço com as datas e pede a reserva.',
      }),
      exemplo('site-contabilidade-exemplo', 'Escritório de contabilidade'),
      exemplo('liga-varzea', 'Portal de futebol'),
      exemplo('plataforma-astrologia-exemplo', 'Plataforma de astrologia'),
    ],
  },
  {
    // A página de vídeo e arte já existe (/trabalhos/criativo/) e mostra todos os vídeos, inclusive os de sistema.
    // Aqui ficam só os que não entram em outra categoria; a porta conta o que a página mostra (o teste confere).
    id: 'video', nome: 'Vídeo e arte', href: '/trabalhos/criativo/', pronta: true, contagem: '14 vídeos, 6 de cliente',
    resolve: 'Anúncio, reel e vídeo do seu produto, do roteiro ao arquivo final.',
    miniaturas: ['reel-sainte-chapelle', 'casa-norte', 'assinatura-padaria'],
    avaliacoes: [],
    trabalhos: [
      video('reel-sainte-chapelle', {
        nome: 'Sainte Chapelle', origem: 'cliente', ramo: 'Reel de viagem', botao: 'Ver o vídeo de 45 s',
        linha: 'O material gravado virou um passeio por Paris, com corte no ritmo da fala e legenda queimada.',
      }),
      video('casa-norte', {
        nome: 'Casa Norte', origem: 'exemplo', ramo: 'Filme de produto', botao: 'Ver o vídeo de 40 s',
        linha: 'O painel, o WhatsApp e a loja de um atacado inventado, vendendo do mesmo estoque numa peça só.',
      }),
      video('assinatura-padaria', {
        nome: 'Torra do Bairro', origem: 'exemplo', ramo: 'Story de padaria', botao: 'Ver o vídeo de 6 s',
        linha: 'A padaria queria vender assinatura: o horário da entrega virou o argumento do anúncio.',
      }),
      video('reels-pilates', {
        nome: 'Estúdio Alonga', origem: 'exemplo', ramo: 'Reel de pilates', botao: 'Ver o vídeo de 9 s',
        linha: 'Três cenas para encher a aula experimental: a dor, a grade da semana e o convite no WhatsApp.',
      }),
      video('anuncio-app-lembrina', {
        nome: 'Lembrina', origem: 'exemplo', ramo: 'Anúncio de aplicativo', botao: 'Ver o vídeo de 30 s',
        linha: 'A reunião da escola passou no meio de 300 mensagens: o anúncio começa nessa culpa.',
      }),
      video('documentario-rio-saara', {
        nome: 'O rio sob o Saara', origem: 'exemplo', ramo: 'Mini documentário', botao: 'Ver o vídeo de 26 s',
        linha: 'Um fato grande em 26 segundos, com narração em espanhol e cenas feitas com IA, sem filmagem.',
      }),
    ],
  },
]

/**
 * Exemplos navegáveis que não cabem no limite de cinco da categoria onde estariam. Continuam no ar e na home
 * (vitrine e mural); o dono decide em docs/categorias.md se trocam de lugar com algum cartão.
 */
export const FORA_DAS_PAGINAS: readonly { slug: string; categoria: Categoria['id'] }[] = [
  { slug: 'atletica-associados-exemplo', categoria: 'sistema' },
]

/** Rótulo do selo de origem no cartão. */
export const ROTULO_DA_ORIGEM: Record<Origem, string> = {
  cliente: 'Cliente real',
  exemplo: 'Exemplo',
  proprio: 'Produto próprio',
}

/**
 * Texto da contagem da porta: quantos trabalhos a página mostra e quantos são de cliente.
 *
 * @param categoria uma entrada de `CATEGORIAS`.
 * @returns por exemplo "5 trabalhos, 3 de cliente"; sem cliente, só "3 trabalhos".
 */
export function contagemDaPorta(categoria: Categoria): string {
  if (categoria.contagem) return categoria.contagem
  const total = categoria.trabalhos.length
  const deCliente = categoria.trabalhos.filter((t) => t.origem === 'cliente').length
  return deCliente ? `${total} trabalhos, ${deCliente} de cliente` : `${total} trabalhos`
}

/**
 * Avaliações do 99 de uma categoria, com a frase lida de `DEPOIMENTOS` (a fonte da home).
 *
 * @param categoria uma entrada de `CATEGORIAS`.
 * @returns o depoimento de cada avaliação e a nota, na ordem declarada.
 */
export function avaliacoesDaCategoria(categoria: Categoria): (Depoimento & { nota: string })[] {
  return categoria.avaliacoes.map((a) => {
    const depoimento = DEPOIMENTOS.find((d) => d.projeto === a.projeto)
    if (!depoimento) throw new Error(`categorias: não há depoimento de "${a.projeto}" em DEPOIMENTOS`)
    return { ...depoimento, nota: a.nota }
  })
}
