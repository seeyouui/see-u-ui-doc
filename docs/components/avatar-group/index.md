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

```html:line-numbers {}
<see-avatar-group :max="3" :avatars="list" />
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

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-click | 点击头像（index）或溢出徽标（-1） | `(index: number, item: AvatarGroupItem \| null)` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义叠放内容 |
