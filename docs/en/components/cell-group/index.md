---
layout: doc
outline: deep
title: CellGroup
titleTemplate: SeeYouUI - CellGroup
description: SeeYouUI CellGroup component
iframeSrc: /pages/seeCellGroup/index
---

# CellGroup

Wraps multiple [Cell](/en/components/cell/) items with an optional title, inset card style, and outer border. The last Cell's bottom border is trimmed automatically.

## Basic

```vue
<template>
  <see-cell-group title="Settings">
    <see-cell title="Nickname" value="Mike" is-link />
    <see-cell title="Phone" value="138****0000" />
  </see-cell-group>
</template>
```

## Inset card

```vue
<template>
  <see-cell-group title="Account" is-inset>
    <see-cell title="Security" is-link />
  </see-cell-group>
</template>
```

## Without Outer Border

```vue
<template>
  <see-cell-group title="Settings" :border="false">
    <see-cell title="Nickname" value="Mike" />
  </see-cell-group>
</template>
```

## Custom Title

```vue
<template>
  <see-cell-group is-inset>
    <template #title>
      <text style="color: var(--see-primary); font-weight: 600">My Services</text>
    </template>
    <see-cell title="About" is-link />
  </see-cell-group>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | string | `''` | Group title |
| isInset | boolean | `false` | Rounded inset card |
| border | boolean | `true` | Outer border |
| ariaLabel | string | `''` | Accessibility label |

## Slots

| Name | Description |
|------|-------------|
| default | Group body (usually SeeCell items) |
| title | Custom title |

## Accessibility

Root uses `role="group"`. `aria-label` prefers `ariaLabel`, then `title`.
