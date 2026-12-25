---
layout: doc
outline: deep
title: TripCard
titleTemplate: SeeYouUI - TripCard
description: SeeYouUI component library seeTripCard business trip card component
iframeSrc: /pages/seeTripCard/index
---

# TripCard

Business trip card: shows the trip title, trip number (copyable), applicant, departure and destination cities, start/end dates and duration, transport, budget and purpose. Supports pending/approved/rejected/ongoing/completed/canceled statuses; while pending, the applicant view shows a withdraw button and the approver view shows reject and approve buttons, and other statuses show a view details button. Useful for enterprise OA business trip requests, travel approvals and trip lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-trip-card
    title="Shanghai client visit"
    trip-no="CC202612250001"
    applicant="Zhang San"
    departure="Beijing"
    destination="Shanghai"
    start-date="2026-12-28"
    end-date="2026-12-30"
    duration="3 days"
    transport="High-speed rail"
    budget="¥3,500.00"
    reason="Visit a key client"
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

When tripNo is empty the trip number and copy button are hidden; when applicant is empty the applicant is hidden; when departure and destination are both empty the route is hidden, and when one of them is empty the corresponding position shows "-"; when startDate, endDate and duration are all empty the date area is hidden, and when startDate or endDate is empty the corresponding position shows "-". When transport or budget is empty the transport or budget is hidden; when reason is empty the purpose is hidden, and it shows at most 2 lines with overflow truncated.

While pending in the applicant view (isApprover is false), clicking the withdraw button emits onWithdraw; while pending in the approver view (isApprover is true), clicking the approve button emits onApprove and clicking the reject button emits onReject; in other statuses, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Trip Number

Clicking the copy button copies the trip number with `uni.setClipboardData` and emits onCopy with the trip number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Approver View

```vue
<template>
  <see-trip-card
    title="Shenzhen tech exchange"
    trip-no="CC202612250002"
    applicant="Li Si"
    departure="Guangzhou"
    destination="Shenzhen"
    start-date="2026-12-26"
    end-date="2026-12-26"
    duration="1 day"
    transport="Intercity train"
    budget="¥800.00"
    reason="Attend a tech exchange"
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

isApprover only affects the buttons in the pending status; in the approved, rejected, ongoing, completed and canceled statuses both views show a "View details" button.

## Status

```vue
<template>
  <see-trip-card title="Hangzhou project review" trip-no="CC202612250003" departure="Shanghai" destination="Hangzhou" duration="3 days" status="approved" @onDetail="onDetail" />
  <see-trip-card title="Chengdu supplier visit" trip-no="CC202612250004" departure="Chongqing" destination="Chengdu" duration="4 days" status="ongoing" @onDetail="onDetail" />
  <see-trip-card title="Nanjing expo" trip-no="CC202612250005" departure="Beijing" destination="Nanjing" duration="2 days" status="completed" @onDetail="onDetail" />
  <see-trip-card title="Wuhan training" trip-no="CC202612250006" departure="Changsha" destination="Wuhan" duration="2 days" status="rejected" @onDetail="onDetail" />
  <see-trip-card title="Xi'an research" trip-no="CC202612250007" duration="1 day" status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Pending" for pending, "Approved" for approved, "Rejected" for rejected, "Ongoing" for ongoing, "Completed" for completed and "Canceled" for canceled. The pending status shows a "Withdraw" button in the applicant view and "Reject" and "Approve" buttons in the approver view; the approved, rejected, ongoing, completed and canceled statuses show a "View details" button. An invalid status falls back to pending. Use withdrawText, approveText, rejectText and detailText to customize the button texts.

The exposed withdraw emits onWithdraw only while pending in the applicant view and not disabled; the exposed approve and reject emit onApprove and onReject only while pending in the approver view and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-trip-card title="Shanghai client visit" trip-no="CC202612250008" departure="Beijing" destination="Shanghai" duration="3 days" status="pending" :is-show-actions="false" />
  <see-trip-card title="Shanghai client visit" trip-no="CC202612250008" departure="Beijing" destination="Shanghai" duration="3 days" status="pending" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Trip title |
| `tripNo` | `string` | `''` | Trip number; hidden when empty |
| `applicant` | `string` | `''` | Applicant; hidden when empty |
| `departure` | `string` | `''` | Departure city; the route is hidden when both cities are empty, shows - when empty |
| `destination` | `string` | `''` | Destination city; the route is hidden when both cities are empty, shows - when empty |
| `startDate` | `string` | `''` | Start date text; shows - when empty |
| `endDate` | `string` | `''` | End date text; shows - when empty |
| `duration` | `string` | `''` | Duration text (such as 3 days) |
| `transport` | `string` | `''` | Transport; hidden when empty |
| `budget` | `string` | `''` | Budget text; hidden when empty |
| `reason` | `string` | `''` | Purpose; hidden when empty; shows at most 2 lines with overflow truncated |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'ongoing' \| 'completed' \| 'canceled'` | `'pending'` | Status; invalid values fall back to pending |
| `isApprover` | `boolean` | `false` | Whether this is the approver view; while pending shows reject and approve buttons, otherwise shows a withdraw button |
| `withdrawText` | `string` | `''` | Custom withdraw button text; the built-in text is used when empty |
| `approveText` | `string` | `''` | Custom approve button text; the built-in text is used when empty |
| `rejectText` | `string` | `''` | Custom reject button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy trip number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (withdraw for the applicant or reject and approve for the approver while pending, view details otherwise) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Business trip", trip title, trip number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onWithdraw` | - | Withdraw button clicked while pending in the applicant view (does not emit onClick; not emitted when disabled) |
| `onApprove` | - | Approve button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onReject` | - | Reject button clicked while pending in the approver view (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: TripCardStatus` | View details button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `tripNo: string` | Emitted after the trip number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `TripCardStatus` | Current status (invalid values fall back to pending) |
| `withdraw` | `() => void` | Withdraw (emits onWithdraw only while pending in the applicant view and not disabled) |
| `approve` | `() => void` | Approve (emits onApprove only while pending in the approver view and not disabled) |
| `reject` | `() => void` | Reject (emits onReject only while pending in the approver view and not disabled) |
| `copy` | `() => void` | Copy the trip number (does nothing when disabled or not copyable) |
