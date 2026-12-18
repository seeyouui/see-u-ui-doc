---
layout: doc
outline: deep
title: InputTag
titleTemplate: SeeYouUI - InputTag
description: SeeYouUI seeInputTag multi-tag input component
iframeSrc: /pages/seeInputTag/index
---

# InputTag

Multi-tag input field supporting Enter, delimiter (e.g. comma), and blur tag creation, Backspace removal, deduplication, max count, custom validation, and quick-pick suggestions.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

Bind a `string[]` with `v-model`. Press Enter, type the delimiter, or blur to commit tags. Enable `is-clearable` for one-tap clearing.

```vue
<template>
  <see-input-tag v-model="tags" is-clearable />
</template>

<script setup>
import { ref } from 'vue'
const tags = ref(['Vue', 'uni-app'])
</script>
```

## Max Limit & Suggestions

Use `max` to cap tag count and `suggestions` to display quick-pick chips (already-selected tags are hidden automatically).

```vue
<template>
  <see-input-tag
    v-model="tags"
    :max="4"
    :suggestions="['Vue3', 'TypeScript', 'uni-app', 'SCSS', 'Vite']"
  />
</template>
```

## Tag Styles & Sizes

Customize tag color preset with `tag-type` and field height with `size`.

```vue
<template>
  <see-input-tag v-model="tags" tag-type="success" size="small" />
  <see-input-tag v-model="tags" tag-type="warning" size="large" />
</template>
```

## Disabled & Readonly

```vue
<template>
  <see-input-tag :model-value="['Readonly']" is-readonly />
  <see-input-tag :model-value="['Disabled']" is-disabled />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string[]` | `[]` | Tag array (v-model) |
| placeholder | `string` | `''` | Placeholder text (falls back to i18n) |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Input size |
| tagType | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` | Tag color preset |
| max | `number` | `0` | Maximum number of tags (`<=0` unlimited) |
| maxLength | `number` | `0` | Max characters per tag (`<=0` unlimited) |
| delimiter | `string` | `','` | Delimiter character that splits input into tags |
| isSaveOnBlur | `boolean` | `true` | Commit pending input on blur |
| isAllowDuplicate | `boolean` | `false` | Allow duplicate tags |
| isTrim | `boolean` | `true` | Trim whitespace around new tags |
| isClearable | `boolean` | `false` | Show clear-all button |
| isDisabled | `boolean` | `false` | Disable interaction |
| isReadonly | `boolean` | `false` | Readonly display mode |
| suggestions | `string[]` | `[]` | Quick-pick suggested tags |
| validate | `(value: string) => boolean` | `-` | Custom validator; return `false` to reject |
| ariaLabel | `string` | `''` | Accessible container label |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: string[])` | v-model update |
| onChange | `(value: string[])` | Emitted when tag list changes |
| onAdd | `(tag: string, value: string[])` | Emitted when a tag is added |
| onRemove | `(tag: string, index: number, value: string[])` | Emitted when a tag is removed |
| onClear | `-` | Emitted when all tags are cleared |
| onExceed | `(tag: string, max: number)` | Emitted when adding exceeds `max` |
| onDuplicate | `(tag: string)` | Emitted when a duplicate tag is rejected |
| onFocus | `-` | Input focused |
| onBlur | `-` | Input blurred |

## Slots

| Slot | Scope | Description |
|------|-------|-------------|
| tag | `{ tag: string, index: number, remove: () => void }` | Custom tag chip renderer |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| focus | `() => void` | Focus the input |
| blur | `() => void` | Blur the input |
| clear | `() => void` | Clear all tags |
| addTag | `(raw: string) => boolean` | Programmatically add a tag |

---

### Cross-Platform Notes

- The keyboard confirm event (`confirm`) commits the current input as a tag on every platform, and blur also commits it.
- On H5, Enter commits the current input, and Backspace removes the last tag when the input is empty. Both key handlers are inside `#ifdef H5`, so App and mini programs do not handle them.
