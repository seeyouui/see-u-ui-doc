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

## Keyboard and option rules

- The sheet root has `role="dialog"`. Enabled options and the cancel button can receive focus; disabled options are removed from the tab order.
- H5 only: pressing Enter or Space on an enabled option or the cancel button selects or cancels, and prevents Space from scrolling the page. Repeated keydown events from holding a key do not fire again. Disabled options cannot be selected from the keyboard.
- When `options` is not an array, no options are rendered.
- A `null` or non-object option is hidden, but later options keep their original indexes, so the `index` passed to `onSelect` still matches the position in the provided data.
- If any entry is an array, `options` is treated as multiple rows. In multi-row mode, a `null` row or a row that is not an array is ignored.
- One-dimensional options are split into rows by `columnNum`. When `columnNum` is `NaN`, infinite, less than 1, or cannot be converted to a number, it falls back to 4. A fractional value is floored.
- After the component is unmounted, option clicks, cancel, keyboard actions, and a native share result that has not finished no longer emit events.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show / v-model:show | Whether visible | `boolean` | `false` |
| title | Sheet title | `string` | `''` |
| description | Sheet description | `string` | `''` |
| options | Share options (1D or 2D array). When it is not an array, no options are rendered. A `null` or non-object option is hidden, and later options keep their original indexes. If any entry is an array, it is treated as multiple rows; in multi-row mode, a `null` row or a row that is not an array is ignored | `ShareSheetOption[] \| ShareSheetOption[][]` | `[]` |
| cancelText | Cancel button text (EN gloss: Cancel) | `string` | `(zh-CN)` |
| isShowCancelBtn | Whether to show the cancel button | `boolean` | `true` |
| columnNum | Items per row (for 1D options). When it is `NaN`, infinite, less than 1, or cannot be converted to a number, it falls back to 4. A fractional value is floored | `number` | `4` |
| zIndex | z-index stacking level | `number` | `1001` |
| duration | Transition duration (ms) | `number` | `300` |
| isCloseOnClickOverlay | Whether clicking the overlay closes the sheet | `boolean` | `true` |
| isRound | Whether to apply rounded top corners | `boolean` | `true` |
| isSafeArea | Whether to adapt bottom safe area | `boolean` | `true` |
| share | Default native share payload | `ShareSheetNativePayload` | `-` |

### ShareSheetOption

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| name | Option name | `string` | — |
| icon | Icon (emoji / character). Empty falls back to `🔗` | `string` | — |
| description | Option description | `string` | — |
| value | Option value | `string \| number` | — |
| isDisabled | Whether the option is disabled. When true, a click or keyboard activation does not start native share, emit `onSelect`, or close the sheet | `boolean` | — |
| isNativeShare | When true, a click first tries the system native share (H5 Web Share API / App `uni.share`). Success emits `onShareSuccess`; failure or unavailability emits `onShareFail`. The sheet still emits `onSelect` and closes afterwards | `boolean` | `false` |
| share | Native share payload that overrides the component-level `share`. Each field prefers the option `share`, then the component `share`. `title` then falls back to the component `title` or the option `name`, and `summary` then falls back to the component `description` | `ShareSheetNativePayload` | — |

### ShareSheetNativePayload

| Field | Type | Description |
|-------|------|-------------|
| title | `string` | Share title. The resolved title uses the option `share.title`, then the component `share.title`, then the component `title`, then the option `name` |
| url | `string` | Share URL for H5 Web Share. Empty string when omitted |
| summary | `string` | Share summary, used as the share text on H5. The resolved summary uses the option `share.summary`, then the component `share.summary`, then the component `description` |
| imageUrl | `string` | Share image for App `uni.share` |
| provider | `string` | App `uni.share` provider, such as `weixin`. App native share is not called when it is empty |
| type | `number` | App `uni.share` scene type. Treated as `0` when omitted |
| href | `string` | App share link. Uses `url` when omitted |

### Events

| Event | Description | Callback Parameters |
|-------|-------------|---------------------|
| onSelect | Triggered when an option is selected | `(option, index)` |
| onShareSuccess | Triggered when native share succeeds | `(option, index)` |
| onShareFail | Triggered when native share fails or is unavailable | `(option, index, error?)` |
| onCancel | Triggered when cancel is clicked | `-` |
| onOpen / onClose | Triggered on open / close | `-` |
| update:show | `v-model:show` update event | `(value: boolean)` |
