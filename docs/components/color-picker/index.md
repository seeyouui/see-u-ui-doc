---
layout: doc
outline: deep
title: ColorPicker 颜色选择器
titleTemplate: SeeYouUI - ColorPicker 颜色选择器
description: SeeYouUI seeColorPicker 颜色选择器
iframeSrc: /pages/seeColorPicker/index
---

# ColorPicker 颜色选择器

HSV 面板 + 色相条，可选 Alpha 与预设色板，输出 hex。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础

```html:line-numbers {}
<see-color-picker v-model="color" />
```

### 透明度

```html:line-numbers {}
<see-color-picker v-model="color" is-show-alpha />
```

## 键盘操作

键盘操作仅在 H5 生效。根节点的 `role` 为 `group`，并带有 `aria-label` 和 `aria-disabled`。禁用时不能用键盘调整。

- 饱和度与明度面板的 `role` 为 `slider`，`aria-label` 为「饱和度与明度」，`aria-valuetext` 显示当前饱和度和明度。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。`ArrowLeft` / `ArrowRight` 将饱和度减 / 加 1，`ArrowUp` / `ArrowDown` 将明度加 / 减 1；按住 Shift 时步长为 10。`Home` 将饱和度设为 0，`End` 将饱和度设为 100。饱和度和明度都限制在 0 到 100。
- 色相条的 `role` 为 `slider`，`aria-label` 为「色相」，`aria-orientation` 为 `horizontal`，取值范围 0 到 360。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。`ArrowLeft` / `ArrowDown` 将色相减 1，`ArrowRight` / `ArrowUp` 将色相加 1；按住 Shift 时步长为 10。`Home` 设为 0，`End` 设为 360。
- 透明度条的 `role` 为 `slider`，`aria-label` 为「透明度」，`aria-orientation` 为 `horizontal`，取值范围 0 到 100。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。方向键每次调整 1 个百分点，按住 Shift 时为 10 个百分点：`ArrowLeft` / `ArrowDown` 减小，`ArrowRight` / `ArrowUp` 增大。`Home` 设为 0，`End` 设为 100。
- 预设色块的 `role` 为 `button`，`aria-label` 为该色值。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。聚焦后按 `Enter`、空格或 `Spacebar` 选中该颜色。
- 面板、色相条和透明度条用键盘调整后，会触发 `update:modelValue`、`onChange` 和 `onFinish`。选中预设色块同样会触发这三个事件。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| model-value / v-model | 颜色 hex。初始值无法解析时，面板使用色相 210、饱和度 70、明度 100、透明度 1。之后传入空值时保持当前面板；传入无法解析的值时也保持当前面板 | string | #3c9cff |
| is-show-hue | 色相条 | boolean | true |
| is-show-alpha | 透明度 | boolean | false |
| swatches | 预设色 | string[] | [] |
| width | 宽度。数字会拼上 `px`；字符串原样使用 | number \| string | 100% |
| panel-height | 面板高度。数字会拼上 `px`；字符串原样使用 | number \| string | 160 |
| is-disabled | 禁用 | boolean | false |
| aria-label | 无障碍 | string | 颜色选择器 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|------|
| update:modelValue | 双向绑定 | `(value: string)` |
| on-change | 拖动变化 | `(value: string)` |
| on-finish | 松手完成 | `(value: string)` |
