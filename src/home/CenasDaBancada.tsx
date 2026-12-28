// As cenas da abertura desenhada (27/12/2026, dono: "podia ter o ciclo inteiro do nosso trabalho... tudo o que fazemos
// de forma inteligente bem feita", "colocando artes também"). Uma marca de exemplo, o Pelo Solto, vai do briefing ao
// resultado; a arte (posts, site, conversa) é a mesma das páginas dela em /trabalhos/. Cada cena ocupa 384 x 384.
import type { ReactNode } from 'react'
import { caminhoPublico } from '../lib/assets'

const UVA = '#33264a'
const TINTA = '#2a2038'
const SUAVE = '#6e6078'
const ROSA = '#c93460'
const ROSA_VIVA = '#e94f79'
const MANTEIGA = '#ffc94a'
const MENTA = '#bfead4'
const PAPEL = '#fff6ea'
const CARTAO = '#fffdfa'
const VERDE = '#1f7a55'

const arte = (nome: string) => caminhoPublico(import.meta.env.BASE_URL, `trabalhos/img/bancada/${nome}.webp`)

/** Uma peça da cena, que entra depois de `d` milissegundos. */
function P({ d = 0, children }: { d?: number; children: ReactNode }) {
  return <g className="b-peca" style={{ animationDelay: `${d}ms` }}>{children}</g>
}

/** Texto da cena, com tamanho e cor da marca de exemplo. */
function T({ x, y, t = 15, cor = TINTA, forte = false, meio = false, fim = false, children }: {
  x: number; y: number; t?: number; cor?: string; forte?: boolean; meio?: boolean; fim?: boolean; children: ReactNode
}) {
  return <text x={x} y={y} fontSize={t} fill={cor} fontWeight={forte ? 700 : 500} textAnchor={meio ? 'middle' : fim ? 'end' : 'start'}>{children}</text>
}

