// Mapa de /trabalhos/ por categoria (02/12/2026). O Clarity mostrou que 79% saíam de /trabalhos/ antes de rolar
// 20%: a página tinha 22 cartões altos em três blocos e as peças de cliente ficavam depois dos exemplos.
// Agora /trabalhos/ é uma página de portas, uma por categoria, e cada categoria tem página curta própria.
// Este módulo é a fonte única: `src/trabalhos/paginas.ts` monta o HTML a partir dele e `npm run trabalhos` grava
// as páginas em public/trabalhos/. Só constantes e funções puras: nada roda ao importar.
// Histórico do mesmo dia: a prévia tinha limite de 5 por página, só "Sistema e painel" pronta (`pronta`) e uma
// lista `FORA_DAS_PAGINAS` com a Atlética Maré Alta. O dono aprovou e subiu o limite para 6, com "ver todos".
import { DEPOIMENTOS, PECAS, type Depoimento } from '../home/conteudo'
import { contagemDosVideos } from './criativo'

/** De onde veio o trabalho: feito para cliente, exemplo com dados inventados ou produto próprio. */
export type Origem = 'cliente' | 'exemplo' | 'proprio'

/** Um trabalho dentro de uma categoria. */
export interface Trabalho {
  /** Identificador estável: o nome da capa em public/trabalhos/img/ (e da miniatura em img/mini/). */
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
  /** Texto alternativo da miniatura. */
  alt: string
  /** Ponto do print que fica à vista quando a miniatura é cortada (padrão: o canto de cima, à esquerda). */
  foco?: 'centro'
  /** Tipo de arte ("Ilustração", "Apresentação"). Com dois tipos ou mais, a página da categoria ganha o filtro. */
  tipo?: string
  /**
   * Quando o protótipo foi feito (`AAAA-MM-DDTHH:MM`, horário de Brasília). Só os exemplos que vieram de protótipo
   * têm. Serve de registro: a faixa da home é escolhida à mão desde 15/12/2026 (`PROTOTIPOS_NA_HOME`).
   */
  feito?: string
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
  id: 'ia' | 'loja' | 'sistema' | 'site' | 'ux' | 'redes' | 'marca' | 'video' | 'arte'
  nome: string
  /** Uma linha do que a categoria resolve, na língua de quem compra. */
  resolve: string
  /** Página da categoria, a partir da raiz do site. É o endereço que a proposta manda direto. */
  href: string
  /** Descrição da página para buscador e para o cartão de link (meta description). Só para página montada aqui. */
  descricao?: string
  /**
   * Os trabalhos da categoria, do melhor para o resto, com os de cliente na frente. A página mostra os
   * `MAXIMO_VISIVEL` primeiros; os outros abrem em "Ver todos", na mesma página.
   */
  trabalhos: readonly Trabalho[]
  /** Três miniaturas da porta (slugs de public/trabalhos/img/mini/). */
  miniaturas: readonly [string, string, string]
  /** Uma ou duas avaliações do 99 que falam de trabalho desta categoria. Vazio quando nenhuma cabe. */
  avaliacoes: readonly AvaliacaoDaCategoria[]
  /**
   * Contagem própria, só para a porta que leva a uma página que este módulo não monta: /trabalhos/criativo/ mostra
   * todos os vídeos, inclusive os de sistema, e a conta sai de criativo.ts. O teste confere contra a página.
   */
  contagem?: string
}

/** Quantos cartões a página de categoria mostra antes do "Ver todos" (decisão do dono, 02/12/2026). */
export const MAXIMO_VISIVEL = 6

/**
 * Quantos trabalhos ficam à vista. Quando sobraria um só em "Ver todos", ele aparece junto: um botão para mostrar um
 * cartão dá mais trabalho do que o cartão.
 *
 * @param total quantos trabalhos a categoria tem.
 * @returns o número de cartões antes do "Ver todos".
 */
export function quantosAVista(total: number): number {
  return total === MAXIMO_VISIVEL + 1 ? total : MAXIMO_VISIVEL
}

/** O mínimo de trabalhos para uma categoria ter página. */
export const MINIMO_POR_CATEGORIA = 3

/**
 * Monta o trabalho de um exemplo navegável a partir de `PECAS`: nome, endereço, linha e alt vêm de lá.
 *
 * @param slug slug de uma peça de `PECAS`.
 * @param ramo o ramo do negócio do exemplo.
 * @returns o trabalho pronto para o cartão.
 */
function exemplo(slug: (typeof PECAS)[number]['slug'], ramo: string): Trabalho {
  const peca = PECAS.find((p) => p.slug === slug)
  if (!peca) throw new Error(`categorias: a peça ${slug} não está em PECAS`)
  return { slug, nome: peca.nome, origem: 'exemplo', ramo, href: `/${peca.href}`, linha: peca.resumo, botao: 'Abrir e testar', alt: peca.alt }
}

/**
 * Monta o trabalho de uma peça de vídeo de /trabalhos/criativo/.
 *
 * @param slug pasta da peça em public/trabalhos/criativo/.
 * @param dados nome, origem, ramo, linha, alt e o texto do botão (com a duração do vídeo).
 * @returns o trabalho pronto para o cartão.
 */
function video(slug: string, dados: Omit<Trabalho, 'slug' | 'href'>): Trabalho {
  return { slug, href: `/trabalhos/criativo/${slug}/`, ...dados }
}

/**
 * As nove portas, na ordem da página. Cada trabalho aparece em uma categoria só.
 * O mapa comentado, com o que ainda falta entrar, está em docs/categorias.md.
 */
