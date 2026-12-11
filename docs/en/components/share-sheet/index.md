---
layout: doc
outline: deep
title: ShareSheet
titleTemplate: SeeYouUI - ShareSheet
description: SeeYouUI SeeShareSheet share panel
iframeSrc: /pages/seeShareSheet/index
---

# ShareSheet

> Bottom share panel with a grid of channels. Supports 1D or multi-row options and a cancel button (built on `see-popup`).

## Examples

```html:line-numbers {}
<see-share-sheet v-model:show="show" title="Share" :options="options" @on-select="onSelect" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show / v-model:show | Visible | `boolean` | `false` |
| title | Title | `string` | `''` |
| description | Description | `string` | `''` |
| options | Options (1D or 2D) | `ShareSheetOption[] \| ShareSheetOption[][]` | `[]` |
| cancel-text | Cancel label | `string` | `'取消'` |
| is-show-cancel-btn | Show cancel | `boolean` | `true` |
| column-num | Columns for 1D list | `number` | `4` |

### Events

| Event | Description |
|------|-------------|
| on-select | Option selected |
| on-cancel | Cancel pressed |
