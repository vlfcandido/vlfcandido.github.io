# Capa "o problema primeiro" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trocar a capa de `vlfcandido.github.io` por uma versão leve, que abre pela dor do cliente, tem um botão só e cabe em 3 telas no PC.

**Architecture:** A capa é `src/paginas/Inicio.tsx`, que compõe blocos de `src/home/`, com o texto em `src/home/conteudo.ts`. Os blocos novos leem os dados de lá e de `src/trabalhos/categorias.ts` (fonte única das categorias). A origem do visitante (99 ou não) é decidida por uma função pura em `src/lib/origem.ts` e aplicada só no cliente, depois da hidratação, porque a capa é pré-renderizada.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind 4 e CSS em `src/home/home.css`, Vitest e Playwright (Python, `uv run --with playwright`) para os prints.

**Spec:** `docs/superpowers/specs/2026-12-02-capa-o-problema-primeiro-design.md`

## Global Constraints

- Fundo `#FFFFFF`, faixa `#F3F4F6`, tinta `#17181C`, texto secundário `#5B606B`, amarelo `#F5B800` **só** no botão principal. O tema escuro inverte fundo e tinta, e o amarelo continua só no botão.
- Uma família tipográfica só, sem serifada, na capa. Fraunces sai da capa (continua nas outras páginas até a próxima leva).
- Altura: no máximo 2.700 px no PC (1440×900) e 4.220 px no celular (390×844).
- Um h1 só. O SEO de b38e8b1 continua: pré-render, `src/seo/capa.ts` e o JSON-LD passando nos testes.
- Botão principal: para quem vem do 99, texto `Responder pela proposta no 99`; para os outros, `Me conta o que está travando`, abrindo `WHATSAPP` de `src/lib/whatsapp.ts`.
- Origem 99: `document.referrer` com host `99freelas.com.br` (ou subdomínio) **ou** `?de=99` na URL (antes ou depois do `#`).
- Texto pelo humanizer: frase curta, sem travessão decorativo, sem caixa alta em rótulo, sem "→" no fim de botão.
- Sem animação de entrada em seção. O único movimento é o giro dos cartões de dor, com pausa e parado em `prefers-reduced-motion`.
- Commits em pt-BR, sem trailer de co-autoria. Nada de push: quem publica é a sessão `criativo`, depois do OK do dono.

## Review Focus

- Visitante do 99 sem referrer (o 99 abre o link com `noopener` e o referrer pode vir vazio): o `?de=99` precisa bastar. Teste em `origem.test.ts`.
- Pré-render: o HTML do build sai com o botão de WhatsApp, e a troca para o 99 acontece só no cliente, sem erro de hidratação no console. Teste: o render no servidor de `AcaoPrincipal` dá o texto padrão.
- Cartões de dor com teclado e leitor de tela: a pausa é um botão focável, cada cartão é um link com o texto da dor, e só o cartão visível fica no fluxo de foco. Teste em `Abertura.test.tsx`.
- Link de âncora antigo (`#quem`, `#cases`, `#projetos`) ainda leva a algum lugar que existe. Teste em `src/lib/rota.test.ts`, que já cobre `ANCORAS_ANTIGAS`.
- Tema escuro: o amarelo do botão e a tinta mantêm contraste AA. Conferido no print escuro.

---

### Task 1: Origem do visitante e o botão principal

**Files:**
- Create: `src/lib/origem.ts`, `src/lib/origem.test.ts`
- Create: `src/home/AcaoPrincipal.tsx`, `src/home/AcaoPrincipal.test.tsx`

**Interfaces:**
- Produces: `veioDo99(referrer: string, url: string): boolean`; `acaoPrincipal(veio99: boolean, referrer: string): { texto: string; href: string; externo: boolean }`; componente `<AcaoPrincipal variante?: 'cheio' | 'linha' />`.

- [ ] **Step 1: Testes de `origem.test.ts`**
  - `veioDo99('https://www.99freelas.com.br/project/x', 'https://vlfcandido.github.io/')` → `true`
  - `veioDo99('', 'https://vlfcandido.github.io/?de=99')` → `true`; `veioDo99('', 'https://vlfcandido.github.io/#/projetos?de=99')` → `true`
  - `veioDo99('https://google.com/', 'https://vlfcandido.github.io/')` → `false`; `veioDo99('https://99freelas.com.br.golpe.io/', '…/')` → `false`
  - `acaoPrincipal(true, 'https://www.99freelas.com.br/project/x')` → `{ texto: 'Responder pela proposta no 99', href: 'https://www.99freelas.com.br/project/x', externo: true }`
  - `acaoPrincipal(true, '')` → `href: 'https://www.99freelas.com.br/'`
  - `acaoPrincipal(false, '')` → `{ texto: 'Me conta o que está travando', href: WHATSAPP, externo: true }`
- [ ] **Step 2:** `npx vitest run src/lib/origem.test.ts` → FAIL (módulo não existe).
- [ ] **Step 3:** Implementar `src/lib/origem.ts` com `URL` para ler host e parâmetros; nada roda ao importar; docstring em cada função.
- [ ] **Step 4:** Teste do componente: `renderToString(<AcaoPrincipal />)` contém `Me conta o que está travando` (padrão no servidor). Implementar com `useEffect` que lê `document.referrer` e `location.href` e troca o estado.
- [ ] **Step 5:** `npx vitest run src/lib/origem.test.ts src/home/AcaoPrincipal.test.tsx` → PASS.
- [ ] **Step 6:** Commit `capa: botão principal que sabe se o visitante veio do 99`.

