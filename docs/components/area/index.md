---
layout: doc
outline: deep
title: Area 省市区选择
titleTemplate: SeeYouUI - Area 省市区选择
description: SeeYouUI 组件库 SeeArea 省市区选择
iframeSrc: /pages/seeArea/index
---

# Area 省市区选择

> 底部弹出的省市区选择器。支持 Vant 风格 `areaList` 或树形 `options`，可选 2/3 列，确认后返回码路径与文案。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 树形 options

```html:line-numbers {}
<see-area v-model:show="show" v-model="codes" :options="options" @on-confirm="onConfirm" />
```

### Vant areaList

用地区码的前两位关联省和市，前四位关联市和区县。大型地区表可以直接传入，组件在转换时按前缀分组。下面用一组示例编码预选区县，确认后 `codes` 会更新为新的编码路径。

```js
import { ref } from 'vue'

const show = ref(true)
const codes = ref(['100000', '100100', '100101'])
const areaList = {
  province_list: { '100000': '示例省' },
  city_list: { '100100': '示例市' },
  county_list: { '100101': '东区', '100102': '西区' }
}
```

```html:line-numbers {}
<see-area v-model:show="show" v-model="codes" :area-list="areaList" :columns-num="3" />
```

## 键盘与无效数据

- 取消、确认和每列中可聚焦的选项可以获得焦点。每列中，可聚焦的是当前选中且未禁用的选项；没有这样的选项时，是该列第一个未禁用的选项。禁用选项的 `tabindex` 为 `-1`。
- 仅 H5：在取消、确认或可用选项上按 Enter 或空格会执行取消、确认或选择该项，并阻止空格滚动页面。长按产生的重复 keydown 不会再次触发。在某一列的可用选项上按上、下方向键会在该列未禁用选项之间移动焦点，Home 和 End 移到该列第一个和最后一个未禁用选项。方向键只移动焦点，不改变选中项，并会循环。面板内按 Escape 会取消并关闭。
- `columnsNum` 为 `null`、`undefined`、空字符串或非有限数时回退为 3。小数向下取整。小于等于 2 按 2 列处理，大于 2 按 3 列处理。
- `areaList` 为真值但不是对象时会被忽略，改为使用 `options`。`province_list`、`city_list` 或 `county_list` 不是对象时按空对象处理。
- `options` 不是数组时按空列表处理。为 `null` 或非对象的选项会被忽略。选项的 `children` 不是数组时按没有下级处理。
- `modelValue` 不是数组时按未选择处理。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| v-model:show | 是否显示 | `boolean` | `false` |
| v-model / model-value | 选中码路径 | `(string \| number)[]` | `[]` |
| area-list | Vant 风格地区数据 | `AreaList` | — |
| options | 树形选项 | `AreaOption[]` | `[]` |
| columns-num | 列数 2/3。`null`、`undefined`、空字符串或非有限数时回退为 3；小数向下取整；小于等于 2 按 2 列，大于 2 按 3 列 | `2 \| 3` | `3` |
| title | 标题 | `string` | `请选择地区` |
| confirm-text | 确认文案 | `string` | `确认` |
| cancel-text | 取消文案 | `string` | `取消` |
| visible-item-count | 可见项数 | `number` | `5` |
| is-round | 圆角 | `boolean` | `true` |
| is-safe-area | 安全区 | `boolean` | `true` |
| z-index | 层级 | `number` | `1001` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | `v-model` 更新。点击确认时触发，参数为选中码路径 | `((string \| number)[])` |
| update:show | `v-model:show` 更新。确认或取消时触发 `false`；内部弹层同步显示状态时也会转发 | `(value: boolean)` |
| on-confirm | 确认，参数为 `AreaResult` | `(result: AreaResult)` |
| on-cancel | 取消 | - |
| on-change | 列变化 | `(result: AreaResult)` |

### AreaList

传入 `areaList` 时使用它生成选项，不再使用 `options`。

| 字段 | 类型 | 说明 |
|------|------|------|
| province_list | `Record<string, string>` | 省级数据，键为地区码，值为名称 |
| city_list | `Record<string, string>` | 市级数据。城市码的前 2 位与省级码的前 2 位相同时，归入该省 |
| county_list | `Record<string, string>` | 区县数据。区县码的前 4 位与市级码的前 4 位相同时，归入该市。`columnsNum` 为 2 时不生成区县 |

### AreaOption

| 字段 | 说明 | 类型 |
|------|------|------|
| text | 展示文案 | `string` |
| value | 选项值 | `string \| number` |
| children | 下一级选项 | `AreaOption[]` |
| disabled | 是否禁用。为 true 时点击不会改变选中项，也不会触发 `onChange`。同步选中值时（弹层打开，或点击某一列之后），如果当前码对应的选项被禁用，会改选该列第一个未禁用的选项；如果该列全部禁用，则保留第一个选项 | `boolean` |

某一列没有选项时，会显示一个禁用的占位项 `-`。

### AreaResult

| 字段 | 说明 |
|------|------|
| codes | 选中码路径 |
| texts | 选中文案路径 |
| address | 空格拼接文案 |
