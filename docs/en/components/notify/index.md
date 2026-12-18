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

```vue
<see-notify v-model:show="show" message="Custom icon" icon="bell" />
```

## Duration

```vue
<see-notify v-model:show="show" message="Show 5s" :duration="5000" />
```

## Closable

```vue
<see-notify v-model:show="show" message="Closable notify" :is-closable="true" />
```

## Safe Area

- `isSafeArea` defaults to `true`.

```vue
<see-notify v-model:show="show" message="No safe area" :is-safe-area="false" />
```

## Imperative API

```ts
import { notify } from 'see-u-ui'

notify.success('Updated')
notify.error('Network error')
notify.warning('Warning')
notify.info('New message')
```

## API

### Props

| Prop | Description | Type | Default | Options |
| --- | --- | --- | --- | --- |
| show | Visible (v-model) | `boolean` | `false` | `true` / `false` |
| message | Message text | `string` | `''` | any string |
| type | Notify type | `'success' \| 'error' \| 'warning' \| 'info'` | `'info'` | - |
| duration | Duration (ms) | `number` | `3000` | any number |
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
