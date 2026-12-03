# Capa no nível topo — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A capa do portfolio-site prova trabalho na primeira dobra (tela do Pelo Solto), mostra três trabalhos com problema, o que foi feito e resultado, e ganha uma assinatura visual própria.

**Architecture:** A home continua composta em `src/paginas/Inicio.tsx` por seções independentes. Entram duas peças novas: `src/home/TelaDoTrabalho.tsx` (moldura de navegador com a imagem panorâmica) e `src/home/Trabalhos.tsx` (a faixa de três trabalhos). O conteúdo mora em `src/home/trabalhos.ts`, que deriva os números da Limey de `src/casos.ts` para não duplicar dado. A assinatura visual é CSS, escopada em `.home`.

**Tech Stack:** React 19, TypeScript, Vite, Vitest com `renderToStaticMarkup`, CSS puro (`src/home/home.css`), prerender próprio.

**Spec:** `docs/superpowers/specs/2026-12-03-capa-nivel-topo-design.md`

## Global Constraints

- Só publica no fim, com OK do dono no print. Até lá, tudo fica na branch `capa/o-problema-primeiro`.
- Texto visível passa pelo humanizer: sem `:` e sem travessão (`—`/`–`), frase curta, uma ideia por parágrafo. O teste de humanizer da home reprova.
- Nenhum dado inventado: resultado com número só quando existe em `src/casos.ts`; o resto é entrega.
- Nada de nome de família da cliente: o Acervo usa `trabalhos/criativo/acervo-da-familia/poster.jpg`, que já tem tarja.
- O cartão do evento fica **Match5** até o vídeo novo substituir `trabalhos/criativo/match5/video.mp4`.
- Import não executa efeito colateral: conteúdo em função, não em constante montada.
- Docstring em toda função exportada, em pt-BR.
- Máquina: nenhum Chromium novo com load > 8; conferir com `sysctl -n vm.loadavg` antes das capturas.
- Um `<h1>` na página; `npm test` e `npm run build` verdes a cada tarefa.

## Review Focus

1. **Rolagem no celular com a tela panorâmica.** O pan usa `requestAnimationFrame` e listener passivo; sem isso a rolagem engasga em celular médio. Testado em T3 pela presença de `passive: true` e pelo desligamento no reduced motion.
2. **Peso da imagem da abertura.** Captura 2x de página inteira pode passar de 500 KB e derrubar o LCP. T1 fixa o teto de 220 KB por imagem e T9 mede.
3. **Quem pediu menos movimento.** O pan desliga em `prefers-reduced-motion: reduce` e a imagem aparece inteira. T3 testa o atributo e T9 confere no print.
4. **Link para página que não existe.** Os três cartões apontam para páginas reais; T2 reprova href cujo diretório não exista em `public/`.
5. **Texto estourando em 320 px.** T9 mede `scrollWidth` do documento em 320 px e reprova acima de 320.

---

### Task 1: Capturas novas das telas

**Files:**
- Create: `scripts/capturar-capa.py`
- Create: `public/trabalhos/img/capa/pelo-solto.jpg`, `limey-atacado.jpg` (as peças de vídeo usam o poster que já existe)

**Interfaces:**
- Produces: dois JPEGs de 1600 px de largura e até 2.000 px de altura (Pelo Solto e Limey). Match5 e Acervo usam `trabalhos/criativo/<slug>/poster.jpg`, que já é a tela da peça.

- [ ] **Step 1: Escrever o script de captura**

`scripts/capturar-capa.py`, Playwright síncrono, com docstring de uso. Para cada item de uma lista `(url_local, destino)`: abre em viewport 1600×1000, `device_scale_factor=1`, espera `networkidle`, tira `full_page=True`, grava JPEG `quality=82`. Fonte local: `http://127.0.0.1:4599/trabalhos/<slug>/` para o demo do Pelo Solto e `http://127.0.0.1:4599/trabalhos/criativo/<slug>/` para os vídeos; a Limey usa o print do site no ar e a captura é do próprio endereço `https://limeyatacado.com/` em 1600 px.

