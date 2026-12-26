---
layout: doc
outline: deep
title: Toast
titleTemplate: SeeYouUI - Toast
description: SeeYouUI SeeToast lightweight feedback
iframeSrc: /pages/seeToast/index
---

# Toast

Lightweight feedback message for short operation results. Supports multiple types and imperative API.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## Basic Usage

- Control with `v-model:show`.
- Set text with `message`.

```vue
<template>
  <see-toast v-model:show="show" message="This is a toast" />
  <button @click="show = true">Show Toast</button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const show = ref(false)
</script>
```

## Types

- `type` defaults to `default`.

```vue
<template>
  <see-toast v-model:show="showDefault" message="Default" type="default" />
  <see-toast v-model:show="showSuccess" message="Success" type="success" />
  <see-toast v-model:show="showError" message="Error" type="error" />
  <see-toast v-model:show="showWarning" message="Warning" type="warning" />
  <see-toast v-model:show="showInfo" message="Info" type="info" />
  <see-toast v-model:show="showLoading" message="Loading..." type="loading" />
</template>
```

## Position

- `position`: `center` / `top` / `bottom`.

```vue
<template>
  <see-toast v-model:show="show1" message="Center" position="center" />
  <see-toast v-model:show="show2" message="Top" position="top" />
  <see-toast v-model:show="show3" message="Bottom" position="bottom" />
</template>
```

## Custom Icon

- Set a custom icon with `icon`.

```vue
<see-toast v-model:show="show" message="Custom icon" icon="star" />
```

## Duration

- `duration` in ms; `0` means no auto close.

```vue
<see-toast v-model:show="show" message="Show 3s" :duration="3000" />
```

## Overlay

- `isOverlay` shows a mask; `isCloseOnClickOverlay` closes on mask tap.

```vue
<see-toast
  v-model:show="show"
  message="Toast with overlay"
  :is-overlay="true"
  :is-close-on-click-overlay="true"
/>
```

## Imperative API

Mount one `<see-toast />` on each page that calls `toast.success()` or other imperative methods. Call them after the component mounts. Import `toast` from the same installation as the component.

```vue
<template>
  <see-toast />
  <see-button title="Show success" @click="showSuccess" />
  <see-button title="Show at top" @click="showTop" />
</template>

<script setup>
import { toast } from '@/uni_modules/see-u-ui'

const showSuccess = () => toast.success('Saved')
const showTop = () => toast.show({
  message: 'New message',
  type: 'info',
  position: 'top',
  duration: 3000
})
</script>
```

In the Git source, `toast.show({ position: 'top' })` overrides the component’s position for one message. Omit `position` to use the component’s setting. In the JavaScript starter with `see-u-ui@1.3.3`, use `import { toast } from 'see-u-ui/src/components/see-toast/index.ts'` and set the position on `<see-toast position="top" />`. That version ignores the method’s `position` option.

Use `toast.error()`, `toast.warning()` or `toast.info()` for other messages. `toast.loading()` stays open until dismissed. Use `finally` to close it even if the task fails.

```ts
async function withLoading(task: () => Promise<void>) {
  toast.loading('Loading...')
  try {
    await task()
  } finally {
    toast.hide()
  }
}
```

In the Git source, the most recently mounted `<see-toast>` handles imperative calls. When the active component changes or unmounts, the old message and its pending callback are discarded. For normal dismissal, `toast.show` calls its `onClose` option once. The component emits `@on-close` after the exit animation.

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| show | Visibility (`v-model:show`) | `boolean` | `false` |
| message | Message text | `string` | `''` |
| type | Toast type | `'success' \| 'error' \| 'warning' \| 'info' \| 'loading' \| 'default'` | `'default'` |
| icon | Custom icon | `string` | `''` |
| duration | Duration (ms). The toast closes automatically only when this is greater than 0. A value of 0 or less does not close automatically. This applies to both the component and imperative `toast` calls | `number` | `2000` |
| position | Position | `'center' \| 'top' \| 'bottom'` | `'center'` |
| isOverlay | Show overlay | `boolean` | `false` |
| zIndex | z-index | `number` | `2000` |
| isCloseOnClickOverlay | Close on overlay click | `boolean` | `false` |

### Events

| Event | Description |
| --- | --- |
| onClose | Closed |
| update:show | v-model sync |

### Expose

| Method | Description | Type |
| --- | --- | --- |
| show | Programmatically show the toast | `() => void` |
| hide | Programmatically hide the toast | `() => void` |

### Slots

| Name | Description |
| --- | --- |
| default | Custom content, rendered below the message text |
| icon | Custom icon. Rendered only when an icon exists: `icon` is set, an imperative call passes an icon, or the current type has a default icon (such as loading) |
