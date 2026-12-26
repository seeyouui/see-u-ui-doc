---
layout: doc
outline: deep
title: 余额格式化
titleTemplate: SeeYouUI - 余额格式化
description: SeeYouUI 组件库 余额格式化
iframeSrc: /pages/index/index
---

# 余额格式化（useCurrencyFormat）

> `useCurrencyFormat` 是一个用于金额格式化的 Vue 组合式函数，同时也提供其非响应式版本 `formatCurrency`。
>
> 它能帮助你轻松处理：金额展示、小数位截断、千分位符号、货币符号等常见场景。
>
> > 此 API 源码：[GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useCurrencyFormat/index.ts)

## 使用方式

::: code-group

```vue [响应式：useCurrencyFormat]
<template>
  {{ display }}
</template>

<script setup>
import { ref } from "vue";
import { useCurrencyFormat } from "see-u-ui";

const amount = ref(1234.567);

const display = useCurrencyFormat(amount, {
  decimals: 2,
  symbol: "¥",
  useGrouping: true,
});
</script>
```

```vue [函数式：formatCurrency]
<script setup>
import { formatCurrency } from "see-u-ui";

const options = { decimals: 2, symbol: "¥" };
const prices = [1234.567, -12.349, 5].map(value => formatCurrency(value, options));
// ["¥1,234.56", "¥-12.34", "¥5.00"]
</script>
```

:::

## 格式化规则

批量展示价格时，可逐行调用 `formatCurrency`。当 `decimals` 为 0 至 20 的整数、`useGrouping` 为布尔值时，相同精度和分组设置会复用 `Intl.NumberFormat` 实例。每行的金额和符号仍单独处理。

| 功能           | 说明                                    |
| -------------- | --------------------------------------- |
| **截断小数**   | 普通十进制金额向零截断。保留两位时，`12.349 → 12.34`，`-12.349 → -12.34`       |
| **自动补零**   | 指定 decimals=2 时，会补齐两位小数      |
| **千分位**     | 例如：`1,234,567.89`                    |
| **符号前缀**   | 支持 `¥`、`$`、`€` 或任意自定义字符串   |
| **占位符处理** | `useCurrencyFormat` 遇到 `null`、`undefined` 或 `''` 时显示占位符，默认为 `-` |

## API

### `useCurrencyFormat(amount, options?)`

**响应式金额格式化**

| 参数                | 类型                                 | 默认值 | 说明                   |
| ------------------- | ------------------------------------ | ------ | ---------------------- |
| amount              | `MaybeRefOrGetter<number \| string \| null \| undefined>` | —      | 输入金额（支持响应式） |
| options             | `CurrencyOptions`                    | `{}`   | 配置项                 |
| options.decimals    | `number`                             | `2`    | 保留小数位（截断）     |
| options.symbol      | `string`                             | `''`   | 金额符号               |
| options.placeholder | `string`                             | `'-'`  | 无效金额时显示内容     |
| options.useGrouping | `boolean`                            | `true` | 是否启用千分位         |

**返回：** `ComputedRef<string>`

---

### `formatCurrency(value, options?)`

**非响应式金额格式化工具函数**

| 参数    | 类型               | 默认值 | 说明       |
| ------- | ------------------ | ------ | ---------- |
| value   | `number \| string` | —      | 输入金额   |
| options | `CurrencyOptions`  | `{}`   | 格式化配置 |

**返回：** `string`

无法转成数字时返回空字符串，不会使用 `placeholder`。`placeholder` 只在 `useCurrencyFormat` 中生效：值为 `null`、`undefined`、空字符串，或格式化结果为空字符串时，显示 `placeholder`。Infinity 或 -Infinity（包括字符串 `Infinity` 和 `-Infinity`）可以转成数字，因此不会返回空字符串，而是分别输出 ∞ 和 -∞；设置了 symbol 时，符号加在前面。useCurrencyFormat 遇到这些值也不会改用 placeholder。