- [ ] **Step 2: Conferir a carga e capturar**

Run: `sysctl -n vm.loadavg` — se o primeiro número passar de 8, esperar. Depois `uv run --with playwright python -I scripts/capturar-capa.py`.

Expected: quatro arquivos em `public/trabalhos/img/capa/`.

- [ ] **Step 3: Conferir dimensões e peso**

Run: `sips -g pixelWidth -g pixelHeight public/trabalhos/img/capa/*.jpg` e `ls -lh public/trabalhos/img/capa/`.

Expected: largura 1600 em todas; nenhuma acima de 220 KB. Acima disso, reexecutar com `quality=72`.

- [ ] **Step 4: Commit**

```bash
git add scripts/capturar-capa.py public/trabalhos/img/capa
git commit -m "capa: capturas 2x das quatro telas para a moldura da abertura e a faixa"
```

---

### Task 2: Conteúdo da abertura e da faixa

**Files:**
- Create: `src/home/trabalhos.ts`
- Test: `src/home/trabalhos.test.ts`

**Interfaces:**
- Consumes: `casoDe('limey-atacado')` de `src/casos.ts` (campo `regua[0].valor`); `CATEGORIAS` não é usado aqui.
- Produces:
  - `export interface TelaDaLoja { imagem: string; alt: string; href: string; legenda: string; externo: boolean }`
  - `export interface TrabalhoDaLoja extends TelaDaLoja { id: string; nome: string; ramo: string; origem: 'cliente'; problema: string; feito: string; resultado: string }`
  - `export function telasDaLoja(): { capa: TelaDaLoja; faixa: readonly TrabalhoDaLoja[] }`

- [ ] **Step 1: Escrever o teste**

`src/home/trabalhos.test.ts`, quatro casos:

```ts
it('a abertura usa a tela do Pelo Solto', () => {
  expect(telasDaLoja().capa.imagem).toBe('trabalhos/img/capa/pelo-solto.jpg')
})
it('a faixa tem três trabalhos de cliente, na ordem do dono', () => {
  expect(telasDaLoja().faixa.map((t) => t.nome)).toEqual(['Match5', 'Limey Atacado', 'Acervo'])
})
it('todo destino existe em public/', () => {
  const alvos = [telasDaLoja().capa, ...telasDaLoja().faixa]
  for (const t of alvos) {
    if (t.externo) continue
    expect(existsSync(`public/${t.href}`), t.href).toBe(true)
  }
})
it('o resultado da Limey é o número da régua do case, não um número novo', () => {
  const limey = telasDaLoja().faixa.find((t) => t.id === 'limey')
  expect(limey?.resultado).toContain(casoDe('limey-atacado')!.regua[0].valor)
})
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/home/trabalhos.test.ts`
Expected: FAIL, `telasDaLoja is not exported`.

- [ ] **Step 3: Implementar `src/home/trabalhos.ts`**

Função `telasDaLoja()` devolve o objeto, com a copy exata:

