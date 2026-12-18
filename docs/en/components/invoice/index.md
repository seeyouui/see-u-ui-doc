---
layout: doc
outline: deep
title: Invoice
titleTemplate: SeeYouUI - Invoice
description: SeeYouUI seeInvoice order invoice info card
iframeSrc: /pages/seeInvoice/index
---

# Invoice

Order-page invoice info card with empty and filled states. Supports personal/company titles, tax number, default badge, and a missing-tax-number warning.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-invoice @onClick="onEdit" />
  <see-invoice title="Zhang San" is-default @onClick="onEdit" />
</template>
```

## Company Title

```vue
<template>
  <see-invoice invoice-type="company" title="Example Tech Co., Ltd." tax-no="91310000MA1XXXXX0X" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| invoiceType | `'personal' \| 'company'` | `'personal'` | Title type: personal / company |
| title | `string` | `''` | Invoice title (empty shows the empty state) |
| taxNo | `string` | `''` | Tax number (company title) |
| emptyText | `string` | `''` | Empty-state text. Empty uses the locale pack: `请填写发票信息` in Chinese, `Add invoice details` in English |
| isDefault | `boolean` | `false` | Show default badge |
| editable | `boolean` | `true` | Clickable (shows right arrow) |
| isDisabled | `boolean` | `false` | Disable click |
| ariaLabel | `string` | `''` | Accessible label |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | `()` | Card clicked (not when read-only or disabled) |

## Slots

| Name | Description |
|------|-------------|
| default | Custom content below the title |

## Expose

| Field | Type | Description |
|-------|------|-------------|
| isEmpty | `boolean` | Whether no title is set |
| isValid | `boolean` | Valid (title set; company titles also need a tax number) |
