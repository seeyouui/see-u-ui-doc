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

```html:line-numbers {}
<see-area v-model:show="show" :area-list="areaList" :columns-num="3" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| v-model:show | 是否显示 | `boolean` | `false` |
| v-model / model-value | 选中码路径 | `(string \| number)[]` | `[]` |
| area-list | Vant 风格地区数据 | `AreaList` | — |
| options | 树形选项 | `AreaOption[]` | `[]` |
| columns-num | 列数 2/3 | `2 \| 3` | `3` |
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

### AreaResult

| 字段 | 说明 |
|------|------|
| codes | 选中码路径 |
| texts | 选中文案路径 |
| address | 空格拼接文案 |
