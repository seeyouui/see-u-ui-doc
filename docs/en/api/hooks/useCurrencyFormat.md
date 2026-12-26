---
layout: doc
outline: deep
title: Currency Formatting
titleTemplate: SeeYouUI - Currency Formatting
description: SeeYouUI Component Library Currency Formatting
iframeSrc: /pages/index/index
---

# Currency Formatting (useCurrencyFormat)

> `useCurrencyFormat` is a Vue composable function used for currency formatting, and it also provides a non-reactive version called `formatCurrency`.
>
> It helps you easily handle common scenarios such as: amount display, decimal truncation, thousand separators, and currency symbols.
>
> > API Source Code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useCurrencyFormat/index.ts)

## Usage

::: code-group

```vue [Reactive: useCurrencyFormat]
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

```vue [Functional: formatCurrency]
<script setup>
import { formatCurrency } from "see-u-ui";

const options = { decimals: 2, symbol: "¥" };
const prices = [1234.567, -12.349, 5].map(value => formatCurrency(value, options));
// ["¥1,234.56", "¥-12.34", "¥5.00"]
</script>

```

:::

## Formatting Rules

For a list of prices, use `formatCurrency` with the same `decimals` and `useGrouping` settings across rows. With an integer precision from 0 to 20 and a boolean grouping option, rows share an `Intl.NumberFormat` instance. Each amount and symbol is formatted separately.

| Feature | Description |
| --- | --- |
| **Decimal Truncation** | Ordinary decimal amounts are truncated toward zero. With two places, `12.349 → 12.34` and `-12.349 → -12.34` |
| **Auto Zero-padding** | When decimals=2 is specified, it fills two decimal places. |
| **Thousand Separator** | e.g., `1,234,567.89` |
| **Symbol Prefix** | Supports `¥`, `$`, `€`, or any custom string. |
| **Placeholder Handling** | For `null`, `undefined` or `''`, `useCurrencyFormat` displays the configured placeholder (default `-`). |

## API

### `useCurrencyFormat(amount, options?)`

**Reactive Currency Formatting**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| amount | `MaybeRefOrGetter<number \| string \| null \| undefined>` | — | Input amount (supports reactivity) |
| options | `CurrencyOptions` | `{}` | Configuration options |
| options.decimals | `number` | `2` | Decimal places to keep (truncation) |
| options.symbol | `string` | `''` | Currency symbol |
| options.placeholder | `string` | `'-'` | Display content for invalid amounts |
| options.useGrouping | `boolean` | `true` | Whether to enable thousand separators |

**Returns:** `ComputedRef<string>`

---

### `formatCurrency(value, options?)`

**Non-reactive Currency Formatting Utility Function**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| value | `number \| string` | — | Input amount |
| options | `CurrencyOptions` | `{}` | Formatting configuration |

**Returns:** `string`

If the value cannot be converted to a number, the function returns an empty string and does not use `placeholder`. `placeholder` applies only to `useCurrencyFormat`: it is shown when the value is `null`, `undefined`, or an empty string, or when the formatted result is an empty string. Infinity or -Infinity, including the strings `Infinity` and `-Infinity`, can be converted to a number, so the function does not return an empty string. It outputs ∞ and -∞ respectively, and a symbol is placed in front when symbol is set. useCurrencyFormat does not fall back to placeholder for these values either.
