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
| aria-label | A11y label | string | page anchors |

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

`role=navigation`; active item `aria-current=true`.
