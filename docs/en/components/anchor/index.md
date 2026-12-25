---
layout: doc
outline: deep
title: Anchor
titleTemplate: SeeYouUI - Anchor
description: SeeYouUI SeeAnchor
iframeSrc: /pages/seeAnchor/index
---

# Anchor

Section anchors with click-to-scroll, active highlight, vertical/horizontal layout, and controlled `modelValue` / `scrollTop`.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-anchor :items="[{ href: '#intro', title: 'Intro' }, { href: '#api', title: 'API' }]" />
```

### Horizontal

```html:line-numbers {}
<see-anchor direction="horizontal" :is-show-ink="false" :items="items" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| items | Items | AnchorItem[] | [] |
| offset-top | Scroll offset (px) | number | 0 |
| model-value / v-model | Controlled active href | string | empty |
| scroll-top | External scroll (MP) | number | — |
| direction | Layout | vertical / horizontal | vertical |
| is-show-ink | Vertical ink bar | boolean | true |
| aria-label | A11y label (zh-CN: 页面锚点导航) | string | (zh-CN) |

### AnchorItem

| Field | Description | Type |
|-------|-------------|------|
| href | Target id (may include #) | string |
| title | Title | string |
| children | Child anchors | AnchorItem[] |

### Events

| Event | Description | Args |
|-------|-------------|------|
| on-click | Click | ({ href, title }) |
| on-change | Active change | href |
| update:modelValue | v-model | href |

### Methods

| Method | Description |
|--------|-------------|
| scrollTo | Scroll to href |

## Accessibility

`role=navigation`; active item `aria-current=true`. Each anchor item has `role="link"` and `tabindex="0"`, so it can receive focus. On H5 only, Enter or Space while an item is focused activates it, the same as a click.

## Scroll and platform notes

- After an anchor is clicked: H5 uses `window.scrollTo` to smooth-scroll to the matching element, minus `offsetTop`. Other platforms call `uni.pageScrollTo` with selector `'#' + id` and `duration` 300; if that fails, the page scrolls to `scrollTop: 0`.
- While scrolling, H5 updates the active item from each anchor element's position. On mini programs and App, a page scroll or a change to the passed `scrollTop` measures the anchor targets with a page-scope selector query and updates the active item, so the parent does not have to pass `scrollTop`. Only a finite numeric `scrollTop` triggers that measurement; if a finite numeric `scrollTop` is already set on mount, it is measured once.
- On mini programs and App, stale query results and measurement callbacks that arrive after unmount are ignored. Unmount cancels a pending scroll measurement frame on every platform.
