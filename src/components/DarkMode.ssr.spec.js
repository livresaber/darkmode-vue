// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'

describe('DarkMode SSR', () => {
  it('renders on the server without window/localStorage', async () => {
    const { default: DarkMode, useDarkModeVue } = await import('../main-darkmode.js')
    expect(useDarkModeVue().mode.value).toBe(false)
    const html = await renderToString(createSSRApp({ render: () => h(DarkMode) }))
    expect(html).toContain('btn-mode')
    expect(html).toContain('LightMode')
  })
})
