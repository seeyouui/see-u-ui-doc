---
layout: doc
outline: deep
title: ContactList
titleTemplate: SeeYouUI - ContactList
description: SeeYouUI SeeContactList
iframeSrc: /pages/seeContactList/index
---

# ContactList

> Contact list with select, default tag, edit and sticky add button.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-contact-list v-model="chosenId" :list="list" @on-add="onAdd" @on-edit="onEdit" @on-select="onSelect" />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| v-model / model-value | Selected contact id | `string \| number` | `''` |
| list | Contact list. A value that is not an array is treated as an empty list, and `null` or non-object entries are ignored | `ContactListItem[]` | `[]` |
| default-tag-text | Default tag label (EN gloss: Default) | `string` | `(zh-CN)` |
| add-text | Add button text (EN gloss: New contact) | `string` | `(zh-CN)` |
| is-show-add-button | Show add button | `boolean` | `true` |
| checked-color | Checked color | `string` | `''` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `联系人列表` | `string` | `''` |

### ContactListItem

| Field | Description | Type |
|------|------|------|
| id | Unique id | `string \| number` |
| name | Name | `string` |
| tel | Phone | `string` |
| isDefault | Default flag | `boolean` |
| isDisabled | Whether disabled. Clicking or keyboard-activating a disabled contact still emits `onClickItem`, but does not change the selection and does not emit `update:modelValue` or `onSelect` | `boolean` |

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | `v-model` update. Emitted when a contact that is not disabled and is not already selected is clicked. The value is that contact `id` | `(value: string \| number)` |
| on-select | Selection changed | `(item: ContactListItem, index: number)` |
| on-add | Add clicked | - |
| on-edit | Edit clicked | `(item: ContactListItem, index: number)` |
| on-click-item | Row clicked | `(item: ContactListItem, index: number)` |

### Keyboard and accessibility

Enabled contacts use a roving tabindex. The first selected contact that is not disabled has `tabindex` `0`; otherwise the first contact that is not disabled has `tabindex` `0`. Other enabled contacts have `tabindex` `-1`. A contact with `isDisabled` has `tabindex` `-1` and `aria-disabled="true"`. The edit and add buttons have `tabindex` `0`.

On H5, Enter or Space on a contact row is handled like a click on that row. Enter or Space on the edit or add button runs that action. Space does not scroll the page, and repeated keydown events are ignored.

Arrow keys, Home, and End on a contact move focus among contacts that are not disabled, without changing the selection. ArrowDown and ArrowRight move to the next one, and ArrowUp and ArrowLeft move to the previous one, wrapping at the ends. Home moves to the first enabled contact, and End moves to the last.

### Slots

| Name | Description |
|------|------|
| empty | Empty state |
| edit-icon | Custom edit icon |
