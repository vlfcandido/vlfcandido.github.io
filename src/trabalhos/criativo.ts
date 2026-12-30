// Mapa de /trabalhos/criativo/ por tipo de pedido (10/12/2026). A página separava "trabalho de cliente" de "marca
// inventada"; quem chega por uma proposta procura o tipo de vídeo que pediu, então agora cada tipo tem a sua seção, com
// âncora fixa para a proposta apontar direto.
// Este módulo é a fonte única: `src/trabalhos/criativo-paginas.ts` monta o HTML e `npm run trabalhos` grava em
// public/trabalhos/criativo/. Só constantes e funções puras: nada roda ao importar.
//
// Vídeo novo: ponha `video.mp4` e `poster.jpg` em public/trabalhos/criativo/<slug>/, acrescente a peça na seção dela e
// rode `npm run trabalhos`. Seção sem peça não aparece na página nem nos atalhos; com a primeira peça, ela entra.

/** Selo do cartão: feito para a marca do vídeo, ou feito por conta própria para mostrar o formato. */
export type OrigemDoVideo = 'cliente' | 'exemplo'

/** Endereços das seções. As propostas apontam para eles: não mude nem reaproveite um id. */
export type TipoDeVideo =
  | 'tiktok-shop' | 'ugc' | 'servico-local' | 'institucional' | 'animacao' | 'app' | 'documentario' | 'tutorial' | 'edicao'

/** O conteúdo da página própria da peça, quando ela é montada por este módulo. */
export interface PaginaDoVideo {
  /** Descrição para busca e compartilhamento. */
  descricao: string
  /** Linha acima do título. */
  sobre: string
  /** Título em duas partes; a segunda sai na cor da marca. */
  titulo: readonly [string, string]
  desafio: string
  ideia: string
  feito: string
  /** O que aparece em cada trecho do vídeo. */
  roteiro: readonly (readonly [string, string])[]
  /** Etiquetas do fim da página. */
  ficha: readonly string[]
  /** Linha curta debaixo do vídeo. */
  legenda: string
  rodape: string
  /** Convite curto para pedir um vídeo assim, antes do botão. */
  convite?: string
  /** Outros vídeos da mesma série, no formato da peça, em `<arquivo>.mp4` e `<arquivo>.jpg` na pasta da peça. */
  serie?: readonly { arquivo: string; nome: string; linha: string }[]
  /** Cores da página: fundo claro, texto e marca. */
  cores: { fundo: string; tinta: string; marca: string }
}

/** Uma peça de vídeo: um cartão em uma seção só. */
export interface PecaDeVideo {
  /** Pasta da peça em public/trabalhos/criativo/. É também a âncora do cartão. */
  slug: string
  nome: string
  origem: OrigemDoVideo
  /** Linha pequena acima do nome, depois do selo. */
  ramo: string
  linha: string
  etiquetas: readonly string[]
  alt: string
  formato: '16:9' | '9:16'
  /** Largura e altura do poster, em pixels. */
  poster: readonly [number, number]
  /** A peça também tem a versão vertical, em `video-vertical.mp4` e `poster-vertical.jpg` na mesma pasta. */
  temVertical?: boolean
  /** Só nas peças cuja página este módulo monta. As antigas têm página escrita à mão. */
  pagina?: PaginaDoVideo
}

/** Uma seção da página: um tipo de pedido. */
export interface SecaoDeVideo {
  id: TipoDeVideo
  nome: string
  /** Texto curto do atalho, no topo da página. */
  atalho: string
  linha: string
  /** As peças, da melhor para o resto. As `MAXIMO_POR_SECAO` primeiras ficam à vista. */
  pecas: readonly PecaDeVideo[]
  /** Peças de outra seção que também servem a este pedido: viram um link curto, sem repetir o cartão. */
  vejaTambem?: readonly string[]
}

/** A peça que abre a página, grande, antes dos atalhos. Ela continua no cartão da seção dela. */
export const PECA_EM_DESTAQUE = 'imob-global'

/** A vitrine dos melhores, escolhida pelo dono em 10/12/2026 e na ordem da tela. Cada uma continua no cartão da seção dela. */
export const MELHORES: readonly string[] = ['viveras-residencia', 'anuncio-app-lembrina', 'reel-sainte-chapelle', 'tm-engenharia', 'tutorial-petshop']

/** Quantos cartões a seção mostra antes do "Ver mais". */
export const MAXIMO_POR_SECAO = 4

const DEITADO = [1280, 720] as const
const EM_PE = [720, 1280] as const

