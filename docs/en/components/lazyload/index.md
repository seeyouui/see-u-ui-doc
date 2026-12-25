---
layout: doc
outline: deep
title: Lazyload
titleTemplate: SeeYouUI - Lazyload
description: SeeYouUI seeLazyload Lazyload
iframeSrc: /pages/seeLazyload/index
---

# Lazyload

Viewport lazy-render wrapper: mount the default slot only after the host enters the viewport. Supports preload offset, placeholder height, unload-on-leave, and forced show. Unlike Image `lazyLoad`, this wraps arbitrary content.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-lazyload height="120">
  <template #placeholder>
    <view>Placeholder…</view>
  </template>
  <see-image src="https://example.com/a.jpg" />
</see-lazyload>
```

### Preload offset

```html:line-numbers {}
<see-lazyload :offset="100">
  <view>Heavy block</view>
</see-lazyload>
```

### Unload when hidden

```html:line-numbers {}
<see-lazyload :unload="true" height="160">
  <view>Unloadable block</view>
</see-lazyload>
```

### Disabled

```html:line-numbers {}
<see-lazyload :disabled="true">
  <view>Render now</view>
</see-lazyload>
```

If the intersection observer cannot be created (unsupported platform or creation failure), the content is rendered immediately and `on-load` is emitted, instead of staying on the placeholder.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| disabled | Disable lazyload and render immediately | boolean | false |
| offset | Preload margin in px. A string is parsed with parseFloat; a value that is not a finite number is treated as 0 | number / string | 0 |
| height | Placeholder height. A number is suffixed with `px`; a string is used as-is. The height is not applied after the content is shown | number / string | empty |
| unload | Unmount content after leaving viewport | boolean | false |
| custom-class | Root class | string | empty |
| aria-label | Accessibility label | string | empty |

### Events

| Event | Description | Payload |
|-------|-------------|---------|
| on-load | Entered viewport and rendered | — |
| on-unload | Left viewport in unload mode | — |

### Slots

| Name | Description |
|------|-------------|
| default | Content after visible |
| placeholder | Content before load |

### Methods

| Method | Description |
|--------|-------------|
| check | Re-check visibility |
| show | Force render |

## Accessibility

Root uses `role=presentation`; `aria-busy=true` while waiting.