### Task 2: Abertura com a dor, os cartões que giram e a prova

**Files:**
- Modify: `src/home/conteudo.ts` (novas constantes `ABERTURA` e `DORES`)
- Create: `src/home/Abertura.tsx`, `src/home/Abertura.test.tsx`
- Delete ao fim da Task 4: `src/home/Promessa.tsx`, `src/home/Promessa.test.tsx`

**Interfaces:**
- Consumes: `AcaoPrincipal` (Task 1), `PROVA_99`, `MARCAS_TOPO`, `CATEGORIAS`.
- Produces: `ABERTURA = { titulo: string; subtitulo: string }`; `DORES: readonly { frase: string; trabalho: string; href: string; cliente: boolean }[]` (4 itens); `<Abertura />`.

- [ ] **Step 1: Testes**
  - `ABERTURA.titulo` é a frase da dor (sugestão: `Seu cliente chama, ninguém responde e o pedido vai embora. Eu resolvo isso.`) e é o único `<h1>` do render.
  - `DORES` tem 4 itens, nesta ordem: WhatsApp → `Pelo Solto`; estoque → `Limey Atacado` (`cliente: true`); planilha → categoria `Sistema e painel`; site sem contato → `Grupo Rocha Fernandes` (`cliente: true`). Cada `href` é igual ao do trabalho ou da categoria em `CATEGORIAS` (o teste lê de lá, sem repetir o endereço).
  - O render tem um botão com `aria-label` de pausa, e os cartões fora da vez têm `tabindex="-1"` e `aria-hidden="true"`.
  - A linha de prova mostra `5,0`, `13 projetos` (de `PROVA_99`) e as três marcas de `MARCAS_TOPO`, sem o componente `Marcacao` (o grifo sai).
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Implementar `Abertura`: giro de 6 s com `setInterval` só no cliente; parado em `prefers-reduced-motion` e quando o mouse ou o foco estão no cartão; a bolinha da vez é um botão.
- [ ] **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit `capa: abertura pela dor do cliente, com cartões que levam ao exemplo`.

### Task 3: Categorias leves, duas avaliações e o Quem sou curto

**Files:**
- Create: `src/home/Categorias.tsx`, `src/home/Categorias.test.tsx`
- Modify: `src/home/Depoimentos.tsx` (mostra 2), `src/home/QuemSou.tsx` (foto, 3 linhas, trajetória numa linha de logos, LinkedIn e currículo como link)

**Interfaces:**
- Consumes: `CATEGORIAS` (`nome`, `resolve`, `href`), `DEPOIMENTOS`, `empregos` de `src/trajetoria`.

- [ ] **Step 1: Testes**
  - `Categorias` tem 5 links, com os `href` e os nomes de `CATEGORIAS`, na mesma ordem, sem miniatura.
  - `Depoimentos` mostra exatamente 2, os dois primeiros de `DEPOIMENTOS`.
  - `QuemSou` tem o link do LinkedIn e o do currículo, e nenhum dos dois tem a classe do botão principal.
- [ ] **Step 2:** Rodar → FAIL. **Step 3:** Implementar. **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit `capa: categorias em links leves, duas avaliações e o quem sou curto`.

### Task 4: Montar a capa, tirar o que sai e o visual novo

**Files:**
- Modify: `src/paginas/Inicio.tsx` → `Abertura`, `Categorias`, `Depoimentos`, `QuemSou`, `AcaoPrincipal` final.
- Modify: `src/home/home.css` (paleta e família da capa, escopo em `.home`), `src/components/Cabecalho.tsx` (o botão do topo usa `AcaoPrincipal` em variante `linha`).
- Modify: `src/seo/capa.ts` (o `ProfessionalService` passa a listar as 5 `CATEGORIAS` no lugar de `DEMANDAS`) e o teste dele.
- Delete: `Mural`, `Criativos`, `Vitrine`, `Empresas`, `Promessa` e os testes deles, mais o que de `conteudo.ts` (`DEMANDAS`, `NOME_PECAS` e afins) ficar sem uso, se nenhuma outra página importar.
- Test: `src/home/conteudo.test.ts`, `src/prerender.test.tsx`, `src/seo/capa.test.ts`.

- [ ] **Step 1:** Ajustar os testes que travam a estrutura antiga para a nova (sem apagar os de SEO; o de JSON-LD passa a esperar as 5 categorias).
- [ ] **Step 2:** Rodar `npm test` → FAIL nos ajustados.
- [ ] **Step 3:** Implementar a composição, o CSS e as remoções. `ContatoFixo` (botão flutuante) segue a mesma regra do 99, usando `acaoPrincipal`.
- [ ] **Step 4:** `npm test` e `npm run build` → verdes. `grep -c '<h1' dist/index.html` → 1.
- [ ] **Step 5:** Commit `capa: a capa nova no lugar da antiga, com a paleta de uma cor só`.

### Task 5: Prints e medida

- [ ] **Step 1:** `npx vite preview --port 4317` no worktree e prints de página inteira e da primeira tela, em 1440×900 e 390×844, claro e escuro, mais um com `?de=99`. Clarity e Cloudflare bloqueados. Pasta: `scratchpad/capa-nova/`.
- [ ] **Step 2:** Medir `document.documentElement.scrollHeight`: PC ≤ 2.700, celular ≤ 4.220. Console sem erro nem aviso de hidratação.
- [ ] **Step 3:** Devolver à sessão: branch, commits, prints, alturas e o que ficou de fora. Sem push.
