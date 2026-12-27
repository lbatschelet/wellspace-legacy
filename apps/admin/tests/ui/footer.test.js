// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { createFooter } from '../../src/ui/footer'

describe('footer', () => {
  it('links the licence in the repository this code lives in', () => {
    const link = createFooter().element.querySelector('.footer-license a')
    expect(link.href).toBe('https://github.com/lbatschelet/wellspace-legacy/blob/main/LICENSE')
  })
})
