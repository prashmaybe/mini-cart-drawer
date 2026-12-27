# mini-cart-drawer

Accessible **Mini Cart Drawer** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using native Boodoo components, `var(--boodoo-*)` tokens, and `haticons`.

## Installation

```bash
npx create-boodoo add mini-cart-drawer
npx create-boodoo add mini-cart-drawer --stack react
npx create-boodoo add mini-cart-drawer --stack vue
npx create-boodoo add mini-cart-drawer --stack react-native
```

## Included Stacks

- `html/mini-cart-drawer.html` + `html/mini-cart-drawer.css` — Complete HTML document with Boodoo CDN links, minimal custom CSS, and `haticons`
- `js/mini-cart-drawer.js` — Zero-dependency ES module for quantity steppers, item removal, live totals, and `boodoo:cart-checkout` / `boodoo:cart-remove` / `boodoo:cart-upsell-add` / `boodoo:cart-close` events
- `react/MiniCartDrawer.tsx` — Typed React component
- `vue/MiniCartDrawer.vue` — Vue 3 `<script setup lang="ts">` component
- `react-native/MiniCartDrawer.tsx` — React Native component using `StyleSheet.create`
- `preview/index.html` — Standalone live preview with dark mode toggle and event log