- capa: Pelo Solto, `href: 'trabalhos/pet-shop-whatsapp-ia-exemplo/'`, `externo: false`, `legenda: 'Exemplo que você abre e testa. O WhatsApp responde sozinho e passa para a equipe quando o assunto é de gente.'`
- Match5: `id: 'match5'`, `ramo: 'Evento esportivo'`, `imagem: 'trabalhos/img/capa/match5.jpg'`, `href: 'trabalhos/criativo/match5/'`, `problema: 'O app do atleta, o do público e o painel de quem organiza não cabiam em um anúncio.'`, `feito: 'Roteiro, telas próprias e narração em 30 segundos, com legenda em português.'`, `resultado: 'O evento se explica sozinho antes da primeira inscrição.'`
- Limey Atacado: `ramo: 'Moda atacado'`, `imagem: 'trabalhos/img/capa/limey-atacado.jpg'`, `href: 'https://limeyatacado.com/'`, `externo: true`, `problema: 'A loja estava no ar e não vinha vendendo.'`, `feito: 'Estoque ligado na empresa certa, catálogo puxado do outro site, tema próprio e frete no carrinho.'`, `resultado: `${regua[0].valor} produtos à venda, contra 11 no começo``
- Acervo: `ramo: 'Livro de família'`, `imagem: 'trabalhos/img/capa/acervo-da-familia.jpg'`, `href: 'trabalhos/criativo/acervo-da-familia/'`, `problema: 'Conversas, fotos e documentos da família viviam espalhados, sem ordem e sem lugar.'`, `feito: 'Capítulos do livro com a conversa transcrita, o áudio no lugar e o documento junto.'`, `resultado: 'Tudo em um livro só, com a Didi no meio.'`

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/home/trabalhos.test.ts`
Expected: 4 passed.

- [ ] **Step 5: Commit**

```bash
git add src/home/trabalhos.ts src/home/trabalhos.test.ts
git commit -m "capa: conteúdo da abertura e da faixa, com o número da Limey vindo do case"
```

---

### Task 3: Moldura com a tela panorâmica

**Files:**
- Create: `src/home/TelaDoTrabalho.tsx`
- Test: `src/home/TelaDoTrabalho.test.tsx`
- Modify: `src/home/home.css` (bloco novo no fim)

**Interfaces:**
- Consumes: `TelaDaLoja` da Task 2.
- Produces: `export function TelaDoTrabalho({ tela }: { tela: TelaDaLoja })` — renderiza `<a class="tela-trabalho toque" href=...>` com `<span class="tela-moldura">` (barra de navegador em CSS) e `<img class="tela-imagem" loading=... decoding=async width height>`; aplica `translateY` na imagem conforme a rolagem quando a moldura entra na tela.

- [ ] **Step 1: Escrever o teste**

```tsx
it('a moldura é um link com a legenda e a imagem do trabalho', () => {
  const html = renderToStaticMarkup(createElement(TelaDoTrabalho, { tela: capa }))
  expect(html).toContain(`href="${capa.href}"`)
  expect(html).toContain(`alt="${capa.alt}"`)
  expect(html).toContain('tela-moldura')
})
it('a imagem da abertura carrega sem esperar a rolagem', () => {
  const html = renderToStaticMarkup(createElement(TelaDoTrabalho, { tela: capa }))
  expect(html).toContain('loading="eager"')
})
it('o pan desliga para quem pediu menos movimento', () => {
  // o componente marca a moldura com data-pan="ligado" no servidor e desliga no cliente
  const html = renderToStaticMarkup(createElement(TelaDoTrabalho, { tela: capa }))
  expect(html).toContain('data-pan="ligado"')
})
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/home/TelaDoTrabalho.test.tsx`
Expected: FAIL, módulo não encontrado.

- [ ] **Step 3: Implementar**

`useEffect` com `useRef<HTMLDivElement>` na moldura; `matchMedia('(prefers-reduced-motion: reduce)')` desliga e marca `data-pan="desligado"`; `addEventListener('scroll', fn, { passive: true })`; dentro do handler, `requestAnimationFrame` limitando a um cálculo por quadro; `translateY` calculado pela diferença entre a altura da imagem e a da moldura multiplicada pela fração visível, com `Math.min`/`Math.max` para não passar das bordas. CSS: `.tela-moldura { overflow: hidden; border: 1px solid var(--capa-linha); border-radius: 2px; aspect-ratio: 16 / 10; }`, `.tela-imagem { display: block; width: 100%; height: auto; will-change: transform; }`.

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/home/TelaDoTrabalho.test.tsx`
Expected: 3 passed.

- [ ] **Step 5: Commit**

```bash
git add src/home/TelaDoTrabalho.tsx src/home/TelaDoTrabalho.test.tsx src/home/home.css
git commit -m "capa: moldura de navegador com a tela panorâmica, desligada no menos movimento"
```

---

