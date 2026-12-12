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
| ariaLabel | string | '' | Accessibility label |

## Accessibility

Root role="listbox" with aria-multiselectable; options use role="option".
