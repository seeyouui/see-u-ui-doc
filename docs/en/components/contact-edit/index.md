---
layout: doc
outline: deep
title: ContactEdit
titleTemplate: SeeYouUI - ContactEdit
description: SeeYouUI ContactEdit component
iframeSrc: /pages/seeContactEdit/index
---

# ContactEdit

> Contact form for name, phone and default flag.

## Basic

```html:line-numbers {}
<see-contact-edit v-model="contact" @on-save="onSave" />
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| modelValue | Contact info (v-model) | `ContactEditInfo` | `{}` |
| isShowSetDefault | Show default switch | `boolean` | `true` |
| isShowDelete | Show delete button | `boolean` | `false` |
| isDisableSave | Disable save | `boolean` | `false` |

### Events

| Event | Description | Args |
| --- | --- | --- |
| onChange | Field changed | `ContactEditInfo` |
| onSave | Saved | `ContactEditInfo` |
| onDelete | Delete clicked | `ContactEditInfo` |
| onValidateError | Validation failed | `string` |

