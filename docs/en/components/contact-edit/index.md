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
| modelValue | Contact info (`v-model`) | `ContactEditInfo` | `{}` |
| isShowSetDefault | Show default contact switch | `boolean` | `true` |
| isShowDelete | Show delete button | `boolean` | `false` |
| saveButtonText | Save button text (uses i18n default when empty) | `string` | `''` |
| deleteButtonText | Delete button text (uses i18n default when empty) | `string` | `''` |
| namePlaceholder | Name input placeholder. Empty uses the locale pack: `姓名` in Chinese, `Name` in English | `string` | `''` |
| telPlaceholder | Phone input placeholder. Empty uses the locale pack: `电话` in Chinese, `Phone` in English | `string` | `''` |
| defaultSwitchLabel | Default contact switch label. Empty uses the locale pack: `设为默认联系人` in Chinese, `Set as default contact` in English | `string` | `''` |
| isDisableSave | Disable save button | `boolean` | `false` |
| ariaLabel | Accessibility label. Empty uses the locale pack: `联系人编辑` in Chinese, `Contact edit` in English | `string` | `''` |

### ContactEditInfo Type

| Field | Description | Type |
| --- | --- | --- |
| id | Contact ID (for editing) | `string \| number` |
| name | Contact name | `string` |
| tel | Phone number | `string` |
| isDefault | Whether set as default contact | `boolean` |

### Events

| Event | Description | Callback Parameters |
| --- | --- | --- |
| update:modelValue | `v-model` update event | `ContactEditInfo` |
| onChange | Triggered when a field changes | `ContactEditInfo` |
| onSave | Triggered when save passes validation | `ContactEditInfo` |
| onDelete | Triggered when delete is clicked | `ContactEditInfo` |
| onValidateError | Triggered when validation fails | `message: string` |

### Expose

| Method | Description | Return Type |
| --- | --- | --- |
| validate | Manually validate form; returns error message or `null` | `string \| null` |
| getValues | Get current contact data snapshot | `ContactEditInfo` |