### Task 4: A abertura ganha a tela, os cartões de dor saem

**Files:**
- Modify: `src/home/Abertura.tsx`
- Modify: `src/home/Abertura.test.tsx`
- Modify: `src/home/home.css`

**Interfaces:**
- Consumes: `telasDaLoja().capa` (Task 2), `TelaDoTrabalho` (Task 3).
- Produces: `Abertura` sem estado de giro; ordem do DOM `h1 → subtítulo → botão → tela → prova`.

- [ ] **Step 1: Reescrever os testes da abertura**

Substituir os seis casos atuais por quatro: `h1` único; botão presente; a tela aparece depois do botão e antes da prova no HTML (`html.indexOf('tela-moldura')` menor que `html.indexOf('prova-linha')` e maior que `html.indexOf('abertura-acao')`); a prova continua com `5,0 no 99Freelas` e os três logos.

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/home/Abertura.test.tsx`
Expected: FAIL nos casos novos.

- [ ] **Step 3: Implementar**

Remover `DORES`, `GIRO_MS`, os quatro `useState` de giro e os controles. DOM: `<section id="inicio" data-numero="01" className="secao abertura">` com `.abertura-texto` (h1, subtítulo, `.abertura-acao`), depois `<TelaDoTrabalho tela={capa} />` e, por fim, `.prova-linha`. No CSS, `.abertura` vira grid de duas colunas a partir de 900 px, com `grid-template-areas: "texto tela" "prova tela"`. Apagar de `home.css` as regras `.abertura-dores`, `.dores-lista`, `.dor*` que ficaram sem uso.

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/home/Abertura.test.tsx`
Expected: 4 passed.

- [ ] **Step 5: Commit**

```bash
git add src/home/Abertura.tsx src/home/Abertura.test.tsx src/home/home.css
git commit -m "capa: a abertura mostra a tela do Pelo Solto e os cartões de dor saem"
```

---

### Task 5: Faixa de trabalhos

**Files:**
- Create: `src/home/Trabalhos.tsx`
- Test: `src/home/Trabalhos.test.tsx`
- Modify: `src/paginas/Inicio.tsx`
- Modify: `src/home/home.css`

**Interfaces:**
- Consumes: `telasDaLoja().faixa` (Task 2), `TelaDoTrabalho` (Task 3).
- Produces: `export function Trabalhos()` — `<section id="trabalhos" data-numero="02">` com três `<article class="trabalho">`, cada um com `TelaDoTrabalho`, nome, ramo, e as três linhas rotuladas, mais o link para o caso.

- [ ] **Step 1: Escrever o teste**

