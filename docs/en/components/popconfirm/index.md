---
layout: doc
outline: deep
title: Popconfirm
titleTemplate: SeeYouUI - Popconfirm
description: SeeYouUI SeePopconfirm bubble confirm component
iframeSrc: /pages/seePopconfirm/index
---

# Popconfirm

> Lightweight confirmation bubble attached to a trigger, with cancel/confirm actions. Built on Popover.

## Platform Support

| App (vue) | App (nvue) | H5 | Mini Program |
| :-------: | :--------: | :-: | :----------: |
|     √     |      √     |  √  |       √      |

## Basic Usage

The published `see-u-ui@1.3.3` package does not include Popconfirm. Use the [Git source](/en/install). In WeChat Mini Programs, `see-popconfirm` imports `see-popover` directly. If the bubble is missing, check for `see-popover` under `usingComponents` in the compiled `see-popconfirm.json`.

Place the trigger in the default slot and bind `v-model:show` to a boolean. Set the message with `content` and listen for `@on-confirm` or `@on-cancel`.

```vue
<script setup>
import { ref } from 'vue'

const show = ref(false)
const onDelete = () => console.log('Deletion confirmed')
</script>

<template>
  <see-popconfirm v-model:show="show" content="Delete this item?" @on-confirm="onDelete">
    <see-button title="Delete" type="error" />
  </see-popconfirm>
</template>
```

## Danger Confirm

- `confirm-type`: `primary` / `danger` / `warning`.
- Customize `title`, `confirm-text`, and `cancel-text`.

```html:line-numbers {}
<see-popconfirm
  v-model:show="show"
  title="Dangerous"
  content="This cannot be undone"
  confirm-type="danger"
  confirm-text="Delete"
  @on-confirm="onDelete"
>
  <see-button title="Delete" type="error" size="small" />
</see-popconfirm>
```

## Placement

- `position` matches Popover; default `top`.

```html:line-numbers {}
<see-popconfirm v-model:show="show" position="bottom" content="Confirm?" @on-confirm="onOk">
  <see-button title="Bottom" type="primary" size="small" />
</see-popconfirm>
```

## Custom Content

Use the `#content` slot for a custom message. Set `:is-show-icon="false"` to hide the warning icon.

```html:line-numbers {}
<see-popconfirm v-model:show="show" :is-show-icon="false" confirm-type="warning" @on-confirm="onOk">
  <see-button title="Submit" type="warning" size="small" />
  <template #content>
    <text>Custom confirmation copy</text>
  </template>
</see-popconfirm>
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| show | Visibility (`v-model:show`) | `boolean` | `false` |
| title | Title | `string` | `''` |
| content | Confirmation message | `string` | `''` |
| position | Placement | `PopoverPosition` | `'top'` |
| confirmText | Confirm button text | `string` | `''` (i18n) |
| cancelText | Cancel button text | `string` | `''` (i18n) |
| isShowCancelBtn | Show cancel button | `boolean` | `true` |
| confirmType | Confirm button type | `'primary' \| 'danger' \| 'warning'` | `'primary'` |
| isConfirmLoading | Confirm loading | `boolean` | `false` |
| isConfirmDisabled | Confirm disabled | `boolean` | `false` |
| isShowIcon | Show warning icon | `boolean` | `true` |
| isDisabled | Disabled | `boolean` | `false` |
| isShowArrow | Show arrow | `boolean` | `true` |
| offset | Offset (rpx) | `number` | `12` |
| zIndex | z-index | `number` | `2000` |
| width | Width | `string` | `'auto'` |
| maxWidth | Max width | `string` | `'560rpx'` |
| beforeClose | Runs on Confirm or Cancel. Return `false` to keep the bubble open. Outside clicks bypass this hook | `((action: 'confirm' \| 'cancel') => boolean \| Promise<boolean>) \| null` | `null` |

### Events

| Event | Description | Payload |
| --- | --- | --- |
| onConfirm | Confirm clicked | — |
| onCancel | Cancel clicked | — |
| onOpen | Opened | — |
| onClose | Closed | — |
| update:show | v-model update | `(value: boolean)` |

### Slots

| Name | Description |
| --- | --- |
| default | Trigger |
| content | Custom message area |

### Methods

Via ref:

| Method | Description |
| --- | --- |
| open | Open the bubble |
| close | Close the bubble |
