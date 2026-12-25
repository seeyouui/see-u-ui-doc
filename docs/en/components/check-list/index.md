---
layout: doc
outline: deep
title: CheckList
titleTemplate: SeeYouUI - CheckList
description: SeeYouUI CheckList component
iframeSrc: /pages/seeCheckList/index
---

# CheckList

Cell-style selectable list built on [Cell](/en/components/cell/) + [CellGroup](/en/components/cell-group/): single/multiple, max count, disabled items, inset card.

## Multiple

```vue
<template>
  <see-check-list v-model="checked" title="Fruits" :options="options" />
</template>
```

## Single + inset

```vue
<template>
  <see-check-list v-model="city" :multiple="false" is-inset title="City" :options="cities" />
</template>
```

## Max Selection

```vue
<template>
  <see-check-list v-model="checked" :max="2" :options="options" />
</template>
```

## Keyboard, disabled state, and invalid values

- When `isDisabled` is `true`, or the parent Form is disabled, the list is disabled. When `isReadonly` is `true`, or the parent Form is readonly, the list is readonly. While disabled or readonly, clicking an option does not change the selection and does not emit `onDisabledClick`. While disabled, the root gets a reduced-opacity style.
- The focusable option is the first selected option that is not disabled. If there is none, it is the first option that is not disabled. Disabled options, and every option while the list is disabled or readonly, have `tabindex` `-1`.
- H5 only: Enter or Space on an enabled option selects or deselects it and prevents Space from scrolling the page. Repeated keydown from a held key does not trigger again. Arrow keys, Home, and End only move focus among options that are not disabled and do not change the selection. Arrow keys wrap around.
- If `options` is not an array, it is treated as an empty list. Options that are `null` or not objects are ignored.
- In single-select mode, if `modelValue` is an array, only the first string or number is shown as selected. In multiple-select mode, if `modelValue` is a string or number, that one value is treated as selected. Other values that are not strings or numbers are treated as unselected. Non-string, non-number items inside an array are ignored.
- If `max` is not finite or is not greater than 0, the multiple-select count is unlimited. Decimals are floored.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | Array / string / number | — | Selected value (v-model) |
| options | CheckListOption[] | [] | Options |
| multiple | boolean | true | Multiple select |
| max | number | 0 | Max selections (0 = unlimited). A non-finite value or a value not greater than 0 means unlimited. Decimals are floored |
| isInset | boolean | false | Inset card group |
| title | string | '' | Group title |
| checkedColor | string | var(--see-primary) | Check mark color |
| isDisabled | boolean | false | Whether disabled. Also applies when the parent Form is disabled |
| isReadonly | boolean | false | Whether readonly. Also applies when the parent Form is readonly |
| ariaLabel | string | '' | Accessibility label |

### CheckListOption

| Field | Type | Description |
|-------|------|-------------|
| value | `string \| number` | Option value |
| title | `string` | Option title |
| label | `string` | Secondary description |
| isDisabled | `boolean` | Whether disabled |

## Events

| Event | Description | Callback args |
|-------|-------------|------|
| update:modelValue | `v-model` update event | `(value: Array<string \| number> \| string \| number \| undefined)` |
| onChange | Triggered when selection changes, params `(value, option)` | `(value: Array<string \| number> \| string \| number \| undefined, option: CheckListOption)` |
| onDisabledClick | Triggered when a disabled option is clicked | `(option: CheckListOption)` |

## Accessibility

Root role="listbox" with aria-multiselectable; options use role="option".
