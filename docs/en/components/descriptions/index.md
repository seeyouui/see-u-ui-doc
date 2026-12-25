---
layout: doc
outline: deep
title: Descriptions
titleTemplate: SeeYouUI - Descriptions
description: SeeYouUI SeeDescriptions component
iframeSrc: /pages/seeDescriptions/index
---

# Descriptions

Group read-only fields with multi-column layout, borders, horizontal/vertical orientation, and slots. Great for detail pages and order info.

## Basic usage

```vue
<template>
  <see-descriptions title="User Info" :items="items" />
</template>
```

## Bordered two columns

```vue
<template>
  <see-descriptions bordered :column="2" :items="items" />
</template>
```

## Vertical layout

```vue
<template>
  <see-descriptions layout="vertical" :items="items" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | string | '' | Title |
| items | DescriptionsItem[] | [] | Items |
| column | number | 1 | Columns per row. A value below 1, 0, or a value that cannot be converted to a number is treated as 1 |
| bordered | boolean | false | Border |
| size | small / default / large | default | Size |
| layout | horizontal / vertical | horizontal | Layout |
| labelWidth | string | 160rpx | Label width (horizontal) |
| colon | boolean | true | Trailing colon on labels |
| labelColor | string | tips | Label color |
| contentColor | string | text | Content color |
| ariaLabel | string | '' | Aria label |

### DescriptionsItem

| Field | Type | Description |
|------|------|-------------|
| label | string | Label |
| value | string / number | Value |
| span | number | Column span. Missing or 0 is treated as 1, a value below 1 is treated as 1, and a value above column is treated as column |
| isHidden | boolean | Hide item |
| key | string / number | Key |

## Events

| Event | Description |
|------|-------------|
| onClickItem | Item click with { item, index } |

## Slots

| Name | Description |
|------|-------------|
| title | Custom title |
| extra | Extra area beside title |
| label | Custom label, scope { item, index } |
| item | Custom content, scope { item, index } |
