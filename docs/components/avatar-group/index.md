---
layout: doc
outline: deep
title: AvatarGroup 头像组
titleTemplate: SeeYouUI - AvatarGroup 头像组
description: SeeYouUI SeeAvatarGroup
iframeSrc: /pages/seeAvatarGroup/index
---

# AvatarGroup 头像组

> 叠放多个头像，超出 max 显示 +N 溢出徽标。

## 平台兼容性

| App(vue) | App(nvue) | H5 | 小程序 |
| :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-avatar-group :avatars="[{ text: 'A' }, { text: 'B' }, { src: 'https://www.seeuui.cn/logo.png' }]" />
```

### 限制数量

当前 Git 版中，徽标占用一个展示位置，数字等于未显示的头像总数。4 人且 `max=3` 时显示 A、B 和 `+2`。设为 `max=1` 时只显示 `+4`。点击徽标触发 `onClick(-1, null)`。

```html:line-numbers {}
<see-avatar-group :max="3" :avatars="[{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }]" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| avatars | 头像数据 | `AvatarGroupItem[]` | `[]` |
| max | 最多展示个数（含溢出徽标）。`0` 或小于 1 时按 1 处理 | `number` | `5` |
| size | 尺寸（透传 Avatar） | `AvatarSize` | `'normal'` |
| shape | 形状 | `AvatarShape` | `'circle'` |
| spacing | 重叠间距。数字会拼上 `rpx`；字符串原样使用 | `number \| string` | `-16` |
| border-color | 描边颜色 | `string` | bg token |
| border-width | 描边宽度 | `string` | `'4rpx'` |
| overflow-bg-color | 溢出徽标背景 | `string` | tips token |
| overflow-text-color | 溢出徽标文字颜色 | `string` | dark-text token |
| custom-class | 自定义 class | `string` | `''` |

### AvatarGroupItem

每一项会透传给 SeeAvatar。

| 字段 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| src | 图片地址。有图片且未加载失败时显示图片 | `string` | — |
| text | 无图片，或图片加载失败时的文字。会先去掉首尾空白；包含中文时只显示最后一个字符，否则显示前两个字符并转为大写 | `string` | — |
| icon | 无图片且无文字时的图标（Unicode / 图片路径）。未传时使用 Avatar 默认图标 `👤` | `string` | — |
| bgColor | 背景色。有图片且未加载失败时背景为透明 | `string` | — |
| color | 文字或图标颜色 | `string` | — |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-click | 点击头像（index）或溢出徽标（-1） | `(index: number, item: AvatarGroupItem \| null)` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义叠放内容 |
