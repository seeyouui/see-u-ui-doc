---
layout: doc
outline: deep
title: useTransition
titleTemplate: SeeYouUI - useTransition
description: SeeYouUI useTransition Hook
iframeSrc: /pages/index/index
---

# useTransition

> Animation state machine hook. Manages CSS enter/leave transitions with a 6-state lifecycle.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useTransition/index.ts)

## Usage

```ts
import { ref } from 'vue'
import { useTransition } from 'see-u-ui'

const show = ref(false)
const { isVisible, transitionClass, enter, leave } = useTransition({
  show,
  duration: 300,
  name: 'fade',
  onAfterEnter: () => console.log('entered'),
  onAfterLeave: () => console.log('left')
})
```

## State Flow

```
enter → entering → entered  (enter animation)
leave → leaving  → left     (leave animation)
```

## API

### `useTransition(options)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| options.show | `Ref<boolean>` | — | Show/hide control |
| options.duration | `number` | `300` | Animation duration (ms) |
| options.name | `string` | `'see'` | CSS class prefix |
| options.onBeforeEnter | `() => void` | - | Before enter callback |
| options.onAfterEnter | `() => void` | - | After enter callback |
| options.onBeforeLeave | `() => void` | - | Before leave callback |
| options.onAfterLeave | `() => void` | - | After leave callback |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| isVisible | `Ref<boolean>` | Whether visible. It becomes `false` only after the leave animation ends |
| isAnimating | `Ref<boolean>` | Animation in progress |
| state | `Ref<TransitionState>` | Current state. The initial value is `entered`, even when `show` starts as `false`. If `show` starts as `false`, mount does not run the leave animation, so `state` stays `entered` and `transitionClass` is `{name}-enter-to`. If `show` starts as `true`, the enter animation runs after mount |
| transitionClass | `ComputedRef<string>` | CSS class names |
| enter | `() => void` | Trigger enter |
| leave | `() => void` | Trigger leave |
| cleanup | `() => void` | Cleanup timers. It clears the enter, leave, and next-frame timers, and does not change `state`, `isVisible`, or `isAnimating`. If it is called during an animation, the state stays at the current stage, and `onAfterEnter` or `onAfterLeave` is not called |

### `TransitionState`

```ts
type TransitionState = 'enter' | 'entering' | 'entered' | 'leave' | 'leaving' | 'left'
```

`transitionClass` returns classes by state: `enter` and `entering` use `{name}-enter {name}-enter-active`, `entered` uses `{name}-enter-to`, `leave` and `leaving` use `{name}-leave {name}-leave-active`, and `left` uses `{name}-leave-to`. The enter start state uses `{name}-enter`, not `{name}-enter-from`.