export const CATEGORIAS: readonly Categoria[] = [
  {
    id: 'ia', nome: 'Atendimento com IA', href: '/trabalhos/ia/',
    resolve: 'O WhatsApp responde na hora, marca o horário e chama você quando precisa.',
    descricao: 'Atendimento com IA no WhatsApp feito por Vinicius Candido: um trabalho de cliente e exemplos para abrir e testar, com agenda, lembrete e passagem para a equipe.',
    miniaturas: ['pet-shop-whatsapp-ia-exemplo', 'seu-buscador', 'anuncio-temagente'],
    avaliacoes: [{ projeto: 'Agentes de IA em Python', nota: '5,0' }],
    trabalhos: [
      video('seu-buscador', {
        nome: 'Seu Buscador', origem: 'cliente', ramo: 'Preço de fornecedor', botao: 'Ver o vídeo de 30 s',
        linha: 'A lista que chega no WhatsApp é lida e o mesmo item aparece lado a lado, com o preço de cada fornecedor.',
        alt: 'Seu Buscador: a lista do fornecedor lida e o preço comparado no site',
      }),
      exemplo('pet-shop-whatsapp-ia-exemplo', 'Pet shop'),
      video('tutorial-petshop', {
        nome: 'Pelo Solto em 30 segundos', origem: 'exemplo', ramo: 'Pet shop', botao: 'Ver o vídeo de 30 s',
        linha: 'O atendimento do pet shop na própria tela: o banho marcado, o caso que vai para a equipe e o painel do dono.',
        alt: 'Painel do pet shop de exemplo dentro do tutorial, com zoom e cursor',
      }),
      video('anuncio-temagente', {
        nome: 'Tem Agente', origem: 'proprio', ramo: 'Agente de atendimento', botao: 'Ver o vídeo de 21 s',
        linha: 'A mesma mensagem duas vezes: sem resposta o cliente vai embora; com o agente, o horário fica marcado.',
        alt: 'Anúncio do Tem Agente com a conversa no WhatsApp respondida em 3 segundos',
      }),
    ],
  },
  {
    id: 'loja', nome: 'Loja e catálogo', href: '/trabalhos/loja/',
    resolve: 'O cliente escolhe sozinho e o pedido chega pronto, com o estoque certo.',
    descricao: 'Lojas virtuais e catálogos feitos por Vinicius Candido: uma loja de atacado de cliente, no ar, e exemplos de loja de moda, cardápio de restaurante e portal de imóveis para abrir e testar.',
    miniaturas: ['limey-atacado', 'loja-moda-exemplo', 'cardapio-digital-exemplo'],
    avaliacoes: [{ projeto: 'Correção de loja WooCommerce', nota: '5,0' }],
    trabalhos: [
      {
        slug: 'limey-atacado', nome: 'Limey Atacado', origem: 'cliente', ramo: 'Moda no atacado',
        href: 'https://limeyatacado.com/', botao: 'Abrir a loja',
        linha: 'Atacado de moda no ar: o pedido mínimo avisado no topo, a busca por peça e a vitrine das que mais saem.',
        alt: 'Loja Limey Atacado com o aviso de pedido mínimo e a vitrine das peças que mais saem',
      },
      // 15/12/2026: protótipos de 08 a 15/12 com marca inventada, escolhidos pelo dono e sem o que era conversa com o cliente.
      {
        slug: 'loja-moda-exemplo', nome: 'Alba', origem: 'exemplo', ramo: 'Moda feminina',
        href: '/trabalhos/loja-moda-exemplo/', botao: 'Abrir e testar',
        linha: 'Loja de roupas com filtro por tamanho e cor, guia de medidas, sacola, Pix ou cartão e o painel de quem vende.',
        alt: 'Loja de moda feminina de exemplo Alba, com o vestido vermelho da coleção na primeira tela',
        feito: '2026-12-10T22:51',
      },
      // 09/12/2026: protótipo de 08/12 que entrou no portfólio (nenhum dos clientes respondeu). Nomes e dados inventados;
      // a marca que o cliente deu ao produto saiu da cópia.
      {
        slug: 'loja-cosmeticos-exemplo', nome: 'Orvalho Cosméticos', origem: 'exemplo', ramo: 'Cosméticos',
        href: '/trabalhos/loja-cosmeticos-exemplo/', botao: 'Abrir e testar',
        linha: 'Loja de cosméticos com vitrine, catálogo com filtro, página de produto, sacola e o padrão de foto e letra para cadastrar.',
        alt: 'Loja de cosméticos de exemplo Orvalho, com o sérum em destaque e o botão de ver a loja',
        feito: '2026-12-08T20:23',
      },
      {
        slug: 'cardapio-digital-exemplo', nome: 'Menu Vivo', origem: 'exemplo', ramo: 'Cardápio de restaurante',
        href: '/trabalhos/cardapio-digital-exemplo/', botao: 'Abrir e testar',
        linha: 'Cardápio digital para vários restaurantes: cada casa muda preço, foto e item esgotado sem mexer no do vizinho.',
        alt: 'Plataforma de cardápio de exemplo Menu Vivo, com quatro restaurantes e as fotos dos pratos',
        feito: '2026-12-11T19:51',
      },
      {
        slug: 'portal-imobiliario-exemplo', nome: 'Quadra', origem: 'exemplo', ramo: 'Portal imobiliário',
        href: '/trabalhos/portal-imobiliario-exemplo/', botao: 'Abrir e testar',
        linha: 'Imóveis no mapa com o preço no marcador, contato que cai no painel do corretor, planos e mural de parceria.',
        alt: 'Portal imobiliário de exemplo Quadra, com os preços dos imóveis no mapa de Curitiba',
        feito: '2026-12-11T20:53',
      },
      exemplo('loja-woocommerce-exemplo', 'Atacado de moda'),
      exemplo('catalogo-whatsapp-exemplo', 'Loja de novelos'),
      exemplo('consignacao-veiculos-exemplo', 'Carros usados'),
      {
        slug: 'portal-veiculos-exemplo', nome: 'Pista Livre Veículos', origem: 'exemplo', ramo: 'Portal de veículos',
        href: '/trabalhos/portal-veiculos-exemplo/', botao: 'Abrir e testar',
        linha: 'Portal de carros, motos e caminhões com busca por marca, ano, preço e cidade, página do veículo e painel de quem anuncia.',
        alt: 'Portal de veículos de exemplo Pista Livre, com a busca por tipo, marca, ano e preço na primeira tela',
        feito: '2026-12-08T20:03',
      },
    ],
  },
  {
    id: 'sistema', nome: 'Sistema e painel', href: '/trabalhos/sistema/',
    resolve: 'O controle que hoje vive na planilha e no caderno, numa tela só.',
    descricao: 'Sistemas e painéis feitos por Vinicius Candido: catorze exemplos de ingressos, fretes, condomínio, CRM e escola online para abrir e testar, com avaliações de clientes no 99Freelas.',
    miniaturas: ['sistema-fretes-exemplo', 'sistema-ingressos-exemplo', 'app-condominio-exemplo'],
    // Nota 5,0 nas duas, lida do perfil público (freelas-99/conhecimento/perfil/avaliacoes-99.md, 17/11/2026).
    avaliacoes: [
      { projeto: 'Web app para eventos', nota: '5,0' },
      { projeto: 'Planilha online de fornecedores de moda', nota: '5,0' },
    ],
    trabalhos: [
      // 15/12/2026: protótipos de 08 a 15/12 com marca inventada, escolhidos pelo dono e sem o que era conversa com o cliente.
      {
        slug: 'sistema-ingressos-exemplo', nome: 'Catraca', origem: 'exemplo', ramo: 'Venda de ingressos',
        href: '/trabalhos/sistema-ingressos-exemplo/', botao: 'Abrir e testar',
        linha: 'Do lote à portaria: a pessoa compra, recebe o QR Code no celular e a entrada só vale uma vez.',
        alt: 'Plataforma de ingressos de exemplo Catraca, com o ingresso de QR Code liberado na entrada',
        feito: '2026-12-11T20:26',
      },
      {
        slug: 'sistema-fretes-exemplo', nome: 'Baú Cheio', origem: 'exemplo', ramo: 'Fretes e mudanças',
        href: '/trabalhos/sistema-fretes-exemplo/', botao: 'Abrir e testar',
        linha: 'A pessoa toca no que vai levar, o baú enche na tela e o veículo certo aparece. Os prestadores mandam o preço.',
        alt: 'Sistema de fretes de exemplo Baú Cheio, com o caminhão desenhado e os móveis dentro do baú',
        feito: '2026-12-11T15:57',
      },
      // 09/12/2026: protótipo de 08/12 que entrou no portfólio (nenhum dos clientes respondeu). Nomes e dados inventados;
      // a marca que o cliente deu ao produto saiu da cópia.
      {
        slug: 'app-condominio-exemplo', nome: 'Prédio em Dia', origem: 'exemplo', ramo: 'Condomínio',
        href: '/trabalhos/app-condominio-exemplo/', botao: 'Abrir e testar',
        linha: 'Boleto, negociação, debates com votação, assembleia e relatos anônimos do prédio, com a visão da síndica, do contador e do morador.',
        alt: 'Sistema de condomínio de exemplo Prédio em Dia, com o prédio desenhado e a entrada do morador',
        feito: '2026-12-08T19:42',
      },
      {
        slug: 'plataforma-nautica-exemplo', nome: 'Través', origem: 'exemplo', ramo: 'Escola náutica',
        href: '/trabalhos/plataforma-nautica-exemplo/', botao: 'Abrir e testar',
        linha: 'Curso de arrais numa carta náutica: cada boia é um módulo, com simulado, rota, vitrine de serviços e gestão.',
        alt: 'Plataforma náutica de exemplo Través, com a trilha do curso desenhada como carta de navegação',
        feito: '2026-12-10T22:40',
      },
      {
        slug: 'jogos-sessao-exemplo', nome: 'Quintal', origem: 'exemplo', ramo: 'Jogos para psicólogas',
        href: '/trabalhos/jogos-sessao-exemplo/', botao: 'Abrir e testar',
        linha: 'Jogos para usar na sessão de terapia infantil, com três níveis, painel de condução e sala por link.',
        alt: 'Plataforma de jogos de exemplo Quintal, com a coruja carteira e o jogo das caixas de correio',
        feito: '2026-12-08T18:40',
      },
      {
        slug: 'crm-imobiliaria-exemplo', nome: 'Vila Ipê', origem: 'exemplo', ramo: 'Imobiliária',
        href: '/trabalhos/crm-imobiliaria-exemplo/', botao: 'Abrir e testar',
        linha: 'CRM com o WhatsApp oficial: funil de vendas, cinco follow-ups que param quando o comprador responde e reativação.',
        alt: 'CRM de imobiliária de exemplo Vila Ipê, com os compradores que responderam e o funil do mês',
        feito: '2026-12-08T19:00',
      },
      {
        slug: 'plataforma-ead-exemplo', nome: 'Trajeto', origem: 'exemplo', ramo: 'Escola online',
        href: '/trabalhos/plataforma-ead-exemplo/', botao: 'Abrir e testar',
        linha: 'Escola online com curso, aula, quiz e certificado. Troque o nome e a cor e a página inteira muda na hora.',
        alt: 'Plataforma de cursos de exemplo Trajeto, com as áreas desenhadas como linhas de metrô',
        feito: '2026-12-10T22:40',
      },
      {
        slug: 'app-motorista-exemplo', nome: 'Rodagem', origem: 'exemplo', ramo: 'Motoristas de aplicativo',
        href: '/trabalhos/app-motorista-exemplo/', botao: 'Abrir e testar',
        linha: 'App instalável para o motorista lançar ganhos e gastos, com 7 dias grátis, assinatura por Pix ou cartão e o painel do dono.',
        alt: 'App de exemplo Rodagem, com o lucro do dia do motorista na tela do celular',
        feito: '2026-12-08T19:05',
      },
      {
        slug: 'app-arquivos-exemplo', nome: 'Gaveta', origem: 'exemplo', ramo: 'Empresa de reforma',
        href: '/trabalhos/app-arquivos-exemplo/', botao: 'Abrir e testar',
        linha: 'App para anexar arquivos e fotos de obra, pôr etiquetas e achar qualquer documento com filtros.',
        alt: 'App de arquivos de exemplo Gaveta, com notas fiscais, plantas e fotos de obra filtradas por pasta',
        feito: '2026-12-08T20:21',
      },
      {
        slug: 'app-videos-ia-exemplo', nome: 'Mímica', origem: 'exemplo', ramo: 'Produtora de conteúdo',
        href: '/trabalhos/app-videos-ia-exemplo/', botao: 'Abrir e testar',
        linha: 'App da equipe para gerar vídeos curtos com IA a partir de uma foto e de um vídeo de referência, com fila e histórico.',
        alt: 'App de exemplo Mímica, com os vídeos de personagem gerados por IA e a tela de entrada da equipe',
        feito: '2026-12-08T19:31',
      },
      // Os exemplos seguem a ordem de PECAS (as mais bonitas na frente). O Friagem é o mais novo e abre em "Ver todos".
      exemplo('atletica-associados-exemplo', 'Associação atlética'),
      exemplo('consultorio-exemplo', 'Terapia online'),
      exemplo('escritorio-arquitetura-exemplo', 'Escritório de arquitetura'),
      {
        slug: 'sistema-gestao-exemplo', nome: 'Friagem', origem: 'exemplo', ramo: 'Ar-condicionado',
        href: '/trabalhos/sistema-gestao-exemplo/', botao: 'Abrir e testar',
        linha: 'Agenda de visitas, clientes, caixa e relatório da empresa de serviços, com permissão por usuário.',
        alt: 'Sistema de gestão Friagem com as visitas do dia e o que está esperando pagamento',
      },
    ],
  },
  {
    id: 'site', nome: 'Site e página', href: '/trabalhos/site/',
    resolve: 'Rápido no celular, com o assunto na primeira tela e o contato a dois toques.',
    descricao: 'Sites feitos por Vinicius Candido para clientes: residência de estudantes e empresa de instalações na Itália, psicóloga e advocacia. E exemplos de página e plataforma para abrir e testar.',
    // 07/12/2026: a porta mostra os dois sites novos de cliente, os de imagem mais forte. Antes: ana-penteado,
    // rocha-fernandes e site-contabilidade-exemplo.
    miniaturas: ['viveras-life-site', 'stylehome-impianti', 'ana-penteado'],
    // Nenhuma das avaliações da home fala de site: o lugar fica vazio (docs/categorias.md).
    avaliacoes: [],
    trabalhos: [
      {
        slug: 'ana-penteado', nome: 'Ana Penteado', origem: 'cliente', ramo: 'Psicóloga',
        href: 'https://anapenteado.com.br/', botao: 'Abrir o site',
        linha: 'Site de psicoterapia com cada atendimento explicado e o agendamento no WhatsApp a um toque.',
        alt: 'Site da psicóloga Ana Penteado, com a chamada para falar no WhatsApp',
      },
      {
        slug: 'rocha-fernandes', nome: 'Grupo Rocha Fernandes', origem: 'cliente', ramo: 'Advocacia',
        href: 'https://gruporochafernandes.adv.br/', botao: 'Abrir o site',
        linha: 'Site de escritório de advocacia com as áreas de atuação e a chamada no WhatsApp na primeira tela.',
        alt: 'Site do Grupo Rocha Fernandes, com as áreas de atuação e o botão do WhatsApp',
      },
      // Dono, 07/12/2026: Viveras Life e Style Home entram pela prévia, antes de ir para o domínio da cliente
      // (Silvana C.). O print sai sem a faixa de prévia e sem o aviso de cookies. O vídeo do Viveras segue em UI/UX.
      {
        slug: 'viveras-life-site', nome: 'Viveras Life', origem: 'cliente', ramo: 'Residência de estudantes, Itália',
        href: 'https://viveras-previa.vlfcandido.workers.dev/', botao: 'Ver o site',
        linha: 'Residência para estudantes perto da universidade: o aluno escolhe o quarto na planta e pede a vaga, em italiano ou inglês.',
        alt: 'Site do Viveras Life, residência universitária em Dalmine, com o botão de pedir uma vaga',
      },
      {
        slug: 'stylehome-impianti', nome: 'Stylehome Impianti', origem: 'cliente', ramo: 'Instalações e reforma, Itália',
        href: 'https://stylehome-previa.vlfcandido.workers.dev/', botao: 'Ver o site',
        linha: 'Empresa de instalações e reforma: energia solar, domótica e hidráulica com um responsável só e o orçamento a um clique.',
        alt: 'Site da Stylehome Impianti, com a casa de energia solar e o botão de pedir orçamento',
      },
      // 15/12/2026: protótipos de 08 a 15/12 com marca inventada, escolhidos pelo dono e sem o que era conversa com o cliente.
      {
        slug: 'landing-pintura-exemplo', nome: 'Duas Demãos', origem: 'exemplo', ramo: 'Pintura residencial',
        href: '/trabalhos/landing-pintura-exemplo/', botao: 'Abrir e testar',
        linha: 'A pessoa escolhe a cor, vê a parede mudar e já recebe a faixa de preço antes de pedir a visita.',
        alt: 'Página de pintura residencial de exemplo Duas Demãos, com a sala desenhada e as cores da parede',
        feito: '2026-12-15T15:40',
      },
      {
        slug: 'site-neurologista-exemplo', nome: 'Dra. Renata Viana', origem: 'exemplo', ramo: 'Neurologista',
        href: '/trabalhos/site-neurologista-exemplo/', botao: 'Abrir e testar',
        linha: 'Página de médica com o que ela atende em adultos e crianças, o próximo horário livre e o agendamento na própria tela.',
        alt: 'Página da neurologista de exemplo Renata Viana, com a foto da médica e o botão de agendar',
        feito: '2026-12-08T18:51',
      },
      {
        slug: 'site-consultoria-imagem-exemplo', nome: 'Lívia Moraes', origem: 'exemplo', ramo: 'Consultoria de imagem',
        href: '/trabalhos/site-consultoria-imagem-exemplo/', botao: 'Abrir e testar',
        linha: 'Site com área da cliente: ela entra com um código, responde o questionário, e a consultora edita tudo no painel.',
        alt: 'Site de consultoria de imagem de exemplo Lívia Moraes, com a arara de roupas e a cartela de cores',
        feito: '2026-12-08T18:52',
      },
      // 09/12/2026: protótipo de 08/12 que entrou no portfólio (nenhum dos clientes respondeu). Nomes e dados inventados;
      // a marca que o cliente deu ao produto saiu da cópia.
      {
        slug: 'landing-advocacia-exemplo', nome: 'Brandão e Seixas', origem: 'exemplo', ramo: 'Advocacia',
        href: '/trabalhos/landing-advocacia-exemplo/', botao: 'Abrir e testar',
        linha: 'Página de escritório de advocacia com as áreas de atuação, a equipe com OAB, como é o atendimento e o WhatsApp de cada área.',
        alt: 'Página de exemplo do escritório Brandão & Seixas, com a balança da justiça e o botão de falar pelo WhatsApp',
        feito: '2026-12-08T19:56',
      },
      // Exemplo de 07/12/2026 com profissional inventada: mora no domínio dos protótipos, por isso abre em nova aba.
      {
        slug: 'landing-nutricionista-exemplo', nome: 'Helena Prado', origem: 'exemplo', ramo: 'Nutricionista',
        href: 'https://prototipos.vlfcandido.workers.dev/nutricionista/', botao: 'Abrir e testar',
        linha: 'Página de nutricionista que apresenta quem atende, explica a consulta e leva a paciente a agendar no WhatsApp.',
        alt: 'Página da nutricionista de exemplo Helena Prado, com o botão de agendar pelo WhatsApp',
        feito: '2026-12-07T21:09',
      },
      // Exemplo de 07/12/2026 sem marca (a página diz "[nome da sua plataforma]"): psicólogos e pacientes são
      // inventados. Fica depois da Ana Penteado, que é cliente real do mesmo ramo, e abre em nova aba.
      {
        slug: 'plataforma-psicologia-exemplo', nome: 'Plataforma de terapia online', origem: 'exemplo', ramo: 'Psicologia',
        href: 'https://prototipos.vlfcandido.workers.dev/psicologia/', botao: 'Abrir e testar',
        linha: 'Plataforma em que o paciente acha psicólogo com CRP conferido, marca, paga e faz a sessão por vídeo no WhatsApp.',
        alt: 'Plataforma de terapia online de exemplo, com a busca por tema e horário na primeira tela',
      },
      exemplo('site-contabilidade-exemplo', 'Escritório de contabilidade'),
      exemplo('liga-varzea', 'Portal de futebol'),
      exemplo('plataforma-astrologia-exemplo', 'Plataforma de astrologia'),
    ],
  },
  {
    // Decisão do dono em 03/12/2026: a IMOB GLOBAL pediu uma porta própria, e Viveras Life e Acervo são a mesma
    // conversa de tela. Cada um saiu da categoria de antes para não aparecer em duas.
    id: 'ux', nome: 'UI/UX', href: '/trabalhos/ui-ux/',
    resolve: 'A tela que o cliente entende sem explicação, do primeiro rascunho ao protótipo clicável.',
    descricao: 'UI/UX feito por Vinicius Candido: aplicativo de imobiliárias, site de imóveis para estudantes e livro digital de família, com o vídeo ou o protótipo de cada um para abrir e testar.',
    miniaturas: ['imob-global', 'viveras-life', 'acervo-da-familia'],
    avaliacoes: [],
    trabalhos: [
      {
        slug: 'imob-global', nome: 'IMOB GLOBAL', origem: 'cliente', ramo: 'Rede de imobiliárias',
        href: 'https://imob-global-prototipo.pages.dev/', botao: 'Abrir o protótipo', foco: 'centro',
        linha: 'Imobiliárias e corretores da cidade num app só: quem procura acha o imóvel autorizado e escolhe quem atende.',
        alt: 'Tela inicial do aplicativo IMOB GLOBAL, com a busca de imóveis',
      },
      // O vídeo do Viveras Life fica aqui; o site (prévia) entrou em Site e página em 07/12/2026 (viveras-life-site).
      video('viveras-life', {
        nome: 'Viveras Life', origem: 'cliente', ramo: 'Imóveis para estudantes', botao: 'Ver o vídeo de 28 s',
        linha: 'Quem procura quarto na Itália vê o apartamento em 3D, simula o preço com as datas e pede a reserva.',
        alt: 'Viveras Life: o apartamento em 3D e o simulador de preço',
      }),
      video('acervo-da-familia', {
        nome: 'Acervo', origem: 'cliente', ramo: 'Livro de família', botao: 'Ver o vídeo de 30 s',
        linha: 'Conversas, fotos e documentos da família viram capítulos de um livro, sem perder ninguém em menus.',
        alt: 'Acervo: o livro da família aberto no sistema',
      }),
    ],
  },
  {
    // 15/12/2026, dono: "falta isso no nosso portfólio... gerenciamento de redes". Marcas inventadas, fotos CC0, e
    // nenhum número de alcance ou resultado. As páginas saem de redes.ts (a Torra) e redes-marcas.ts (as outras seis).
    id: 'redes', nome: 'Redes sociais', href: '/trabalhos/redes/',
    resolve: 'Posts, legendas e roteiros prontos, com uma grade que tem a cara do seu negócio.',
    descricao: 'Gestão de redes sociais por Vinicius Candido: calendário, posts, legendas, carrosséis e roteiros de reel em exemplos de padaria, hamburgueria, pousada, pilates, pet shop, plantas e imobiliária.',
    miniaturas: ['redes-brasa-baixa', 'redes-pelo-solto', 'redes-mare-mansa'],
    avaliacoes: [],
    trabalhos: [
      {
        slug: 'redes-torra-do-bairro', nome: 'Torra do Bairro', origem: 'exemplo', ramo: 'Padaria',
        href: '/trabalhos/redes/torra-do-bairro/', botao: 'Ver o mês inteiro', foco: 'centro',
        linha: 'Um mês inteiro planejado, com calendário, doze posts, quatro roteiros de reel e dois carrosséis.',
        alt: 'Posts da padaria Torra do Bairro, com um pão de casca grossa, o balcão às 5h e a manteiga na mesa',
      },
      {
        slug: 'redes-eixo', nome: 'Eixo Pilates', origem: 'exemplo', ramo: 'Estúdio de pilates',
        href: '/trabalhos/redes/eixo/', botao: 'Ver a grade', foco: 'centro',
        linha: 'Uma linha vermelha entra no primeiro post e só termina no nono.',
        alt: 'Posts do estúdio Eixo ligados por uma linha vermelha que passa pelas costas e pelos pés',
      },
      {
        slug: 'redes-brasa-baixa', nome: 'Brasa Baixa', origem: 'exemplo', ramo: 'Hamburgueria',
        href: '/trabalhos/redes/brasa-baixa/', botao: 'Ver a grade', foco: 'centro',
        linha: 'A grade inteira parece uma churrasqueira, com o fogo embaixo e a mesa servida em cima.',
        alt: 'Posts da hamburgueria Brasa Baixa, com hambúrgueres em cima e a grelha em chamas embaixo',
      },
      {
        slug: 'redes-pelo-solto', nome: 'Pelo Solto', origem: 'exemplo', ramo: 'Banho e tosa',
        href: '/trabalhos/redes/pelo-solto/', botao: 'Ver a grade', foco: 'centro',
        linha: 'Quem fala em cada post é o cachorro ou o gato, nunca a loja.',
        alt: 'Posts do banho e tosa Pelo Solto, com gatos e cachorros em balões de fala coloridos',
      },
      {
        slug: 'redes-mare-mansa', nome: 'Pousada Maré Mansa', origem: 'exemplo', ramo: 'Pousada na praia',
        href: '/trabalhos/redes/mare-mansa/', botao: 'Ver a grade', foco: 'centro',
        linha: 'A onda sai de um post e continua no outro, como uma tábua de maré.',
        alt: 'Posts da pousada Maré Mansa, com o pôr do sol e uma onda clara que atravessa os três',
      },
      {
        slug: 'redes-porta-azul', nome: 'Porta Azul', origem: 'exemplo', ramo: 'Imobiliária de bairro',
        href: '/trabalhos/redes/porta-azul/', botao: 'Ver a grade', foco: 'centro',
        linha: 'Cada imóvel aparece pelo vão da porta, que abre um pouco mais a cada fileira.',
        alt: 'Posts da imobiliária Porta Azul, com salas e cozinhas vistas por uma porta azul aberta',
      },
      {
        slug: 'redes-mata-miuda', nome: 'Mata Miúda', origem: 'exemplo', ramo: 'Loja de plantas',
        href: '/trabalhos/redes/mata-miuda/', botao: 'Ver a grade', foco: 'centro',
        linha: 'Toda foto leva a plaquinha do vaso, com o cuidado que a planta pede.',
        alt: 'Posts da loja Mata Miúda, com plantas e uma etiqueta de vaso em cada foto',
      },
      {
        slug: 'roteiro-canal-de-jogo', nome: 'O servidor tinha 1 jogador', origem: 'exemplo', ramo: 'Canal de jogos',
        href: '/trabalhos/redes/roteiro-canal-de-jogo/', botao: 'Ler o roteiro', foco: 'centro',
        linha: 'Um episódio de 5 min 31 escrito inteiro, com fala, tela, som, títulos e ideia de capa.',
        alt: 'Capa do roteiro de um episódio para canal de jogo de blocos',
      },
    ],
  },
  {
    // 15/12/2026, dono: "faz uns 6 trabalhos de criação de logo, branding". Marcas inventadas; páginas em marcas.ts.
    id: 'marca', nome: 'Logo e marca', href: '/trabalhos/marca/',
    resolve: 'O desenho do seu nome e tudo o que vem com ele, do cartão à placa da rua.',
    descricao: 'Logo e identidade visual por Vinicius Candido: a ideia do desenho, versões, cores, letra e aplicações em sete marcas inventadas, de sorveteria, peixaria, construtora, clínica do sono, marcenaria, bordado e elétrica.',
    miniaturas: ['marca-cardume', 'marca-faisca', 'marca-tijolo'],
    avaliacoes: [],
    trabalhos: [
      {
        slug: 'marca-segunda-bola', nome: '2ª Bola', origem: 'exemplo', ramo: 'Sorveteria',
        href: '/trabalhos/marca/segunda-bola/', botao: 'Ver a marca', foco: 'centro',
        linha: 'A gota da bola vira o ª.',
        alt: 'Marca da sorveteria de exemplo 2ª Bola, com a gota da bola formando o ª',
      },
      {
        slug: 'marca-cardume', nome: 'Cardume', origem: 'exemplo', ramo: 'Peixaria',
        href: '/trabalhos/marca/cardume/', botao: 'Ver a marca', foco: 'centro',
        linha: 'O C é um cardume, e o peixe do dia nada para o outro lado.',
        alt: 'Papel de embrulho da Cardume, com peixes azuis em fileira e a etiqueta da marca',
      },
      {
        slug: 'marca-tijolo', nome: 'Tijolo', origem: 'exemplo', ramo: 'Reforma e construção',
        href: '/trabalhos/marca/tijolo/', botao: 'Ver a marca', foco: 'centro',
        linha: 'Cada letra foi assentada como parede, com a amarração certa.',
        alt: 'Logo Tijolo pintado num muro de tijolo aparente',
      },
      {
        slug: 'marca-pausa', nome: 'Pausa', origem: 'exemplo', ramo: 'Clínica do sono',
        href: '/trabalhos/marca/pausa/', botao: 'Ver a marca', foco: 'centro',
        linha: 'O U é o botão de pausa e também um rosto dormindo.',
        alt: 'Aviso de porta da clínica Pausa, com um rosto de olhos fechados',
      },
      {
        slug: 'marca-encaixe', nome: 'Encaixe', origem: 'exemplo', ramo: 'Marcenaria',
        href: '/trabalhos/marca/encaixe/', botao: 'Ver a marca', foco: 'centro',
        linha: 'O E é uma junta de madeira, e o cartão se parte em dois e encaixa.',
        alt: 'Placa de madeira da Encaixe pendurada na oficina',
      },
      {
        slug: 'marca-ponto-cheio', nome: 'Ponto Cheio', origem: 'exemplo', ramo: 'Ateliê de bordado',
        href: '/trabalhos/marca/ponto-cheio/', botao: 'Ver a marca', foco: 'centro',
        linha: 'Letras preenchidas fio a fio, com a linha que termina na agulha.',
        alt: 'Logo Ponto Cheio bordado em rosa sobre tecido cru',
      },
      {
        slug: 'marca-faisca', nome: 'Faísca', origem: 'exemplo', ramo: 'Elétrica residencial',
        href: '/trabalhos/marca/faisca/', botao: 'Ver a marca', foco: 'centro',
        linha: 'O acento e a cedilha do nome viraram dois raios.',
        alt: 'Dois cartões da Faísca, um preto e um amarelo, sobre concreto',
      },
    ],
  },
  {
    // A página de vídeo e arte já existe (/trabalhos/criativo/) e mostra todos os vídeos, inclusive os de sistema.
    // Aqui ficam só os que não entram em outra categoria; a porta conta o que a página mostra (o teste confere).
    // 11/12/2026, dono: a ilustração ficava escondida no fim de 20 vídeos. Antes: uma porta só, 'Vídeo e arte'.
    id: 'video', nome: 'Vídeo', href: '/trabalhos/criativo/', contagem: contagemDosVideos(),
    resolve: 'Anúncio, reel e vídeo do seu produto, do roteiro ao arquivo final.',
    miniaturas: ['reel-sainte-chapelle', 'casa-norte', 'assinatura-padaria'],
    avaliacoes: [],
    trabalhos: [
      video('reel-sainte-chapelle', {
        nome: 'Sainte Chapelle', origem: 'cliente', ramo: 'Reel de viagem', botao: 'Ver o vídeo de 45 s',
        linha: 'O material gravado virou um passeio por Paris, com corte no ritmo da fala e legenda queimada.',
        alt: 'Reel da Sainte Chapelle com legenda queimada',
      }),
      video('casa-norte', {
        nome: 'Casa Norte', origem: 'exemplo', ramo: 'Filme de produto', botao: 'Ver o vídeo de 40 s',
        linha: 'O painel, o WhatsApp e a loja de um atacado inventado, vendendo do mesmo estoque numa peça só.',
        alt: 'Painel do sistema da Casa Norte com o pedido faturado',
      }),
      video('assinatura-padaria', {
        nome: 'Torra do Bairro', origem: 'exemplo', ramo: 'Story de padaria', botao: 'Ver o vídeo de 6 s',
        linha: 'A padaria queria vender assinatura: o horário da entrega virou o argumento do anúncio.',
        alt: 'Story da padaria Torra do Bairro com o selo de preço',
      }),
      video('reels-pilates', {
        nome: 'Estúdio Alonga', origem: 'exemplo', ramo: 'Reel de pilates', botao: 'Ver o vídeo de 9 s',
        linha: 'Três cenas para encher a aula experimental: a dor, a grade da semana e o convite no WhatsApp.',
        alt: 'Reel do Estúdio Alonga com a grade de horários da semana',
      }),
      video('anuncio-app-lembrina', {
        nome: 'Lembrina', origem: 'exemplo', ramo: 'Anúncio de aplicativo', botao: 'Ver o vídeo de 30 s',
        linha: 'A reunião da escola passou no meio de 300 mensagens: o anúncio começa nessa culpa.',
        alt: 'Anúncio do aplicativo Lembrina',
      }),
      video('documentario-rio-saara', {
        nome: 'O rio sob o Saara', origem: 'exemplo', ramo: 'Mini documentário', botao: 'Ver o vídeo de 26 s',
        linha: 'Um fato grande em 26 segundos, com narração em espanhol.',
        alt: 'Tubos gigantes de concreto no deserto do Saara',
      }),
    ],
  },
  {
    // 11/12/2026, dono: porta própria para o que é imagem parada. Peça nova entra com `tipo`; com o segundo tipo, o
    // filtro aparece sozinho. As imagens são geradas com IA, e a página não diz nem sugere que foram feitas à mão.
    id: 'arte', nome: 'Arte e design', href: '/trabalhos/arte/', contagem: 'Ilustração, planner e slides',
    resolve: 'A imagem que dá cara ao seu livro, à sua marca e ao seu material.',
    descricao: 'Arte e design de Vinicius Candido: ilustração de livro com o mesmo personagem em várias cenas, planner em PDF para imprimir e apresentação em PowerPoint para editar.',
    miniaturas: ['vigia-na-ronda', 'vigia-na-cripta', 'cidade-do-vigia'],
    avaliacoes: [],
    trabalhos: [
      {
        slug: 'vigia-na-ronda', nome: 'O vigia, na ronda', origem: 'exemplo', ramo: 'Personagem de livro', tipo: 'Ilustração',
        href: '/trabalhos/criativo/vigia-da-noite/', botao: 'Ver as ilustrações', foco: 'centro',
        linha: 'O personagem de referência: rosto, roupa, chaves e lanterna que se repetem no livro inteiro.',
        alt: 'O vigia com gibão azul e capuz escuro, erguendo a lanterna na rua de pedra',
      },
      {
        slug: 'vigia-na-cripta', nome: 'O vigia, na cripta', origem: 'exemplo', ramo: 'Cena de livro', tipo: 'Ilustração',
        href: '/trabalhos/criativo/vigia-da-noite/', botao: 'Comparar as duas cenas', foco: 'centro',
        linha: 'O mesmo homem em outra pose e outra luz, com a mesma cicatriz na testa.',
        alt: 'O mesmo vigia ajoelhado na beira da escada da cripta, com a lanterna no chão',
      },
      {
        slug: 'cidade-do-vigia', nome: 'A cidade do vigia', origem: 'exemplo', ramo: 'Cenário de livro', tipo: 'Ilustração',
        href: '/trabalhos/criativo/vigia-da-noite/', botao: 'Ver o cenário inteiro', foco: 'centro',
        linha: 'Uma cidade de 1430 antes do amanhecer: história nas casas e na torre, fantasia no céu.',
        alt: 'Cidade murada à beira do rio, com a torre em obra e uma única janela acesa',
      },
      {
        slug: 'planner-casa-em-obra', nome: 'Casa em Obra', origem: 'exemplo', ramo: 'Planner em PDF', tipo: 'E-book e planner',
        href: '/trabalhos/arte/planner-casa-em-obra/', botao: 'Folhear o planner', foco: 'centro',
        linha: 'Oito páginas para organizar a reforma, com as abas da trena funcionando como links.',
        alt: 'Três páginas do planner Casa em Obra: a capa com a planta, o dinheiro e a ordem dos serviços',
      },
      {
        slug: 'apresentacao-mare-fria', nome: 'Maré Fria', origem: 'exemplo', ramo: 'Apresentação em PowerPoint', tipo: 'Apresentação',
        href: '/trabalhos/arte/apresentacao-mare-fria/', botao: 'Ver os 8 slides', foco: 'centro',
        linha: 'Oito slides editáveis para pedir investimento, ligados por uma linha de maré que não quebra.',
        alt: 'Três slides da apresentação Maré Fria: a capa com o mar, a comparação de custo e o gráfico de temperatura',
      },
    ],
  },
]

