---
layout: doc
outline: deep
title: Footer
titleTemplate: SeeYouUI - Footer
description: SeeYouUI SeeFooter page footer component
iframeSrc: /pages/seeFooter/index
---

# Footer

Page footer with links, copyright, and extra text. Supports fixed bottom and safe area.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic usage

```vue
<template>
  <see-footer copyright="© 2026 SeeYouUI" />
</template>
```

## Links and extra

```vue
<template>
  <see-footer
    copyright="© 2026 SeeYouUI"
    extra="ICP License"
    :links="[{ text: 'Docs', url: 'https://www.seeuui.cn' }, { text: 'About', url: '/pages/index/index' }]"
  />
</template>
```

## Fixed bottom

```vue
<template>
  <see-footer is-fixed copyright="© 2026 SeeYouUI" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| links | FooterLink[] | [] | Link list |
| copyright | string | '' | Copyright text |
| extra | string | '' | Extra text |
| separator | string | '\|' | Link separator |
| isFixed | boolean | false | Fix to bottom |
| isSafeArea | boolean | true | Adapt safe area |
| background | string | 'transparent' | Background |
| textColor | string | 'var(--see-tips-color)' | Text color |
| ariaLabel | string | '' | Aria label. Empty falls back to the fixed Chinese string `页脚` |

### FooterLink

| Field | Type | Description |
|-------|------|-------------|
| text | string | Link text |
| url | string | Target URL (http/https or an in-app path) |
| isDisabled | boolean | Whether the link is disabled. When true, clicking it does not emit onClickLink and does not navigate |

## Events

| Event | Description |
|-------|-------------|
| onClickLink | Link clicked (link, index) |

## Slots

| Name | Description |
|------|-------------|
| default | Custom copyright |
| links | Custom links |
| extra | Custom extra |
| top / bottom | Extra regions |

## Link platform notes

When a link is clicked and the item has a `url`:

- If it starts with `http://` or `https://`: App opens it with `plus.runtime.openURL`; H5 opens it with `window.open(url, '_blank')`; mini programs copy it with `uni.setClipboardData`. The source does not show an extra success toast.
- Any other `url` is passed to `uni.navigateTo`.
