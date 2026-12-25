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

- Use `show` to control whether the modal is visible. It supports `v-model` two-way binding.

```vue
<script setup>
import { ref } from 'vue'
const show = ref(false)
</script>

<template>
  <see-modal
    v-model:show="show"
    title="Confirm"
    content="Are you sure you want to proceed?"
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

- Use `beforeClose` to run async validation before confirm/cancel closes the modal. Return `false` to prevent closing.
- The hook receives `'confirm'` or `'cancel'` indicating which action triggered it.

```html
<see-modal v-model:show="show" title="Submit" content="Confirm submission?" :beforeClose="onBeforeClose" />

<script setup>
const onBeforeClose = (action) => {
  if (action === 'confirm') {
    // Return false to keep the modal open
    return submitForm().then(() => true).catch(() => false)
  }
  return true
}
</script>
```

## Imperative Usage

- Call `modal.confirm()` or `modal.alert()`. On H5, the real component instance is mounted automatically.

```ts
import { modal } from 'see-u-ui'

// Confirmation dialog (confirm and cancel buttons)
const result = await modal.confirm({
  title: 'Confirm',
  content: 'Are you sure you want to delete?',
  confirmType: 'danger'
})
if (result.confirm) {
  // User clicked confirm
}

// Alert dialog (confirm button only)
await modal.alert({
  title: 'Notice',
  content: 'Operation successful.'
})
```

::: tip Note
On H5, the imperative API mounts the real SeeModal component with `createApp`, so all props are supported, including `confirmType` and `beforeClose`. On Mini Program / App it falls back to `uni.showModal`, and some custom props are unavailable.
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
| beforeClose | Hook called before closing; return `false` to prevent | `((action: 'confirm' \| 'cancel') => boolean \| Promise<boolean>) \| null` | `null` |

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
