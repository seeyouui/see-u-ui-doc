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

The picker groups cities by the first two characters of their code and districts by the first four. You can pass a large region table directly. This example preselects a district using sample codes. Confirming a selection updates the code path in `codes`.

```js
import { ref } from 'vue'

const show = ref(true)
const codes = ref(['100000', '100100', '100101'])
const areaList = {
  province_list: { '100000': 'Example province' },
  city_list: { '100100': 'Example city' },
  county_list: { '100101': 'East', '100102': 'West' }
}
```

```html:line-numbers {}
<see-area v-model:show="show" v-model="codes" :area-list="areaList" :columns-num="3" />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## Keyboard and invalid data

- Cancel, confirm, and the focusable option in each column can receive focus. In each column, the focusable option is the currently selected option that is not disabled. If there is none, it is the first option in that column that is not disabled. A disabled option has `tabindex` `-1`.
- H5 only: Enter or Space on cancel, confirm, or an enabled option cancels, confirms, or selects that option, and prevents Space from scrolling the page. Repeated keydown from a held key does not trigger again. Up and Down on an enabled option move focus among the enabled options in that column, and Home and End move to the first and last enabled option in that column. Arrow keys only move focus, do not change the selection, and wrap around. Escape inside the panel cancels and closes it.
- If `columnsNum` is `null`, `undefined`, an empty string, or not finite, it falls back to 3. Decimals are floored. A value less than or equal to 2 is treated as 2 columns, and a value greater than 2 is treated as 3 columns.
- If `areaList` is truthy but not an object, it is ignored and `options` is used instead. If `province_list`, `city_list`, or `county_list` is not an object, it is treated as an empty object.
- If `options` is not an array, it is treated as an empty list. Options that are `null` or not objects are ignored. If an option's `children` is not an array, it is treated as having no children.
- If `modelValue` is not an array, it is treated as no selection.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| v-model:show | Whether visible | `boolean` | `false` |
| v-model / model-value | Selected region code path | `(string \| number)[]` | `[]` |
| area-list | Vant-style flat area dataset | `AreaList` | `-` |
| options | Tree-structured region options | `AreaOption[]` | `[]` |
| columns-num | Number of columns (2 or 3). `null`, `undefined`, an empty string, or a non-finite value falls back to 3. Decimals are floored. A value less than or equal to 2 is treated as 2 columns, and a value greater than 2 is treated as 3 columns | `2 \| 3` | `3` |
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

### AreaList

When `areaList` is provided, options are built from it and `options` is not used.

| Field | Type | Description |
|-------|------|-------------|
| province_list | `Record<string, string>` | Province data. Keys are region codes and values are names |
| city_list | `Record<string, string>` | City data. A city belongs to a province when the first 2 digits of the city code match the first 2 digits of the province code |
| county_list | `Record<string, string>` | District data. A district belongs to a city when the first 4 digits of the district code match the first 4 digits of the city code. Districts are not generated when `columnsNum` is 2 |

### AreaOption

| Field | Description | Type |
|-------|-------------|------|
| text | Display text | `string` |
| value | Option value | `string \| number` |
| children | Next-level options | `AreaOption[]` |
| disabled | Whether the option is disabled. When true, clicking it does not change the selection and does not emit `onChange`. When the selected value is synced, including when the popup opens or after a column is clicked, a disabled option that matches the current code is replaced by the first enabled option in that column; if every option in the column is disabled, the first option is kept | `boolean` |

When a column has no options, a disabled placeholder `-` is shown.

### AreaResult

| Field | Description |
|-------|-------------|
| codes | Selected region code path |
| texts | Selected region label path |
| address | Space-joined full region string |
