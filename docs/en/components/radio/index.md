---
layout: doc
outline: deep
title: Radio
titleTemplate: SeeYouUI - Radio
description: SeeYouUI Component Library seeRadio component
iframeSrc: /pages/seeRadio/index
---

# Radio

> Radio component is used for single selection among options. It supports standalone use or use with RadioGroup.

## Platform Compatibility

| App(vue) | App(nvue) | H5 | Mini Program |
| :------: | :-------: | :-: | :----------: |
|    √     |     √     |  √  |      √       |

## Standalone Usage

`seeRadio` supports standalone use without being wrapped in `seeRadioGroup`. Bind the selected state directly via `v-model`.

```html:line-numbers {}
<template>
  <seeRadio v-model="selected" label="option1">Option 1</seeRadio>
  <seeRadio v-model="selected" label="option2">Option 2</seeRadio>
  <seeRadio v-model="selected" label="option3">Option 3</seeRadio>

  <text>Selected value: {{ selected }}</text>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## Basic Usage

Use `seeRadioGroup` component to wrap multiple `seeRadio` components. Bind the selected value via `v-model`.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected">
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2">Option 2</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>

  <text>Selected value: {{ selected }}</text>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## Inline Layout

Set `isInline` property to `true` to arrange radio buttons inline.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" is-inline>
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2">Option 2</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## Sizes

Set radio size via `size` property. Supports `small`, `default`, `large`.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" size="small">
    <seeRadio label="option1">Small size</seeRadio>
    <seeRadio label="option2">Small size</seeRadio>
  </seeRadioGroup>

  <seeRadioGroup v-model="selected" size="default">
    <seeRadio label="option1">Default size</seeRadio>
    <seeRadio label="option2">Default size</seeRadio>
  </seeRadioGroup>

  <seeRadioGroup v-model="selected" size="large">
    <seeRadio label="option1">Large size</seeRadio>
    <seeRadio label="option2">Large size</seeRadio>
  </seeRadioGroup>
</template>
```

## Border Style

Set `isBorder` property to `true` to display border style.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" is-border>
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2">Option 2</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('')
</script>
```

## Disabled State

Set disabled state via `isDisabled` property. Can be set on Radio or RadioGroup.

```html:line-numbers {}
<template>
  <!-- Single disabled -->
  <seeRadioGroup v-model="selected">
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2" is-disabled>Disabled option</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>

  <!-- Entire group disabled -->
  <seeRadioGroup v-model="selected" is-disabled>
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2">Option 2</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## Readonly State

Set `isReadonly` property to `true`. The radio can be selected but cannot be modified.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" is-readonly>
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2">Option 2</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>
</template>
```

## Custom Color

Set the checked color via `checkedColor` property.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" checked-color="#07c160">
    <seeRadio label="option1">Option 1</seeRadio>
    <seeRadio label="option2">Option 2</seeRadio>
    <seeRadio label="option3">Option 3</seeRadio>
  </seeRadioGroup>
</template>
```

## Usage in Form

Use radio in a form with the `name` property.

```html:line-numbers {}
<template>
  <seeForm :model="formData">
    <seeFormItem label="Gender" prop="gender">
      <seeRadioGroup v-model="formData.gender" name="gender">
        <seeRadio label="male">Male</seeRadio>
        <seeRadio label="female">Female</seeRadio>
        <seeRadio label="other">Other</seeRadio>
      </seeRadioGroup>
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive } from 'vue'

const formData = reactive({
  gender: 'male'
})
</script>
```

## Keyboard and Focus

- A standalone radio is focusable with `tabindex` `0`. When it is disabled or readonly, `tabindex` is `-1`.
- Inside a RadioGroup, a roving tabindex is used: only the checked enabled radio is focusable. If that radio is unavailable, or none is checked, the first enabled radio is focusable. The other radios have `tabindex` `-1`.
- When a radio is readonly, including readonly inherited from the RadioGroup or a parent Form, it is marked `aria-readonly`. When it is disabled or readonly, it is marked `aria-disabled`.
- H5 only: Enter or Space selects the current radio. Space prevents the default page scroll. Repeated keydown events from a held key do not select again. Inside a group, choosing the already selected radio again from the keyboard does not emit the group update again.
- H5 only, and only inside a RadioGroup: arrow keys move and select among enabled radios, skipping disabled or readonly radios and wrapping around. Home moves to the first enabled radio, and End moves to the last enabled radio. Focus moves to the newly selected radio.
- A click or keyboard action after unmount no longer selects the radio.

## API

### Radio Props

| Parameter | Description | Type | Default | Platform |
| --------- | ----------- | ---- | ------- | -------- |
| modelValue | Bound value (standalone use) | string \| number \| boolean | `''` | - |
| label | Option value | string \| number \| boolean | `''` | - |
| isDisabled | Whether disabled | boolean | false | - |
| size | Size | string | 'default' | - |
| isBorder | Whether to show border | boolean | false | - |
| checkedColor | Color when checked | string | '' | - |
| name | Form field name | string | '' | - |

### RadioGroup Props

| Parameter | Description | Type | Default | Platform |
| --------- | ----------- | ---- | ------- | -------- |
| modelValue | Bound value | string \| number \| boolean | `''` | - |
| isDisabled | Whether disabled | boolean | false | - |
| isReadonly | Whether readonly | boolean | false | - |
| size | Size | string | 'default' | - |
| isBorder | Whether to show border | boolean | false | - |
| isInline | Whether to arrange inline | boolean | true | - |
| checkedColor | Color when checked | string | '' | - |
| name | Form field name | string | '' | - |

### Events

| Event | Description | Type | Platform |
| ----- | ----------- | ---- | -------- |
| onChange | Triggered when value changes | (value: string \| number \| boolean) => void | - |
| update:modelValue | `v-model` update event | (value: string \| number \| boolean) => void | - |

### Slots

| Slot | Description |
| ---- | ----------- |
| default | Radio label content. Falls back to `label` when omitted. RadioGroup uses the default slot for child Radio components |
