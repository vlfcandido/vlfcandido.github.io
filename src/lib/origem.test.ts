// Testes da origem do visitante e da ação principal (02/12/2026).
import { describe, expect, it } from 'vitest'
import { acaoPrincipal, veioDo99 } from './origem'
import { WHATSAPP } from './whatsapp'

const CASA = 'https://vlfcandido.github.io/'

describe('veioDo99', () => {
  it('reconhece o referrer do 99Freelas', () => {
    expect(veioDo99('https://www.99freelas.com.br/project/x', CASA)).toBe(true)
    expect(veioDo99('https://99freelas.com.br/', CASA)).toBe(true)
  })

  it('o marcador de=99 basta, inclusive depois do hash', () => {
    expect(veioDo99('', `${CASA}?de=99`)).toBe(true)
    expect(veioDo99('', `${CASA}#/projetos?de=99`)).toBe(true)
  })

  it('não confunde outro site com o 99Freelas', () => {
    expect(veioDo99('https://google.com/', CASA)).toBe(false)
    expect(veioDo99('https://99freelas.com.br.golpe.io/', CASA)).toBe(false)
    expect(veioDo99('', CASA)).toBe(false)
  })
})

describe('acaoPrincipal', () => {
  it('para quem vem do 99, volta à proposta', () => {
    expect(acaoPrincipal(true, 'https://www.99freelas.com.br/project/x')).toEqual({
      texto: 'Responder no chat do 99',
      href: 'https://www.99freelas.com.br/project/x',
      externo: true,
    })
  })

  it('sem o endereço da proposta, abre as mensagens do 99, e não a página inicial', () => {
    for (const r of ['', 'https://www.99freelas.com.br/']) expect(acaoPrincipal(true, r).href).toBe('https://www.99freelas.com.br/messages/inbox')
  })

  it('para os outros, abre o WhatsApp', () => {
    expect(acaoPrincipal(false, '')).toEqual({
      texto: 'Me conta o que está travando',
      href: WHATSAPP,
      externo: true,
    })
  })
})
