---
layout: doc
outline: deep
title: Price 价格
titleTemplate: SeeYouUI - Price 价格
description: SeeYouUI seePrice 价格
iframeSrc: /pages/seePrice/index
---

# Price 价格

电商价格展示：货币符号、千分位、小数位、划线原价，支持尺寸与拆分样式。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-price :price="12800" />
```

### 划线原价

```html:line-numbers {}
<see-price :price="99.9" :origin-price="199" />
```

### 美元大号

```html:line-numbers {}
<see-price :price="12.5" currency="$" size="large" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| price | 价格。字符串会去掉千分位逗号；空值或无法转成有限数字时按 0 显示 | number / string | 0 |
| origin-price | 划线原价。字符串会去掉千分位逗号；空值或无法转成有限数字时不显示 | number / string | empty |
| currency | 货币符号 | string | ¥ |
| currency-position | 货币位置 | before / after | before |
| decimals | 小数位数。小于 0 时不固定小数位，按数值本身的字符串显示 | number | 2 |
| is-thousands | 千分位 | boolean | true |
| thousands-separator | 千分位分隔符 | string | , |
| decimal-separator | 小数点 | string | . |
| size | 尺寸 | mini / small / default / large | default |
| color | 现价颜色 | string | var(--see-error) |
| origin-color | 原价颜色 | string | var(--see-tips-color) |
| is-bold | 现价加粗 | boolean | true |
| is-split | 缩小货币与小数 | boolean | true |
| aria-label | 无障碍标签 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| on-click | 点击 | ({ price, originPrice }) |

## 无障碍

`role=text`，默认生成包含现价/原价的 `aria-label`。
