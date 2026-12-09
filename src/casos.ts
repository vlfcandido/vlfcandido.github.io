// Página de case de cada projeto (redesenho de 08/10/2026, auditoria site-reorg/02-telas-projetos.md).
// A moldura é a mesma para todos (cabeçalho, faixa de status, régua de números, papel, história, fonte);
// o que muda é a peça principal: cada projeto tem a sua, feita para o que ele precisa provar, e nenhuma
// se repete (o teste em casos.test.ts trava isso).
// Regra de conteúdo: só o que está no banco de provas. Dado de exemplo dentro de uma peça leva rótulo
// (`ficticio`). Nada de valor de operação de mercado, nome interno de empresa ou do repositório da IA local.

/** Peça principal de um case. Cada id é usado por um projeto só. */
export type IdPeca =
  | 'caderno-decisoes'
  | 'sala-de-controle'
  | 'terminal-cota'
  | 'balcao-extrato'
  | 'envelope-injecao'
  | 'diff-com-nota'
  | 'modal-aprovacao'
  | 'raio-x'
  | 'folha-especime'
  | 'ficha-laboratorio'
  | 'recorte-imprensa'
  | 'ficha-lead'
  | 'conversa-whatsapp'
  | 'arvore-conversa'
  | 'funil-qualificacao'
  | 'relogio-lead'
  | 'barras-status'
  | 'mesa-diagnostico'
  | 'diario-de-obra'
  | 'tabuleiro-puzzle'
  | 'planta-reserva'

/** Número da régua: sem origem não existe (a origem é obrigatória no tipo e conferida no teste). */
export interface NumeroCase {
  valor: string
  rotulo: string
  /** De onde o número vem: "rodado em 07/10/2026", "MobileTime, 12/06/2026"... */
  origem: string
  url?: string
}

/** Tom da faixa de status: `vivo` (no ar, em uso), `atencao` (MVP, simulação) ou `neutro`. */
export type TomStatus = 'vivo' | 'atencao' | 'neutro'

/** Bloco de texto corrido do case. */
export interface TrechoCase {
  titulo: string
  texto: string
}

/**
 * Desenho de uma função do projeto, na seção "O que tem dentro". Cada id tem um SVG feito à mão em
 * `components/case/OQueTemDentro.tsx`; o `Record` de lá obriga a desenhar todo id novo.
 */
export type IdDesenhoFuncao =
  | 'planta'
  | 'vista-3d'
  | 'preco-posto'
  | 'reserva-cartao'
  | 'area-cliente'
  | 'obra-instagram'
  | 'contagem'
  | 'duas-linguas'

/** Uma função que o projeto tem por dentro: o desenho, o nome e uma linha curta em português simples. */
export interface Funcionalidade {
  desenho: IdDesenhoFuncao
  titulo: string
  linha: string
}

/** Tudo o que a página de case precisa além do que a galeria já tem em `projetos.ts`. */
export interface CaseDetalhe {
  slug: string
  peca: IdPeca
  /** Título da seção da peça principal: diz o que a peça mostra, não o nome do componente. */
  tituloPeca: string
  /** Uma frase de leitura da peça, embaixo dela. */
  legendaPeca: string
  /** Texto do rótulo quando a peça usa dado de exemplo. Peça com dado inventado sem rótulo não passa no teste. */
  ficticio?: string
  status: { texto: string; tom: TomStatus }
  /** Período, quando há (casos de empresa). */
  periodo?: string
  /** De 0 a 3 números, cada um com a origem. */
  regua: NumeroCase[]
  /** O que foi meu e, separado, o que não foi (ou o que não posso contar). */
  papel: { meu: string; resto?: string }
  historia: TrechoCase[]
  /** "O que deu errado" ou "o que falta": obrigatório em projeto próprio que não está no ar. */
  falta?: string[]
  /**
   * "O que tem dentro" (08/12/2026, pedido do dono: os cases mostravam pouco do que o projeto faz). De 6 a 8
   * funções, cada uma com um desenho. A grade aparece logo depois da peça principal.
   */
  funcionalidades?: Funcionalidade[]
  /** Mostra o diagrama "Como as peças conversam" no fim, quando ele acrescenta algo à peça. */
  comDiagrama?: boolean
  /** Mostra os prints reais em bloco próprio (ampliáveis), quando a peça não os usa. */
  comPrints?: boolean
}

const VERTIGO_BLIP = 'https://www.blip.ai/partners/en/experts/vertigo-tecnologia/'
const MATERIA_WIV = 'https://www.mobiletime.com.br/noticias/12/06/2026/wiv-5-milhoes/'
const PREVIA_VIVERAS = 'https://viveras-previa.vlfcandido.workers.dev/'

/**
 * Detalhe de todos os cases, na mesma ordem da galeria. É função para nada rodar ao importar o módulo.
 *
 * @returns um `CaseDetalhe` por projeto da galeria.
 */
