---
layout: doc
outline: deep
title: CircleProgress 环形进度条
titleTemplate: SeeYouUI - CircleProgress 环形进度条
description: SeeYouUI 组件库 SeeCircleProgress 环形进度条组件
iframeSrc: /pages/seeCircleProgress/index
---

# CircleProgress 环形进度条

> 环形进度展示，支持状态色、自定义直径/环宽、中心文案插槽。使用 CSS 半环实现，兼容 H5 / 小程序 / App。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-circle-progress :percentage="65" />
```

### 状态色

```html:line-numbers {}
<see-circle-progress :percentage="100" status="success" />
<see-circle-progress :percentage="68" status="warning" />
<see-circle-progress :percentage="42" status="error" />
```

### 自定义尺寸与颜色

```html:line-numbers {}
<see-circle-progress :percentage="80" size="200rpx" stroke-width="16rpx" active-color="#9c27b0" />
```

### 自定义中心内容

```html:line-numbers {}
<see-circle-progress :percentage="72">
  <template #text="scope">
    <text>{{ scope.percentage }}</text>
  </template>
</see-circle-progress>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 | 可选值 |
|------|------|------|--------|--------|
| percentage | 当前进度（相对 max） | `number` | `0` | - |
| max | 最大值 | `number` | `100` | - |
| size | 直径 | `string` | `'160rpx'` | CSS 长度 |
| stroke-width | 环宽 | `string` | `'12rpx'` | CSS 长度 |
| track-color | 轨道颜色 | `string` | `var(--see-fill-color-light)` | CSS 颜色 |
| active-color | 进度颜色（覆盖 status） | `string` | - | CSS 颜色 |
| status | 状态色 | `'normal' \| 'success' \| 'warning' \| 'error'` | `'normal'` | normal / success / warning / error |
| show-text | 是否显示中心文字 | `boolean` | `true` | - |
| format | 文案格式化 | `(percentage: number) => string` | - | - |
| clockwise | 是否顺时针 | `boolean` | `true` | - |
| inactive | 是否使用禁用色 | `boolean` | `false` | - |
| duration | 动画时长（ms） | `number` | `300` | - |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-change | 进度变化 | `(percentage: number)` |
| on-complete | 达到 100% | - |

### Slots

| 名称 | 说明 | 作用域参数 |
|------|------|--------|
| text | 中心文案 | `{ percentage }` |
| default | 圆环外额外内容 | - |
