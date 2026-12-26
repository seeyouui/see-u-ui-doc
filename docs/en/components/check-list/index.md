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

## Keyboard, disabled state and invalid values

- Options can receive focus and use a roving tabindex: only the first selected enabled option, or the first enabled option when none is selected, has `tabindex` `0`, and the others have `-1`. A disabled option has `tabindex` `-1`.
- On H5, Down and Right move focus to the next enabled option. Up and Left move to the previous one. Navigation wraps at both ends. Home and End focus the first and last enabled options. These keys leave the selection unchanged.
- On H5, Enter or Space selects the focused option in single mode and toggles it in multiple mode. Space prevents page scrolling. Holding either key does not repeat the action.
- When `isDisabled` or `isReadonly` is `true`, or a parent Form is disabled or readonly, clicks and key presses do not change the selection, and all options are removed from the tab order.
- When `options` is not an array, no options are rendered. A `null` or non-object option is ignored.
- In single mode, if `modelValue` is an array, only the first value is shown as selected. In multiple mode, if `modelValue` is a scalar, it is treated as one selected value.
- A fractional `max` is floored. When `max` is not finite or not greater than 0, there is no limit.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | Array / string / number | — | Selected value (v-model) |
| options | CheckListOption[] | [] | Options |
| multiple | boolean | true | Multiple select |
| max | number | 0 | Max selections (0 = unlimited) |
| isInset | boolean | false | Inset card group |
| title | string | '' | Group title |
| checkedColor | string | var(--see-primary) | Check mark color |
| isDisabled | boolean | false | Whether the list is disabled; also applies when a parent Form is disabled |
| isReadonly | boolean | false | Whether the list is readonly; also applies when a parent Form is readonly |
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
| onDisabledClick | Triggered when a disabled option is clicked. Not emitted when the list itself, or a parent Form, is disabled or readonly | `(option: CheckListOption)` |

## Accessibility

Root role="listbox" with aria-multiselectable; options use role="option".