export function listarCasos(): CaseDetalhe[] {
  return [
    {
      // 23/10/2026: trabalho para cliente, com a mesa de diagnóstico como peça. Sem valor e sem prazo no laudo:
      // preço de proposta de cliente não é conteúdo público.
      // 23/10/2026 (correção final 3, regra do dono): nada aqui aponta para o cliente nem para o segmento dele.
      // Saíram as menções à loja, ao tipo de loja e a quem responde por ela; fica o método, o que se mediu e o número.
      slug: 'loja-virtual',
      peca: 'mesa-diagnostico',
      tituloPeca: 'Como o diagnóstico virou orçamento',
      legendaPeca: 'Cada bloco do escopo sai de um achado medido.',
      status: { texto: 'Entregue · automação completa', tom: 'vivo' },
      regua: [
        {
          valor: 'quase 17 mil',
          rotulo: 'produtos no catálogo · cerca de 2 mil na vitrine',
          origem: 'catálogo do ERP × vitrine, 20/10/2026',
        },
        { valor: 'mais de 3 mil', rotulo: 'com estoque e sem poder vender', origem: 'catálogo do ERP × vitrine, 20/10/2026' },
        {
          valor: '2',
          rotulo: 'sistemas de medição no mesmo site (GTM e GA4), com risco de contar duas vezes',
          origem: 'leitura pública, 22/10/2026',
        },
      ],
      papel: {
        meu: 'Diagnóstico, escopo, orçamento e a automação entregue.',
        resto: 'A operação, o catálogo e o ERP não são meus; aqui vai só o que o diagnóstico mediu.',
      },
      historia: [
        {
          titulo: 'O pedido',
          texto:
            'O pedido chegou por uma plataforma de freelas, com o problema descrito em uma linha. Antes de falar em valor, marquei a conversa que daria o diagnóstico.',
        },
        {
          titulo: 'Acesso e varredura',
          texto:
            'Com a autorização de quem responde pela operação, abri o painel e li o catálogo do ERP. Depois veio a varredura: produto a produto, o que está cadastrado, o que tem estoque e o que aparece na vitrine.',
        },
        {
          titulo: 'O laudo virou escopo',
          texto:
            'O laudo mostrou a cadeia travada em dois elos e dois sistemas de medição no mesmo site. Cada achado virou um bloco de escopo, fechado por mensagem, e a entrega foi inteira pelo WhatsApp.',
        },
      ],
    },
    {
      // 09/11/2026: segundo trabalho para cliente, com o diário de obra como peça. Os números saem do dossiê do
      // projeto (escopo, estado e histórico): catálogo, compra de teste, medição da home e opções de frete.
      // Sem valor de contrato, sem acesso, sem e-mail, sem telefone e sem nome de pessoa: o case fica no que
      // o cliente já vê na loja e no que foi medido.
      slug: 'limey-atacado',
      peca: 'diario-de-obra',
      tituloPeca: 'A reforma, camada por camada',
      legendaPeca: 'Cada etapa tem o antes, o depois e a medida do dia em que fechou.',
      // 02/12/2026: a loja abriu ao público e as duas etapas foram entregues. Antes: 'No ar em manutenção durante a
      // virada; 1ª etapa entregue.' (tom atencao).
      status: { texto: 'No ar em limeyatacado.com; as duas etapas entregues.', tom: 'vivo' },
      periodo: 'out/2026 a dez/2026',
      regua: [
        { valor: '1.033', rotulo: 'produtos à venda, contra 11 no começo', origem: 'catálogo do site, 29/10/2026' },
        {
          valor: '17 → 14',
          rotulo: 'baixa de estoque nos dois sites na compra de teste',
          origem: 'compra de teste de 3 pacotes, 29/10/2026',
        },
        {
          valor: '7.972 / 7.968',
          rotulo: 'altura da home no PC, medida contra o protótipo',
          origem: 'medição da home, 09/11/2026',
        },
      ],
      papel: {
        meu: 'Projeto e execução: segurança, estoque, catálogo, tema próprio, vitrine, checkout e o protótipo que veio antes da loja.',
        resto: 'O catálogo, o ERP, a operação e o outro site são do cliente. Aqui vão só as medidas do que foi feito.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto:
            'A loja de atacado não vinha vendendo. O escopo fechou em duas etapas: segurança, estoque e medição primeiro; a reformulação da loja depois. Funcionalidade nova só entra depois de orçada.',
        },
        {
          titulo: 'A loja destravada',
          texto:
            'A integração do Woo apontava para a empresa antiga depois da troca de CNPJ, e o estoque morava na empresa nova. Refeita na empresa certa, sem tocar no outro site. Compra de teste de 3 pacotes: o site foi de 17 para 14, o outro site acompanhou em menos de um minuto, e o cancelamento devolveu os dois a 17. O catálogo saiu de 11 para 1.033 produtos, com foto, nome, categoria e preço de pacote puxados do outro site da loja; o Vestuar segue como a fonte da verdade do estoque. Setenta e sete categorias vazias foram apagadas, 72 pedidos em aberto de 2022 a janeiro de 2025 cancelados, e o nome antigo saiu do site e dos e-mails.',
        },
        {
          titulo: 'O desenho virou tema',
          texto:
            'O cliente rejeitou a primeira versão por estimativa e mandou o desenho em PDF, com o HTML de origem e as fontes embutidas. O protótipo foi medido contra esse desenho bloco a bloco: a diferença média caiu de 47,9% para 31%, e as âncoras fecharam com poucos pixels. Sobre ele foi escrito o tema próprio, sem page builder, ativado na loja. A home do tema ficou a 4 px do protótipo no PC e a 19 px no celular.',
        },
        {
          titulo: 'Da vitrine ao pedido',
          texto:
            'A vitrine recebeu filtros de Tamanho, Cor, Grupo e Mais filtros em gaveta, busca com texto próprio no celular e carregamento em levas de 16. No carrinho, o frete passou a ser cotado ali: Correios, Jadlog, Azul e JeT pelo Melhor Envio, mais a TDS pela tabela e a excursão, com a mais barata primeiro. O fechamento virou quatro passos, com endereço obrigatório e Pix ou cartão. Antes do tema, o protótipo navegável já estava publicado em Cloudflare Workers para abrir no celular.',
        },
        {
          titulo: 'A loja aberta',
          texto:
            'Com a loja aberta ao público, o frete foi calibrado pelas folhas de peso do galpão, o painel de pedidos passou a ter a trilha de situação com "Confirmar pagamento" e "Informar valor do frete", e a medição entrou no ar: GA4, GTM, Pixel da Meta e o feed do Google Shopping com o preço por peça. A equipe recebeu um tutorial em vídeo de como editar um pedido no painel.',
        },
      ],
      // 02/12/2026: antes a lista dizia que a medição e o backup esperavam acesso e que a loja estava em manutenção.
      falta: [
        'A medição já está no ar (GA4, GTM, Pixel da Meta e o feed do Google Shopping); falta a primeira campanha, que é decisão do cliente.',
        'O backup diário do banco roda no servidor; o dos arquivos espera uma conta de armazenamento da loja.',
        'O Pix com taxa fixa espera a conta do meio de pagamento, aberta pelo cliente.',
      ],
    },
    {
      // 03/12/2026: case do Puzzle5, com o tabuleiro como peça. Nasceu como PlayLink, virou Match5 e depois Puzzle5.
      // Os números saem do painel do evento durante Thessaloniki; não existe fechamento oficial depois da festa de
      // 29/11. A peça usa nomes e peças de exemplo, e o rótulo `ficticio` diz isso na página.
      slug: 'puzzle5',
      peca: 'tabuleiro-puzzle',
      tituloPeca: 'O encaixe, do celular ao telão',
      legendaPeca: 'Cada participante recebe uma peça, e a ponta livre só aceita quem veio de outro país.',
      ficticio: 'Nomes, peças e contagem do tabuleiro são de exemplo. Os números do evento estão na régua acima.',
      status: { texto: 'No ar em Thessaloniki e na preparação de Budva', tom: 'vivo' },
      periodo: 'out/2026 a dez/2026',
      regua: [
        {
          valor: '282',
          rotulo: 'pessoas no evento de Thessaloniki, com 71 pares formados',
          origem: 'painel do evento, 29/11/2026',
        },
        { valor: '17', rotulo: 'países em jogo ao mesmo tempo', origem: 'painel do evento, 27/11/2026' },
        { valor: '8', rotulo: 'idiomas na tela do participante e no telão', origem: 'entrega de 27/11/2026' },
      ],
      papel: {
        meu: 'Protótipo, sistema, painel da organizadora, telão, mural de fotos, cartazes e vídeos do evento.',
        resto:
          'A produção dos eventos, o balcão de credenciais e as artes do evento são da Aerobic5. Aqui vai o que o sistema fez e o que o painel mediu.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto:
            'O evento junta ginastas de dezenas de países que não se conhecem e não têm com quem falar. A proposta inicial pareava metades de imagem, e a própria cliente viu o furo antes da reunião. Ela pediu o quebra-cabeça, porque só ele garante uma peça única por participante.',
        },
        {
          titulo: 'O protótipo na mesma noite',
          texto:
            'No mesmo dia saiu um protótipo com o celular do participante e o telão lado a lado. A aba da organizadora trazia um simulador que respondia a pergunta dela sobre quem ficaria sem par. Na reunião do dia seguinte ela aprovou e ajustou o tamanho de cada quadro.',
        },
        {
          titulo: 'O primeiro teste de verdade',
          texto:
            'A festa de Halloween foi o primeiro uso real, com 28 peças e cerca de 50 pessoas. O teste com 5 pessoas formou o primeiro par em menos de 2 minutos. A festa mostrou o que faltava, do leitor de QR que falhava no iPhone ao código longo demais, e cada item virou correção na semana seguinte.',
        },
        {
          titulo: 'Thessaloniki',
          texto:
            'De 25 a 29 de novembro o jogo rodou no evento internacional. No pico foram 282 pessoas e 71 pares, e o prêmio saiu para 164 pessoas. No meio do evento ela trocou o nome para Puzzle5, porque o público dizia "deu puzzle" e ela não queria a comparação com aplicativo de namoro.',
        },
        {
          titulo: 'O que o evento ensinou',
          texto:
            'Juiz não podia cair no quadro dos ginastas, adulto do board não podia parear com atleta, e as duas modalidades não se cruzavam no ginásio. Cada quadro passou a ter regra própria, e o coringa virou botão no painel para a organizadora resolver sozinha, sem esperar por mim.',
        },
      ],
    },
    {
      // 08/12/2026, pedido do dono: "o projeto do viveras tem 3d, locação de quartos… tudo isso precisa de alguma
      // forma limpa com svg… estar no site, se não fica muito raso e não mostra nossa expertise". É a amostra do
      // case que mostra o projeto por dentro: a peça é a planta com a reserva, e a grade "O que tem dentro" lista
      // as funções. Tudo aqui foi lido na prévia pública em 08/12/2026: quartos, postos, preços, passos da reserva
      // e os tempos até a faculdade. O bloqueio de 72 h vem do plugin. O estado de cada posto na peça é de exemplo.
      // Regra de escrita do case: frase curta, sem travessão e sem dois-pontos no meio da frase (o teste confere).
      slug: 'viveras-life',
      peca: 'planta-reserva',
      tituloPeca: 'A planta que vira reserva',
      legendaPeca: 'Cada quarto abre os postos de cama com o preço, e o pedido segue os quatro passos da reserva.',
      ficticio:
        'O estado de cada posto é de exemplo, e o desenho é um esquema. A planta real e a vista 3D de cada quarto estão na prévia do site.',
      status: { texto: 'Prévia no ar, ainda fora do domínio da cliente. A residência abre em julho de 2027.', tom: 'atencao' },
      regua: [
        {
          valor: '22',
          rotulo: 'postos de cama em 15 quartos, cada um reservado sozinho',
          origem: 'prévia do site, 08/12/2026',
          url: PREVIA_VIVERAS,
        },
        { valor: '72 h', rotulo: 'de bloqueio do posto a cada pedido de reserva', origem: 'plugin de reservas, 08/12/2026' },
        { valor: '2', rotulo: 'línguas no site, italiano e inglês', origem: 'prévia do site, 08/12/2026', url: PREVIA_VIVERAS },
      ],
      papel: {
        meu: 'Site, tema próprio, plugin de reservas, planta interativa, tabela de preços e o conteúdo em italiano e inglês.',
        resto: 'A obra e as fotos são da cliente. A operação da residência também é dela.',
      },
      funcionalidades: [
        { desenho: 'planta', titulo: 'Planta interativa', linha: 'Toque um quarto e veja as camas e os móveis.' },
        { desenho: 'vista-3d', titulo: 'Vista 3D do quarto', linha: 'Cada quarto tem a sua vista de cima, já mobiliada.' },
        { desenho: 'preco-posto', titulo: 'Preço por posto', linha: 'Valor por cama, com o desconto da bolsa DSU ao lado.' },
        { desenho: 'reserva-cartao', titulo: 'Reserva com cartão', linha: 'O pagamento acontece na página segura do Stripe.' },
        { desenho: 'area-cliente', titulo: 'Área do cliente', linha: 'Pedidos e recibos ficam guardados para o estudante.' },
        { desenho: 'obra-instagram', titulo: 'Obra no Instagram', linha: 'A grade puxa sozinha os posts da residência.' },
        { desenho: 'contagem', titulo: 'Contagem até a abertura', linha: 'Os meses que faltam até julho de 2027, na capa.' },
        { desenho: 'duas-linguas', titulo: 'Italiano e inglês', linha: 'O site inteiro troca de língua num toque.' },
      ],
      historia: [
        {
          titulo: 'O problema',
          texto:
            'A residência fica em Dalmine, perto da Engenharia da UniBg, e abre em julho de 2027. O prédio ainda está em obra, e parte dos estudantes chega de outro país. O site precisava mostrar cada quarto e deixar reservar a cama certa de longe.',
        },
        {
          titulo: 'A planta de verdade',
          texto:
            'A planta do site é a do prédio, com os dois andares. A pessoa toca um quarto e vê os postos de cama e a disposição dos móveis numa vista 3D. Um filtro separa os quartos de uma cama dos quartos de duas.',
        },
        {
          titulo: 'Preço por posto',
          texto:
            'O aluguel é por posto de cama, com as contas incluídas e banheiro próprio em cada quarto. A singola sai por €595 por mês e a doppia por €435 por posto. Na doppia cada posto se reserva sozinho, então 15A e 15B são dois pedidos. Quem tem bolsa DSU paga €525 na singola e €383,83 por posto na doppia.',
        },
        {
          titulo: 'A reserva',
          texto:
            'A pessoa escolhe o posto pela planta ou pela lista e vê na hora quais estão livres. Paga a reserva com cartão na página segura do Stripe. A equipe verifica o pedido e a confirmação chega por e-mail. Pedidos e recibos ficam na área do cliente.',
        },
        {
          titulo: 'A obra à vista',
          texto:
            'A capa conta os meses até a abertura. Uma grade mostra os posts do Instagram da residência, e a linha do tempo acompanha a fachada, o telhado, os 75 kW de fotovoltaico e os interiores. Outra página mostra o caminho até a Engenharia, com 7 minutos de bicicleta ou 23 a pé.',
        },
        {
          titulo: 'Por dentro',
          texto:
            'É WordPress com um tema próprio e um plugin feito para a residência. O plugin guarda os quartos com os seus postos e os períodos de aluguel. A disponibilidade sai por posto, e cada pedido de reserva bloqueia o posto por 72 horas.',
        },
      ],
      falta: [
        'O site está na prévia e falta apontar o domínio da cliente.',
        'O pagamento de verdade espera a conta Stripe da cliente.',
        'A grade do Instagram passa a se atualizar sozinha quando o site for publicado.',
      ],
    },
    {
      slug: 'sicoob',
      peca: 'recorte-imprensa',
      tituloPeca: 'O que a matéria publicou',
      legendaPeca: 'As anotações a lápis são minhas; o texto entre aspas é da matéria.',
      // 15/10/2026 (revisor, rodada 2): repetia o resultado logo acima. Antes 'Em uso pelas equipes das cooperativas, segundo a matéria.'
      status: { texto: 'Em uso, segundo a MobileTime (17/07/2026).', tom: 'vivo' },
      regua: [],
      papel: {
        meu: 'Sou engenheiro de IA sênior no Sicoob e lidero tecnicamente a frente de IA do assistente de investimentos.',
        resto: 'Modelo, dados, plataforma e time ficam dentro da empresa. Aqui vai só o que a matéria publicou.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto: 'As equipes das cooperativas precisavam de apoio rápido e confiável no atendimento consultivo de investimentos.',
        },
        {
          titulo: 'O que existe hoje',
          // 15/10/2026 (revisor, rodada 2): saiu o fim 'Quem usa são as equipes das cooperativas, no atendimento.' (o recorte já diz).
          texto:
            'Um assistente com três agentes, cada um com uma tarefa: um encaminha a pergunta, um responde sobre investimentos e um cuida das perguntas frequentes.',
        },
      ],
    },
    {
      slug: 'contabilizei',
      peca: 'ficha-lead',
      tituloPeca: 'Um lead, do primeiro oi à cobrança',
      legendaPeca: 'O orquestrador passa a conversa para o agente certo a cada etapa; quando é hora de gente, entrega ao time humano.',
      ficticio: 'Exemplo ilustrativo: não é a tela, o texto nem o dado da Contabilizei.',
      status: { texto: 'Trabalho de 2025 a mar/2026. Sem matéria pública, então sem número aqui.', tom: 'neutro' },
      periodo: '2025 a mar/2026',
      regua: [],
      papel: {
        // Cargo incluído em 08/10/2026 (decisão dele). Antes: 'Trabalhei no backend em Python, no handoff (...)'.
        meu: 'Como arquiteto sênior de IA, trabalhei no backend em Python, no handoff automático para o time humano e nas integrações com WhatsApp e CRM.',
        resto: 'Volume, prompts, telas e dados de clientes são da empresa e não saem daqui.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto: 'O time de vendas precisava de ajuda no primeiro contato e na qualificação de quem chegava interessado.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um vendedor de IA no WhatsApp para uma contabilidade digital: um orquestrador e 8 agentes especializados, feitos com Google ADK e Gemini no Vertex AI, que qualificam o lead, apresentam planos, simulam taxas e geram a cobrança.',
        },
      ],
    },
    {
      slug: 'prefeitura-franca',
      peca: 'conversa-whatsapp',
      tituloPeca: 'A dúvida resolvida no WhatsApp, sem fila',
      legendaPeca: 'A pessoa pergunta, escolhe no menu e recebe a resposta; se precisar, vai para um atendente.',
      ficticio: 'Conversa ilustrativa: o fluxo é do tipo publicado no case, o texto é exemplo.',
      status: { texto: 'Case publicado pela Vertigo.', tom: 'vivo' },
      regua: [
        { valor: '4,6 / 5', rotulo: 'nota da Vertigo no diretório oficial de parceiros Blip', origem: 'blip.ai', url: VERTIGO_BLIP },
      ],
      papel: {
        meu: 'Liderava o time de projetos Blip da Vertigo, que entregou este chatbot.',
        resto: 'A Vertigo é parceira certificada Blip; a Secretaria de Saúde de Franca é a cliente.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto: 'A Secretaria de Saúde respondia à mão um volume alto de dúvidas repetidas da população.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um chatbot de WhatsApp na plataforma Blip que responde as dúvidas repetidas da Saúde e deixa a equipe com o que precisa de gente.',
        },
      ],
    },
    {
      slug: 'wiv',
      peca: 'arvore-conversa',
      tituloPeca: 'Onde a conversa trava',
      legendaPeca: 'A espessura do galho é o volume que passa; o vermelho é onde as pessoas desistem.',
      ficticio: 'Árvore e percentuais ilustrativos; os totais da régua são os da plataforma.',
      status: { texto: 'Números da plataforma, segundo a MobileTime.', tom: 'neutro' },
      regua: [
        { valor: '5 milhões', rotulo: 'de conversas analisadas pelo Waizer', origem: 'MobileTime, 12/06/2026', url: MATERIA_WIV },
        { valor: '300+', rotulo: 'robôs de atendimento monitorados', origem: 'MobileTime, 12/06/2026', url: MATERIA_WIV },
      ],
      papel: {
        // Atualizado em 08/10/2026 (ele confirmou as duas partes). Antes: 'Trabalhei no Waizer, a ferramenta de
        // análise de conversas da Wiv, e liderei projetos de chatbot para clientes da plataforma.'
        meu: 'No Waizer, construí o backend da análise de conversas (APIs e processamento em Python que leem as conversas e montam os indicadores) e a camada de IA que classifica intenção, abandono e qualidade do robô. Também liderei projetos de chatbot para clientes da plataforma.',
        resto: 'A plataforma e os números são da Wiv.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto: 'Empresas com vários robôs de atendimento não sabiam onde as conversas travavam.',
        },
        {
          titulo: 'O que o Waizer faz',
          texto:
            'Lê as conversas dos robôs e aponta o que melhorar: o passo em que as pessoas desistem, a pergunta que o robô não entende, o caminho que ninguém usa.',
        },
      ],
    },
    {
      slug: 'araguaia',
      peca: 'funil-qualificacao',
      tituloPeca: 'Do contato ao time comercial',
      legendaPeca: 'Cada degrau é uma pergunta do robô; quem chega ao fim vai para o comercial já com contexto.',
      ficticio: 'Perguntas ilustrativas: o case público não traz o roteiro.',
      status: { texto: 'Case publicado pela Vertigo.', tom: 'vivo' },
      regua: [{ valor: '4,6 / 5', rotulo: 'nota da Vertigo no diretório oficial de parceiros Blip', origem: 'blip.ai', url: VERTIGO_BLIP }],
      papel: {
        meu: 'Liderava o time de projetos Blip da Vertigo, que entregou este chatbot.',
        resto: 'A Araguaia, de fertilizantes, é a cliente.',
      },
      historia: [
        {
          titulo: 'O problema',
          texto: 'O time comercial precisava de mais contatos qualificados chegando pelo atendimento digital.',
        },
        {
          titulo: 'O que foi feito',
          texto: 'Um chatbot de atendimento e captação na Blip que conversa com quem chega e passa o contato qualificado para o CRM. O case publicado fala em mais leads com o chatbot, sem dar o percentual; por isso, aqui, sem número.',
        },
      ],
    },
    {
      slug: 'aprovaos',
      peca: 'caderno-decisoes',
      tituloPeca: 'Caderno de decisões',
      legendaPeca: 'Toque numa decisão para ver a tela em que ela aparece.',
      status: { texto: 'MVP em desenvolvimento, sem usuário pagante.', tom: 'atencao' },
      comPrints: true,
      regua: [
        { valor: '1.603', rotulo: 'testes automáticos passando, com CI verde', origem: 'rodados em 07/10/2026', url: 'https://github.com/vlfcandido/aprovaos' },
        { valor: '53', rotulo: 'decisões de arquitetura registradas', origem: 'repositório público', url: 'https://github.com/vlfcandido/aprovaos' },
      ],
      papel: { meu: 'Projeto meu, do zero: produto, arquitetura, código e testes.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'Concurseiro precisa de plano de estudo que se ajusta ao desempenho, não de lista fixa.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um SaaS de estudos com login, agentes feitos com Google ADK e Gemini e revisão espaçada. O ponto mais delicado é a IA: nada do que ela gera chega ao aluno sem passar por validação antes.',
        },
      ],
      falta: [
        'Ainda não tem aluno pagante: o pagamento existe só como interface.',
        'É MVP. Falta uso real para saber se o plano ajustado ajuda mais que a lista fixa.',
      ],
      comDiagrama: true,
    },
    {
      slug: 'nexus-quant',
      peca: 'sala-de-controle',
      tituloPeca: 'Os riscos, um por um',
      legendaPeca: 'Cada cartão é um jeito de um sistema de ordens dar errado e o que eu fiz com ele.',
      status: { texto: 'Só em simulação, sem dinheiro de verdade e sem lucro.', tom: 'atencao' },
      regua: [
        {
          valor: '1.060',
          rotulo: 'testes automáticos passando',
          origem: 'vitrine no GitHub, contados em 07/10/2026',
          url: 'https://github.com/vlfcandido/nexus-quant-showcase',
        },
      ],
      papel: { meu: 'Projeto meu, do zero: arquitetura, código, infraestrutura e painel.' },
      historia: [
        {
          titulo: 'O problema',
          texto:
            'Um sistema que manda ordem 24 horas não pode acreditar na própria memória: a ordem pode sair e a resposta não voltar, o serviço pode reiniciar no meio de um envio.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Serviço em Python em arquitetura hexagonal, com filas Redis Streams, reconciliação com a corretora, ordens idempotentes, métricas no Prometheus e no Grafana, infraestrutura em Terraform no Google Cloud e um painel próprio em Next.js.',
        },
      ],
      comDiagrama: true,
      comPrints: true,
    },
    {
      slug: 'varredura-voos',
      peca: 'terminal-cota',
      tituloPeca: 'Uma busca, da cota ao resultado',
      legendaPeca: 'Antes de chamar a API, o programa sabe quanto a busca custa e o que já está no cache.',
      ficticio: 'Saída ilustrativa: comando, rotas, preços, cota e horários são exemplo. O ranking é por preço.',
      status: { texto: 'MVP de uso pessoal.', tom: 'atencao' },
      comPrints: true,
      regua: [
        { valor: '109', rotulo: 'testes automáticos', origem: 'repositório público, contados em 07/10/2026', url: 'https://github.com/vlfcandido/varredura-voos' },
      ],
      papel: { meu: 'Projeto meu, do zero.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'API de terceiro cobra por chamada e tem limite por segundo. Uma busca larga, feita sem cuidado, estoura a cota no primeiro dia.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Uma busca de passagens integrada à API da Amadeus, com controle de cota, cache e limite de chamadas, que ordena o resultado por preço e descarta o que passa do teto de duração de cada perna.',
        },
      ],
      falta: ['É de uso pessoal: não virou produto nem tem usuário além de mim.'],
      comDiagrama: true,
    },
    {
      slug: 'app-score',
      peca: 'balcao-extrato',
      tituloPeca: 'A nota e a conta que a explica',
      legendaPeca: 'O lojista não recebe só um número: recebe a soma linha por linha.',
      ficticio: 'Dados fictícios: cliente, pagamentos e pesos são exemplo.',
      status: { texto: 'Prova de conceito, sem cliente. Código privado.', tom: 'atencao' },
      comPrints: true,
      regua: [{ valor: '41', rotulo: 'testes no cálculo da nota', origem: 'código privado, contados em 07/10/2026' }],
      papel: { meu: 'Projeto meu: regra de cálculo, app e deploy.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'Quem vende a prazo precisa decidir na hora, no balcão, se aquele cliente costuma pagar em dia.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um app web que abre no celular como aplicativo: o lojista consulta o cliente, vê a nota num medidor e abre como ela foi calculada. A regra é auditável, sem caixa-preta, e o deploy no Google Cloud é automático.',
        },
      ],
      falta: ['Sem cliente: é prova de conceito, feita para mostrar a regra explicável.'],
    },
    {
      slug: 'engenharia-de-agentes',
      peca: 'envelope-injecao',
      tituloPeca: 'Texto de fora é dado, não ordem',
      legendaPeca: 'Troque a defesa e veja o que o agente faz com a mesma mensagem.',
      ficticio: 'Mensagem e respostas ilustrativas.',
      status: { texto: 'Estudo, com código aberto.', tom: 'neutro' },
      regua: [
        { valor: '24', rotulo: 'testes de fumaça', origem: 'declarados no repositório', url: 'https://github.com/vlfcandido/engenharia-de-agentes' },
      ],
      papel: { meu: 'Estudo meu.' },
      historia: [
        {
          titulo: 'Por que fiz',
          texto:
            'Para escolher framework com base, e não por moda: o mesmo agente em Pydantic puro, em LangGraph e no Google ADK, lado a lado, e versões com vários agentes que se defendem de prompt injection.',
        },
      ],
      falta: ['Os 24 testes são de fumaça: confirmam que tudo roda, não medem a qualidade das respostas.'],
      comDiagrama: true,
      comPrints: true,
    },
    {
      slug: 'revisor-ia',
      peca: 'diff-com-nota',
      tituloPeca: 'O comentário da IA e a nota do comentário',
      legendaPeca: 'A revisão só vale se dá para medir se ela está certa.',
      ficticio: 'Código e comentário ilustrativos.',
      status: { texto: 'Estudo, com código aberto.', tom: 'neutro' },
      comPrints: true,
      regua: [],
      papel: { meu: 'Estudo meu.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'Revisão automática só vale se a resposta da IA for medida, não apenas gerada.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um revisor de código que busca o contexto em documentos (RAG com pgvector), conversa por um servidor MCP e tem as próprias respostas avaliadas com Ragas e DeepEval.',
        },
      ],
      falta: ['É estudo: as métricas ainda não foram publicadas com valores, por isso a régua fica vazia.'],
      comDiagrama: true,
    },
    {
      slug: 'ia-local',
      peca: 'modal-aprovacao',
      tituloPeca: 'Nada roda antes do seu ok',
      legendaPeca: 'Aprove, edite ou negue o comando e veja a linha entrar no log de auditoria.',
      ficticio: 'Comando, pasta e horários são exemplo.',
      status: { texto: 'Laboratório pessoal, sem cliente. Código não publicado.', tom: 'atencao' },
      comPrints: true,
      regua: [
        { valor: '8 GB', rotulo: 'de memória: roda num MacBook Air M1, sem nuvem', origem: 'a máquina do laboratório' },
        { valor: '3B a 4B', rotulo: 'parâmetros, em Q4, um modelo por vez', origem: 'o que coube nos 8 GB' },
      ],
      papel: { meu: 'Laboratório meu: o modo agente, a aprovação, o log e a interface.' },
      historia: [
        {
          titulo: 'O problema',
          texto:
            'Quem não pode mandar dado para fora da empresa fica sem IA na nuvem. E um agente que executa sozinho não deixa claro quem decidiu o quê.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um laboratório de IA que roda inteiro na máquina: o conteúdo da conversa e dos arquivos não sai do aparelho. O modelo nunca age sozinho. Ele propõe um comando ou a gravação de um arquivo, e um modal mostra o texto completo para aprovar, editar ou negar. O que é aprovado executa e vai para um log de auditoria com horário, comando e código de saída. A gravação fica restrita a pastas de trabalho e o backend exige token.',
        },
      ],
      falta: ['Com 8 GB, só cabem modelos pequenos, um de cada vez.', 'O código não está publicado.'],
      comDiagrama: true,
    },
    {
      slug: 'este-site',
      peca: 'raio-x',
      tituloPeca: 'Esta página, por dentro',
      legendaPeca: 'Ligue os contornos para ver o esqueleto do layout. A lista de testes é lida do próprio código.',
      status: { texto: 'No ar: é a página que você está lendo.', tom: 'vivo' },
      regua: [],
      papel: { meu: 'Feito por mim, do zero, sem tema pronto.' },
      historia: [
        {
          titulo: 'O que foi feito',
          // 14/10/2026 (fix final): antes citava a galeria, a demonstração de atendimento e os diagramas do site velho.
          texto:
            'A página inicial abre com a prova, com anos, empresas e projetos contados na fonte, e leva a um protótipo navegável para clicar antes de fechar. O detalhe de cada trabalho ganha uma marcação de caneta que se desenha na tela. Celular e PC têm versões próprias, cada uma com o seu limite de rolagem. Funciona no teclado e respeita quem pede menos movimento no sistema.',
        },
        {
          titulo: 'Por que tanto teste num site',
          texto:
            'Porque o texto aqui é prova. Um teste barra termo proibido, outro confere que cada imagem existe, outro que o projeto próprio nunca diz "em produção" sem estar. E antes de publicar um robô abre o site no navegador em três larguras e mede rolagem lateral, alvos de toque e salto de layout. Se algo falhar, o site não vai ao ar.',
        },
      ],
    },
    {
      slug: 'design-system-mare',
      peca: 'folha-especime',
      // 14/10/2026 (fix final): antes 'Folha de cores', legenda 'Lida do arquivo de tokens…' e status 'No ar neste site.'
      // (falso: este site usa outra identidade).
      tituloPeca: 'A folha de cores do site anterior',
      legendaPeca: 'Lida de uma cópia do arquivo de tokens do Maré. O contraste é calculado aqui, na hora.',
      status: { texto: 'Foi a identidade do site anterior. Este site usa outra.', tom: 'neutro' },
      regua: [],
      papel: { meu: 'Desenhado e escrito por mim.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'Sem regra escrita, cada tela nova escolhe a cor e o espaço de novo, e o produto perde a cara.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'A identidade do site anterior, o Maré, virou um design system. Cada cor existia no tema claro e no escuro, com o uso escrito ao lado, e um teste conferia que o CSS e o arquivo de tokens não divergiam. No AprovaOS, fiz o mesmo com regras de componente e uma página de estilo viva.',
        },
      ],
    },
    {
      slug: 'benchmark-litellm',
      peca: 'ficha-laboratorio',
      tituloPeca: 'Ficha do experimento',
      legendaPeca: 'Pergunta, montagem e medida escritas antes de rodar.',
      status: { texto: 'Estudo. Resultado ainda não publicado.', tom: 'neutro' },
      regua: [],
      papel: { meu: 'Estudo meu.' },
      historia: [
        {
          titulo: 'Por que medir antes',
          texto:
            'Gateway de IA muda latência, erro e conta no fim do mês. Antes de escolher entre chamar o modelo direto pelo SDK ou passar por um proxy, vale medir os dois com a mesma carga.',
        },
      ],
      falta: ['O resultado não foi versionado: sem número publicado, não há conclusão aqui.'],
      comPrints: true,
    },
    {
      slug: 'ecovita',
      peca: 'relogio-lead',
      tituloPeca: 'Uma hora na vida de um lead',
      legendaPeca: 'Ninguém mexe em nada: o job agendado confere e passa a vez.',
      ficticio: 'Horários, nomes e lead são exemplo.',
      status: { texto: 'Participação, sem liderar. Situação de hoje não conferida.', tom: 'neutro' },
      regua: [],
      // 15/10/2026 (decisão dele: foi pela Wiv). Antes 'Participei do projeto no time da Ecovita, sem liderar.'
      papel: { meu: 'Participei, pela Wiv, do projeto da Ecovita, sem liderar.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'Lead de imóvel sem resposta de um corretor precisava mudar de mãos sem ninguém fazer isso à mão.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Um job agendado lê a fila, confere no CRM e no Blip Desk onde cada lead está e, se ninguém respondeu em uma hora, passa o atendimento para o próximo corretor da mesma fila, atualizando o ticket no Blip, o responsável no CRM e o analytics.',
        },
      ],
      comDiagrama: true,
    },
    {
      slug: 'minu',
      peca: 'barras-status',
      tituloPeca: 'O que aconteceu com cada mensagem',
      legendaPeca: 'A cada minuto a função lê o status no Blip e registra um evento por status no analytics.',
      ficticio: 'Campanhas e quantidades ilustrativas.',
      status: { texto: 'Participação, sem liderar. Situação de hoje não conferida.', tom: 'neutro' },
      regua: [],
      // 15/10/2026 (revisor, rodada 2): antes 'Participei do projeto no time da Minu, sem liderar.'
      papel: { meu: 'Participei, pela Wiv, do projeto da Minu, sem liderar.' },
      historia: [
        {
          titulo: 'O problema',
          texto: 'A Minu precisava saber o que acontecia com cada mensagem das campanhas de WhatsApp depois do envio.',
        },
        {
          titulo: 'O que foi feito',
          texto:
            'Uma função agendada a cada minuto busca as campanhas e a audiência no Blip, lê o status de cada mensagem, junta o perfil do usuário no Braze e registra um evento por status no analytics.',
        },
      ],
      comDiagrama: true,
    },
  ]
}

/**
 * Busca o detalhe de um case.
 *
 * @param slug slug do projeto em `projetos.ts`.
 * @returns o detalhe, ou `undefined` quando o projeto não tem página de case.
 */
export function casoDe(slug: string): CaseDetalhe | undefined {
  return listarCasos().find((c) => c.slug === slug)
}
