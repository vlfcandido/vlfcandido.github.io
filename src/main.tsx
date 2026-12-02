// Ponto de entrada: único módulo que executa algo ao carregar (monta o React na página).
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { podeHidratar } from './lib/rota'
import { desregistrarServiceWorkers, recarregarSeHouverVersaoNova } from './lib/versao'
import './index.css'

const raiz = document.getElementById('root')
if (raiz) {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )
  // 02/12/2026: o HTML publicado já traz a capa dentro de #root (pré-render no build, para o buscador ler sem JS).
  // Na capa o React hidrata o que veio; em #/projetos a raiz é esvaziada e a página é montada do zero, como antes.
  // Antes: sempre createRoot(raiz).render(...), com #root vazio.
  if (podeHidratar(raiz.hasChildNodes(), window.location.hash)) hydrateRoot(raiz, app)
  else {
    raiz.replaceChildren()
    // O index.html esconde a capa pronta de quem chega por #/projetos; com a raiz vazia, ela volta a aparecer.
    delete document.documentElement.dataset.prerender
    createRoot(raiz).render(app)
  }
}

// Versão guardada no navegador: limpa service workers antigos e confere se há deploy mais novo
// ao abrir, ao voltar para a aba e ao navegar pelo menu (no máximo uma vez por minuto).
if (import.meta.env.PROD) {
  let ultimaConferencia = 0
  const conferir = () => {
    if (Date.now() - ultimaConferencia < 60_000) return
    ultimaConferencia = Date.now()
    recarregarSeHouverVersaoNova(import.meta.env.BASE_URL).catch(() => undefined)
  }
  desregistrarServiceWorkers().catch(() => undefined)
  conferir()
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && conferir())
  window.addEventListener('hashchange', conferir)
}
