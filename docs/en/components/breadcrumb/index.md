---
layout: doc
outline: deep
title: Breadcrumb
titleTemplate: SeeYouUI - Breadcrumb
description: SeeYouUI SeeBreadcrumb
iframeSrc: /pages/seeBreadcrumb/index
---

# Breadcrumb

Path trail with in-app `to` / external `href`, custom separator, middle collapse and disabled items.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-breadcrumb :items="[{ text: 'Home', to: '/pages/index/index' }, { text: 'Category' }, { text: 'Detail' }]" />
```

### Custom separator

```html:line-numbers {}
<see-breadcrumb separator=">" :items="items" />
```

### Collapse

```html:line-numbers {}
<see-breadcrumb :max-count="4" :items="longItems" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| items | Items | BreadcrumbItem[] | [] |
| separator | Separator | string | / |
| max-count | Collapse middle when exceeded (0 off). A value below 3 does not collapse the middle items. When collapsed, the first item and the last `maxCount - 2` items are kept, and at least 1 trailing item is kept | number | 0 |
| size | Size | small / default / large | default |
| is-replace | Use redirectTo globally | boolean | false |
| aria-label | A11y label (zh-CN: 面包屑导航) | string | (zh-CN) |

### BreadcrumbItem

| Field | Description | Type |
|------|-------------|------|
| text | Label | string |
| to | In-app path | string |
| href | External URL | string |
| disabled | Disabled | boolean |
| replace | Use redirectTo for this item | boolean |

### Events

| Event | Description | Args |
|-------|-------------|------|
| on-click | Item click | ({ item, index }) |

### Slots

| Name | Description |
|------|-------------|
| separator | Custom separator |
| item | Custom item (`item` / `index` / `isLast`) |

## Accessibility

`role=navigation`; current page `aria-current=page`; clickable items `role=link`.

## Link platform notes

- If an item has `href` and no `to`: H5 opens it with `window.open(href, '_blank')`; other platforms copy it with `uni.setClipboardData`.
- If an item has `to`, navigation stays in-app: `uni.navigateTo` by default, or `uni.redirectTo` when `replace` is true. On failure it then tries `uni.switchTab`.
