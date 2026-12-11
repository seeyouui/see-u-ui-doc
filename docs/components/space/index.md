---
layout: doc
outline: deep
title: Space 间距
titleTemplate: SeeYouUI - Space 间距
description: SeeYouUI 组件库 SeeSpace 间距组件
iframeSrc: /pages/seeSpace/index
---

# Space 间距

> 设置元素之间的间距。支持水平/垂直方向、预设或自定义尺寸、对齐、换行与子项拉伸，适合按钮组、标签组等场景。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

默认水平方向、`middle` 间距。

```html:line-numbers {}
<see-space>
  <see-button title="按钮" />
  <see-button title="按钮" type="primary" />
  <see-button title="按钮" type="success" />
</see-space>
```

### 垂直间距

`direction="vertical"` 纵向排列子元素。

```html:line-numbers {}
<see-space direction="vertical" size="large">
  <see-button title="按钮 A" type="primary" />
  <see-button title="按钮 B" type="success" />
</see-space>
```

### 间距大小

`size` 支持 `small` / `middle` / `large`，也可传数字（按 rpx）或任意 CSS 长度。

```html:line-numbers {}
<see-space size="small">...</see-space>
<see-space :size="32">...</see-space>
<see-space size="12px">...</see-space>
```

### 自动换行

`wrap` 在水平方向下自动换行。

```html:line-numbers {}
<see-space wrap size="small">
  <see-tag type="primary">标签1</see-tag>
  <see-tag type="primary">标签2</see-tag>
  <see-tag type="primary">标签3</see-tag>
</see-space>
```

### 子项拉伸

`fill` 让子项在主轴上等分拉伸。

```html:line-numbers {}
<see-space fill>
  <see-button title="按钮" type="primary" />
  <see-button title="按钮" type="success" />
</see-space>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 | 可选值 |
|------|------|------|--------|--------|
| direction | 间距方向 | `'horizontal' \| 'vertical'` | `'horizontal'` | horizontal / vertical |
| size | 间距大小 | `'small' \| 'middle' \| 'large' \| string \| number` | `'middle'` | small / middle / large / 自定义 |
| align | 交叉轴对齐 | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch'` | `'center'` | start / end / center / baseline / stretch |
| wrap | 是否自动换行（仅 horizontal） | `boolean` | `false` | - |
| fill | 子项是否拉伸填满 | `boolean` | `false` | - |
| custom-class | 自定义根节点 class | `string` | `''` | - |

### Slots

| 名称 | 说明 |
|------|------|
| default | 间距内的子元素 |
