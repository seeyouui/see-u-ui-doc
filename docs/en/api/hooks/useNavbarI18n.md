---
layout: doc
outline: deep
title: useNavbarI18n
titleTemplate: SeeYouUI - useNavbarI18n
description: SeeYouUI navigation bar title i18n Hook
iframeSrc: /pages/index/index
---

# Navigation Bar Title i18n (useNavbarI18n)

> `useNavbarI18n` keeps the page navigation bar title in sync with the current language. On mount, and whenever the locale changes, it calls `uni.setNavigationBarTitle` with the translation of the given key.
>
> > Source: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useNavbarI18n/index.ts)

## Usage

```vue
<script setup>
import { useNavbarI18n } from 'see-u-ui'

// Call it in the page setup
useNavbarI18n('navbar.button')
</script>
```

## API

### `useNavbarI18n(key)`

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| key | `string` | — | Translation key for the navigation bar title, for example `'navbar.button'` |

**Returns:** nothing (`void`).

### Behavior

- Calls `uni.setNavigationBarTitle({ title: t(key) })` once in `onMounted`.
- Watches the `locale` returned by `useI18n()` and sets the title again when the language changes.
- The only built-in `navbar.*` key in the library is `navbar.button` (Chinese 「Button 按钮」, English `Button`). Register keys for other page titles yourself with `createI18n`.

::: tip Note
Call it inside `setup`, because it relies on `onMounted` and `watch`.
:::
