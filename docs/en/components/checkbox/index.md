---
layout: doc
outline: deep
title: Checkbox
titleTemplate: SeeYouUI - Checkbox
description: SeeYouUI Component Library seeCheckbox component
iframeSrc: /pages/seeCheckbox/index
---

# Checkbox

> Checkbox component is used for multiple selections among options. It supports standalone use or use with CheckboxGroup, and supports check-all / indeterminate states.

## Platform Compatibility

| App(vue) | App(nvue) | H5 | Mini Program |
| :------: | :-------: | :-: | :----------: |
|    √     |     √     |  √  |      √       |

## Basic Usage

Use Checkbox standalone, bind the checked state via `v-model`.

```html:line-numbers {}
<template>
  <seeCheckbox v-model="checked">Option</seeCheckbox>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(false)
</script>
```

## CheckboxGroup

Use `seeCheckboxGroup` component to wrap multiple `seeCheckbox` components. Bind the selected value array via `v-model`.

```html:line-numbers {}
<template>
  <seeCheckboxGroup v-model="checkedList">
    <seeCheckbox label="option1">Option 1</seeCheckbox>
    <seeCheckbox label="option2">Option 2</seeCheckbox>
    <seeCheckbox label="option3">Option 3</seeCheckbox>
  </seeCheckboxGroup>

  <text>Selected values: {{ checkedList }}</text>
</template>

<script setup>
import { ref } from 'vue'

const checkedList = ref(['option1'])
</script>
```

## Indeterminate State

Implement the indeterminate state via the `isIndeterminate` property, used together with CheckboxGroup's `max` property.

```html:line-numbers {}
<template>
  <seeCheckbox
    v-model="isAllChecked"
    :is-indeterminate="isIndeterminate"
    @change="handleCheckAll"
  >
    Check All
  </seeCheckbox>

  <seeCheckboxGroup v-model="checkedList" @change="handleCheckedChange">
    <seeCheckbox label="apple">Apple</seeCheckbox>
    <seeCheckbox label="banana">Banana</seeCheckbox>
    <seeCheckbox label="orange">Orange</seeCheckbox>
  </seeCheckboxGroup>
</template>

<script setup>
import { ref, computed } from 'vue'

const checkedList = ref(['apple'])
const allOptions = ['apple', 'banana', 'orange']

const isAllChecked = computed(() => {
  return checkedList.value.length === allOptions.length
})

const isIndeterminate = computed(() => {
  return checkedList.value.length > 0 && checkedList.value.length < allOptions.length
})

const handleCheckAll = (val) => {
  checkedList.value = val ? [...allOptions] : []
}

const handleCheckedChange = (value) => {
  const checkedCount = value.length
  isAllChecked.value = checkedCount === allOptions.length
}
</script>
```

## Min / Max Selection

Limit the number of selectable items via `max` and `min` properties.

```html:line-numbers {}
<template>
  <seeCheckboxGroup v-model="checkedList" :max="3" :min="1">
    <seeCheckbox label="option1">Option 1</seeCheckbox>
    <seeCheckbox label="option2">Option 2</seeCheckbox>
    <seeCheckbox label="option3">Option 3</seeCheckbox>
    <seeCheckbox label="option4">Option 4</seeCheckbox>
    <seeCheckbox label="option5">Option 5</seeCheckbox>
  </seeCheckboxGroup>

  <text>Min 1, Max 3 selections</text>
</template>

<script setup>
import { ref } from 'vue'

const checkedList = ref(['option1'])
</script>
```

## Sizes

Set checkbox size via `size` property. Supports `small`, `default`, `large`.

```html:line-numbers {}
<template>
  <seeCheckboxGroup v-model="checkedList" size="small">
    <seeCheckbox label="option1">Small size</seeCheckbox>
    <seeCheckbox label="option2">Small size</seeCheckbox>
  </seeCheckboxGroup>

  <seeCheckboxGroup v-model="checkedList" size="default">
    <seeCheckbox label="option1">Default size</seeCheckbox>
    <seeCheckbox label="option2">Default size</seeCheckbox>
  </seeCheckboxGroup>

  <seeCheckboxGroup v-model="checkedList" size="large">
    <seeCheckbox label="option1">Large size</seeCheckbox>
    <seeCheckbox label="option2">Large size</seeCheckbox>
  </seeCheckboxGroup>
</template>
```

## Border Style

Set `isBorder` property to `true` to display border style.

```html:line-numbers {}
<template>
  <seeCheckboxGroup v-model="checkedList" is-border>
    <seeCheckbox label="option1">Option 1</seeCheckbox>
    <seeCheckbox label="option2">Option 2</seeCheckbox>
    <seeCheckbox label="option3">Option 3</seeCheckbox>
  </seeCheckboxGroup>
</template>

<script setup>
import { ref } from 'vue'

const checkedList = ref([])
</script>
```

## Inline Layout

Set `isInline` property to `true` to arrange checkboxes inline.

