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
| list | Contact list | `ContactListItem[]` | `[]` |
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

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | `v-model` update. Emitted when a contact that is not already selected is clicked. The value is that contact `id` | `(value: string \| number)` |
| on-select | Selection changed | `(item: ContactListItem, index: number)` |
| on-add | Add clicked | - |
| on-edit | Edit clicked | `(item: ContactListItem, index: number)` |
| on-click-item | Row clicked | `(item: ContactListItem, index: number)` |

### Slots

| Name | Description |
|------|------|
| empty | Empty state |
| edit-icon | Custom edit icon |