/** As categorias cuja página este módulo monta (a de vídeo é /trabalhos/criativo/, que já existia). */
export const CATEGORIAS_COM_PAGINA: readonly Categoria[] = CATEGORIAS.filter((c) => c.id !== 'video')

/** Rótulo do selo de origem no cartão. */
export const ROTULO_DA_ORIGEM: Record<Origem, string> = {
  cliente: 'Cliente real',
  exemplo: 'Exemplo',
  proprio: 'Produto próprio',
}

/**
 * Texto da contagem da porta: quantos trabalhos a categoria tem e quantos são de cliente.
 *
 * @param categoria uma entrada de `CATEGORIAS`.
 * @returns por exemplo "7 trabalhos, 3 de cliente"; sem cliente, só "3 trabalhos".
 */
export function contagemDaPorta(categoria: Categoria): string {
  if (categoria.contagem) return categoria.contagem
  const total = categoria.trabalhos.length
  const deCliente = categoria.trabalhos.filter((t) => t.origem === 'cliente').length
  return deCliente ? `${total} trabalhos, ${deCliente} de cliente` : `${total} trabalhos`
}

const POR_EXTENSO = ['nenhum', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis',
  'dezessete', 'dezoito', 'dezenove', 'vinte']

/**
 * Frase que diz do que a categoria é feita, para a linha de abertura da página.
 *
 * @param categoria uma entrada de `CATEGORIAS`.
 * @returns por exemplo "Três trabalhos de cliente e quatro exemplos para abrir e testar."
 */
