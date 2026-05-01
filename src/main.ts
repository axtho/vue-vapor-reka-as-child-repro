import { createApp, h, vaporInteropPlugin } from 'vue'
import VaporPage from './VaporPage.vue'

createApp({
  render: () => h(VaporPage),
})
  .use(vaporInteropPlugin)
  .mount('#app')
