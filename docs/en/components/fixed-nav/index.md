---
layout: doc
outline: deep
title: FixedNav
titleTemplate: SeeYouUI - FixedNav
description: SeeYouUI seeFixedNav FixedNav
iframeSrc: /pages/seeFixedNav/index
---

# FixedNav

Edge-docked floating navigation with expand/collapse, optional overlay, and slots.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-fixed-nav v-model:show="show" :list="list" @on-select="onSelect" />
```

### Left side

```html:line-numbers {}
<see-fixed-nav v-model:show="show" position="left" :list="list" />
```

### Without overlay

```html:line-numbers {}
<see-fixed-nav v-model:show="show" :list="list" :is-overlay="false" />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show | Expanded (v-model:show) | boolean | false |
| list | Nav items | FixedNavItem[] | [] |
| position | Dock side | left / right | right |
| offset-top | Top offset. A number is suffixed with `px`; a string is used as-is. When it is `auto` or unset, offset-bottom is used instead | number / string | auto |
| offset-bottom | Bottom offset. A number is suffixed with `px`; a string is used as-is. Used only when offset-top is `auto` or unset | number / string | 40% |
| active-text | Expanded button text (EN gloss: Collapse nav) | string | `(zh-CN)` |
| inactive-text | Collapsed button text (EN gloss: Quick nav) | string | `(zh-CN)` |
| is-overlay | Show overlay when open | boolean | true |
| is-close-on-click-overlay | Close on overlay tap | boolean | true |
| is-close-on-select | Close after select | boolean | true |
| bg-color | Bar background | string | var(--see-bg-color-secondary) |
| active-color | Button accent | string | var(--see-primary) |
| color | Text color | string | var(--see-main-color) |
| z-index | z-index | number | 1100 |
| aria-label | Accessibility label (EN gloss: Floating nav) | string | `(zh-CN)` |

### FixedNavItem

| Field | Description | Type |
|------|-------------|------|
| id | Unique id | string / number |
| text | Label | string |
| icon | Image URL / emoji / char | string |
| is-disabled | Disabled | boolean |

### Events

| Event | Description | Payload |
|-------|-------------|---------|
| update:show | Sync expanded state | boolean |
| on-change | Expand/collapse change | show |
| on-select | Item selected | { item, index } |
| on-click-overlay | Overlay tapped | - |

### Slots

| Name | Description |
|------|-------------|
| btn | Custom toggle button (`show`) |
| list | Custom list |
| item | Custom item (`item` / `index`) |

## Accessibility

Root uses `role=navigation` with `aria-expanded`; button and items expose disabled state.