export function composicaoDaCategoria(categoria: Categoria): string {
  const conta = (o: Origem) => categoria.trabalhos.filter((t) => t.origem === o).length
  const partes: string[] = []
  const deCliente = conta('cliente'), exemplos = conta('exemplo'), proprios = conta('proprio')
  if (deCliente) partes.push(`${POR_EXTENSO[deCliente]} ${deCliente === 1 ? 'trabalho' : 'trabalhos'} de cliente`)
  if (exemplos) partes.push(`${POR_EXTENSO[exemplos]} ${exemplos === 1 ? 'exemplo' : 'exemplos'}`)
  if (proprios) partes.push(`${POR_EXTENSO[proprios]} ${proprios === 1 ? 'produto próprio' : 'produtos próprios'}`)
  const lista = partes.length > 1 ? `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}` : partes[0]
  return `${lista.charAt(0).toUpperCase()}${lista.slice(1)} para abrir e ver.`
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

/**
 * Protótipos da faixa da home, na ordem (15/12/2026, escolha do dono: "os mais bonitos"). Antes a faixa mostrava
 * sozinha os seis mais novos (09/12/2026); agora entra quem chama mais atenção, e trocar é mexer só nesta lista.
 * Cada um tem a tela grande em public/trabalhos/img/capa/<slug>.webp (scripts/capturar-vitrine.py).
 */
export const PROTOTIPOS_NA_HOME = [
  'loja-moda-exemplo',
  'atletica-associados-exemplo',
  'sistema-ingressos-exemplo',
  'pet-shop-whatsapp-ia-exemplo',
  'portal-veiculos-exemplo',
  'plataforma-nautica-exemplo',
] as const

/**
 * Monta a faixa de protótipos da home a partir de `PROTOTIPOS_NA_HOME`.
 *
 * @returns cada trabalho com a categoria dele, na ordem da lista.
 */
export function prototiposDaHome(): { trabalho: Trabalho; categoria: Categoria }[] {
  return PROTOTIPOS_NA_HOME.map((slug) => {
    for (const categoria of CATEGORIAS) {
      const trabalho = categoria.trabalhos.find((t) => t.slug === slug)
      if (trabalho) return { trabalho, categoria }
    }
    throw new Error(`categorias: o protótipo ${slug} não está em nenhuma categoria`)
  })
}
