---
layout: doc
outline: deep
title: SafeArea
titleTemplate: SeeYouUI - SafeArea
description: SeeYouUI SeeSafeArea
iframeSrc: /pages/seeSafeArea/index
---

# SafeArea

Safe-area insets via env(safe-area-inset-*); optional offset.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Bottom

```html:line-numbers {}
<see-safe-area position="bottom"><view>Bottom</view></see-safe-area>
```

### Top & bottom

```html:line-numbers {}
<see-safe-area position="top-bottom" offset="8px"><view>Body</view></see-safe-area>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| position | Edges | top \| bottom \| left \| right \| top-bottom \| all | bottom |
| is-enabled | Enable | boolean | true |
| offset | Extra padding | string | - |
| custom-class | Class | string | - |
| aria-label | A11y | string | - |

### Events

| Event | Description |
|--------|------|
| on-click | Click |

### Slots

default
