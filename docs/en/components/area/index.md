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

## Example

```html:line-numbers {}
<see-area v-model:show="show" v-model="codes" :options="options" @on-confirm="onConfirm" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| v-model:show | Visible | `boolean` | `false` |
| v-model | Selected codes | `(string \| number)[]` | `[]` |
| area-list | Vant area list | `AreaList` | — |
| options | Tree options | `AreaOption[]` | `[]` |
| columns-num | Columns | `2 \| 3` | `3` |
| title | Title | `string` | `请选择地区` |

### Events

| Event | Description |
|------|------|
| on-confirm | Confirm with `AreaResult` |
| on-cancel | Cancel |
| on-change | Column change |
