---
layout: doc
outline: deep
title: AutoComplete
titleTemplate: SeeYouUI - AutoComplete
description: SeeYouUI seeAutoComplete autocomplete input component
iframeSrc: /pages/seeAutoComplete/index
---

# AutoComplete

Autocomplete input supporting local option filtering, async debounced suggestions, match-segment highlight, H5 keyboard navigation, and custom option slots.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage (Local Filtering)

`see-u-ui@1.3.3` does not include AutoComplete. Follow the [installation guide](/en/install) to use the Git source.

Local filtering checks `label` and `value` case-insensitively. With `:max-suggestions="2"`, the search stops at the second match in the original list. Type `v` below to see `Vue 3` and `Vite`.

```vue
<template>
  <see-auto-complete v-model="keyword" :options="options" :max-suggestions="2" is-clearable />
</template>

<script setup>
import { ref } from 'vue'
const keyword = ref('')
const options = ['Vue 3', 'TypeScript', 'uni-app', 'Vite']
</script>
```

## Async Debounced Suggestions

Provide `fetchSuggestions` for remote lookup and tune request frequency with `debounce`. The panel shows the returned suggestions in order, up to `maxSuggestions`. Set any network response limit in your fetcher.

```vue
<template>
  <see-auto-complete
    v-model="keyword"
    :fetch-suggestions="fetchRemote"
    :debounce="200"
  />
</template>

<script setup>
import { ref } from 'vue'
const keyword = ref('')
const fetchRemote = (query) =>
  Promise.resolve(
    ['Vue 3', 'Vite', 'uni-app'].filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    )
  )
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string` | `''` | Input value (v-model) |
| options | `(string \| AutoCompleteOption)[]` | `[]` | Static suggestion list |
| fetchSuggestions | `(query: string) => AutoCompleteOptionInput[] \| Promise<...>` | `-` | Sync/async suggestion fetcher (takes precedence over options) |
| debounce | `number` | `150` | Debounce interval in ms (only for fetchSuggestions). A value below 0 is treated as 0; a value of 0, an empty value, or a value that cannot be converted to a number is treated as 0 |
| isFilterLocal | `boolean` | `true` | Apply local case-insensitive filtering to static options |
| isHighlight | `boolean` | `true` | Highlight matched segments in option labels |
| isTriggerOnFocus | `boolean` | `true` | Open panel immediately on focus |
| maxSuggestions | `number` | `0` | Max visible suggestions (`<=0` unlimited) |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Control size |
| placement | `'bottom' \| 'top'` | `'bottom'` | Panel placement |
| placeholder | `string` | `''` | Placeholder text (falls back to i18n) |
| emptyText | `string` | `''` | Empty-state text. Empty uses the locale pack: `暂无匹配项` in Chinese, `No matching results` in English |
| loadingText | `string` | `''` | Loading-state text. Empty uses the locale pack: `加载中...` in Chinese, `Loading...` in English |
| isClearable | `boolean` | `false` | Show clear button |
| isDisabled | `boolean` | `false` | Disable interaction |
| isReadonly | `boolean` | `false` | Readonly mode |
| ariaLabel | `string` | `''` | Accessible label |

## AutoCompleteOption

A string suggestion is normalized to `{ value, label }`, with `label` equal to that string.

| Field | Type | Description |
|-------|------|-------------|
| value | `string` | Value filled in after selection |
| label | `string` | Display text. When omitted, `value` is used. Local filtering matches both `label` and `value` |
| description | `string` | Secondary description |
| isDisabled | `boolean` | Whether this suggestion is disabled. When true, clicking it does not select it or fill the value |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: string)` | v-model update |
| onSelect | `(option: AutoCompleteOption)` | Emitted when a suggestion is selected |
| onChange | `(value: string)` | Emitted when input value changes |
| onFocus | `-` | Input focused |
| onBlur | `-` | Input blurred |
| onClear | `-` | Clear button clicked |

## Slots

| Slot | Scope | Description |
|------|-------|-------------|
| option | `{ option: AutoCompleteOption, index: number, active: boolean }` | Custom option renderer |
| empty | `-` | Custom empty state |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| open | `() => void` | Open suggestion panel |
| close | `() => void` | Close suggestion panel |
| clear | `() => void` | Clear input value |

## Keyboard

Keyboard navigation works only on H5. ArrowDown / ArrowUp open the suggestion panel if it is closed, then move to the next or previous enabled option, wrapping at either end. When the panel is open and an option is highlighted, Enter selects that option. Escape closes the suggestion panel.
