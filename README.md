# Vue Vapor + Reka `as-child` slot repro

Minimal reproduction for a Vue Vapor interop crash when a Vapor SFC renders a VDOM component that uses Reka UI `Primitive` with `as-child`.

## Environment

- `vue@3.6.0-beta.10`
- `reka-ui@2.9.6`
- `@vitejs/plugin-vue@6.0.6`
- `vite@8.0.10`
- `vitest@4.1.5`
- `@vitest/browser-playwright@4.1.5`

## Reproduction

```bash
npm install --legacy-peer-deps
npm run test:browser
```

If Playwright browsers are not installed locally, either run:

```bash
npx playwright install chromium
```

or set:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run test:browser
```

## Expected

The Vapor component mounts successfully and renders a link:

```html
<a href="/target" data-link-like>Open target</a>
```

## Actual

The browser test fails during mount:

```text
TypeError: Cannot destructure property 'fallback' of 'vnode.vs' as it is undefined.
```

Stack starts in:

```text
renderVaporSlot
Object.slot
patch
setupRenderEffect
```

Vue also emits:

```text
[Vue warn]: Unhandled error during execution of render function
[Vue warn] Active effect was not restored correctly - this is likely a Vue internal bug.
```

## Relevant files

- `src/main.ts`: creates a normal VDOM app and registers `vaporInteropPlugin`
- `src/VaporPage.vue`: Vapor SFC rendering `<Button as-child><LinkLike /></Button>`
- `src/components/Button.vue`: small Reka `Primitive` wrapper
- `src/components/LinkLike.vue`: VDOM link-like child component
- `src/vapor-as-child.browser.test.ts`: failing browser test
