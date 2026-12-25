---
layout: doc
outline: deep
title: usePopup
titleTemplate: SeeYouUI - usePopup
description: SeeYouUI usePopup Hook
iframeSrc: /pages/index/index
---

# usePopup

> Popup lifecycle management hook. Manages open/close state with animation timing and async `beforeClose` guard.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/usePopup/index.ts)

## Usage

```ts
import { ref } from 'vue'
import { usePopup } from 'see-u-ui'

const show = ref(false)
const { isVisible, open, close, toggle } = usePopup({
  show,
  duration: 300,
  onOpened: () => console.log('opened'),
  onClosed: () => console.log('closed'),
  onUpdateShow: (val) => { show.value = val }
})

await open()
await close()
```

## API

### `usePopup(options)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| options.show | `Ref<boolean>` | — | External show control. Changing it to `false` still runs `beforeClose`. If the guard returns `false` or throws, closing is blocked, `show` stays `false`, and `isVisible` stays `true` |
| options.beforeClose | `Ref<(() => boolean \| Promise<boolean>) \| null>` | - | Close guard. Returning `false` prevents closing. If it throws, closing is also prevented |
| options.duration | `number` | `300` | Duration (ms) |
| options.onOpen | `() => void` | - | Open callback |
| options.onOpened | `() => void` | - | After open animation |
| options.onClose | `() => void` | - | Close callback |
| options.onClosed | `() => void` | - | After close animation |
| options.onUpdateShow | `(value: boolean) => void` | - | v-model sync |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| isVisible | `Ref<boolean>` | Internal visibility. It becomes `true` immediately when opening, and stays `true` until the close animation ends after `duration` |
| isAnimating | `Ref<boolean>` | Animating state |
| open | `() => Promise<void>` | Open the popup. It returns immediately when `isVisible` is already `true`. During the close animation `isVisible` is still `true`, so calling `open()`, or setting `show` back to `true`, does not reopen it, and it is not opened later when the close animation ends |
| close | `() => Promise<void>` | Close the popup, subject to the beforeClose guard |
| toggle | `() => Promise<void>` | Toggle state. Calls `open()` when `isVisible` is `false`, and `close()` when it is `true`. During the close animation `isVisible` is still `true`, so calling `toggle()` then runs `close()` again: `beforeClose` runs again, the close animation restarts, and `onClose` is emitted again |
| cleanup | `() => void` | Cleanup timers. It only clears a pending open or close timer and does not change `isVisible` or `isAnimating`. If it is called during the close animation, `isVisible` stays `true` and `onClosed` is not called |
