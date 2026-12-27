// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { createAboutOverlay } from './aboutOverlay'

describe('about overlay', () => {
  it('links the version to the releases of the repository this code lives in', () => {
    const overlay = createAboutOverlay()
    overlay.setContent('<div class="about-footer"></div>')
    const link = overlay.contentArea.querySelector('.about-version')
    expect(link.href).toBe('https://github.com/lbatschelet/wellspace-legacy/releases')
  })
})
