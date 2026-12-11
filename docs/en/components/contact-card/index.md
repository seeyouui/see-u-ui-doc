---
layout: doc
outline: deep
title: ContactCard
titleTemplate: SeeYouUI - ContactCard
description: SeeYouUI SeeContactCard contact card
iframeSrc: /pages/seeContactCard/index
---

# ContactCard

> Order-page contact card with add / edit states for name and phone.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Add contact

```html:line-numbers {}
<see-contact-card type="add" @on-click="onAdd" />
```

### Show contact

```html:line-numbers {}
<see-contact-card type="edit" name="Alice" tel="13000000000" @on-click="onEdit" />
```

### Read-only

```html:line-numbers {}
<see-contact-card type="edit" name="Bob" tel="13100000000" :editable="false" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| type | Card type: `add` / `edit` | `ContactCardType` | `add` |
| name | Contact name (edit) | `string` | `''` |
| tel | Contact phone (edit) | `string` | `''` |
| add-text | Add-state label | `string` | `添加联系人` |
| editable | Clickable (shows arrow) | `boolean` | `true` |
| aria-label | Accessibility label | `string` | `''` |

### Events

| Event | Description |
|------|------|
| on-click | Card click (when editable) |

### Slots

| Name | Description |
|------|------|
| icon | Custom left icon |
| extra | Custom right area (default arrow) |
| default | Extra content under name/tel in edit mode |
