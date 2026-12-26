---
layout: doc
outline: deep
title: Modal
titleTemplate: SeeYouUI - Modal
description: SeeYouUI component see-modal
iframeSrc: /pages/seeModal/index
---

# Modal

A modal dialog that displays content in a layer above the page. Supports confirmation/cancel actions and imperative invocation.

## Platform Differences

| App (vue) | App (nvue) | H5 | Mini Program |
| --------- | ---------- | -- | ------------ |
| √ | √ | √ | √ |

## Basic Usage

The [Git source](/en/install) imports `see-popup` directly inside `see-modal`. WeChat Mini Programs need no extra registration on the page. If the modal is missing with `see-u-ui@1.3.3`, check for `see-popup` under `usingComponents` in the compiled `see-modal.json`. If the entry is missing, use the Git source.

Control visibility with `v-model:show`. For a single confirmation button, set `:is-show-cancel-btn="false"`.

```vue
<script setup>
import { ref } from 'vue'

const show = ref(false)
const onConfirm = () => console.log('Confirmed')
const onCancel = () => console.log('Cancelled')
</script>

<template>
  <see-button title="Delete" @click="show = true" />
  <see-modal
    v-model:show="show"
    title="Confirm"
    content="Are you sure you want to delete this item?"
    @on-confirm="onConfirm"
    @on-cancel="onCancel"
  />
</template>
```

## Button Type

- Set the confirm button style with `confirmType`: `primary` (default), `danger`, or `warning`.

```html
<see-modal v-model:show="show" title="Warning" content="This action cannot be undone" confirmType="danger" />
```

## Before Close Hook

`beforeClose` receives `'confirm'` or `'cancel'` when a button is tapped. Return `false` or resolve a promise to `false` to keep the dialog open. In this example, Cancel is always available and Confirm requires a non-empty name.

```vue
<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
const name = ref('')
const onBeforeClose = (action: 'confirm' | 'cancel') =>
  action === 'cancel' || name.value.trim().length > 0
</script>

<template>
  <see-button title="Edit name" @click="show = true" />
  <see-modal v-model:show="show" title="Name" :before-close="onBeforeClose">
    <input v-model="name" placeholder="Enter a name" />
  </see-modal>
</template>
```

## Imperative Usage

`modal.confirm()` shows both buttons. `modal.alert()` shows only the confirmation button. Both return a promise that resolves to `{ confirm, cancel }`. Check `result.confirm` before continuing. On H5, dismissing the dialog with Escape or by tapping the overlay when enabled also sets `cancel` to `true`.

This example uses the Git source. On H5 with `see-u-ui@1.3.3`, the promise can remain pending after a click. Use the component above and listen for `@on-confirm` and `@on-cancel`.

```ts
import { modal } from '@/uni_modules/see-u-ui'

const result = await modal.confirm({
  title: 'Confirm',
  content: 'Submit this order?',
  confirmType: 'primary'
})
if (result.confirm) {
  await modal.alert('Submission confirmed')
}
```

::: tip Platform differences
On H5, the helper mounts `SeeModal` and accepts `ModalOptions`, including `confirmType`, `beforeClose` and `isCloseOnClickOverlay`. Use the component for slots or custom width. On Mini Programs and App, the helper calls `uni.showModal` with the title, content, button labels and cancel button visibility.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show | Whether visible (`v-model:show`) | `boolean` | `false` |
| title | Modal title | `string` | `''` |
| content | Modal body text | `string` | `''` |
| isShowHeader | Whether to show the header | `boolean` | `true` |
| isShowFooter | Whether to show the footer buttons | `boolean` | `true` |
| confirmText | Confirm button text (uses i18n default when empty) | `string` | `''` |
| cancelText | Cancel button text (uses i18n default when empty) | `string` | `''` |
| isShowCancelBtn | Whether to show the cancel button | `boolean` | `true` |
| confirmType | Confirm button style type | `'primary' \| 'danger' \| 'warning'` | `'primary'` |
| isConfirmLoading | Confirm button loading state | `boolean` | `false` |
| isConfirmDisabled | Confirm button disabled state | `boolean` | `false` |
| width | Modal width | `string` | `'600rpx'` |
| zIndex | z-index stacking level | `number` | `1001` |
| duration | Transition duration (ms) | `number` | `300` |
| isCloseOnClickOverlay | Whether clicking the overlay closes the modal | `boolean` | `false` |
| isLockScroll | Whether to lock background scrolling while open | `boolean` | `true` |
| beforeClose | Runs when Confirm or Cancel is tapped. Return `false` to keep the dialog open | `((action: 'confirm' \| 'cancel') => boolean \| Promise<boolean>) \| null` | `null` |

### Events

| Event | Description | Callback Parameters |
|-------|-------------|---------------------|
| onConfirm | Triggered when confirm button is clicked | `-` |
| onCancel | Triggered when the cancel button is clicked | `-` |
| onOpen | Triggered when opened | `-` |
| onOpened | Triggered when the open animation ends | `-` |
| onClose | Triggered when closed | `-` |
| onClosed | Triggered when the close animation ends | `-` |
| update:show | `v-model:show` update event | `(value: boolean)` |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom modal body content |
| header | Custom header content |
| footer | Custom footer action bar |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| open | Open the modal (emits `update:show` as `true`) | `() => void` |
| close | Close the modal (emits `update:show` as `false`) | `() => void` |
