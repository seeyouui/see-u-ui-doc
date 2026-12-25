---
layout: doc
outline: deep
title: PrescriptionCard
titleTemplate: SeeYouUI - PrescriptionCard
description: SeeYouUI component library seePrescriptionCard prescription card component
iframeSrc: /pages/seePrescriptionCard/index
---

# PrescriptionCard

Prescription card: shows the prescription title / diagnosis, prescription number (copyable), patient name, doctor and department, issue and expiry dates, medication summary and item count, and amount. Supports pending/approved/dispensed/expired/rejected statuses; approved shows a buy / dispense button, dispensed and expired show view details and reorder buttons, and pending and rejected show a view details button. Useful for internet hospitals, e-prescriptions and online pharmacy lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-prescription-card
    title="Upper respiratory infection"
    department="Respiratory"
    prescription-no="RX20261225001"
    patient-name="Zhang San"
    doctor-name="Dr. Li"
    issue-date="2026-12-25"
    expiry-date="2026-12-28"
    medication-summary="Amoxicillin capsules etc."
    :item-count="3"
    :amount="86.5"
    status="approved"
    @onDispense="onDispense"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onDispense = (status) => console.log('dispense', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

department is hidden when empty; prescriptionNo and its copy button are hidden when prescriptionNo is empty; patientName is hidden when empty; doctorName is hidden when empty; the date row is hidden when both issueDate and expiryDate are empty; the medication row is hidden when both medicationSummary and itemCount are empty.

itemCount accepts a number or string: a non-negative finite number or numeric string is floored and shown as "N items" (Chinese: "共 N 种"), a non-numeric string is shown as is, and an empty, negative or non-finite value hides the item count.

amount accepts a number or string: a non-negative finite number or numeric string keeps two decimals and is prefixed with currency (default ¥), a non-numeric string is shown as is, and an empty, negative or non-finite value hides the amount.

While approved, clicking the buy / dispense button emits onDispense; while dispensed or expired, clicking view details emits onDetail and clicking reorder emits onReorder; while pending or rejected, clicking view details emits onDetail. Each of these events passes the current status, and button clicks do not emit onClick; clicking elsewhere on the card emits onClick.

## Copy Prescription Number

Clicking the copy button copies the prescription number through `uni.setClipboardData` and emits onCopy with the prescription number after a successful copy; clicking the copy button does not emit onClick. The copy button is hidden when isCopyable is false, and copyText customizes its text. When isDisabled is true the copy button is hidden and calling the exposed copy does nothing.

## Status

```vue
<template>
  <see-prescription-card title="Chronic gastritis" department="Gastroenterology" prescription-no="RX20261225002" status="pending" @onDetail="onDetail" />
  <see-prescription-card title="Allergic rhinitis" department="ENT" prescription-no="RX20261224005" status="rejected" @onDetail="onDetail" />
  <see-prescription-card title="Hypertension follow-up" department="Cardiology" prescription-no="RX20261220008" status="dispensed" @onDetail="onDetail" @onReorder="onReorder" />
  <see-prescription-card title="Acute bronchitis" department="Respiratory" prescription-no="RX20261210003" status="expired" @onDetail="onDetail" @onReorder="onReorder" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
const onReorder = (status) => console.log('reorder', status)
</script>
```

The status tag shows "Pending" for pending, "Approved" for approved, "Dispensed" for dispensed, "Expired" for expired and "Rejected" for rejected. approved shows the "Buy / dispense" button; dispensed and expired show "View details" and "Reorder" buttons; pending and rejected show the "View details" button. An invalid status falls back to pending. dispenseText, reorderText and detailText customize the button texts.

The exposed dispense emits onDispense only while approved and not disabled; the exposed reorder emits onReorder only while dispensed or expired and not disabled; the exposed detail emits onDetail only while pending, dispensed, expired or rejected and not disabled. Otherwise calling them emits nothing.

## Hide Buttons and Disabled

```vue
<template>
  <see-prescription-card title="Upper respiratory infection" prescription-no="RX20261225001" status="approved" :is-show-actions="false" />
  <see-prescription-card title="Upper respiratory infection" prescription-no="RX20261225001" status="approved" is-disabled />
</template>
```

The action area is hidden when isShowActions is false. When isDisabled is true the action buttons are greyed out and clicks emit nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Prescription title / diagnosis |
| `department` | `string` | `''` | Department; hidden when empty |
| `prescriptionNo` | `string` | `''` | Prescription number; hidden when empty |
| `patientName` | `string` | `''` | Patient name; hidden when empty |
| `doctorName` | `string` | `''` | Doctor name; hidden when empty |
| `issueDate` | `string` | `''` | Issue date text; the row is hidden when the expiry date is also empty |
| `expiryDate` | `string` | `''` | Expiry date text; the row is hidden when the issue date is also empty |
| `medicationSummary` | `string` | `''` | Medication summary; the medication row is hidden when the item count is also empty |
| `itemCount` | `number \| string` | `''` | Item count; a non-negative finite number or numeric string is floored and shown as "N items", a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `amount` | `number \| string` | `''` | Amount; a non-negative finite number or numeric string keeps two decimals with the currency symbol, a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `currency` | `string` | `'¥'` | Currency symbol (used when the amount is numeric) |
| `status` | `'pending' \| 'approved' \| 'dispensed' \| 'expired' \| 'rejected'` | `'pending'` | Status; an invalid value falls back to pending |
| `dispenseText` | `string` | `''` | Custom buy / dispense button text; built-in text is used when empty |
| `reorderText` | `string` | `''` | Custom reorder button text; built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy prescription number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (buy / dispense while approved, view details and reorder while dispensed or expired, view details while pending or rejected) |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks, copy and action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; when empty it joins "Prescription", title, prescription number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onDispense` | `status: PrescriptionCardStatus` | Buy / dispense button clicked while approved (does not emit onClick; not emitted when disabled) |
| `onReorder` | `status: PrescriptionCardStatus` | Reorder button clicked while dispensed or expired (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: PrescriptionCardStatus` | View details button clicked while pending, dispensed, expired or rejected (does not emit onClick; not emitted when disabled) |
| `onCopy` | `prescriptionNo: string` | Emitted after the prescription number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `PrescriptionCardStatus` | Current status (an invalid value falls back to pending) |
| `dispense` | `() => void` | Buy / dispense (emits onDispense only while approved and not disabled) |
| `reorder` | `() => void` | Reorder (emits onReorder only while dispensed or expired and not disabled) |
| `detail` | `() => void` | View details (emits onDetail only while pending, dispensed, expired or rejected and not disabled) |
| `copy` | `() => void` | Copy the prescription number (does nothing when disabled or not copyable) |
