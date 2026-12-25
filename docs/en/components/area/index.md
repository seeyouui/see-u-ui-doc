---
layout: doc
outline: deep
title: Area
titleTemplate: SeeYouUI - Area
description: SeeYouUI SeeArea component
iframeSrc: /pages/seeArea/index
---

# Area

> Bottom region picker for province / city / district. Supports Vant-style `areaList` or tree `options`, 2 or 3 columns.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

### Tree options

```html:line-numbers {}
<see-area v-model:show="show" v-model="codes" :options="options" @on-confirm="onConfirm" />
```

### Vant areaList

```html:line-numbers {}
<see-area v-model:show="show" :area-list="areaList" :columns-num="3" />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| v-model:show | Whether visible | `boolean` | `false` |
| v-model / model-value | Selected region code path | `(string \| number)[]` | `[]` |
| area-list | Vant-style flat area dataset | `AreaList` | `-` |
| options | Tree-structured region options | `AreaOption[]` | `[]` |
| columns-num | Number of columns (2 or 3) | `2 \| 3` | `3` |
| title | Toolbar title (EN gloss: Select area) | `string` | `(zh-CN)` |
| confirm-text | Confirm button text (EN gloss: Confirm) | `string` | `(zh-CN)` |
| cancel-text | Cancel button text (EN gloss: Cancel) | `string` | `(zh-CN)` |
| visible-item-count | Number of visible rows per column | `number` | `5` |
| is-round | Rounded popup top corners | `boolean` | `true` |
| is-safe-area | Adapt bottom safe area | `boolean` | `true` |
| z-index | z-index stacking level | `number` | `1001` |

### Events

| Event | Description | Callback args |
|-------|-------------|------|
| update:modelValue | `v-model` update. Emitted on confirm with the selected code path | `((string \| number)[])` |
| update:show | `v-model:show` update. Emitted as `false` on confirm or cancel, and forwarded when the inner popup syncs visibility | `(value: boolean)` |
| on-confirm | Triggered on confirm with `AreaResult` | `(result: AreaResult)` |
| on-cancel | Triggered on cancel | - |
| on-change | Triggered when any column selection changes | `(result: AreaResult)` |

### AreaResult

| Field | Description |
|-------|-------------|
| codes | Selected region code path |
| texts | Selected region label path |
| address | Space-joined full region string |
