---
layout: doc
outline: deep
title: LeaveCard
titleTemplate: SeeYouUI - LeaveCard
description: SeeYouUI component library seeLeaveCard leave card component
iframeSrc: /pages/seeLeaveCard/index
---

# LeaveCard

Leave card: shows the leave type/title, leave number (copyable), applicant, start/end time and duration, and reason. Supports pending/approved/rejected/canceled statuses; while pending, the applicant view shows a withdraw button and the approver view shows reject and approve buttons, and other statuses show a view details button. Useful for enterprise HR leave requests, attendance approvals and OA workflow lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-leave-card
    title="Annual leave"
    leave-no="QJ202612250001"
    applicant="Zhang San"
    start-time="2026-12-28 09:00"
    end-time="2026-12-29 18:00"
    duration="2 days"
    reason="Visiting family"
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

When leaveNo is empty the leave number and copy button are hidden; when applicant is empty the applicant is hidden; when startTime, endTime and duration are all empty the time area is hidden, and when startTime or endTime is empty the corresponding position shows "-". When reason is empty the reason is hidden; the reason shows at most 2 lines with overflow truncated.

While pending in the applicant view (isApprover is false), clicking the withdraw button emits onWithdraw; while pending in the approver view (isApprover is true), clicking the approve button emits onApprove and clicking the reject button emits onReject; in other statuses, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Leave Number

Clicking the copy button copies the leave number with `uni.setClipboardData` and emits onCopy with the leave number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Approver View

```vue
<template>
  <see-leave-card
    title="Sick leave"
    leave-no="QJ202612250002"
    applicant="Li Si"
    start-time="2026-12-25 09:00"
    end-time="2026-12-25 13:00"
    duration="4 hours"
    reason="Feeling unwell, need to see a doctor"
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
  <see-leave-card title="Personal leave" leave-no="QJ202612250003" applicant="Wang Wu" duration="0.5 day" status="approved" @onDetail="onDetail" />
  <see-leave-card title="Time off in lieu" leave-no="QJ202612250004" applicant="Zhao Liu" duration="1 day" status="rejected" @onDetail="onDetail" />
  <see-leave-card title="Marriage leave" leave-no="QJ202612250005" applicant="Zhang San" duration="3 days" status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Pending" for pending, "Approved" for approved, "Rejected" for rejected and "Canceled" for canceled. The pending status shows a "Withdraw" button in the applicant view and "Reject" and "Approve" buttons in the approver view; the approved, rejected and canceled statuses show a "View details" button. An invalid status falls back to pending. Use withdrawText, approveText, rejectText and detailText to customize the button texts.

The exposed withdraw emits onWithdraw only while pending in the applicant view and not disabled; the exposed approve and reject emit onApprove and onReject only while pending in the approver view and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-leave-card title="Annual leave" leave-no="QJ202612250006" applicant="Zhang San" duration="1 day" status="pending" :is-show-actions="false" />
  <see-leave-card title="Annual leave" leave-no="QJ202612250006" applicant="Zhang San" duration="1 day" status="pending" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Leave type/title |
| `leaveNo` | `string` | `''` | Leave number; hidden when empty |
| `applicant` | `string` | `''` | Applicant; hidden when empty |
| `startTime` | `string` | `''` | Start time text; shows - when empty |
| `endTime` | `string` | `''` | End time text; shows - when empty |
| `duration` | `string` | `''` | Duration text (such as 2 days or 4 hours) |
| `reason` | `string` | `''` | Reason; hidden when empty; shows at most 2 lines with overflow truncated |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'canceled'` | `'pending'` | Status; invalid values fall back to pending |
| `isApprover` | `boolean` | `false` | Whether this is the approver view; while pending shows reject and approve buttons, otherwise shows a withdraw button |
| `withdrawText` | `string` | `''` | Custom withdraw button text; the built-in text is used when empty |
| `approveText` | `string` | `''` | Custom approve button text; the built-in text is used when empty |
| `rejectText` | `string` | `''` | Custom reject button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy leave number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (withdraw for the applicant or reject and approve for the approver while pending, view details otherwise) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Leave", leave title, leave number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onWithdraw` | - | Withdraw button clicked while pending in the applicant view (does not emit onClick; not emitted when disabled) |
| `onApprove` | - | Approve button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onReject` | - | Reject button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: LeaveCardStatus` | View details button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `leaveNo: string` | Emitted after the leave number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `LeaveCardStatus` | Current status (invalid values fall back to pending) |
| `withdraw` | `() => void` | Withdraw (emits onWithdraw only while pending in the applicant view and not disabled) |
| `approve` | `() => void` | Approve (emits onApprove only while pending in the approver view and not disabled) |
| `reject` | `() => void` | Reject (emits onReject only while pending in the approver view and not disabled) |
| `copy` | `() => void` | Copy the leave number (does nothing when disabled or not copyable) |
