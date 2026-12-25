---
layout: doc
outline: deep
title: WorkOrderCard
titleTemplate: SeeYouUI - WorkOrderCard
description: SeeYouUI component library seeWorkOrderCard work order card component
iframeSrc: /pages/seeWorkOrderCard/index
---

# WorkOrderCard

Work order card: shows the work order title, order number (copyable), priority (low/medium/high/urgent), category, reporter, assignee, created time, due time and description. Supports open/processing/resolved/closed/canceled statuses; the open status shows accept and start buttons, the processing status shows resolve and complete buttons, and the resolved, closed and canceled statuses show view details and reopen buttons. Useful for customer service tickets, IT service desks, facility repair requests and OA work order lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-work-order-card
    title="Printer cannot connect to the network"
    order-no="WO202612250001"
    priority="high"
    category="IT equipment"
    reporter="Zhang San"
    assignee="Li Si"
    created-time="2026-12-25 09:00"
    due-time="2026-12-26 18:00"
    description="The printer on the 3rd floor cannot connect to the office network"
    status="open"
    @onAccept="onAccept"
    @onStart="onStart"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onAccept = () => console.log('accept')
const onStart = () => console.log('start')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When orderNo is empty the order number and copy button are hidden; when category is empty the category tag is hidden; when reporter, assignee, createdTime or dueTime is empty the corresponding row is hidden; when description is empty the description is hidden, and it shows at most 2 lines with overflow truncated.

While open, clicking the accept button emits onAccept and clicking the start button emits onStart; while processing, clicking the resolve button emits onResolve and clicking the complete button emits onComplete; when resolved, closed or canceled, clicking the view details button emits onDetail and clicking the reopen button emits onReopen, both with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Order Number

Clicking the copy button copies the order number with `uni.setClipboardData` and emits onCopy with the order number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Priority

```vue
<template>
  <see-work-order-card title="Low priority order" order-no="WO202612250006" priority="low" category="Other" status="open" />
  <see-work-order-card title="Medium priority order" order-no="WO202612250007" priority="medium" category="Other" status="open" />
  <see-work-order-card title="Printer cannot connect" order-no="WO202612250001" priority="high" category="IT equipment" status="open" />
  <see-work-order-card title="Projector failure" order-no="WO202612250002" priority="urgent" category="Meeting equipment" status="open" />
</template>
```

The priority tag shows "Priority: Low/Medium/High/Urgent"; high uses the warning color, urgent uses the error color and low uses the secondary text color. An invalid priority falls back to medium.

## Processing

```vue
<template>
  <see-work-order-card
    title="Meeting room projector failure"
    order-no="WO202612250002"
    priority="urgent"
    category="Meeting equipment"
    reporter="Wang Wu"
    assignee="Zhao Liu"
    description="The projector shows no image after power on"
    status="processing"
    @onResolve="onResolve"
    @onComplete="onComplete"
  />
</template>

<script setup>
const onResolve = () => console.log('resolve')
const onComplete = () => console.log('complete')
</script>
```

The exposed resolve and complete emit onResolve and onComplete only in the processing status and when not disabled; calling them otherwise emits nothing.

## Status

```vue
<template>
  <see-work-order-card title="Office software installation" order-no="WO202612250003" priority="medium" status="resolved" @onDetail="onDetail" @onReopen="onReopen" />
  <see-work-order-card title="Access card replacement" order-no="WO202612250004" priority="low" status="closed" @onDetail="onDetail" @onReopen="onReopen" />
  <see-work-order-card title="Desk adjustment request" order-no="WO202612250005" status="canceled" @onDetail="onDetail" @onReopen="onReopen" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
const onReopen = (status) => console.log('reopen', status)
</script>
```

The status label shows "Open" for open, "Processing" for processing, "Resolved" for resolved, "Closed" for closed and "Canceled" for canceled. The open status shows "Accept" and "Start" buttons; the processing status shows "Resolve" and "Complete" buttons; the resolved, closed and canceled statuses show "View details" and "Reopen" buttons. An invalid status falls back to open. Use acceptText, startText, resolveText, completeText, detailText and reopenText to customize the button texts.

The exposed accept and start emit onAccept and onStart only while open and not disabled; the exposed reopen emits onReopen only when resolved, closed or canceled and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-work-order-card title="Printer cannot connect" order-no="WO202612250008" priority="high" status="open" :is-show-actions="false" />
  <see-work-order-card title="Printer cannot connect" order-no="WO202612250008" priority="high" status="open" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Work order title |
| `orderNo` | `string` | `''` | Order number; hidden when empty |
| `priority` | `'low' \| 'medium' \| 'high' \| 'urgent'` | `'medium'` | Priority; invalid values fall back to medium |
| `category` | `string` | `''` | Category; hidden when empty |
| `reporter` | `string` | `''` | Reporter/submitter; hidden when empty |
| `assignee` | `string` | `''` | Assignee; hidden when empty |
| `createdTime` | `string` | `''` | Created time text; hidden when empty |
| `dueTime` | `string` | `''` | Due time text; hidden when empty |
| `description` | `string` | `''` | Description; hidden when empty; shows at most 2 lines with overflow truncated |
| `status` | `'open' \| 'processing' \| 'resolved' \| 'closed' \| 'canceled'` | `'open'` | Status; invalid values fall back to open |
| `acceptText` | `string` | `''` | Custom accept button text; the built-in text is used when empty |
| `startText` | `string` | `''` | Custom start button text; the built-in text is used when empty |
| `resolveText` | `string` | `''` | Custom resolve button text; the built-in text is used when empty |
| `completeText` | `string` | `''` | Custom complete button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `reopenText` | `string` | `''` | Custom reopen button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy order number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (accept and start while open, resolve and complete while processing, view details and reopen when resolved, closed or canceled) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Work order", title, order number, priority text and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAccept` | - | Accept button clicked while open (does not emit onClick; not emitted when disabled) |
| `onStart` | - | Start button clicked while open (does not emit onClick; not emitted when disabled) |
| `onResolve` | - | Resolve button clicked while processing (does not emit onClick; not emitted when disabled) |
| `onComplete` | - | Complete button clicked while processing (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: WorkOrderCardStatus` | View details button clicked when resolved, closed or canceled (does not emit onClick; not emitted when disabled) |
| `onReopen` | `status: WorkOrderCardStatus` | Reopen button clicked when resolved, closed or canceled (does not emit onClick; not emitted when disabled) |
| `onCopy` | `orderNo: string` | Emitted after the order number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `WorkOrderCardStatus` | Current status (invalid values fall back to open) |
| `priority` | `WorkOrderCardPriority` | Current priority (invalid values fall back to medium) |
| `accept` | `() => void` | Accept (emits onAccept only while open and not disabled) |
| `start` | `() => void` | Start (emits onStart only while open and not disabled) |
| `resolve` | `() => void` | Resolve (emits onResolve only while processing and not disabled) |
| `complete` | `() => void` | Complete (emits onComplete only while processing and not disabled) |
| `reopen` | `() => void` | Reopen (emits onReopen only when resolved, closed or canceled and not disabled) |
| `copy` | `() => void` | Copy the order number (does nothing when disabled or not copyable) |
