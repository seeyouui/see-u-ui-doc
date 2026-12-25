---
layout: doc
outline: deep
title: Grid Layout
titleTemplate: SeeYouUI - Grid Layout
description: SeeYouUI component library SeeGrid layout component
iframeSrc: /pages/seeGrid/index
---

# Grid Layout

> Grid layout container, used with see-grid-item, supports custom columns, gap, border, etc.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Code Examples

### Basic Usage

Default 4-column grid.

```html:line-numbers {}
<see-grid>
  <see-grid-item text="Grid 1" icon="📱" />
  <see-grid-item text="Grid 2" icon="⭐" />
  <see-grid-item text="Grid 3" icon="📌" />
  <see-grid-item text="Grid 4" icon="🎨" />
</see-grid>
```

### Custom Columns

```html:line-numbers {}
<see-grid :columns="3">
  <see-grid-item text="Grid 1" icon="📱" />
  <see-grid-item text="Grid 2" icon="⭐" />
  <see-grid-item text="Grid 3" icon="📌" />
</see-grid>
```

### With Border and Gap

```html:line-numbers {}
<see-grid :columns="3" border gap="16rpx">
  <see-grid-item text="Grid 1" icon="📱" />
  <see-grid-item text="Grid 2" icon="⭐" />
  <see-grid-item text="Grid 3" icon="📌" />
</see-grid>
```

## Keyboard and columns

- When `is-clickable` is true, a grid item has `role="button"` and `tabindex` `0`, so it can receive focus. Items without click feedback do not get these attributes.
- H5 only: pressing Enter or Space on a clickable grid item emits the same `onClick` as a click, and prevents Space from scrolling the page. Repeated keydown events from holding a key do not fire again. Keyboard activation does nothing when click feedback is off.
- When `columns` is `NaN`, infinite, less than 1, or cannot be converted to a number, it falls back to 4. A fractional value is floored.

## API

### Grid Props

| Property | Description | Type | Default | Options |
|----------|-------------|------|---------|---------|
| columns | Number of columns. When it is `NaN`, infinite, less than 1, or cannot be converted to a number, it falls back to 4. A fractional value is floored | `number` | `4` | - |
| gap | Gap between items. A number is suffixed with `rpx`; a string is used as-is; an empty string sets no gap | `number \| string` | `0` | - |
| border | Whether to show border | `boolean` | `false` | true / false |
| border-color | Border color | `string` | `var(--see-border-color)` | CSS color value |
| is-square | Whether to display as square | `boolean` | `false` | true / false |
| is-clickable | Whether to enable click feedback | `boolean` | `false` | true / false |

### GridItem Props

| Property | Description | Type | Default | Options |
|----------|-------------|------|---------|---------|
| text | Text content | `string` | - | - |
| icon | Icon | `string` | - | - |
| icon-size | Icon size | `string` | `'48rpx'` | - |
| to | Navigation path | `string` | - | - |
| index | Custom index | `number` | `0` | - |

### GridItem Events

| Event | Description | Callback |
|-------|-------------|----------|
| onClick | Triggered on click | `index: number` |

### GridItem Slots

| Name | Description |
|------|-------------|
| default | Custom content |
| icon | Custom icon |
| text | Custom text |