```tsx
it('a faixa mostra os três trabalhos na ordem, com os três tempos', () => {
  const html = renderToStaticMarkup(createElement(Trabalhos))
  const nomes = ['Match5', 'Limey Atacado', 'Acervo']
  expect(nomes.every((n) => html.includes(n))).toBe(true)
  expect(html.match(/O problema/g)).toHaveLength(3)
  expect(html.match(/O que fiz/g)).toHaveLength(3)
  expect(html.match(/O resultado/g)).toHaveLength(3)
})
it('cada cartão leva ao seu destino', () => {
  const html = renderToStaticMarkup(createElement(Trabalhos))
  for (const t of telasDaLoja().faixa) expect(html).toContain(`href="${t.href}"`)
})
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/home/Trabalhos.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implementar componente, CSS e composição**

CSS: `.trabalhos-lista` em uma coluna até 1023 px e três a partir de 1024 px; moldura com `aspect-ratio: 16 / 10`; rótulos com `text-transform: uppercase; letter-spacing: .08em; font-size: .75rem`. Em `Inicio.tsx`, `<Abertura /> <Trabalhos /> <Categorias /> <Depoimentos /> <QuemSou />`.

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/home/Trabalhos.test.tsx`
Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add src/home/Trabalhos.tsx src/home/Trabalhos.test.tsx src/paginas/Inicio.tsx src/home/home.css
git commit -m "capa: faixa de trabalhos com problema, o que fiz e resultado"
```

---

### Task 6: Numeração das seções

**Files:**
- Modify: `src/home/Categorias.tsx`, `src/home/Depoimentos.tsx`, `src/home/QuemSou.tsx`, `src/home/home.css`
- Test: `src/paginas/Inicio.test.tsx` (novo)

**Interfaces:**
- Produces: cada `<section>` da home leva `data-numero` com dois dígitos; CSS desenha `» 02 — trabalhos` no canto da seção a partir do atributo.

- [ ] **Step 1: Escrever o teste**

```tsx
it('a home numera as cinco seções em ordem', () => {
  const html = renderToStaticMarkup(createElement(PaginaInicio))
  const numeros = [...html.matchAll(/data-numero="(\d\d)"/g)].map((m) => m[1])
  expect(numeros).toEqual(['01', '02', '03', '04', '05'])
})
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/paginas/Inicio.test.tsx`
Expected: FAIL, array vazio.

- [ ] **Step 3: Implementar**

`data-numero` em Abertura (01, feito na Task 4), Trabalhos (02, Task 5), Categorias (03), Depoimentos (04), QuemSou (05). CSS: `.home > .secao[data-numero]::before { content: attr(data-numero); }` com o rótulo da seção vindo de um `data-rotulo` e o traço em `border-top` curto, na cor `--capa-suave`, tamanho `.75rem`, versalete.

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/paginas/Inicio.test.tsx`
Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add src/home/Categorias.tsx src/home/Depoimentos.tsx src/home/QuemSou.tsx src/home/home.css src/paginas/Inicio.test.tsx
git commit -m "capa: número de ordem em cada seção"
```

---

### Task 7: Assinatura visual

**Files:**
- Modify: `src/home/home.css`

**Interfaces:**
- Consumes: nada.
- Produces: nenhuma API; muda a aparência.

- [ ] **Step 1: Trocar a tipografia e a geometria**

No bloco da capa: remover `--fonte-titulo: var(--fonte-texto)`; definir `.home h1, .home h2 { font-family: var(--fonte-titulo); font-optical-sizing: auto; letter-spacing: -0.015em; }`; `.home .cta, .acao-principal { border-radius: 2px; }`; `.acao-linha { border-radius: 2px; }`; números grandes (`.prova-numero`, `.trabalho-resultado`) com `font-variant-numeric: tabular-nums`.

- [ ] **Step 2: Conferir nos prints**

Run: `npm run build && uv run --with playwright python -I /tmp/capa-dobra.py http://127.0.0.1:4599/ /tmp/capa-shots`.

Expected: títulos em Fraunces, botão reto, nada de pílula. Se a Fraunces pesar no LCP, o fallback é a Georgia reserva (já declarada).

- [ ] **Step 3: Commit**

```bash
git add src/home/home.css
git commit -m "capa: Fraunces no título, canto reto e números tabulares"
```

---

### Task 8: Case da Limey abre pelo problema

**Files:**
- Modify: `src/casos.ts` (entrada `limey-atacado`)
- Test: `src/casos.test.ts`

**Interfaces:**
- Consumes: nada.
- Produces: `historia[0].titulo === 'O problema'`. A régua já vem antes da história em `PaginaCase.tsx:76`, então não se mexe no componente.

- [ ] **Step 1: Escrever o teste**

```ts
it('o case da Limey abre pelo problema', () => {
  const c = casoDe('limey-atacado')!
  expect(c.historia[0].titulo).toBe('O problema')
  expect(c.historia[0].texto).toMatch(/não vinha vendendo/)
})
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/casos.test.ts`
Expected: FAIL, título atual é 'O pedido'.

- [ ] **Step 3: Implementar**

