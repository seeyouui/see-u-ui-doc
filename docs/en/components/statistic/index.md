---
layout: doc
outline: deep
title: Statistic
titleTemplate: SeeYouUI - Statistic
description: SeeYouUI SeeStatistic
iframeSrc: /pages/seeStatistic/index
---

# Statistic

Metric display with title, prefix/suffix, precision, optional count-up animation and trend indicators.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-statistic title="Active users" :value="112893" />
```

### Prefix / suffix / precision

```html:line-numbers {}
<see-statistic title="GMV" :value="268500.56" prefix="¥" :precision="2" suffix="CNY" />
```

### Trend

```html:line-numbers {}
<see-statistic title="Visitors" :value="8846" trend="up" trend-text="12.5%" description="vs yesterday" />
```

### Animate

```html:line-numbers {}
<see-statistic title="Orders" :value="156780" is-animate :duration="1500" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| title | Title | string | empty |
| value | Value. A string has commas removed before it is converted to a number. An empty value, or a value that is not a finite number, is treated as 0 | number / string | 0 |
| precision | Fraction digits | number | 0 |
| prefix | Prefix | string | empty |
| suffix | Suffix | string | empty |
| group-separator | Thousands separator (empty disables) | string | , |
| decimal-separator | Decimal char | string | . |
| is-animate | Count-up animation | boolean | false |
| start-value | Animation start | number | 0 |
| duration | Duration (ms). A value of 0 or less is treated as at least 1 ms while animating | number | 2000 |
| trend | Trend | up / down / none | none |
| trend-text | Trend text | string | empty |
| description | Description | string | empty |
| size | Size | small / default / large | default |
| value-color | Value color | string | var(--see-text-color) |
| title-color | Title color | string | var(--see-tips-color) |
| align | Align | left / center / right | left |
| aria-label | A11y label | string | empty |

### Events

| Event | Description | Args |
|-------|-------------|------|
| on-click | Click | ({ value }) |
| on-start | Animation start | — |
| on-finish | Animation finish | — |

### Slots

| Name | Description |
|------|-------------|
| title | Custom title |
| prefix | Custom prefix |
| suffix | Custom suffix |
| description | Custom description |
| extra | Extra content |

### Methods

| Method | Description |
|--------|-------------|
| restart | Replay animation (when is-animate) |

## Accessibility

`role=group` with an auto `aria-label` from title / value / trend.
