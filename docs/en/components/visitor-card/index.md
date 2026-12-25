---
layout: doc
outline: deep
title: VisitorCard
titleTemplate: SeeYouUI - VisitorCard
description: SeeYouUI component library seeVisitorCard visitor card component
iframeSrc: /pages/seeVisitorCard/index
---

# VisitorCard

Visitor card: shows the visitor name, company, phone, visit number/pass code (copyable), host, visit time, location/gate and purpose. Supports pending/approved/checkedIn/completed/rejected/expired statuses; while pending, the visitor view shows a cancel button and the approver view shows reject and approve buttons, the approved status shows show pass and check-in buttons, and other statuses show a view details button. Useful for enterprise/campus visitor reservations, visitor approvals and gate pass records.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-visitor-card
    visitor-name="Zhang San"
    company="Example Tech Co., Ltd."
    phone="138****0001"
    visit-no="FK202612250001"
    host="Li Si"
    visit-time="2026-12-26 10:00"
    location="HQ Building · East Gate"
    purpose="Business negotiation"
    status="pending"
    @onCancel="onCancel"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When company is empty the visitor company is hidden; when phone, host, visitTime or location is empty the corresponding row is hidden; when visitNo is empty the visit number and copy button are hidden; when purpose is empty the purpose is hidden, and it shows at most 2 lines with overflow truncated.

While pending in the visitor view (isApprover is false), clicking the cancel button emits onCancel; while pending in the approver view (isApprover is true), clicking the approve button emits onApprove and clicking the reject button emits onReject; when approved, clicking the show pass button emits onShowPass and clicking the check-in button emits onCheckIn; in other statuses, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Visit Number

Clicking the copy button copies the visit number with `uni.setClipboardData` and emits onCopy with the visit number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Approver View

```vue
<template>
  <see-visitor-card
    visitor-name="Chen Qi"
    company="Future Design Studio"
    visit-no="FK202612250002"
    host="Li Si"
    visit-time="2026-12-26 15:00"
    location="HQ Building · East Gate"
    purpose="Proposal review"
    status="pending"
    is-approver
    @onApprove="onApprove"
    @onReject="onReject"
  />
</template>

<script setup>
const onApprove = () => console.log('approve')
const onReject = () => console.log('reject')
</script>
```

isApprover only affects the buttons in the pending status; in the approved status both views show "Show pass" and "Check in" buttons, and in the checkedIn, completed, rejected and expired statuses both views show a "View details" button.

## Approved

```vue
<template>
  <see-visitor-card
    visitor-name="Wang Wu"
    company="Campus Partner"
    visit-no="FK202612250003"
    host="Zhao Liu"
    visit-time="2026-12-25 14:00"
    location="R&D Center · South Gate"
    purpose="Equipment delivery"
    status="approved"
    @onShowPass="onShowPass"
    @onCheckIn="onCheckIn"
  />
</template>

<script setup>
const onShowPass = () => console.log('show pass')
const onCheckIn = () => console.log('check in')
</script>
```

The exposed showPass and checkIn emit onShowPass and onCheckIn only in the approved status and when not disabled; calling them otherwise emits nothing.

## Status

```vue
<template>
  <see-visitor-card visitor-name="Sun Ba" visit-no="FK202612250004" host="Zhao Liu" status="checkedIn" @onDetail="onDetail" />
  <see-visitor-card visitor-name="Zhou Jiu" visit-no="FK202612250005" host="Li Si" status="completed" @onDetail="onDetail" />
  <see-visitor-card visitor-name="Wu Shi" visit-no="FK202612250006" host="Li Si" status="rejected" @onDetail="onDetail" />
  <see-visitor-card visitor-name="Zheng Yi" visit-no="FK202612250007" host="Zhao Liu" status="expired" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Pending" for pending, "Approved" for approved, "Checked in" for checkedIn, "Completed" for completed, "Rejected" for rejected and "Expired" for expired. The pending status shows a "Cancel" button in the visitor view and "Reject" and "Approve" buttons in the approver view; the approved status shows "Show pass" and "Check in" buttons; the checkedIn, completed, rejected and expired statuses show a "View details" button. An invalid status falls back to pending. Use cancelText, approveText, rejectText, passText, checkInText and detailText to customize the button texts.

The exposed cancel emits onCancel only while pending in the visitor view and not disabled; the exposed approve and reject emit onApprove and onReject only while pending in the approver view and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-visitor-card visitor-name="Zhang San" visit-no="FK202612250008" host="Li Si" status="pending" :is-show-actions="false" />
  <see-visitor-card visitor-name="Zhang San" visit-no="FK202612250008" host="Li Si" status="pending" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `visitorName` | `string` | `''` | Visitor name |
| `company` | `string` | `''` | Visitor company; hidden when empty |
| `phone` | `string` | `''` | Visitor phone; hidden when empty |
| `visitNo` | `string` | `''` | Visit number/pass code; hidden when empty |
| `host` | `string` | `''` | Host; hidden when empty |
| `visitTime` | `string` | `''` | Visit time text; hidden when empty |
| `location` | `string` | `''` | Visit location/gate; hidden when empty |
| `purpose` | `string` | `''` | Purpose; hidden when empty; shows at most 2 lines with overflow truncated |
| `status` | `'pending' \| 'approved' \| 'checkedIn' \| 'completed' \| 'rejected' \| 'expired'` | `'pending'` | Status; invalid values fall back to pending |
| `isApprover` | `boolean` | `false` | Whether this is the approver view; while pending shows reject and approve buttons, otherwise shows a cancel button |
| `cancelText` | `string` | `''` | Custom cancel button text; the built-in text is used when empty |
| `approveText` | `string` | `''` | Custom approve button text; the built-in text is used when empty |
| `rejectText` | `string` | `''` | Custom reject button text; the built-in text is used when empty |
| `passText` | `string` | `''` | Custom show pass button text; the built-in text is used when empty |
| `checkInText` | `string` | `''` | Custom check-in button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy visit number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (cancel for the visitor or reject and approve for the approver while pending, show pass and check in when approved, view details otherwise) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Visitor", visitor name, visit number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onCancel` | - | Cancel button clicked while pending in the visitor view (does not emit onClick; not emitted when disabled) |
| `onApprove` | - | Approve button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onReject` | - | Reject button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onShowPass` | - | Show pass button clicked when approved (does not emit onClick; not emitted when disabled) |
| `onCheckIn` | - | Check-in button clicked when approved (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: VisitorCardStatus` | View details button clicked when checked in, completed, rejected or expired (does not emit onClick; not emitted when disabled) |
| `onCopy` | `visitNo: string` | Emitted after the visit number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `VisitorCardStatus` | Current status (invalid values fall back to pending) |
| `cancel` | `() => void` | Cancel (emits onCancel only while pending in the visitor view and not disabled) |
| `approve` | `() => void` | Approve (emits onApprove only while pending in the approver view and not disabled) |
| `reject` | `() => void` | Reject (emits onReject only while pending in the approver view and not disabled) |
| `showPass` | `() => void` | Show pass (emits onShowPass only when approved and not disabled) |
| `checkIn` | `() => void` | Check in (emits onCheckIn only when approved and not disabled) |
| `copy` | `() => void` | Copy the visit number (does nothing when disabled or not copyable) |
