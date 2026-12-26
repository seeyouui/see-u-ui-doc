---
layout: doc
outline: deep
title: ActionSheet
titleTemplate: SeeYouUI - ActionSheet
description: SeeYouUI component see-action-sheet
iframeSrc: /pages/seeActionSheet/index
---

# ActionSheet

A bottom-sheet menu that displays a list of actions for the user to choose from. Commonly used for share, edit, and delete operations.

## Basic Usage

In the [Git source](/en/install), `see-action-sheet` imports `see-popup` directly. WeChat Mini Programs need no extra registration on the page. If the sheet is missing with `see-u-ui@1.3.3`, check for `see-popup` under `usingComponents` in the compiled `see-action-sheet.json`. If the entry is missing, use the Git source.

```vue
<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
const actions = [
  { name: 'Option 1', value: 1 },
  { name: 'Option 2', value: 2, isDisabled: true },
  { name: 'Option 3', value: 3, color: '#ee0a24' },
]

const onSelect = (action: { name: string }, index: number) => {
  console.log('Selected', action.name, index)
}
</script>

<template>
  <see-button @click="show = true">Open ActionSheet</see-button>
  <see-action-sheet
    v-model:show="show"
    title="Title"
    :actions="actions"
    @on-select="onSelect"
  />
</template>
```

## Keyboard and action rules

- Action items and the cancel button are buttons. A disabled or loading item has `aria-disabled`, a loading item also has `aria-busy`, and disabled or loading items are not in the tab order.
- H5 only: Enter or Space on an enabled item or the cancel button selects or cancels, and prevents the default Space scroll. Repeated keydown events from holding a key do not activate again.
- When `actions` is `null` or not an array, no items are rendered, so a string is not rendered as one item per character.
- A `null` or non-object action is hidden, but later items keep their original indexes, so the `index` passed to `onSelect` still matches the position in the given array.
- Item clicks, cancel, and keyboard events after unmount have no effect.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show | Whether visible (`v-model:show`) | `boolean` | `false` |
| title | Title text | `string` | `''` |
| description | Description text | `string` | `''` |
| actions | Action item list. `null` or a non-array renders no items. A `null` or non-object action is hidden, and later items keep their original indexes | `ActionSheetAction[]` | `[]` |
| cancelText | Cancel button text (uses i18n default when empty) | `string` | `''` |
| isShowCancelBtn | Whether to show the cancel button | `boolean` | `true` |
| zIndex | z-index stacking level | `number` | `1001` |
| duration | Transition duration (ms) | `number` | `300` |
| isCloseOnClickOverlay | Whether clicking the overlay closes the sheet | `boolean` | `true` |
| isRound | Whether to apply rounded top corners | `boolean` | `true` |
| isSafeArea | Whether to adapt bottom safe area | `boolean` | `true` |
| beforeClose | Runs on overlay dismissal. Return `false` to keep the sheet open. Selecting an action or tapping Cancel bypasses this hook | `(() => boolean \| Promise<boolean>) \| null` | `null` |

### ActionSheetAction

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| name | Action label | `string` | `-` |
| description | Secondary description | `string` | `-` |
| icon | Leading icon name | `string` | `-` |
| color | Text color | `string` | `-` |
| isDisabled | Whether disabled | `boolean` | `false` |
| loading | Whether showing loading indicator | `boolean` | `false` |
| value | Custom payload value | `string \| number` | `-` |

### Events

| Event | Description | Callback Parameters |
|-------|-------------|---------------------|
| onSelect | Triggered when an action is selected | `(action: ActionSheetAction, index: number)` |
| onCancel | Triggered when cancel is clicked | `-` |
| onOpen | Triggered when opened | `-` |
| onClose | Triggered when closed | `-` |
| update:show | `v-model:show` update event | `(value: boolean)` |

### Slots

| Slot | Description | Scoped Props |
|------|-------------|--------------|
| default | Custom body content | `-` |
| header | Custom header area | `-` |
| action | Custom single action item | `{ action: ActionSheetAction, index: number }` |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| open | Open the action sheet (emits `update:show` as `true`) | `() => void` |
| close | Close the action sheet (emits `update:show` as `false`) | `() => void` |

### Platform Compatibility

| Prop | WeChat Mini Program | H5 | App |
|------|---------------------|-----|-----|
| show | Supported | Supported | Supported |
| title | Supported | Supported | Supported |
| actions | Supported | Supported | Supported |
| beforeClose | Supported | Supported | Supported |
| isSafeArea | Supported | Supported | Supported |

