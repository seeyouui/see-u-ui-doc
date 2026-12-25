---
layout: doc
outline: deep
title: SortButton
titleTemplate: SeeYouUI - SortButton
description: SeeYouUI SeeSortButton
iframeSrc: /pages/seeSortButton/index
---

# SortButton

Toolbar / list sort button cycling through ascending, descending, and unsorted.

## Platform support

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-sort-button v-model="order" title="Price" @on-change="onChange" />
```

### No reset

```html:line-numbers {}
<see-sort-button v-model="order" title="Sales" :is-allow-reset="false" />
```

## Keyboard and invalid values

- The button can receive focus with Tab. When disabled, `tabindex` is `-1` and it is removed from the tab order.
- H5 only: pressing Enter or Space cycles the order the same way a click does, and prevents Space from scrolling the page. Repeated keydown events from holding a key do not fire again. When disabled, keyboard actions do not change the order.
- A `modelValue` other than `''`, `asc`, or `desc` is treated as unsorted: the active color is not shown, and `aria-sort` is `none`. The next click or keyboard activation moves to ascending.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| modelValue | Current order (v-model) | empty / asc / desc | empty |
| title | Label | string | empty |
| is-allow-reset | Allow unsorted | boolean | true |
| is-disabled | Disabled | boolean | false |
| active-color | Active color | string | primary |
| color | Default color | string | main-color |
| aria-label | a11y label | string | empty |

### Events

| Event | Description | Params |
|-------|-------------|--------|
| update:modelValue | Order change | (value) |
| on-change | Order change | (value) |
| on-click | Click | - |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom button label; falls back to title when omitted |

## Accessibility

role=button; aria-sort is none / ascending / descending.
