---
layout: doc
outline: deep
title: Price
titleTemplate: SeeYouUI - Price
description: SeeYouUI SeePrice
iframeSrc: /pages/seePrice/index
---

# Price

E-commerce price display: currency, thousands separators, decimals, origin price, sizes and split typography.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-price :price="12800" />
```

### Origin price

```html:line-numbers {}
<see-price :price="99.9" :origin-price="199" />
```

### USD large

```html:line-numbers {}
<see-price :price="12.5" currency="$" size="large" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| price | Price. A string drops thousands commas; an empty value or a value that is not a finite number is shown as 0 | number / string | 0 |
| origin-price | Origin / compare-at. A string drops thousands commas; an empty value or a value that is not a finite number is hidden | number / string | empty |
| currency | Currency symbol | string | ¥ |
| currency-position | Symbol position | before / after | before |
| decimals | Fraction digits. A value below 0 does not fix the fraction digits and shows the number as its own string | number | 2 |
| is-thousands | Thousands sep | boolean | true |
| thousands-separator | Thousands char | string | , |
| decimal-separator | Decimal char | string | . |
| size | Size | mini / small / default / large | default |
| color | Price color | string | var(--see-error) |
| origin-color | Origin color | string | var(--see-tips-color) |
| is-bold | Bold integer | boolean | true |
| is-split | Smaller currency/decimal | boolean | true |
| aria-label | A11y label | string | empty |

### Events

| Event | Description | Args |
|-------|-------------|------|
| on-click | Click | ({ price, originPrice }) |

## Accessibility

`role=text` with an auto `aria-label` covering current and origin prices.
