---
layout: doc
outline: deep
title: ShareSheet 分享面板
titleTemplate: SeeYouUI - ShareSheet 分享面板
description: SeeYouUI 组件库 SeeShareSheet 分享面板组件
iframeSrc: /pages/seeShareSheet/index
---

# ShareSheet 分享面板

> 底部弹出的分享面板，以宫格展示分享渠道。支持一维/多行选项、取消按钮，基于 `see-popup`。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-share-sheet v-model:show="show" title="立即分享给好友" :options="options" @on-select="onSelect" />
```

```ts:line-numbers {}
const options = [
  { name: '微信', icon: '💬', value: 'wechat' },
  { name: '朋友圈', icon: '🌐', value: 'moments' },
  { name: '复制链接', icon: '🔗', value: 'link' }
]
```

### 多行选项

```html:line-numbers {}
<see-share-sheet v-model:show="show" :options="[row1, row2]" />
```

## 键盘与选项规则

- 面板根节点为 `role="dialog"`。可用选项和取消按钮可以获得焦点；禁用选项不进入 Tab 顺序。
- 仅 H5：在可用选项或取消按钮上按 Enter 或空格会触发选择或取消，并阻止空格的默认滚动。长按产生的重复 keydown 不会再次触发。禁用选项不会被键盘选中。
- `options` 不是数组时不渲染选项。
- 为 `null` 或非对象的选项会被隐藏，但后续选项的原始索引保持不变，`onSelect` 的 `index` 仍对应传入数据中的位置。
- 只要有一项是数组，就按多行处理。多行模式下，为 `null` 或不是数组的行会被忽略。
- 一维选项按 `columnNum` 分行。`columnNum` 为 `NaN`、无穷大、小于 1 或无法转成数字时回退为 4；小数向下取整。
- 组件卸载后，选项点击、取消、键盘操作，以及尚未结束的原生分享结果都不会再触发事件。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show / v-model:show | 是否显示 | `boolean` | `false` |
| title | 标题 | `string` | `''` |
| description | 描述 | `string` | `''` |
| options | 选项（一维或二维）。不是数组时不渲染选项；`null` 或非对象的选项会被隐藏，后续选项的原始索引保持不变。只要有一项是数组就按多行处理，多行模式下 `null` 或不是数组的行会被忽略 | `ShareSheetOption[] \| ShareSheetOption[][]` | `[]` |
| cancel-text | 取消文字 | `string` | `'取消'` |
| is-show-cancel-btn | 是否显示取消 | `boolean` | `true` |
| column-num | 每行个数（一维时）。为 `NaN`、无穷大、小于 1 或无法转成数字时回退为 4；小数向下取整 | `number` | `4` |
| z-index | 层级 | `number` | `1001` |
| duration | 动画时长（ms） | `number` | `300` |
| is-close-on-click-overlay | 点击遮罩关闭 | `boolean` | `true` |
| is-round | 圆角 | `boolean` | `true` |
| is-safe-area | 安全区 | `boolean` | `true` |
| share | 默认原生分享内容 | `ShareSheetNativePayload` | - |

### ShareSheetOption

| 字段 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| name | 选项名称 | `string` | — |
| icon | 图标（emoji / 字符）。为空时显示 `🔗` | `string` | — |
| description | 选项描述 | `string` | — |
| value | 选项值 | `string \| number` | — |
| isDisabled | 是否禁用。为 true 时点击或键盘激活不会触发原生分享，也不会触发 `onSelect` 或关闭面板 | `boolean` | — |
| isNativeShare | 为 true 时，点击后先尝试系统原生分享（H5 Web Share API / App `uni.share`）。成功触发 `onShareSuccess`，失败或不可用触发 `onShareFail`。随后仍会触发 `onSelect` 并关闭面板 | `boolean` | `false` |
| share | 覆盖组件级 `share` 的原生分享内容。每个字段优先用选项 `share`，其次组件 `share`；`title` 再回退到组件 `title` 或选项 `name`，`summary` 再回退到组件 `description` | `ShareSheetNativePayload` | — |

### ShareSheetNativePayload

| 字段 | 类型 | 说明 |
|------|------|------|
| title | `string` | 分享标题。解析时依次使用选项 `share.title`、组件 `share.title`、组件 `title`、选项 `name` |
| url | `string` | 分享链接，用于 H5 Web Share。未提供时为空字符串 |
| summary | `string` | 分享摘要。H5 作为分享文本。解析时依次使用选项 `share.summary`、组件 `share.summary`、组件 `description` |
| imageUrl | `string` | 分享图片，用于 App `uni.share` |
| provider | `string` | App `uni.share` 的 provider，如 `weixin`。为空时不会调用 App 原生分享 |
| type | `number` | App `uni.share` 的场景 type。未提供时按 `0` 处理 |
| href | `string` | App 分享链接。未提供时使用 `url` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-select | 选择选项 | `(option, index)` |
| on-share-success | 原生分享成功 | `(option, index)` |
| on-share-fail | 原生分享失败或不可用 | `(option, index, error?)` |
| on-cancel | 取消 | - |
| on-open / on-close | 打开/关闭 | - |
| update:show | `v-model:show` 更新 | `(value: boolean)` |
