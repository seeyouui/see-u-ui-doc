---
layout: doc
outline: deep
title: Notify
titleTemplate: SeeYouUI - Notify
description: SeeYouUI SeeNotify top notification
iframeSrc: /pages/seeNotify/index
---

# Notify

Top-of-page notification for important messages. Supports types, custom colors, closable mode, and imperative API.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## Basic Usage

- Control with `v-model:show`.
- Set text with `message`.

```vue
<template>
  <see-notify v-model:show="show" message="This is a notification" />
  <button @click="show = true">Show Notify</button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const show = ref(false)
</script>
```

## Types

- `type` defaults to `info`.

```vue
<template>
  <see-notify v-model:show="showSuccess" message="Updated" type="success" />
  <see-notify v-model:show="showError" message="Network error" type="error" />
  <see-notify v-model:show="showWarning" message="Warning" type="warning" />
  <see-notify v-model:show="showInfo" message="New message" type="info" />
</template>
```

## Custom Style

- `color` / `background` for custom colors.

```vue
<see-notify
  v-model:show="show"
  message="Custom styled notify"
  color="#FFFFFF"
  background="#7232dd"
/>
```

## Custom Icon

- Set a custom icon with `icon`.

```vue
<see-notify v-model:show="show" message="Custom icon" icon="bell" />
```

## Duration

- Set the display duration in milliseconds with `duration`.

```vue
<see-notify v-model:show="show" message="Show 5s" :duration="5000" />
```

## Closable

- Set `isClosable` to allow manual close.

```vue
<see-notify v-model:show="show" message="Closable notify" :is-closable="true" />
```

## Safe Area

- `isSafeArea` defaults to `true`.

```vue
<see-notify v-model:show="show" message="No safe area" :is-safe-area="false" />
```

## Imperative API

Notify can be called imperatively, without declaring the component in the template.

```ts
import { notify } from 'see-u-ui'

// Success
notify.success('Updated')

// Error
notify.error('Network error')

// Warning
notify.warning('Warning')

// Info
notify.info('New message')

// Custom options
notify.show({
  message: 'Custom notification',
  type: 'info',
  duration: 3000
})

// Hide the current notification
notify.hide()
```

| Method | Description |
| --- | --- |
| `notify.show(options)` | Show a notification. `options` can be a message string, or an object with `message`, `type`, `duration`, `icon`, `color`, `background`, `isClosable`, `onClick`, and `onClose` |
| `notify.success(message, duration?)` / `notify.error` / `notify.warning` / `notify.info` | Show a notification of that type. The second argument is an optional duration |
| `notify.hide()` | Hide the current notification |

## API

### Props

| Prop | Description | Type | Default | Options |
| --- | --- | --- | --- | --- |
| show | Visible (v-model) | `boolean` | `false` | `true` / `false` |
| message | Message text | `string` | `''` | any string |
| type | Notify type | `'success' \| 'error' \| 'warning' \| 'info'` | `'info'` | - |
| duration | Duration (ms). The notification closes automatically only when this is greater than 0. A value of 0 or less does not close automatically. This applies to both the component and imperative calls such as `notify.show` | `number` | `3000` | any number |
| icon | Custom icon | `string` | `''` | icon name |
| color | Text color | `string` | `''` | any CSS color |
| background | Background color | `string` | `''` | any CSS color |
| isClosable | Manual close | `boolean` | `false` | `true` / `false` |
| zIndex | z-index | `number` | `2000` | any number |
| isSafeArea | Adapt safe area | `boolean` | `true` | `true` / `false` |

### Events

| Event | Description |
| --- | --- |
| onClick | Notify clicked |
| onClose | Closed |
| update:show | v-model sync |

### Expose

| Method | Description | Type |
| --- | --- | --- |
| show | Programmatically show the notification | `() => void` |
| hide | Programmatically hide the notification | `() => void` |

### Slots

| Name | Description |
| --- | --- |
| icon | Custom icon. Rendered only when an icon exists: `icon` is set, an imperative call passes an icon, or the current type has a default icon |
