---
layout: doc
outline: deep
title: useCopy
titleTemplate: SeeYouUI - useCopy
description: SeeYouUI useCopy Hook
iframeSrc: /pages/index/index
---

# useCopy

> Cross-platform clipboard copy hook. H5 uses Clipboard API with execCommand fallback; mini-programs use uni API.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useCopy/index.ts)

## Usage

```ts
import { useCopy } from 'see-u-ui'

const { copy, isCopying, lastResult } = useCopy({
  showToast: true,
  toastMessage: 'Copied!'
})

const success = await copy('text to copy')
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### `useCopy(options?)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| options.showToast | `boolean` | `true` | Show success toast |
| options.toastMessage | `string` | `t('text.copySuccess')` | Toast message. Defaults to the locale pack: `复制成功` in Chinese, `Copied` in English |
| options.toastDuration | `number` | `1500` | Toast duration (ms) |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| copy | `(text: string) => Promise<boolean>` | Copy text to the clipboard. If the text is empty, or a previous copy has not finished, it returns `false` immediately, leaves `lastResult` unchanged, and does not show a toast |
| isCopying | `Ref<boolean>` | Copying state (debounce) |
| lastResult | `Ref<boolean \| null>` | Last copy result |

::: tip Platform Differences
- **H5**: `navigator.clipboard.writeText()` (HTTPS required), fallback to `document.execCommand('copy')`
- **Mini-programs/App**: `uni.setClipboardData`
:::
