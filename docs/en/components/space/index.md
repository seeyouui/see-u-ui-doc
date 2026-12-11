---
layout: doc
outline: deep
title: Space
titleTemplate: SeeYouUI - Space
description: SeeYouUI Space component
iframeSrc: /pages/seeSpace/index
---

# Space

> Set spacing between elements. Supports horizontal/vertical direction, preset or custom size, alignment, wrapping, and stretching children — ideal for button groups and tag groups.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Programs  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Code Examples

### Basic Usage

Horizontal direction with `middle` size by default.

```html:line-numbers {}
<see-space>
  <see-button title="Button" />
  <see-button title="Button" type="primary" />
  <see-button title="Button" type="success" />
</see-space>
```

### Vertical

Use `direction="vertical"` to stack children.

```html:line-numbers {}
<see-space direction="vertical" size="large">
  <see-button title="Button A" type="primary" />
  <see-button title="Button B" type="success" />
</see-space>
```

### Size

`size` accepts `small` / `middle` / `large`, a number (as rpx), or any CSS length.

```html:line-numbers {}
<see-space size="small">...</see-space>
<see-space :size="32">...</see-space>
<see-space size="12px">...</see-space>
```

### Wrap

`wrap` enables wrapping in horizontal mode.

```html:line-numbers {}
<see-space wrap size="small">
  <see-tag type="primary">Tag 1</see-tag>
  <see-tag type="primary">Tag 2</see-tag>
  <see-tag type="primary">Tag 3</see-tag>
</see-space>
```

### Fill

`fill` stretches children evenly along the main axis.

```html:line-numbers {}
<see-space fill>
  <see-button title="Button" type="primary" />
  <see-button title="Button" type="success" />
</see-space>
```

## API

### Props

| Prop | Description | Type | Default | Accepted Values |
|------|-------------|------|---------|-----------------|
| direction | Spacing direction | `'horizontal' \| 'vertical'` | `'horizontal'` | horizontal / vertical |
| size | Gap size | `'small' \| 'middle' \| 'large' \| string \| number` | `'middle'` | small / middle / large / custom |
| align | Cross-axis alignment | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch'` | `'center'` | start / end / center / baseline / stretch |
| wrap | Auto wrap (horizontal only) | `boolean` | `false` | - |
| fill | Stretch children to fill | `boolean` | `false` | - |
| custom-class | Custom root class | `string` | `''` | - |

### Slots

| Name | Description |
|------|-------------|
| default | Child elements inside the space |
