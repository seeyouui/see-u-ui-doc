---
layout: doc
outline: deep
title: ApprovalCard
titleTemplate: SeeYouUI - ApprovalCard
description: SeeYouUI component library seeApprovalCard approval card component
iframeSrc: /pages/seeApprovalCard/index
---

# ApprovalCard

Approval card: shows the approval title, approval number (copyable), applicant, application time, amount and reason. Supports pending/approved/rejected/withdrawn statuses; while pending it shows reject and approve buttons, and for other statuses it shows a view details button. Useful for OA approvals, expense reimbursement and SaaS workflows.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-approval-card
    title="Travel expense claim"
    approval-no="SP202612250001"
    applicant="Zhang San"
    apply-time="2026-12-25 10:00"
    :amount="1280.5"
    reason="Transport and hotel for a Shanghai business trip"
    status="pending"
    @onApprove="onApprove"
    @onReject="onReject"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onApprove = () => console.log('approve')
const onReject = () => console.log('reject')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When approvalNo is empty the approval number and copy button are hidden; when applicant is empty the applicant is hidden; when applyTime is empty the application time is hidden. The amount is hidden when the normalized amount is 0; when currency is an empty string only the amount number is shown. When the applicant, application time and amount are all hidden, the info block is hidden. When reason is empty the reason is hidden; the reason shows at most 2 lines and the overflow is truncated with an ellipsis.

While pending, clicking the approve button emits onApprove and clicking the reject button emits onReject; for other statuses, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking the rest of the card emits onClick.

## Copying the Approval Number

Clicking the copy button copies the approval number with `uni.setClipboardData` and emits onCopy with the approval number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Amount Rules

- amount is converted to a number; negative values are treated as 0, and values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0.
- decimals is converted to a number, then floored and clamped to the range 0-4; values that cannot be converted to a finite number are treated as 2. The amount is rounded to decimals decimal places.

## Status

```vue
<template>
  <see-approval-card title="Purchase request" approval-no="SP202612250002" applicant="Li Si" :amount="5600" status="approved" @onDetail="onDetail" />
  <see-approval-card title="Leave request" approval-no="SP202612250003" applicant="Wang Wu" status="rejected" @onDetail="onDetail" />
  <see-approval-card title="Seal request" approval-no="SP202612250004" applicant="Zhao Liu" status="withdrawn" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Pending" for pending, "Approved" for approved, "Rejected" for rejected and "Withdrawn" for withdrawn. The pending status shows "Reject" and "Approve" buttons, and the approved, rejected and withdrawn statuses show a "View details" button. An invalid status falls back to pending. Use approveText, rejectText and detailText to customize the button texts.

The exposed approve and reject emit onApprove and onReject only while the status is pending and the card is not disabled; calling them in other statuses emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-approval-card title="Payment request" approval-no="SP202612250005" :amount="9800" status="pending" :is-show-actions="false" />
  <see-approval-card title="Payment request" approval-no="SP202612250005" :amount="9800" status="pending" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Approval title |
| `approvalNo` | `string` | `''` | Approval number; hidden when empty |
| `applicant` | `string` | `''` | Applicant; hidden when empty |
| `applyTime` | `string` | `''` | Application time text; hidden when empty |
| `amount` | `number \| string` | `0` | Amount. Negative values are treated as 0; non-finite values are treated as 0; hidden when 0 after normalization |
| `decimals` | `number \| string` | `2` | Amount decimal places. Floored and clamped to 0-4; non-finite values are treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `reason` | `string` | `''` | Reason; hidden when empty; shows at most 2 lines with overflow truncated |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'withdrawn'` | `'pending'` | Status; invalid values fall back to pending |
| `approveText` | `string` | `''` | Custom approve button text; the built-in text is used when empty |
| `rejectText` | `string` | `''` | Custom reject button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy approval number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (reject and approve while pending, view details otherwise) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Approval", approval title, approval number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onApprove` | - | Approve button clicked (does not emit onClick; not emitted when disabled) |
| `onReject` | - | Reject button clicked (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ApprovalCardStatus` | View details button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `approvalNo: string` | Emitted after the approval number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ApprovalCardStatus` | Current status (invalid values fall back to pending) |
| `amount` | `number` | Normalized amount |
| `approve` | `() => void` | Approve (emits onApprove only while pending and not disabled) |
| `reject` | `() => void` | Reject (emits onReject only while pending and not disabled) |
| `copy` | `() => void` | Copy the approval number (does nothing when disabled or not copyable) |
