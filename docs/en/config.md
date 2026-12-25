---
layout: doc
outline: deep
title: Configuration
titleTemplate: SeeYouUI - Configuration
description: SeeYouUI Component Library Configuration
iframeSrc: /pages/index/index
---

# Configuration

::: danger Warning
Before configuring the SeeYouUI component library, please ensure you have [installed](install.md) it.
:::

## Import SeeYouUI in main.js

```js{2,8}
// main.js
import SeeYouUI from "see-u-ui";

// #ifdef VUE3
import { createSSRApp } from "vue";
export function createApp() {
  const app = createSSRApp(App);
  app.use(SeeYouUI);
  return {
    app,
  };
}
// #endif

```

## Import SeeYouUI's global SCSS theme file in uni.scss

::: code-group

```scss [Install via Dcloud]{2}
/* uni.scss */
@import "@/uni_modules/see-u-ui/theme.scss";
```

```scss [Install via NPM]{2}
/* uni.scss */
@import "see-u-ui/src/theme.scss";
```

:::

## Configure easycom component auto-import in pages.json

::: tip Tip
After configuring easycom auto-import, you can use SeeYouUI components directly in your project without manual imports.
:::

::: code-group

```json [Install via Dcloud]{3-8}
// pages.json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^see-(.*)": "@/uni_modules/see-u-ui/components/see-$1/see-$1.vue"
    }
  },
  "pages": [
    // ...
  ]
}
```

```json [Install via NPM]{3-8}
// pages.json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^see-(.*)": "see-u-ui/src/components/see-$1/see-$1.vue"
    }
  },
  "pages": [
    // ...
  ]
}
```

:::

> :tada: Next, you can check out [Quick Start](/en/quick-start) or try writing a [Button component](/en/components/button/index).

## Without using easycom

If you do not wish to use easycom auto-import, you can manually import components in the pages where you need them.

::: danger Warning
We strongly recommend using [easycom](#configure-easycom-component-auto-import-in-pages-json) auto-import to avoid the tedious process of manual imports.
:::

::: warning Notice
When not using easycom auto-import, there will be no code intelligence/hints.
:::

```vue{3,8}
<template>
  <view class="container">
    <SeeButton title="Primary Button" type="primary" />
  </view>
</template>

<script lang="ts" setup>
import { SeeButton } from "see-u-ui";
</script>

```


## On-demand import and Tree-Shaking

Named exports are split from the full `install` entry: importing only `import { SeeButton } from 'see-u-ui'` lets modern bundlers drop unused components.

Deep paths (bypass the barrel, always one component) also work:

```ts
import SeeButton from 'see-u-ui/src/components/see-button/see-button.vue'
```

### unplugin-vue-components (Vite H5)

Source ships `SeeYouUIResolver` (`uni_modules/see-u-ui/resolver.ts`). **npm `see-u-ui@1.3.3` does not include this file yet**, so:

- **uni_modules / plugin-market install**: import the resolver from the local path:

```ts
import Components from 'unplugin-vue-components/vite'
import { SeeYouUIResolver } from '@/uni_modules/see-u-ui/resolver'

export default {
  plugins: [
    Components({
      resolvers: [SeeYouUIResolver({ uniModules: true })],
    }),
  ],
}
```

`SeeYouUIResolver` accepts `packageName` and `uniModules`. When `packageName` is omitted, the import root defaults to `see-u-ui/src`, or to `@/uni_modules/see-u-ui` when `uniModules` is `true`. An explicit `packageName` is used as the root, and `uniModules` is ignored. A normal component resolves to `<root>/components/see-<kebab>/see-<kebab>.vue`. `SeeLayoutItem`, `SeeGridItem`, `SeeCollapseItem`, `SeeGoodsActionIcon`, and `SeeGoodsActionButton` resolve to files under their parent component directories.

- **npm install**: keep preferring pages.json `easycom`, or use named / deep-path imports as documented above.

::: tip
For Mini Programs, keep preferring pages.json easycom; the resolver mainly serves Vite H5 / SPA setups.
:::
