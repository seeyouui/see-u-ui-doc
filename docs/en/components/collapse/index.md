---
layout: doc
outline: deep
title: Collapse
titleTemplate: SeeYouUI - Collapse
description: SeeYouUI SeeCollapse accordion panel
iframeSrc: /pages/seeCollapse/index
---

# Collapse

Collapse / expand a group of panels. Supports accordion mode.

## Basic Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'

const activeNames = ref(['1'])

const onChange = (names) => {
  console.log('Active:', names)
}
</script>

<template>
  <see-collapse v-model="activeNames" @on-change="onChange">
    <see-collapse-item title="Title 1" name="1">
      Code is written for humans to read, and only incidentally for machines to run.
    </see-collapse-item>
    <see-collapse-item title="Title 2" name="2">
      Keep learning as technology moves forward.
    </see-collapse-item>
    <see-collapse-item title="Title 3" name="3" is-disabled>
      This item is disabled.
    </see-collapse-item>
  </see-collapse>
</template>
```

## Accordion Mode

```vue
<script setup lang="ts">
import { ref } from 'vue'

const activeName = ref(['1'])
</script>

<template>
  <see-collapse v-model="activeName" is-accordion>
    <see-collapse-item title="Title 1" name="1">
      Only one panel can expand in accordion mode.
    </see-collapse-item>
    <see-collapse-item title="Title 2" name="2">
      Opening this closes the others.
    </see-collapse-item>
  </see-collapse>
</template>
```

## API

### SeeCollapse Props

| Prop | Description | Type | Default |
|--------|------|------|--------|
| modelValue | Active item names (v-model); accordion mode also accepts a single name, and `null` / `undefined` are treated as an empty array | `(string \| number)[] \| string \| number` | `[]` |
| isAccordion | Accordion mode | `Boolean` | `false` |
| isShowBorder | Show border | `Boolean` | `true` |

### SeeCollapse Events

| Event | Description | Args |
|--------|------|----------|
| onChange | Active names changed | `(names: (string \| number)[])` |
| update:modelValue | v-model sync | `(names: (string \| number)[])` |

### SeeCollapseItem Props

| Prop | Description | Type | Default |
|--------|------|------|--------|
| name | Unique key (required) | `String \| Number` | - |
| title | Title | `String` | `''` |
| icon | Left icon | `String` | `''` |
| isDisabled | Disabled | `Boolean` | `false` |
| isLazy | Lazy-load body | `Boolean` | `false` |
| arrowIcon | Custom arrow | `String` | `'›'` |

### SeeCollapseItem Events

| Event | Description | Args |
|--------|------|----------|
| onClick | Title clicked | `(name: string \| number)` |

### SeeCollapseItem Slots

| Slot | Description |
|--------|------|
| title | Custom title |
| icon | Custom leading icon |
| right | Custom header right-side content |
| default | Panel body |

### SeeCollapse Expose

| Method | Parameters | Description |
|------|------|------|
| toggleAll | - | Collapse all if all are expanded, otherwise expand all |
| expandAll | - | Expand all panels |
| collapseAll | - | Collapse all panels |

### Platform Notes

| Feature | WeChat Mini Program | H5 | App |
|------|-----------|-----|-----|
| modelValue | Yes | Yes | Yes |
| isAccordion | Yes | Yes | Yes |
| isLazy | Yes | Yes | Yes |
| arrowIcon | Yes | Yes | Yes |
| icon | Yes | Yes | Yes |