/** O símbolo do Pelo Solto: três almofadas e o nariz, no quadrado amarelo. */
function Simbolo({ x, y, l, liso = false }: { x: number; y: number; l: number; liso?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${l / 64})`}>
      {!liso && <rect width="64" height="64" rx="16" fill={MANTEIGA} />}
      <g fill={TINTA}>
        <ellipse cx="21" cy="25" rx="5.2" ry="6.8" transform="rotate(-18 21 25)" />
        <ellipse cx="32" cy="21" rx="5.2" ry="6.8" />
        <ellipse cx="43" cy="25" rx="5.2" ry="6.8" transform="rotate(18 43 25)" />
      </g>
      <path d={NARIZ} fill={ROSA_VIVA} />
    </g>
  )
}
const NARIZ = 'M32 31c-8.4 0-14 6.1-14 11.7 0 4.2 3.1 7.3 7.2 7.3 3 0 4.9-2 6.8-2s3.8 2 6.8 2c4.1 0 7.2-3.1 7.2-7.3C46 37.1 40.4 31 32 31Z'

/** Marca de feito, num círculo. */
function Certo({ x, y, r = 11, cor = VERDE }: { x: number; y: number; r?: number; cor?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={cor} />
      <path d={`M${x - r * 0.42} ${y}l${r * 0.3} ${r * 0.32} ${r * 0.58} ${-r * 0.62}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

/** Imagem recortada com canto redondo. */
function Arte({ nome, x, y, l, a, r = 14, topo = true }: { nome: string; x: number; y: number; l: number; a: number; r?: number; topo?: boolean }) {
  const id = `b-${nome}-${x}-${y}`
  return (
    <>
      <clipPath id={id}><rect x={x} y={y} width={l} height={a} rx={r} /></clipPath>
      <image href={arte(nome)} x={x} y={y} width={l} height={a} preserveAspectRatio={`xMidY${topo ? 'Min' : 'Mid'} slice`} clipPath={`url(#${id})`} />
    </>
  )
}

/** Rabisco a lápis do símbolo, uma tentativa de cada vez. */
function Rabisco({ x, y, e, tipo }: { x: number; y: number; e: number; tipo: 'osso' | 'secador' | 'pata' }) {
  const d = {
    osso: 'M12 26c-7-1-8-11 0-12 1-8 12-7 11 1l18 18c8-1 9 10 1 11-1 8-12 7-11-1L13 25',
    secador: 'M10 14c14-8 32-4 34 6s-12 16-26 12zM18 32l-3 17h10l3-16M46 14l8-3M48 21h9M46 28l8 3',
    pata: `${NARIZ}M21 18.5a5 6.5 0 1 0 .1 0M32 14.500a5 6.5 0 1 0 .1 0M43 18.500a5 6.5 0 1 0 .1 0`,
  }[tipo]
  return <path className="b-lapis" pathLength={1} transform={`translate(${x} ${y}) scale(${e})`} d={d} fill="none" stroke={TINTA} strokeWidth={2.4 / Math.sqrt(e)} strokeLinecap="round" strokeLinejoin="round" />
}

/** Uma etapa do trabalho: o nome que aparece em cima, a cor do fundo e o desenho. */
export interface CenaDaBancada {
  nome: string
  fundo: string
  desenho: () => ReactNode
}

/** As doze etapas, na ordem em que o trabalho acontece. */
export const CENAS: readonly CenaDaBancada[] = [
  {
    nome: 'Briefing', fundo: PAPEL,
    desenho: () => (
      <>
        <P><rect x="24" y="26" width="270" height="92" rx="20" fill="#d9fdd3" /><path d="M270 100l34 28-46-12z" fill="#d9fdd3" />
          <T x={44} y={62} t={19} forte>Com o secador ligado,</T><T x={44} y={90} t={19} forte>ninguém atende.</T></P>
        <P d={350}><rect x="24" y="148" width="336" height="210" rx="20" fill={CARTAO} stroke={TINTA} strokeWidth="2.5" />
          <T x={46} y={184} t={14} cor={SUAVE}>Negócio</T><T x={46} y={206} t={18} forte>Banho e tosa</T></P>
        <P d={600}><T x={46} y={242} t={14} cor={SUAVE}>O que trava</T><T x={46} y={264} t={18} forte>Cliente sem resposta</T></P>
        <P d={850}><T x={46} y={300} t={14} cor={SUAVE}>Aonde quer chegar</T><T x={46} y={322} t={18} forte>Agenda cheia</T></P>
        <P d={450}><circle cx="296" cy="294" r="52" fill={MANTEIGA} /><clipPath id="b-foto"><circle cx="296" cy="294" r="46" /></clipPath>
          <image href={arte('post-5')} x="238" y="203" width="116" height="155" clipPath="url(#b-foto)" /></P>
      </>
    ),
  },
  {
    nome: 'Estratégia', fundo: MENTA,
    desenho: () => (
      <>
        <path className="b-caminho" pathLength={1} d="M62 62V322" fill="none" stroke={TINTA} strokeWidth="4" strokeLinecap="round" />
        {[
          ['O Instagram chama', 'quem tem bicho e pouco tempo', 'M-9-9h18v18h-18zM0-4a4 4 0 1 0 .1 0'],
          ['O site explica', 'serviço, preço e horário', 'M-11-9h22v18h-22zM-11-3h22'],
          ['O WhatsApp marca', 'na hora, sem parar o banho', 'M-9 9l2-5a9 9 0 1 1 4 4z'],
          ['A agenda enche', 'e o dono vê tudo no painel', 'M-9-7h18v16h-18zM-9-2h18M-4-10v5M4-10v5'],
        ].map(([a, b, icone], i) => (
          <P key={a} d={i * 260}>
            <circle cx="62" cy={62 + i * 87} r="27" fill={i === 3 ? MANTEIGA : CARTAO} stroke={TINTA} strokeWidth="2.5" />
            <path d={icone} transform={`translate(62 ${62 + i * 87})`} fill="none" stroke={TINTA} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
            <T x={106} y={59 + i * 87} t={20} forte>{a}</T><T x={106} y={80 + i * 87} t={15} cor="#4b3f58">{b}</T>
          </P>
        ))}
      </>
    ),
  },
  {
    nome: 'Ideia', fundo: UVA,
    desenho: () => (
      <>
        {['A loja fala', 'O preço fala'].map((t, i) => (
          <P key={t} d={i * 220}>
            <rect x="22" y={36 + i * 66} width="146" height="50" rx="25" fill="none" stroke="#8c7fa3" strokeWidth="2" />
            <T x={95} y={67 + i * 66} t={17} cor="#b9aecb" meio>{t}</T>
            <path className="b-caminho" pathLength={1} style={{ animationDelay: `${500 + i * 200}ms` }} d={`M36 ${68 + i * 66}L154 ${54 + i * 66}`} stroke={ROSA_VIVA} strokeWidth="4" strokeLinecap="round" />
          </P>
        ))}
        <P d={850}><g transform="rotate(4 270 190)"><Arte nome="post-5" x={186} y={34} l={176} a={234} r={20} /></g></P>
        <P d={1100}><path d="M46 204h108a24 24 0 0 1 24 24v84a24 24 0 0 1-24 24H46a24 24 0 0 1-24-24v-84a24 24 0 0 1 24-24z" fill={MANTEIGA} /><path d="M160 214l34-24-16 44z" fill={MANTEIGA} />
          <T x={42} y={246} t={25} forte>Quem fala</T><T x={42} y={278} t={25} forte>é o bicho.</T><T x={42} y={314} t={15}>em todo post</T></P>
        <P d={1300}><T x={204} y={312} t={15} cor="#e6dff0">Uma ideia só, da</T><T x={204} y={333} t={15} cor="#e6dff0">marca ao WhatsApp.</T></P>
      </>
    ),
  },
  {
    nome: 'Concepção da marca', fundo: CARTAO,
    desenho: () => (
      <>
        <path d={Array.from({ length: 15 }, (_, i) => `M${24 * (i + 1)} 0V384M0 ${24 * (i + 1)}H384`).join('')} stroke="#ece2ee" strokeWidth="1" />
        <P><Rabisco x={28} y={26} e={1.35} tipo="osso" /></P>
        <P d={300}><Rabisco x={150} y={26} e={1.35} tipo="secador" /></P>
        <P d={600}><Rabisco x={270} y={20} e={1.35} tipo="pata" /><circle className="b-caminho" pathLength={1} style={{ animationDelay: '900ms' }} cx="313" cy="66" r="54" fill="none" stroke={ROSA_VIVA} strokeWidth="3.5" /></P>
        <P d={1000}>
          <g stroke="#a8c9ff" strokeWidth="1.5" fill="none"><circle cx="192" cy="250" r="104" /><circle cx="192" cy="282" r="50" /><path d="M192 134v232M76 250h232" strokeDasharray="5 5" /></g>
          <Simbolo x={92} y={148} l={200} liso />
        </P>
        <P d={1300}><T x={192} y={375} t={15} cor={SUAVE} meio>Uma pata que também é um nariz</T></P>
      </>
    ),
  },
  {
    nome: 'Logo e identidade', fundo: MANTEIGA,
    desenho: () => (
      <>
        <P><Simbolo x={26} y={26} l={96} liso /><image href={arte('nome-uva')} x="126" y="50" width="230" height="38" /><T x={128} y={112} t={16}>pet shop · banho e tosa</T></P>
        {[UVA, ROSA_VIVA, MANTEIGA, MENTA, PAPEL].map((c, i) => <P key={c} d={300 + i * 90}><rect x={24 + i * 68} y="146" width="64" height="64" rx="18" fill={c} stroke={TINTA} strokeWidth="2.5" /></P>)}
        <P d={800}><g transform="rotate(-5 100 296)"><rect x="24" y="236" width="164" height="112" rx="14" fill={UVA} /><Simbolo x={40} y={252} l={42} /><image href={arte('nome-claro')} x="40" y="310" width="118" height="19" /></g></P>
        <P d={980}><path d="M222 256h118l12 104H210z" fill={PAPEL} stroke={TINTA} strokeWidth="2.5" strokeLinejoin="round" /><path d="M254 262v-18a27 27 0 0 1 54 0v18" fill="none" stroke={TINTA} strokeWidth="4" /><Simbolo x={247} y={268} l={68} liso /><image href={arte('nome-uva')} x="238" y="334" width="86" height="14" /></P>
      </>
    ),
  },
  {
    nome: 'Posts e vídeo', fundo: '#ffe2e9',
    desenho: () => (
      <>
        {([['post-1', 20, 20], ['post-4', 198, 20], ['post-3', 20, 198], ['post-9', 198, 198]] as const).map(([n, x, y], i) => (
          <P key={n} d={i * 200}><Arte nome={n} x={x} y={y} l={166} a={166} r={18} /></P>
        ))}
        <P d={950}><circle cx="192" cy="192" r="34" fill={MANTEIGA} stroke="#ffe2e9" strokeWidth="7" /><path d="M183 177l25 15-25 15z" fill={TINTA} /></P>
      </>
    ),
  },
  {
    nome: 'Site', fundo: '#e4f7ed',
    desenho: () => (
      <>
        <P><rect x="18" y="26" width="348" height="250" rx="16" fill={UVA} /><circle cx="38" cy="43" r="4.5" fill={ROSA_VIVA} /><circle cx="54" cy="43" r="4.5" fill={MANTEIGA} /><circle cx="70" cy="43" r="4.5" fill={MENTA} />
          <Arte nome="site" x={24} y={60} l={336} a={210} r={10} /></P>
        <P d={500}><rect x="232" y="128" width="130" height="236" rx="22" fill={TINTA} stroke="#e4f7ed" strokeWidth="5" /><Arte nome="site-celular" x={240} y={137} l={114} a={218} r={15} /></P>
        <P d={800}><T x={24} y={312} t={20} forte>Abre em qualquer</T><T x={24} y={338} t={20} forte>tela.</T></P>
      </>
    ),
  },
  {
    nome: 'WhatsApp com IA e Pix', fundo: '#efeae2',
    desenho: () => (
      <>
        <rect width="384" height="66" fill="#075e54" /><circle cx="40" cy="33" r="21" fill={MANTEIGA} /><Simbolo x={23} y={15} l={34} liso />
        <T x={74} y={30} t={18} cor="#fff" forte>Pelo Solto</T><T x={74} y={50} t={14} cor="#d5efe9">a IA responde na hora</T>
        <P d={150}><rect x="112" y="80" width="256" height="40" rx="14" fill="#d9fdd3" /><T x={127} y={106} t={16}>Tem banho amanhã pro Tofu?</T></P>
        <P d={650}><rect x="16" y="130" width="236" height="60" rx="14" fill="#fff" /><T x={32} y={155} t={16}>Tem sim! Às 9h30 ou 11h.</T><T x={32} y={177} t={16}>Qual fica melhor?</T></P>
        <P d={1050}><rect x="288" y="200" width="80" height="40" rx="14" fill="#d9fdd3" /><T x={328} y={226} t={16} meio>9h30</T></P>
        <P d={1400}><rect x="16" y="250" width="268" height="72" rx="14" fill="#fff" /><rect x="28" y="262" width="48" height="48" rx="12" fill="#e4f7ed" /><path d="M52 270l16 16-16 16-16-16zM44 278l16 16M60 278l-16 16" fill="none" stroke={VERDE} strokeWidth="2.6" strokeLinejoin="round" />
          <T x={90} y={282} t={17} forte>Sinal pago no Pix</T><T x={90} y={304} t={15} cor={SUAVE}>confirmado agora</T><Certo x={264} y={276} /></P>
        <P d={1700}><rect x="16" y="332" width="212" height="38" rx="14" fill="#fff" /><T x={32} y={357} t={16}>Marcado. Até amanhã!</T></P>
      </>
    ),
  },
  {
    nome: 'Integração', fundo: '#fff2cc',
    desenho: () => (
      <>
        {([[86, 80], [298, 80], [86, 304], [298, 304]] as const).map(([x, y], i) => (
          <g key={`${x}${y}`}><path className="b-caminho" pathLength={1} style={{ animationDelay: `${200 + i * 160}ms` }} d={`M192 192L${x} ${y}`} stroke={TINTA} strokeWidth="3.5" strokeLinecap="round" />
            <circle className="b-pulso" r="7" fill={ROSA_VIVA} style={{ offsetPath: `path('M192 192L${x} ${y}')`, animationDelay: `${700 + i * 220}ms` }} /></g>
        ))}
        {([
          ['Agenda', '9h30, Tofu', 18, 34, 'M-10-8h20v18h-20zM-10-2h20M-5-11v6M5-11v6'],
          ['Pagamento', 'sinal recebido', 216, 34, 'M0-11l11 11-11 11-11-11z'],
          ['Ficha', 'pele sensível', 18, 258, 'M-9-11h12l6 6v16h-18zM-4 0h8M-4 5h8'],
          ['Equipe', 'aviso às 9h', 216, 258, 'M0-10a5 5 0 1 0 .1 0M-10 10c0-7 4-9 10-9s10 2 10 9z'],
        ] as const).map(([a, b, x, y, icone], i) => (
          <P key={a} d={300 + i * 200}><rect x={x} y={y} width="150" height="92" rx="20" fill={CARTAO} stroke={TINTA} strokeWidth="2.5" />
            <path d={icone} transform={`translate(${x + 28} ${y + 30})`} fill="none" stroke={ROSA} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
            <T x={x + 46} y={y + 36} t={16} forte>{a}</T><T x={x + 18} y={y + 70} t={15} cor={SUAVE}>{b}</T></P>
        ))}
        <Simbolo x={152} y={152} l={80} />
      </>
    ),
  },
  {
    nome: 'Testes', fundo: UVA,
    desenho: () => (
      <>
        {['Responde de madrugada', 'Não marca dois no mesmo horário', 'O Pix confirma sozinho', 'Funciona no celular antigo', 'Chama a equipe se precisar'].map((t, i) => (
          <P key={t} d={i * 230}><rect x="20" y={24 + i * 57} width="344" height="47" rx="15" fill="#43335f" /><Certo x={46} y={47.5 + i * 57} r={12} cor="#2f9e6e" /><T x={70} y={53 + i * 57} t={16.5} cor="#fff6ea" forte>{t}</T></P>
        ))}
        <rect x="20" y="326" width="344" height="14" rx="7" fill="#43335f" /><rect className="b-barra-enche" x="20" y="326" width="344" height="14" rx="7" fill={MANTEIGA} />
        <P d={1300}><T x={20} y={366} t={16} cor="#fff6ea" forte>Tudo passou. Pode publicar.</T></P>
      </>
    ),
  },
  {
    nome: 'No ar', fundo: ROSA_VIVA,
    desenho: () => (
      <>
        <P><rect x="20" y="26" width="344" height="56" rx="28" fill={CARTAO} /><Simbolo x={32} y={37} l={34} /><T x={78} y={60} t={18} forte>pelosolto.exemplo</T></P>
        <P d={500}><rect x="262" y="38" width="90" height="32" rx="16" fill={VERDE} /><T x={307} y={60} t={16} cor="#fff" forte meio>No ar</T></P>
        <P d={300}><g transform="rotate(-3 192 232)"><rect x="34" y="106" width="250" height="250" rx="22" fill={CARTAO} /><Arte nome="post-9" x={44} y={116} l={230} a={230} r={15} /></g></P>
        <P d={800}><g transform="rotate(5 300 250)"><rect x="234" y="150" width="122" height="214" rx="22" fill={TINTA} stroke={ROSA_VIVA} strokeWidth="5" /><Arte nome="site-celular" x={242} y={158} l={106} a={198} r={15} /></g></P>
      </>
    ),
  },
  {
    nome: 'Resultado no painel', fundo: PAPEL,
    desenho: () => (
      <>
        {([['42', 'conversas', UVA, '#fff6ea'], ['18', 'banhos', ROSA, '#fff'], ['8 s', 'resposta', MANTEIGA, TINTA]] as const).map(([n, t, f, c], i) => (
          <P key={t} d={i * 180}><rect x={20 + i * 117} y="24" width="110" height="98" rx="18" fill={f} /><T x={34 + i * 117} y={74} t={34} cor={c} forte>{n}</T><T x={34 + i * 117} y={102} t={15} cor={c}>{t}</T></P>
        ))}
        <P d={350}><rect x="20" y="136" width="344" height="228" rx="20" fill={CARTAO} stroke={TINTA} strokeWidth="2.5" /><T x={40} y={168} t={17} forte>Banhos na semana</T><T x={344} y={168} t={14} cor={SUAVE} fim>dados de exemplo</T></P>
        {[52, 70, 64, 92, 118, 140].map((h, i) => (
          <g key={i}><rect className="b-coluna" style={{ animationDelay: `${500 + i * 110}ms` }} x={42 + i * 52} y={332 - h} width="40" height={h} rx="9" fill={i === 5 ? ROSA_VIVA : MENTA} />
            <T x={62 + i * 52} y={352} t={14} cor={SUAVE} meio>{['seg', 'ter', 'qua', 'qui', 'sex', 'sáb'][i]}</T></g>
        ))}
      </>
    ),
  },
]

/** Quadro final: as peças todas juntas, do rabisco ao painel. É o que fica parado sem JavaScript ou sem movimento. */
export function Mural() {
  return (
    <>
      <P><rect x="12" y="12" width="114" height="114" rx="18" fill={MANTEIGA} /><Simbolo x={31} y={16} l={76} liso /><image href={arte('nome-uva')} x="28" y="98" width="82" height="13.5" /></P>
      <P d={80}><Arte nome="post-4" x={135} y={12} l={114} a={114} r={18} /></P>
      <P d={160}><Arte nome="post-1" x={258} y={12} l={114} a={114} r={18} /></P>
      <P d={240}><rect x="12" y="135" width="237" height="125" rx="18" fill={UVA} /><Arte nome="site" x={18} y={141} l={225} a={113} r={13} /></P>
      <P d={320}><Arte nome="conversa" x={258} y={135} l={114} a={172} r={18} /></P>
      <P d={400}><rect x="12" y="269" width="114" height="103" rx="18" fill={CARTAO} /><Rabisco x={29} y={278} e={1.25} tipo="pata" /></P>
      <P d={480}><rect x="135" y="269" width="114" height="103" rx="18" fill={MENTA} />{[24, 38, 32, 52, 68].map((h, i) => <rect key={i} x={149 + i * 18} y={358 - h} width="13" height={h} rx="4" fill={i === 4 ? ROSA_VIVA : UVA} />)}</P>
      <P d={560}><rect x="258" y="316" width="114" height="56" rx="18" fill={VERDE} /><T x={308} y={350} t={18} cor="#fff" forte meio>No ar</T><Certo x={350} y={344} r={10} cor="#2f9e6e" /></P>
    </>
  )
}

/** Fundo do quadro final. */
export const FUNDO_DO_MURAL = '#4a3a66'
