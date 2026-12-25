---
layout: doc
outline: deep
title: OvertimeCard
titleTemplate: SeeYouUI - OvertimeCard
description: SeeYouUI component library seeOvertimeCard overtime card component
iframeSrc: /pages/seeOvertimeCard/index
---

# OvertimeCard

Overtime card: shows the overtime title, overtime number (copyable), applicant, start/end time and overtime hours, compensation type (overtime pay / comp off) and reason. Supports pending/approved/rejected/canceled statuses; while pending, the applicant view shows a withdraw button and the approver view shows reject and approve buttons; other statuses show a view details button. Useful for enterprise OA overtime requests, HR approvals and attendance statistics lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-overtime-card
    title="Weekend overtime"
    overtime-no="JB202612250001"
    applicant="Zhang San"
    start-time="2026-12-26 09:00"
    end-time="2026-12-26 18:00"
    :hours="8"
    compensation="compOff"
    reason="Release support"
    status="pending"
    @onWithdraw="onWithdraw"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onWithdraw = () => console.log('withdraw')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When overtimeNo is empty the overtime number and copy button are hidden; when applicant is empty the applicant is hidden; when startTime, endTime and hours are all empty the time area is hidden, and an empty startTime or endTime shows "-" in its place. A numeric hours is shown with the "hours" unit (e.g. 8 hours), a string hours is shown as is, and a negative or non-finite number is hidden. compensation shows "Overtime pay" for pay and "Comp off" for compOff, and the compensation row is hidden when it is empty or invalid. When reason is empty the reason is hidden; the reason shows at most 2 lines with an ellipsis.

While pending in the applicant view (isApprover is false), clicking the withdraw button emits onWithdraw; while pending in the approver view (isApprover is true), clicking the approve button emits onApprove and clicking the reject button emits onReject; in other statuses, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Overtime Number

Clicking the copy button copies the overtime number with `uni.setClipboardData` and emits onCopy with the overtime number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Approver View

```vue
<template>
  <see-overtime-card
    title="Weekday overtime"
    overtime-no="JB202612250002"
    applicant="Li Si"
    start-time="2026-12-25 19:00"
    end-time="2026-12-25 22:00"
    hours="3 hours"
    compensation="pay"
    reason="Urgent fix for a production issue"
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

isApprover only affects the buttons in the pending status; in the approved, rejected and canceled statuses both views show a "View details" button.

## Status

```vue
<template>
  <see-overtime-card title="Holiday overtime" overtime-no="JB202612250003" applicant="Wang Wu" :hours="6" compensation="pay" status="approved" @onDetail="onDetail" />
  <see-overtime-card title="Night overtime" overtime-no="JB202612240004" applicant="Zhao Liu" :hours="3.5" compensation="compOff" status="rejected" @onDetail="onDetail" />
  <see-overtime-card title="Weekend overtime" overtime-no="JB202612250005" applicant="Zhang San" :hours="4" status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Pending" for pending, "Approved" for approved, "Rejected" for rejected and "Canceled" for canceled. The pending status shows a "Withdraw" button in the applicant view and "Reject" and "Approve" buttons in the approver view; the approved, rejected and canceled statuses show a "View details" button. An invalid status falls back to pending. Use withdrawText, approveText, rejectText and detailText to customize the button texts.

The exposed withdraw emits onWithdraw only in the pending status, in the applicant view and when not disabled; the exposed approve and reject emit onApprove and onReject only in the pending status, in the approver view and when not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-overtime-card title="Weekend overtime" overtime-no="JB202612250006" applicant="Zhang San" :hours="4" status="pending" :is-show-actions="false" />
  <see-overtime-card title="Weekend overtime" overtime-no="JB202612250006" applicant="Zhang San" :hours="4" status="pending" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Overtime title |
| `overtimeNo` | `string` | `''` | Overtime number; hidden when empty |
| `applicant` | `string` | `''` | Applicant; hidden when empty |
| `startTime` | `string` | `''` | Start time text; shows - when empty |
| `endTime` | `string` | `''` | End time text; shows - when empty |
| `hours` | `number \| string` | `''` | Overtime hours; a number is shown with the "hours" unit, a string is shown as is; hidden when empty, negative or non-finite |
| `compensation` | `'pay' \| 'compOff' \| ''` | `''` | Compensation type; pay is overtime pay, compOff is comp off; hidden when empty or invalid |
| `reason` | `string` | `''` | Overtime reason; hidden when empty; shows at most 2 lines with an ellipsis |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'canceled'` | `'pending'` | Status; invalid values fall back to pending |
| `isApprover` | `boolean` | `false` | Whether this is the approver view; while pending shows reject and approve buttons, otherwise shows the withdraw button |
| `withdrawText` | `string` | `''` | Custom withdraw button text; the built-in text is used when empty |
| `approveText` | `string` | `''` | Custom approve button text; the built-in text is used when empty |
| `rejectText` | `string` | `''` | Custom reject button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy overtime number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (while pending, withdraw for the applicant or reject and approve for the approver; view details otherwise) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Overtime", overtime title, overtime number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onWithdraw` | - | Withdraw button clicked while pending in the applicant view (does not emit onClick; not emitted when disabled) |
| `onApprove` | - | Approve button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onReject` | - | Reject button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: OvertimeCardStatus` | View details button clicked while approved, rejected or canceled (does not emit onClick; not emitted when disabled) |
| `onCopy` | `overtimeNo: string` | Emitted after the overtime number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `OvertimeCardStatus` | Current status (invalid values fall back to pending) |
| `withdraw` | `() => void` | Withdraw (emits onWithdraw only while pending, in the applicant view and not disabled) |
| `approve` | `() => void` | Approve (emits onApprove only while pending, in the approver view and not disabled) |
| `reject` | `() => void` | Reject (emits onReject only while pending, in the approver view and not disabled) |
| `copy` | `() => void` | Copy the overtime number (does nothing when disabled or not copyable) |