/** As nove seções, na ordem da página. */
export const SECOES_DE_VIDEO: readonly SecaoDeVideo[] = [
  {
    id: 'tiktok-shop', nome: 'Produto e TikTok Shop', atalho: 'TikTok Shop',
    linha: 'O produto na mão, a frase que prende e o motivo para comprar.',
    pecas: [
      {
        slug: 'suporte-grudo', nome: 'Grudô', origem: 'exemplo', ramo: 'acessório de carro', formato: '9:16', poster: EM_PE,
        linha: 'Criadora virtual mostra o suporte de celular dentro do carro, fala português e fecha com uma piscada. Marca e apresentadora são inventadas.',
        etiquetas: ['9:16', '11 s', 'criadora virtual', 'legenda no ritmo da fala'],
        alt: 'Vídeo do suporte Grudô: a criadora virtual segura o suporte de celular dentro do carro e fala com a câmera',
        pagina: {
          descricao: 'Vídeo vertical de 11 segundos para TikTok Shop: uma criadora virtual apresenta um suporte de celular, com fala em português, legenda e trilha.',
          sobre: 'grudô · marca inventada',
          titulo: ['produto na mão,', 'fala em português'],
          desafio: 'Loja com muitos produtos precisa de vídeo toda semana, e nem sempre há alguém para gravar.',
          ideia: 'Uma criadora virtual no lugar onde o produto é usado: dentro do carro, com luz de dia e cara de celular. Ela diz o que importa em duas frases curtas.',
          feito: 'Roteiro, criadora virtual, produto, fala em português com a boca no tempo certo, legenda no ritmo, trilha e cartão da marca.',
          roteiro: [
            ['0 a 4 s', 'Ela mostra o suporte e diz que ele não cai nem na lombada.'],
            ['4 a 9 s', 'Chega o produto perto da câmera, conta que gruda com ímã e solta com uma mão só.'],
            ['9 a 11 s', 'A marca e a promessa em uma linha.'],
          ],
          ficha: ['vertical 1080 x 1920', '11 segundos', 'criadora virtual', 'fala em português', 'legenda'],
          legenda: 'Marca, produto e pessoa inventados para demonstração.',
          rodape: 'Com o seu produto, o vídeo parte das suas fotos, para a peça sair igual à que você vende.',
          cores: { fundo: '#f4f9e2', tinta: '#16200a', marca: '#4f7a00' },
        },
      },
      {
        slug: 'chips-croqui', nome: 'Croqui', origem: 'exemplo', ramo: 'snack de batata-doce', formato: '9:16', poster: EM_PE,
        linha: 'O pacote ganha vida, estoura e reaparece igual na mão de quem morde, com o som do croc. Marca, embalagem e ator são inventados.',
        etiquetas: ['9:16', '11 s', 'embalagem que se mexe', 'som de verdade'],
        alt: 'Vídeo dos chips Croqui: o pacote pula na mesa e os chips de batata-doce saltam para fora',
        pagina: {
          descricao: 'Vídeo vertical de 11 segundos para uma marca inventada de chips: o pacote ganha vida, e a mesma embalagem aparece na mão de quem come.',
          sobre: 'croqui · marca inventada',
          titulo: ['o pacote', 'não para quieto'],
          desafio: 'Mostrar a crocância de um snack em poucos segundos e manter a embalagem igual de uma cena para a outra.',
          ideia: 'Começar pelo inesperado, com o pacote pulando sozinho, e terminar no gesto que dá vontade: a mordida, com o som na frente da música.',
          feito: 'Embalagem inventada e usada como referência nas duas cenas, animação do pacote, ator virtual, efeito sonoro, trilha e cartão da marca.',
          roteiro: [
            ['0 a 4 s', 'O pacote balança, pula e estoura chips pela mesa.'],
            ['4 a 9 s', 'A mordida, o croc e a embalagem mostrada para a câmera.'],
            ['9 a 11 s', 'A marca e a promessa em uma linha.'],
          ],
          ficha: ['vertical 1080 x 1920', '11 segundos', 'embalagem consistente', 'efeito sonoro', 'trilha'],
          legenda: 'Marca, embalagem e pessoa inventadas para demonstração.',
          rodape: 'Com a sua embalagem, o vídeo parte das suas fotos, para logo, cor e texto ficarem como são.',
          cores: { fundo: '#fff3e6', tinta: '#2a1608', marca: '#c64a06' },
        },
      },
    ],
    vejaTambem: ['ugc-lume-skin'],
  },
  {
    id: 'ugc', nome: 'UGC e reels', atalho: 'UGC',
    linha: 'Alguém falando com a câmera, como quem indica para um amigo.',
    pecas: [
      {
        slug: 'ugc-lume-skin', nome: 'Lumê Skin', origem: 'exemplo', ramo: 'skincare', formato: '9:16', poster: EM_PE,
        linha: 'Depoimento de 15 segundos para uma marca inventada de skincare: a pele opaca de manhã, a ordem certa dos produtos e o viço no fim.',
        etiquetas: ['9:16', '15 s', 'apresentadora virtual'],
        alt: 'Vídeo UGC da Lumê Skin: a apresentadora aplica o sérum antes do hidratante',
      },
      {
        slug: 'anuncio-app-lembrina', nome: 'Lembrina', origem: 'exemplo', ramo: 'aplicativo', formato: '9:16', poster: EM_PE,
        linha: 'Anúncio de app da agenda da casa, para uma marca inventada: a reunião da escola que passou, o aviso na tela de bloqueio e a semana organizada.',
        etiquetas: ['9:16', '30 s', 'narração + atriz'],
        alt: 'Anúncio do aplicativo Lembrina: a mãe que perdeu a reunião da escola olha o celular',
      },
    ],
    vejaTambem: ['reel-sainte-chapelle', 'reels-pilates'],
  },
  {
    id: 'servico-local', nome: 'Comércio e serviço local', atalho: 'Serviço local',
    linha: 'Para quem atende na cidade: o que você faz, quanto custa e como chamar.',
    pecas: [
      {
        slug: 'tm-engenharia', nome: 'TM Engenharia', origem: 'cliente', ramo: 'engenharia e terraplenagem', formato: '9:16', poster: EM_PE,
        linha: 'Seis fotos do canteiro viraram reel de 30 segundos, com movimento de drone, corte na batida, legenda do guia da marca e narração.',
        etiquetas: ['9:16', '30 s', 'foto + narração'],
        alt: 'Fecho do reel da TM Engenharia com a placa do logo e o maquinário no canteiro',
      },
      {
        slug: 'stylehome-reels', nome: 'Style Home Impianti, a série de reels', origem: 'cliente', ramo: 'instalações e energia solar · Itália', formato: '9:16', poster: EM_PE,
        linha: 'Seis vídeos curtos que transformam foto de obra em pergunta: o que tem embaixo do piso?',
        etiquetas: ['9:16', '6 vídeos', 'foto animada', 'série'],
        alt: 'Reel da Style Home com um banheiro de espelho iluminado e a frase para apagar tudo menos o espelho',
        pagina: {
          descricao: 'Série de seis reels para uma empresa italiana de instalações, feita a partir das fotos das obras dela.',
          sobre: 'style home impianti · série para o Instagram',
          titulo: ['a obra que', 'ninguém vê'],
          desafio: 'Instalação boa fica escondida na parede, no piso e no telhado. Era preciso mostrar o serviço com as fotos que a empresa já tinha.',
          ideia: 'Fazer uma pergunta simples por vídeo e deixar a resposta aparecer na própria foto: conte as tomadas, apague a luz, olhe embaixo do piso.',
          feito: 'Ideia, roteiro em dois idiomas, animação das fotos, trilha, efeito no quadro de cada gesto e uma cor de fundo por assunto.',
          roteiro: [
            ['0 a 3 s', 'A pergunta aparece inteira, com a foto limpa embaixo.'],
            ['meio', 'A foto responde: a luz apaga, o piso abre, os círculos contam.'],
            ['fim', 'O logo e o contato da empresa.'],
          ],
          ficha: ['vertical', '17 a 23 segundos', 'fotos reais', 'trilha e efeitos'],
          legenda: 'apague tudo, menos o espelho · 18 s · com som',
          serie: [
            { arquivo: 'telhado', nome: 'O telhado', linha: 'Os painéis solares entram em cena.' },
            { arquivo: 'piso', nome: 'O que tem embaixo do piso?', linha: 'Os tubos do aquecimento, metro a metro.' },
            { arquivo: 'tomadas', nome: 'Quantas tomadas você conta?', linha: 'Um jogo rápido com a parede de pedra.' },
            { arquivo: 'lago', nome: 'O que este telhado vê?', linha: 'A vista de quem trabalha lá em cima.' },
            { arquivo: 'piscina', nome: 'Domingo à noite', linha: 'A luz da piscina se acende.' },
          ],
          rodape: 'Série feita para a Style Home Impianti, com fotos de obras diferentes da empresa.',
          cores: { fundo: '#f3efe6', tinta: '#15262a', marca: '#1f747c' },
        },
      },
      {
        slug: 'reels-pilates', nome: 'Estúdio Alonga', origem: 'exemplo', ramo: 'estúdio de pilates', formato: '9:16', poster: [540, 960],
        linha: 'Captação para aula experimental em três cenas: a dor, a grade de horários e o convite no WhatsApp.',
        etiquetas: ['9:16', '9 s', 'roteiro + edição'],
        alt: 'Reel do Estúdio Alonga com a grade de horários da semana e as vagas de cada turma',
      },
      {
        slug: 'assinatura-padaria', nome: 'Torra do Bairro', origem: 'exemplo', ramo: 'padaria', formato: '9:16', poster: [540, 960],
        linha: 'Assinatura de pão e café. O horário da entrega virou o argumento e o preço entrou como selo carimbado.',
        etiquetas: ['9:16', '6 s', 'arte + animação'],
        alt: 'Story da padaria Torra do Bairro com o selo de preço de R$ 39 por mês',
      },
    ],
  },
  {
    id: 'institucional', nome: 'Institucional e lançamento', atalho: 'Institucional',
    linha: 'A empresa, o lugar ou o produto apresentado do começo ao fim.',
    pecas: [
      {
        slug: 'viveras-residencia', nome: 'Viveras Life, a residência', origem: 'cliente', ramo: 'residência universitária · Itália', formato: '16:9', poster: DEITADO,
        linha: 'A residência ainda está em obra. O vídeo mostra onde ela fica, como está o canteiro, como vão ser os quartos e a data de abertura. Narração em italiano, legenda também em inglês.',
        etiquetas: ['16:9 e 9:16', '48 s', 'mapa animado + narração'], temVertical: true,
        alt: 'Vídeo da Viveras Life: o quarto da residência universitária com a cama, a mesa de estudo e a legenda em italiano',
        pagina: {
          descricao: 'Vídeo de 48 segundos para uma residência universitária em obra na Itália: o endereço no mapa, o canteiro, os quartos e a data de abertura, em italiano e inglês.',
          sobre: 'viveras life · apresentação da residência',
          titulo: ['a casa que', 'ainda está em obra'],
          desafio: 'Apresentar uma residência universitária que ainda está sendo construída, para estudantes da Itália e de fora, sem esconder a obra.',
          ideia: 'O vídeo segue as perguntas de quem procura quarto: onde fica, quanto tempo leva até a faculdade, como está a obra, o que tem dentro e quando abre. A narração é em italiano e cada frase aparece escrita, com o inglês logo abaixo.',
          feito: 'Roteiro, mapa animado com o caminho até a universidade, montagem das fotos da obra e das imagens do projeto, narração em italiano e textos nas duas línguas. Entregue deitado, para site e apresentação, e em pé, para o Instagram.',
          roteiro: [
            ['0–6 s', 'a marca e a frase de abertura.'],
            ['6–14 s', 'o mapa: 22 minutos a pé ou 5 de bicicleta até a faculdade de engenharia.'],
            ['14–20 s', 'a obra hoje: a fachada com andaime e os painéis solares no telhado.'],
            ['20–34 s', 'a planta, os quartos, a cozinha e as áreas comuns.'],
            ['34–40 s', 'a fachada pronta e a data de abertura.'],
            ['40–48 s', 'o perfil no Instagram para seguir a obra e o endereço.'],
          ],
          ficha: ['Vídeo 16:9 e 9:16', '48 segundos', 'italiano e inglês', 'mapa animado', '1920 × 1080', 'mp4 H.264'],
          legenda: 'vídeo 16:9 · 48 s · italiano e inglês · com som',
          rodape: 'Peça feita para a Viveras Life. As imagens dos ambientes e da fachada pronta são do projeto: a obra ainda não terminou.',
          cores: { fundo: '#eef5f4', tinta: '#12211f', marca: '#0f7a74' },
        },
      },
      {
        slug: 'viveras-reels', nome: 'Viveras Life, a série de reels', origem: 'cliente', ramo: 'residência universitária · Itália', formato: '9:16', poster: EM_PE,
        linha: 'Onze vídeos curtos em italiano: a obra, o bairro e a vida que ainda vai começar ali.',
        etiquetas: ['9:16', '11 vídeos', 'italiano', 'série'],
        alt: 'Reel da Viveras Life com um cachorro preto na calçada e o logo da residência em um bloco verde',
        pagina: {
          descricao: 'Série de onze reels em italiano para uma residência universitária em obra perto de Bérgamo, na Itália.',
          sobre: 'viveras life · série para o Instagram',
          titulo: ['uma obra contada', 'com bom humor'],
          desafio: 'A residência só abre em julho de 2027. Faltava assunto para manter o perfil vivo enquanto a casa ainda é canteiro.',
          ideia: 'Cada vídeo parte de uma pergunta ou de uma cena pequena: a parede que vai sumir, os alarmes do colega de quarto, os pratos em cima da mesa.',
          feito: 'Ideia, roteiro, edição das gravações da obra e do bairro, animação, trilha, efeitos e a mesma identidade em todos.',
          roteiro: [
            ['começo', 'A frase curta, junto da cena que ela comenta.'],
            ['meio', 'Uma ideia só por vídeo.'],
            ['fim', 'A casa ilustrada e a data de abertura.'],
          ],
          ficha: ['vertical', '14 a 63 segundos', 'italiano', 'trilha e efeitos'],
          legenda: 'churros atravessa para 2027 · 22 s · com som',
          serie: [
            { arquivo: 'parede', nome: 'A parede que some', linha: 'Os canos aparecem agora, antes de a parede fechar.' },
            { arquivo: 'arredores', nome: 'Um pouco de Dalmine', linha: 'O que existe em volta da residência.' },
            { arquivo: 'muro', nome: 'Quem escreveu no muro?', linha: 'Uma marca de obra vira assunto.' },
            { arquivo: 'despertar', nome: 'Alguém vai acordar aqui', linha: 'Os olhos se abrem dentro do quarto ainda em obra.' },
            { arquivo: 'seis-alarmes', nome: 'Seis alarmes', linha: 'Dividir o quarto com quem adia o despertador.' },
            { arquivo: 'pratos', nome: 'Os pratos na mesa', linha: 'Às 14h é reunião. Às 23h já é monumento.' },
            { arquivo: 'inspecao', nome: 'Inspeção do bairro', linha: 'Um cachorro confere calçada, grama e trânsito.' },
            { arquivo: 'biblioteca', nome: 'A biblioteca', linha: 'Onde estudar perto da residência.' },
            { arquivo: 'mensa', nome: 'Onde se come bem', linha: 'O restaurante da universidade, com o prato na mesa.' },
            { arquivo: 'cidade', nome: 'A cidade em volta', linha: 'Praça, campus e o centro de Dalmine, a pé.' },
          ],
          rodape: 'Série feita para a Viveras Life. As imagens dos ambientes prontos são do projeto: a obra ainda não terminou.',
          cores: { fundo: '#eef5f4', tinta: '#12211f', marca: '#0f7a74' },
        },
      },
      {
        slug: 'acropesaro', nome: 'AcroPesaro 2026', origem: 'cliente', ramo: 'evento esportivo · Itália', formato: '16:9', poster: DEITADO,
        linha: 'O institucional do Mundial de Ginástica Acrobática em Pesaro, da cidade que se prepara ao pódio.',
        etiquetas: ['16:9', '3 min 12 s', 'inglês', 'evento'],
        alt: 'Vista aérea da praia de Pesaro com a frase The AcroDream went beyond the arena',
        pagina: {
          descricao: 'Vídeo institucional de pouco mais de três minutos sobre o Mundial de Ginástica Acrobática de 2026, em Pesaro, na Itália.',
          sobre: 'acropesaro 2026 · filme do evento',
          titulo: ['um mundial', 'e a cidade em volta dele'],
          desafio: 'Contar um evento inteiro, com milhares de fotos e gravações de muita gente, em um vídeo só.',
          ideia: 'Começar pela cidade, e não pelo placar. A competição aparece junto com a escola, a torcida e quem trabalhou para ela acontecer.',
          feito: 'Roteiro, seleção do material, edição, animação dos textos e números, narração, trilha e efeitos. O filme tem versões em inglês e italiano.',
          roteiro: [
            ['começo', 'Pesaro se prepara para receber o mundo.'],
            ['meio', 'Os países, a arena e o esforço por trás de cada série.'],
            ['fim', 'O que o evento deixou fora da arena.'],
          ],
          ficha: ['horizontal', '3 min 12 s', 'inglês e italiano', 'narração, trilha e efeitos'],
          legenda: 'versão em inglês · 3 min 12 s · com som',
          rodape: 'Filme feito para o AcroPesaro 2026. As marcas e as imagens do evento pertencem aos seus donos.',
          cores: { fundo: '#f4eff8', tinta: '#1f1233', marca: '#7a2c9c' },
        },
      },
      {
        slug: 'comegym', nome: 'COMEGYM, três anos em um quebra-cabeça', origem: 'cliente', ramo: 'federação esportiva · Mediterrâneo', formato: '16:9', poster: DEITADO,
        linha: 'Três vídeos para a confederação de ginástica do Mediterrâneo, com textos em inglês, francês e árabe.',
        etiquetas: ['16:9', '3 vídeos', '3 idiomas', 'evento'],
        alt: 'Quebra-cabeça em relevo com ginasta, fita e medalha, ao lado da frase We connect. We belong.',
        pagina: {
          descricao: 'Três vídeos para a confederação de ginástica do Mediterrâneo: a história da comunicação, o resumo de 2026 e o jogo do evento.',
          sobre: 'comegym · vídeos institucionais',
          titulo: ['cada ano', 'é uma peça'],
          desafio: 'Falar com delegações de muitos países na mesma tela, sem depender de um idioma só.',
          ideia: 'Um quebra-cabeça que se completa. Cada ano encaixa uma peça, e no jogo do evento cada pessoa procura quem tem a outra metade.',
          feito: 'Roteiro, desenho das peças, animação, edição das fotos e gravações do evento e textos em inglês, francês e árabe.',
          roteiro: [
            ['começo', 'O quebra-cabeça vazio.'],
            ['meio', 'Cada edição do evento encaixa uma peça.'],
            ['fim', 'A figura completa e a frase da campanha.'],
          ],
          ficha: ['horizontal', '72 a 114 segundos', 'inglês, francês e árabe', 'evento'],
          legenda: 'três anos, uma comunidade · 72 s',
          serie: [
            { arquivo: 'assembleia', nome: 'O ano de 2026', linha: 'As duas cidades, os países e os encontros, em 81 segundos.' },
            { arquivo: 'jogo', nome: 'O jogo do evento', linha: 'Como cada pessoa acha a peça que completa a sua.' },
          ],
          rodape: 'Vídeos feitos para a COMEGYM. As marcas e as imagens do evento pertencem aos seus donos.',
          cores: { fundo: '#edf4f5', tinta: '#0c2530', marca: '#15707c' },
        },
      },
      {
        slug: 'casa-norte', nome: 'Casa Norte', origem: 'exemplo', ramo: 'atacado de construção', formato: '16:9', poster: DEITADO,
        linha: 'Marca inventada, três produtos na tela: o painel com o pedido faturado, o WhatsApp respondendo com o estoque e a loja vendendo do mesmo estoque.',
        etiquetas: ['16:9 e 9:16', '40 s', 'telas gravadas + narração'], temVertical: true,
        alt: 'Painel do sistema da Casa Norte com o pedido 2148 faturado',
      },
    ],
    vejaTambem: ['tm-engenharia'],
  },
  {
    id: 'animacao', nome: 'Animação e livro infantil', atalho: 'Animação',
    linha: 'Personagem, história e narração para criança.',
    pecas: [],
  },
  {
    id: 'app', nome: 'App, loja e sistema', atalho: 'App e sistema',
    linha: 'O produto na tela e o que ele faz, em poucos segundos.',
    pecas: [
      {
        slug: 'imob-global', nome: 'IMOB GLOBAL', origem: 'cliente', ramo: 'aplicativo de imóveis · pré-lançamento', formato: '9:16', poster: EM_PE,
        linha: 'Anúncio de 1 minuto para apresentar um aplicativo antes do lançamento: o corretor fala, o cadastro se preenche, o anúncio sai com a marca dele e a vistoria vira laudo.',
        etiquetas: ['9:16', '1 min', 'telas do app animadas', 'narração'],
        alt: 'Anúncio do IMOB GLOBAL: o celular recebe o aviso de uma casa à venda perto de quem passa na rua',
        pagina: {
          descricao: 'Anúncio de 1 minuto do IMOB GLOBAL, um aplicativo de imóveis em pré-lançamento: cadastro por voz, anúncio com a marca do corretor, vistoria e parceria, com as telas do app animadas.',
          sobre: 'imob global · anúncio de pré-lançamento',
          titulo: ['o app explica', 'sozinho como ajuda'],
          desafio: 'Apresentar a corretores e imobiliárias um aplicativo que ainda não foi lançado, com muitas funções, em um minuto e de um jeito que quem nunca viu entenda.',
          ideia: 'Um celular só, do começo ao fim. A câmera fica quieta e o que se mexe é o aplicativo: cada cena mostra o gesto da pessoa, o que o app faz com ele e o que ela ganha.',
          feito: 'Roteiro com a cliente, telas do protótipo fotografadas em alta e animadas por dentro, narração com legenda em cada frase, trilha, efeitos e um corte curto para impulsionar.',
          roteiro: [
            ['0 a 8 s', 'Um cliente anda no mapa, passa na frente de uma casa à venda e o celular avisa na hora.'],
            ['8 a 15 s', 'O corretor descreve o imóvel falando, e as palavras voam para os campos do cadastro.'],
            ['15 a 21 s', 'A foto melhora, o anúncio se monta com a marca dele e troca de modelo com um toque.'],
            ['21 a 28 s', 'A vistoria é feita pela câmera, item por item, e vira um laudo pronto para assinar.'],
            ['28 a 36 s', 'O cliente quer um imóvel que o corretor não tem; um parceiro tem, e a parte de cada um fica combinada.'],
            ['36 a 60 s', 'Três cidades acendem no mapa, se ligam, o mapa abre até virar o globo da marca, e entra o convite.'],
          ],
          ficha: ['9:16', '1 min', 'roteiro', 'animação das telas', 'narração', 'legenda', 'trilha e efeitos'],
          legenda: 'anúncio de pré-lançamento, para Instagram e WhatsApp',
          rodape: 'Vídeo feito para o IMOB GLOBAL. Os imóveis, nomes, telefones e valores que aparecem nele são de exemplo.',
          cores: { fundo: '#efece4', tinta: '#0b192d', marca: '#8a6420' },
        },
      },
      {
        slug: 'limey', nome: 'Limey Atacado', origem: 'cliente', ramo: 'loja de roupa no atacado', formato: '16:9', poster: DEITADO,
        linha: 'A loja nova em 35 segundos: a vitrine, o fechamento do pedido, a venda que cai no WhatsApp da vendedora da vez e o que roda sozinho por trás.',
        etiquetas: ['16:9', '35 s', 'tela gravada + narração'],
        alt: 'Vídeo da loja Limey: o pedido pago vai para o WhatsApp de uma das vendedoras, em rodízio',
        pagina: {
          descricao: 'Vídeo de 35 segundos que apresenta a loja nova da Limey Atacado: a vitrine, o fechamento do pedido, o rodízio entre vendedoras e as integrações que rodam sozinhas.',
          sobre: 'limey atacado · apresentação da loja',
          titulo: ['do pedido pago', 'à caixa da vendedora'],
          desafio: 'Mostrar para a equipe da loja o que o site novo faz, sem manual e sem reunião.',
          ideia: 'A tela de verdade quando dá para ver na tela, e desenho quando não dá. O caminho do pedido até a vendedora e as ligações com o estoque viraram esquema animado, nas cores da marca.',
          feito: 'Roteiro, gravação das telas, zoom no ponto de cada fala, setas e marca-texto, legenda palavra por palavra, narração e efeitos. Esta é a versão curta, montada para o portfólio.',
          roteiro: [
            ['0–7 s', 'a loja: o banner, as peças que mais saem e o modo escuro.'],
            ['7–14 s', 'o fechamento: como receber e o frete calculado na hora.'],
            ['14–18 s', 'o pagamento no Pix ou no cartão.'],
            ['18–25 s', 'o rodízio: o pedido pago cai no WhatsApp de uma vendedora.'],
            ['25–35 s', 'por trás: estoque, fotos, Google e backup ligados à loja.'],
          ],
          ficha: ['Vídeo 16:9', '35 segundos', 'português', 'tela gravada', 'narração + efeitos', 'mp4 H.264'],
          legenda: 'vídeo 16:9 · 35 s · português · com som',
          rodape: 'Peça feita para a Limey Atacado. Os valores do pedido no vídeo são de demonstração.',
          cores: { fundo: '#f2f4f8', tinta: '#14213a', marca: '#24487d' },
        },
      },
      {
        slug: 'sdr-por-dentro', nome: 'SDR por dentro', origem: 'exemplo', ramo: 'painel de prospecção com IA', formato: '16:9', poster: DEITADO,
        linha: 'O painel que procura empresas, estuda cada uma e escreve a primeira mensagem. A legenda explica cada tela, então dá para ver sem som.',
        etiquetas: ['16:9', '30 s', 'sem áudio, com legenda'],
        alt: 'Painel do SDR com a ficha de uma empresa inventada e a legenda explicando a tela',
        pagina: {
          descricao: 'Vídeo de 30 segundos, sem áudio, que mostra um painel de prospecção com IA por dentro: as empresas encontradas, o estudo de cada uma e a mensagem que espera aprovação.',
          sobre: 'painel de prospecção · demonstração',
          titulo: ['o sistema', 'explicado na legenda'],
          desafio: 'Mostrar um sistema inteiro para quem vai abrir o vídeo no meio do trabalho, com o som desligado.',
          ideia: 'Uma legenda curta por tela, na ordem em que o sistema trabalha: achar a empresa, estudar, escrever e esperar a aprovação de uma pessoa.',
          feito: 'Campanha de demonstração com empresas inventadas, gravação das telas, legendas e cortes. É a versão curta de um vídeo de quase dois minutos.',
          roteiro: [
            ['0–7 s', 'as empresas que o sistema encontrou.'],
            ['7–12 s', 'o resumo de uma delas e o gancho da primeira mensagem.'],
            ['12–18 s', 'a ficha, com a fonte de cada informação.'],
            ['18–27 s', 'a mensagem de cada empresa, esperando aprovação.'],
            ['27–30 s', 'o aviso de que os dados são de exemplo.'],
          ],
          ficha: ['Vídeo 16:9', '30 segundos', 'sem áudio', 'legenda na tela', '1920 × 1080', 'mp4 H.264'],
          legenda: 'vídeo 16:9 · 30 s · português · sem áudio',
          rodape: 'O painel é um produto próprio. As empresas, os sites e os contatos do vídeo foram inventados para a demonstração.',
          cores: { fundo: '#edf3f2', tinta: '#10201e', marca: '#13766a' },
        },
      },
      {
        slug: 'neurovend-reels', nome: 'Neurovend, toc, toc', origem: 'exemplo', ramo: 'produto próprio · prospecção com IA', formato: '9:16', poster: EM_PE,
        linha: 'Três reels animados de um produto nosso: uma rua de lojas, uma porta e a primeira conversa.',
        etiquetas: ['9:16', '3 vídeos', 'ilustração animada', 'produto próprio'],
        alt: 'Casa verde desenhada com janelas acesas e a frase Toc, toc. Quem é?',
        pagina: {
          descricao: 'Três reels animados da Neurovend, um produto próprio de prospecção com IA, com a mesma rua desenhada em todos.',
          sobre: 'neurovend · campanha de lançamento',
          titulo: ['toc, toc.', 'quem é?'],
          desafio: 'Explicar prospecção para quem nunca usou essa palavra e tem vergonha de oferecer o próprio serviço.',
          ideia: 'Bater na porta. A rua de lojas é a cidade, a casa é o cliente e a mensagem certa é a que diz quem está ali.',
          feito: 'Conceito, ilustração, roteiro, animação e som, com o mesmo cenário nos posts e nas telas do sistema.',
          roteiro: [
            ['0 a 3 s', 'Alguém bate na porta e ninguém sabe quem é.'],
            ['meio', 'A mesma visita, agora com nome e motivo.'],
            ['fim', 'A marca e o convite.'],
          ],
          ficha: ['vertical', '16 a 18 segundos', 'ilustração', 'animação e som'],
          legenda: 'toc, toc. quem é? · 18 s · com som',
          serie: [
            { arquivo: 'rua', nome: 'Ela começa a conversa', linha: 'As janelas da rua se acendem, uma a uma.' },
            { arquivo: 'domingo', nome: 'Domingo, 22h', linha: 'A hora em que o dono do negócio ainda está trabalhando.' },
          ],
          rodape: 'A Neurovend é um produto próprio que ainda vai abrir. As empresas e as conversas dos vídeos são inventadas.',
          cores: { fundo: '#ecf3f1', tinta: '#12211f', marca: '#0f6b60' },
        },
      },
      {
        slug: 'zion-protege', nome: 'Zion Protege', origem: 'exemplo', ramo: 'compra protegida · prévia', formato: '9:16', poster: EM_PE,
        linha: 'Prévia de anúncio para um app que segura o pagamento até o comprador confirmar a entrega. O medo de golpe abre o vídeo e a tela do app responde.',
        etiquetas: ['9:16', '23 s', 'motion + narração'],
        alt: 'Prévia do anúncio do Zion Protege: o celular com o passo a passo e a frase "dinheiro protegido"',
        pagina: {
          descricao: 'Prévia de anúncio vertical de 23 segundos para o Zion Protege, app que segura o pagamento de uma venda pela internet até o comprador confirmar a entrega.',
          sobre: 'zion protege · prévia de anúncio',
          titulo: ['o medo de golpe', 'abre o anúncio'],
          desafio: 'Explicar em menos de meio minuto um serviço que pouca gente conhece: o pagamento fica retido até a compra ser confirmada.',
          ideia: 'Começar pelo medo de quem vende ou compra de um desconhecido e responder com a tela do próprio app, um passo por cena.',
          feito: 'Roteiro, animação do celular e dos títulos, legenda com a palavra da vez destacada e narração. É uma prévia, feita para a marca ver a ideia pronta, e por isso leva o selo "PRÉVIA" no canto.',
          roteiro: [
            ['0–4 s', '"Medo de golpe?": a dor, com o app já na tela.'],
            ['4–10 s', 'o dinheiro fica retido com segurança.'],
            ['10–18 s', 'o valor só é liberado depois da confirmação.'],
            ['18–23 s', 'o que acontece se algo não sair como combinado.'],
          ],
          ficha: ['Vídeo 9:16', '23 segundos', 'português', '1080 × 1920', 'motion', 'mp4 H.264'],
          legenda: 'vertical 9:16 · 23 s · português · com som',
          rodape: 'Prévia feita para apresentar a ideia ao Zion Protege. As telas e as condições do serviço são as do site do app.',
          cores: { fundo: '#eef2fa', tinta: '#0d1830', marca: '#1450b8' },
        },
      },
      {
        slug: 'anuncio-temagente', nome: 'Tem Agente', origem: 'exemplo', ramo: 'atendimento no WhatsApp', formato: '9:16', poster: EM_PE,
        linha: 'A mesma mensagem duas vezes: sem resposta e o cliente vai embora; com o agente de IA, resposta em 3 segundos e horário marcado.',
        etiquetas: ['9:16', '21 s', 'motion de interface'],
        alt: 'Anúncio do Tem Agente: a conversa no WhatsApp respondida em 3 segundos',
      },
      {
        slug: 'viveras-life', nome: 'Viveras Life', origem: 'cliente', ramo: 'imóveis para estudantes · sistema', formato: '16:9', poster: DEITADO,
        linha: 'O caminho de quem procura quarto na Itália: o apartamento em 3D, o simulador de preço e o pedido de reserva.',
        etiquetas: ['16:9', '28 s', 'captura de tela'],
        alt: 'Viveras Life: simulador de preço com o apartamento em 3D',
      },
      {
        slug: 'seu-buscador', nome: 'Seu Buscador', origem: 'cliente', ramo: 'preço de fornecedor · demonstração', formato: '16:9', poster: DEITADO,
        linha: 'A lista que chega no WhatsApp vira busca no site: fornecedor identificado e o mesmo item lado a lado, com o preço de cada um.',
        etiquetas: ['16:9', '30 s', 'narração em português'],
        alt: 'Seu Buscador: lista de fornecedor lida e preço comparado no site',
      },
    ],
  },
  {
    id: 'documentario', nome: 'Documentário', atalho: 'Documentário',
    linha: 'Um assunto contado com narração, imagem e trilha.',
    pecas: [
      {
        slug: 'documentario-rio-saara', nome: 'O rio sob o Saara', origem: 'exemplo', ramo: 'mini documentário · espanhol', formato: '16:9', poster: DEITADO,
        linha: 'Mini documentário narrado em espanhol sobre o rio artificial da Líbia: da duna vazia à água chegando à cidade.',
        etiquetas: ['16:9', '26 s', 'narração + cenas'],
        alt: 'Homem caminha ao lado de tubos gigantes de concreto no deserto do Saara',
      },
      {
        slug: 'quadro-da-praca', nome: 'O quadro da praça', origem: 'exemplo', ramo: 'mistério narrado · história inventada', formato: '16:9', poster: DEITADO,
        linha: 'Uma estudante percebe um poste de luz num quadro pintado antes de a cidade ter luz. Roteiro, voz, desenho, animação e legenda.',
        etiquetas: ['16:9', '1 min 24 s', 'narração em português'],
        alt: 'Capa do vídeo narrado O quadro da praça',
      },
      {
        slug: 'elevador-3h17', nome: '3h17', origem: 'exemplo', ramo: 'terror narrado · história inventada', formato: '9:16', poster: EM_PE,
        linha: 'Toda noite, às 3h17, o elevador sobe vazio até o sexto andar. Roteiro, voz, cenas em 3D, som e legenda, feitos com inteligência artificial.',
        etiquetas: ['9:16', '52 s', 'narração em português'],
        alt: 'Corredor de prédio à noite, com o elevador fechado no fundo e o título 3h17',
        pagina: {
          descricao: 'Vídeo vertical de terror narrado, com 52 segundos: roteiro, voz, cenas em 3D, som e legenda. História inventada, feita com IA.',
          sobre: 'terror narrado · vídeo para canal',
          titulo: ['3h17,', 'o elevador vazio'],
          desafio: 'Prender quem assiste do primeiro ao último segundo, sem sangue, sem susto fácil e sem mostrar ninguém.',
          ideia: 'Um elevador que sobe sozinho toda noite, visto pela câmera do prédio. O que assusta é um detalhe que só aparece na tela.',
          feito: 'Roteiro, narração em português com voz sintética, prédio e corredor em 3D, imagem de câmera de segurança, ambiente e efeitos de som, e legenda no tempo da fala.',
          roteiro: [
            ['0 a 7 s', 'O título e a pergunta: por que o elevador sobe vazio toda noite?'],
            ['7 a 17 s', 'O síndico, o técnico e o porteiro, cada um com a sua resposta.'],
            ['17 a 29 s', 'A câmera mostra a porta abrindo no sexto, sem ninguém.'],
            ['29 a 52 s', 'O olho mágico, o corredor vazio e o detalhe do fim.'],
          ],
          ficha: ['vertical', '52 segundos', 'narração em português', 'cenas em 3D', 'legenda'],
          legenda: 'Toda noite, às 3h17, o elevador sobe vazio até o sexto andar. História inventada, feita com inteligência artificial. A voz é sintética, e o prédio foi criado em 3D. Nada aqui aconteceu de verdade.',
          convite: 'Quer um vídeo assim no seu canal? Me mande o tema ou o roteiro, e eu cuido da voz, das cenas, do som e da legenda.',
          rodape: 'História inventada, feita com inteligência artificial. Não há filmagem nem pessoa real neste vídeo.',
          cores: { fundo: '#eef0ec', tinta: '#1a1c1a', marca: '#2f5d50' },
        },
      },
    ],
  },
  {
    id: 'tutorial', nome: 'Tutorial e treinamento', atalho: 'Tutorial',
    linha: 'O passo a passo mostrado na própria tela do sistema.',
    pecas: [
      {
        slug: 'acervo-da-familia', nome: 'Acervo', origem: 'cliente', ramo: 'livro de família', formato: '16:9', poster: DEITADO,
        linha: 'Conversas, fotos e documentos da família viram capítulos de um livro, mostrado tela por tela.',
        etiquetas: ['16:9', '30 s', 'tutorial narrado'],
        alt: 'Acervo: o livro da família aberto no sistema',
      },
      {
        slug: 'tutorial-petshop', nome: 'Pelo Solto em 30 segundos', origem: 'exemplo', ramo: 'pet shop', formato: '16:9', poster: DEITADO,
        linha: 'O atendimento com IA no WhatsApp mostrado na própria tela, com zoom no ponto da ação, cursor e narração, e o convite no fim.',
        etiquetas: ['16:9', '30 s', 'tela gravada + narração'],
        alt: 'Painel do pet shop de exemplo dentro do tutorial, com zoom e cursor',
      },
    ],
  },
  {
    id: 'edicao', nome: 'Edição do seu material', atalho: 'Edição',
    linha: 'Você manda o que já tem, gravado ou fotografado, e recebe o vídeo montado.',
    pecas: [
      {
        slug: 'reel-sainte-chapelle', nome: 'Sainte Chapelle', origem: 'cliente', ramo: 'viagem', formato: '9:16', poster: EM_PE,
        linha: 'O material gravado virou um passeio por Paris com narração em inglês, corte no ritmo da fala e legendas queimadas.',
        etiquetas: ['9:16', '45 s', 'edição + legendas'],
        alt: 'Reel com o apresentador em frente à Sainte Chapelle e legenda queimada',
      },
      {
        slug: 'recorde-basquete', nome: 'Recorde em um quarto', origem: 'cliente', ramo: 'esporte', formato: '9:16', poster: EM_PE,
        linha: 'Os 37 pontos de um jogador da NBA em um quarto, com o placar subindo a cada cesta até o recorde.',
        etiquetas: ['9:16', '48 s', 'edição + placar animado'],
        alt: 'Abertura do vídeo de basquete com o número 37 e a frase pontos em um quarto sobre a quadra',
        pagina: {
          descricao: 'Vídeo vertical de 48 segundos que conta um recorde do basquete cesta a cesta, com placar animado e o contexto do jogo na tela.',
          sobre: 'vídeo de esporte · edição',
          titulo: ['o recorde,', 'cesta a cesta'],
          desafio: 'Lance bonito tem de sobra na internet. Faltava fazer quem não viu o jogo entender o tamanho do que aconteceu.',
          ideia: 'Mostrar o número final primeiro, voltar ao zero e deixar o placar subir junto com as cestas. A dúvida deixa de ser se ele chega lá e passa a ser como.',
          feito: 'Seleção e corte dos lances, enquadramento em pé, placar animado com pontos, bolas de três e relógio, textos de contexto e som.',
          roteiro: [
            ['0 a 4 s', 'O número 37 abre o vídeo, e a imagem volta para o começo do quarto.'],
            ['4 a 30 s', 'Cada cesta soma no placar, com o relógio e a conta das bolas de três.'],
            ['30 a 40 s', 'Aparece o recorde antigo, e ele é batido.'],
            ['40 a 48 s', 'Os números finais do quarto e o fecho.'],
          ],
          ficha: ['vertical 1080 x 1920', '48 segundos', 'placar animado', 'edição', 'som'],
          legenda: 'vídeo 9:16 · 48 s · textos em português · com som',
          rodape: 'Edição encomendada por um cliente, sem vínculo com a NBA, os times ou os jogadores. As imagens do jogo e as marcas pertencem aos seus donos.',
          cores: { fundo: '#f1f3f9', tinta: '#0f1a33', marca: '#1d428a' },
        },
      },
    ],
    vejaTambem: ['tm-engenharia'],
  },
]

/**
 * Seções que aparecem na página: só as que já têm peça.
 *
 * @param secoes o mapa a filtrar (padrão `SECOES_DE_VIDEO`).
 * @returns as seções com pelo menos uma peça, na mesma ordem.
 */
export function secoesNoAr(secoes: readonly SecaoDeVideo[] = SECOES_DE_VIDEO): SecaoDeVideo[] {
  return secoes.filter((s) => s.pecas.length > 0)
}

/** Todas as peças do mapa, na ordem da página. */
export function pecasDeVideo(): PecaDeVideo[] {
  return SECOES_DE_VIDEO.flatMap((s) => s.pecas)
}

/**
 * Texto da contagem de vídeos, usado na porta "Vídeo e arte" de /trabalhos/.
 *
 * @returns por exemplo "18 vídeos, 8 de cliente".
 */
export function contagemDosVideos(): string {
  const pecas = pecasDeVideo()
  return `${pecas.length} vídeos, ${pecas.filter((p) => p.origem === 'cliente').length} de cliente`
}