```html:line-numbers {}
<template>
  <seeCheckboxGroup v-model="checkedList" is-inline>
    <seeCheckbox label="option1">Option 1</seeCheckbox>
    <seeCheckbox label="option2">Option 2</seeCheckbox>
    <seeCheckbox label="option3">Option 3</seeCheckbox>
  </seeCheckboxGroup>
</template>
```

## Disabled State

Set disabled state via `isDisabled` property. Can be set on Checkbox or CheckboxGroup.

```html:line-numbers {}
<template>
  <!-- Single disabled -->
  <seeCheckbox v-model="checked" is-disabled>Disabled option</seeCheckbox>

  <!-- Entire group disabled -->
  <seeCheckboxGroup v-model="checkedList" is-disabled>
    <seeCheckbox label="option1">Option 1</seeCheckbox>
    <seeCheckbox label="option2">Option 2</seeCheckbox>
  </seeCheckboxGroup>
</template>
```

## Custom Color

Set the checked color via `checkedColor` property.

```html:line-numbers {}
<template>
  <seeCheckboxGroup v-model="checkedList" checked-color="#07c160">
    <seeCheckbox label="option1">Option 1</seeCheckbox>
    <seeCheckbox label="option2">Option 2</seeCheckbox>
  </seeCheckboxGroup>
</template>
```

## Keyboard and Group Selection

- A checkbox is focusable with `tabindex` `0`. When it is disabled or readonly, including disabled or readonly inherited from a parent CheckboxGroup or Form, `tabindex` is `-1` and it is removed from the tab order. When it is readonly, it is marked `aria-readonly`.
- H5 only: after focus, Enter or Space toggles the checkbox. Space prevents the default page scroll. Repeated keydown events from a held key do not toggle again. Keyboard input does not toggle when the checkbox is disabled or readonly, or when the toggle would exceed the selection limit. A click or keyboard action after unmount no longer toggles it.
- When CheckboxGroup `v-model` is `null`, `undefined`, or an empty string, it is treated as an empty array. A single non-array value is treated as a one-item array.
- When `checkAll` is limited by `max`, already checked registered items are kept first, then remaining registered items are added in registration order until `max` is reached. Values that are still in the bound value but are not registered stay unchanged.
- When `min` is greater than 0, `uncheckAll` keeps the first `min` checked items; otherwise it clears the selection.
- `isAllChecked` and `isIndeterminate` count only registered children.

## API

### Checkbox Props

| Parameter | Description | Type | Default | Platform |
| --------- | ----------- | ---- | ------- | -------- |
| modelValue | Bound value (standalone use) | boolean | false | - |
| label | Option value (used in CheckboxGroup) | string \| number \| boolean | - | - |
| isDisabled | Whether disabled | boolean | false | - |
| isIndeterminate | Whether in indeterminate state | boolean | false | - |
| size | Size | string | 'default' | - |
| isBorder | Whether to show border | boolean | false | - |
| checkedColor | Color when checked | string | '' | - |
| name | Form field name | string | '' | - |

### CheckboxGroup Props

| Parameter | Description | Type | Default | Platform |
| --------- | ----------- | ---- | ------- | -------- |
| modelValue | Bound value | (string \| number \| boolean)[] | [] | - |
| isDisabled | Whether disabled | boolean | false | - |
| isReadonly | Whether readonly | boolean | false | - |
| max | Maximum number of selectable items (0 means no limit) | number | 0 | - |
| min | Minimum number of selectable items (0 means no limit) | number | 0 | - |
| size | Size | string | 'default' | - |
| isBorder | Whether to show border | boolean | false | - |
| isInline | Whether to arrange inline | boolean | false | - |
| checkedColor | Color when checked | string | '' | - |
| name | Form field name | string | '' | - |

### Events

| Event | Description | Callback Parameters | Platform |
| ----- | ----------- | ------------------- | -------- |
| onChange | Triggered when value changes | Checkbox: `(value: boolean) => void`; CheckboxGroup: `(values: (string \| number \| boolean)[]) => void` | - |
| update:modelValue | `v-model` update event | Checkbox: `(value: boolean) => void`; CheckboxGroup: `(values: (string \| number \| boolean)[]) => void` | - |

### Slots

| Slot | Description |
| ---- | ----------- |
| default | Checkbox label content / Child Checkbox items inside CheckboxGroup |

### Checkbox Expose

| Method | Description | Type |
| ------ | ----------- | ---- |
| isChecked | Check whether currently checked | `() => boolean` |
| isDisabled | Check whether currently disabled (including Group / Form state) | `() => boolean` |

### CheckboxGroup Expose

| Method | Description | Type |
| ------ | ----------- | ---- |
| getRegisteredLabels | Get all registered child Checkbox `label` values | `() => (string \| number \| boolean)[]` |
| getCheckedValues | Get currently selected values | `() => (string \| number \| boolean)[]` |
| checkAll | Select all items (respects `max`, disabled, and readonly) | `() => void` |
| uncheckAll | Deselect all items (respects `min`, disabled, and readonly) | `() => void` |
| isAllChecked | Check whether all items are selected | `() => boolean` |
| isIndeterminate | Check whether partially selected | `() => boolean` |
