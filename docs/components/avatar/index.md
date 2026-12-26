---
layout: doc
outline: deep
title: Avatar 头像
titleTemplate: SeeYouUI - Avatar 头像
description: SeeYouUI SeeAvatar
iframeSrc: /pages/seeAvatar/index
---

# Avatar 头像

> 用户头像：图片 / 文字 / 图标占位

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-avatar src="https://www.seeuui.cn/logo.png" />
<see-avatar text="AB" bg-color="#07c160" />
<see-avatar />
<see-avatar icon="★" />
```

在当前 Git 版中，单独导入 `SeeAvatar` 即可显示占位图标。未设置图片和文字时，头像显示 `icon`。

### 尺寸

```html:line-numbers {}
<see-avatar size="mini" src="https://www.seeuui.cn/logo.png" />
<see-avatar size="large" src="https://www.seeuui.cn/logo.png" />
<see-avatar :size="160" src="https://www.seeuui.cn/logo.png" />
```

### 形状

```html:line-numbers {}
<see-avatar shape="circle" src="https://www.seeuui.cn/logo.png" />
<see-avatar shape="round" src="https://www.seeuui.cn/logo.png" />
<see-avatar shape="square" src="https://www.seeuui.cn/logo.png" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| src | 图片地址 | string | empty |
| size | 尺寸：预设 large/normal/small/mini，或数字(rpx)/CSS 长度 | AvatarSize | normal |
| shape | 形状：circle / square / round | AvatarShape | circle |
| fit | 图片裁剪模式 | AvatarFit | aspectFill |
| text | 无图片时的文字（如姓名首字母）。会先去掉首尾空白；包含中文时只显示最后一个字符，否则显示前两个字符并转为大写 | string | empty |
| icon | 无图片时的图标（Unicode / 图片路径，走 see-icon）。图标尺寸由头像尺寸推导：尺寸含 `rpx` 时约为该数值的 0.35 / 2，否则约为数值的 0.45，单位为 px，且不小于 12；尺寸无法解析出数字或解析结果为 0 时为 20px | string | user emoji |
| color | 文字/图标颜色 | string | #fff |
| bg-color | 背景色 | string | primary |
| is-lazy-load | 图片是否懒加载 | boolean | true |
| aria-label | 无障碍标签；为空时使用 text，text 也为空时：有 src 使用「头像」，否则使用「默认头像」 | string | empty |
| custom-class | 自定义根节点 class | string | empty |

### Events

| 事件名 | 说明 |
|------|------|
| on-click | 点击时触发 |
| on-load | 图片加载成功时触发 |
| on-error | 图片加载失败时触发 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义内容 |

