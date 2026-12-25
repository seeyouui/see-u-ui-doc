---
layout: doc
outline: deep
title: ShareSheet
titleTemplate: SeeYouUI - ShareSheet
description: SeeYouUI SeeShareSheet share panel
iframeSrc: /pages/seeShareSheet/index
---

# ShareSheet

> Bottom share panel with a grid of channels. Supports 1D or multi-row options and a cancel button (built on `see-popup`).

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-share-sheet v-model:show="show" title="Share" :options="options" @on-select="onSelect" />
```

```ts:line-numbers {}
const options = [
  { name: 'WeChat', icon: '💬', value: 'wechat' },
  { name: 'Moments', icon: '🌐', value: 'moments' },
  { name: 'Copy link', icon: '🔗', value: 'link' }
]
```

### Multi-row Options

```html:line-numbers {}
<see-share-sheet v-model:show="show" :options="[row1, row2]" />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show / v-model:show | Whether visible | `boolean` | `false` |
| title | Sheet title | `string` | `''` |
| description | Sheet description | `string` | `''` |
| options | Share options (1D or 2D array) | `ShareSheetOption[] \| ShareSheetOption[][]` | `[]` |
| cancelText | Cancel button text (EN gloss: Cancel) | `string` | `(zh-CN)` |
| isShowCancelBtn | Whether to show the cancel button | `boolean` | `true` |
| columnNum | Items per row (for 1D options). A value below 1 is treated as 1 | `number` | `4` |
| zIndex | z-index stacking level | `number` | `1001` |
| duration | Transition duration (ms) | `number` | `300` |
| isCloseOnClickOverlay | Whether clicking the overlay closes the sheet | `boolean` | `true` |
| isRound | Whether to apply rounded top corners | `boolean` | `true` |
| isSafeArea | Whether to adapt bottom safe area | `boolean` | `true` |
| share | Default native share payload | `ShareSheetNativePayload` | `-` |

### Events

| Event | Description | Callback Parameters |
|-------|-------------|---------------------|
| onSelect | Triggered when an option is selected | `(option, index)` |
| onShareSuccess | Triggered when native share succeeds | `(option, index)` |
| onShareFail | Triggered when native share fails or is unavailable | `(option, index, error?)` |
| onCancel | Triggered when cancel is clicked | `-` |
| onOpen / onClose | Triggered on open / close | `-` |
| update:show | `v-model:show` update event | `(value: boolean)` |
