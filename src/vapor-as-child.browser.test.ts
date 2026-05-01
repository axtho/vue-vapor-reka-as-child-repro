import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, vaporInteropPlugin, type App } from 'vue'
import VaporPage from './VaporPage.vue'

describe('Vapor + Reka Primitive as-child', () => {
  let app: App<Element> | null = null

  afterEach(() => {
    app?.unmount()
    app = null
    document.body.innerHTML = ''
  })

  it('mounts a Vapor component that renders Button as-child around a Link-like VDOM child', async () => {
    document.body.innerHTML = '<div id="app"></div>'

    app = createApp({
      render: () => h(VaporPage),
    })
    app.use(vaporInteropPlugin)
    app.mount('#app')

    expect(document.querySelector('[data-link-like]')?.textContent).toContain('Open target')
  })
})
