---
layout: doc
outline: deep
title: Popconfirm
titleTemplate: SeeYouUI - Popconfirm
description: SeeYouUI SeePopconfirm bubble confirm component
iframeSrc: /pages/seePopconfirm/index
---

# Popconfirm

> Lightweight confirmation bubble attached to a trigger, with cancel/confirm actions. Built on Popover.

## Platform Support

| App (vue) | App (nvue) | H5 | Mini Program |
| :-------: | :--------: | :-: | :----------: |
|     √     |      √     |  √  |       √      |

## Basic Usage

- Default slot is the trigger; control visibility with `v-model:show`.
- Set message via `content`; listen to `@on-confirm` / `@on-cancel`.

```html:line-numbers {}
<see-popconfirm
  v-model:show="show"
  content="Delete this item?"
  @on-confirm="onDelete"
>
  <see-button title="Delete" type="error" />
</see-popconfirm>
```

## Danger Confirm

- `confirm-type`: `primary` / `danger` / `warning`.
- Customize `title`, `confirm-text`, and `cancel-text`.

```html:line-numbers {}
<see-popconfirm
  v-model:show="show"
  title="Dangerous"
  content="This cannot be undone"
  confirm-type="danger"
  confirm-text="Delete"
  @on-confirm="onDelete"
>
  <see-button title="Delete" type="error" size="small" />
</see-popconfirm>
```

## Placement

- `position` matches Popover; default `top`.

```html:line-numbers {}
<see-popconfirm v-model:show="show" position="bottom" content="Confirm?" @on-confirm="onOk">
  <see-button title="Bottom" type="primary" size="small" />
</see-popconfirm>
```

## Custom Content

- Use the `#content` slot; set `is-show-icon` to hide the warning icon.

```html:line-numbers {}
<see-popconfirm v-model:show="show" :is-show-icon="false" confirm-type="warning" @on-confirm="onOk">
  <see-button title="Submit" type="warning" size="small" />
  <template #content>
    <text>Custom confirmation copy</text>
  </template>
</see-popconfirm>
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| show | Visibility (v-model) | `boolean` | `false` |
| title | Title | `string` | `''` |
| content | Confirmation message | `string` | `''` |
| position | Placement | `PopoverPosition` | `'top'` |
| confirmText | Confirm button text | `string` | `''` (i18n) |
| cancelText | Cancel button text | `string` | `''` (i18n) |
| isShowCancelBtn | Show cancel button | `boolean` | `true` |
| confirmType | Confirm button type | `'primary' \| 'danger' \| 'warning'` | `'primary'` |
| isConfirmLoading | Confirm loading | `boolean` | `false` |
| isConfirmDisabled | Confirm disabled | `boolean` | `false` |
| isShowIcon | Show warning icon | `boolean` | `true` |
| isDisabled | Disabled | `boolean` | `false` |
| isShowArrow | Show arrow | `boolean` | `true` |
| offset | Offset (rpx) | `number` | `12` |
| zIndex | z-index | `number` | `2000` |
| width | Width | `string` | `'auto'` |
| maxWidth | Max width | `string` | `'560rpx'` |
| beforeClose | Hook before close; return `false` to prevent | `(action) => boolean \| Promise<boolean>` | `null` |

### Events

| Event | Description | Payload |
| --- | --- | --- |
| onConfirm | Confirm clicked | — |
| onCancel | Cancel clicked | — |
| onOpen | Opened | — |
| onClose | Closed | — |
| update:show | v-model update | `(value: boolean)` |

### Slots

| Name | Description |
| --- | --- |
| default | Trigger |
| content | Custom message area |

### Methods

Via ref:

| Method | Description |
| --- | --- |
| open | Open the bubble |
| close | Close the bubble |
