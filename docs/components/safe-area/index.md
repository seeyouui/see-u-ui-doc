---
layout: doc
outline: deep
title: SafeArea 安全区
titleTemplate: SeeYouUI - SafeArea 安全区
description: SeeYouUI seeSafeArea 安全区
iframeSrc: /pages/seeSafeArea/index
---

# SafeArea 安全区

页面安全区适配：按边缘自动填充 env(safe-area-inset-*)，可叠加 offset。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 底部

```html:line-numbers {}
<see-safe-area position="bottom"><view>底部内容</view></see-safe-area>
```

### 上下

```html:line-numbers {}
<see-safe-area position="top-bottom" offset="8px"><view>主体</view></see-safe-area>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| position | 边缘 | top \| bottom \| left \| right \| top-bottom \| all | bottom |
| is-enabled | 是否启用 | boolean | true |
| offset | 额外内边距 | string | - |
| custom-class | 自定义类名 | string | - |
| aria-label | 无障碍标签 | string | - |

### Events

| 事件名 | 说明 |
|--------|------|
| on-click | 点击 |

### Slots

default — 内容