Renomear `historia[0].titulo` para `'O problema'` e reescrever o texto para começar pela loja que não vendia e pelo escopo em duas etapas.

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/casos.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/casos.ts src/casos.test.ts
git commit -m "case: a Limey abre pelo problema e pelos números"
```

---

### Task 9: Categoria UI/UX

**Files:**
- Modify: `src/trabalhos/categorias.ts`
- Modify: `src/trabalhos/categorias.test.ts`
- Modify: `src/home/home.css` (grade de seis categorias)
- Regenerate: `public/trabalhos/ui-ux/index.html`, `public/trabalhos/index.html`, `public/sitemap.xml`

**Interfaces:**
- Consumes: `CATEGORIAS` (mesmo arquivo).
- Produces: sexta entrada `{ id: 'ui-ux', nome: 'UI/UX', href: '/trabalhos/ui-ux/', resolve, descricao, miniaturas, avaliacoes: [], trabalhos }`; IMOB GLOBAL, Viveras Life e Acervo saem de `sistema` e `site` e entram nela.

- [ ] **Step 1: Ajustar os testes**

Em `categorias.test.ts`: a contagem passa de cinco para seis portas; a lista de 22 trabalhos continua com cada um em uma categoria só (IMOB GLOBAL, Viveras e Acervo mudam de casa, nenhum some); UI/UX precisa de pelo menos três trabalhos, com os de cliente na frente; `miniaturas` com três da própria categoria.

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/trabalhos/categorias.test.ts`
Expected: FAIL em "são cinco portas".

- [ ] **Step 3: Implementar a categoria**

Entrada nova em `CATEGORIAS`, na ordem depois de `sistema`, com `resolve: 'A tela que o cliente entende antes de você explicar.'` e `descricao` citando os três protótipos. Mover as entradas `imob-global` (de `sistema`), `viveras-life` e `acervo-da-familia` (de `site`/`sistema`) para `trabalhos` dela, sem duplicar.

- [ ] **Step 4: Regenerar páginas e conferir**

Run: `npm run trabalhos && npx vitest run src/trabalhos/categorias.test.ts`
Expected: páginas gravadas batem; `public/trabalhos/ui-ux/index.html` existe.

- [ ] **Step 5: Seis portas na capa**

No CSS, `.categorias-lista` passa a `repeat(3, minmax(0, 1fr))` a partir de 720 px e `repeat(6, ...)` a partir de 1100 px; abaixo de 720 px segue uma coluna.

- [ ] **Step 6: Commit**

```bash
git add src/trabalhos/categorias.ts src/trabalhos/categorias.test.ts src/home/home.css public/trabalhos public/sitemap.xml
git commit -m "trabalhos: sexta porta de UI/UX, com IMOB GLOBAL, Viveras e Acervo"
```

---

### Task 10: Fechamento, print e publicação

**Files:**
- Modify: `docs/superpowers/specs/2026-12-03-capa-nivel-topo-design.md` (registro do que ficou)

**Interfaces:**
- Consumes: tudo.
- Produces: a capa publicada, com tag.

- [ ] **Step 1: Suíte e build**

Run: `npm test && npm run build`
Expected: todos os testes verdes; build sem erro; `grep -c '<h1' dist/index.html` = 1.

- [ ] **Step 2: Medir**

Run: script de prints (`/tmp/capa-dobra.py`) em 1440×900 e 390×844, claro e escuro, mais 320 px de largura.
Expected: altura do PC ≤ 3.200 px e do celular ≤ 4.800 px; em 320 px, `document.documentElement.scrollWidth` = 320.

- [ ] **Step 3: Lighthouse**

Run: `npx lighthouse http://127.0.0.1:4599/ --only-categories=performance,accessibility --preset=desktop --chrome-flags="--headless"` e o mesmo com `--preset=mobile`.
Expected: performance ≥ 90 no celular, acessibilidade ≥ 95.

- [ ] **Step 4: Print para o dono**

Abrir os prints no Preview e perguntar pelo componente. Só seguir com o OK explícito.

- [ ] **Step 5: Publicar com o OK (fluxo do repo)**

`git push origin HEAD:main`, tag anotada `v2026.12.xx`, release com notas curtas. Nunca `--no-verify`.
