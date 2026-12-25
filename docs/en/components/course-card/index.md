---
layout: doc
outline: deep
title: CourseCard
titleTemplate: SeeYouUI - CourseCard
description: SeeYouUI component library seeCourseCard course card component
iframeSrc: /pages/seeCourseCard/index
---

# CourseCard

Course card: shows the course title, course code (copyable), instructor, category/tag, schedule/next class, completed/total lessons and a learning progress percentage bar. Supports notStarted/learning/completed/expired statuses; notStarted shows a start button, learning shows a continue button, completed shows review and certificate buttons, and expired shows view details and renew buttons. Useful for online education, corporate training and "my courses" lists in learning centers.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-course-card
    title="Vue 3 from zero to practice"
    course-code="CRS-2026-001"
    instructor="Mr. Zhang"
    category="Frontend"
    schedule="Next class 12-28 19:30"
    :completed-lessons="6"
    :total-lessons="24"
    status="learning"
    @onContinue="onContinue"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onContinue = (status) => console.log('continue', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

When courseCode is empty the course code and copy button are hidden; when both instructor and category are empty that row is hidden; when schedule is empty the schedule is hidden.

The learning progress is the percentage of completed lessons over total lessons, rounded to an integer. completedLessons and totalLessons accept a number or a numeric string; a negative, invalid or empty completedLessons counts as 0, and a value above the total counts as the total; when totalLessons is empty, invalid, non-finite or not greater than 0 the learning progress is hidden. When isShowProgress is false the learning progress is hidden.

While notStarted, clicking the start button emits onStart; while learning, clicking the continue button emits onContinue; while completed, clicking the review button emits onReview and clicking the certificate button emits onCertificate; while expired, clicking the view details button emits onDetail and clicking the renew button emits onRenew. These events carry the current status, and none of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Course Code

Clicking the copy button copies the course code with `uni.setClipboardData` and emits onCopy with the course code after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Status

```vue
<template>
  <see-course-card title="uni-app cross-platform practice" course-code="CRS-2026-002" instructor="Mr. Li" :completed-lessons="0" :total-lessons="16" status="notStarted" @onStart="onStart" />
  <see-course-card title="Advanced TypeScript" course-code="CRS-2026-003" instructor="Mr. Wang" :completed-lessons="18" :total-lessons="18" status="completed" @onReview="onReview" @onCertificate="onCertificate" />
  <see-course-card title="Node.js server development" course-code="CRS-2026-004" instructor="Mr. Zhao" :completed-lessons="5" :total-lessons="20" status="expired" @onDetail="onDetail" @onRenew="onRenew" />
</template>

<script setup>
const onStart = (status) => console.log('start', status)
const onReview = (status) => console.log('review', status)
const onCertificate = (status) => console.log('certificate', status)
const onDetail = (status) => console.log('detail', status)
const onRenew = (status) => console.log('renew', status)
</script>
```

The status label shows "Not started" for notStarted, "Learning" for learning, "Completed" for completed and "Expired" for expired. The notStarted status shows a "Start" button; the learning status shows a "Continue" button; the completed status shows "Review" and "Certificate" buttons; the expired status shows "View details" and "Renew" buttons. An invalid status falls back to notStarted. Use startText, continueText, reviewText, certificateText, detailText and renewText to customize the button texts.

The exposed start emits onStart only while notStarted and not disabled; the exposed continue emits onContinue only while learning and not disabled; the exposed review and certificate emit onReview and onCertificate only while completed and not disabled; the exposed renew emits onRenew only while expired and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-course-card title="Vue 3 from zero to practice" course-code="CRS-2026-005" :completed-lessons="6" :total-lessons="24" status="learning" :is-show-actions="false" />
  <see-course-card title="Vue 3 from zero to practice" course-code="CRS-2026-005" :completed-lessons="6" :total-lessons="24" status="learning" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Course title |
| `courseCode` | `string` | `''` | Course code; hidden when empty |
| `instructor` | `string` | `''` | Instructor; hidden when empty |
| `category` | `string` | `''` | Category / tag; hidden when empty |
| `schedule` | `string` | `''` | Schedule / next class text; hidden when empty |
| `completedLessons` | `number \| string` | `0` | Completed lessons; negative, invalid or empty counts as 0, and a value above the total counts as the total |
| `totalLessons` | `number \| string` | `''` | Total lessons; the learning progress is hidden when empty, invalid, non-finite or not greater than 0 |
| `status` | `'notStarted' \| 'learning' \| 'completed' \| 'expired'` | `'notStarted'` | Status; invalid values fall back to notStarted |
| `startText` | `string` | `''` | Custom start button text; the built-in text is used when empty |
| `continueText` | `string` | `''` | Custom continue button text; the built-in text is used when empty |
| `reviewText` | `string` | `''` | Custom review button text; the built-in text is used when empty |
| `certificateText` | `string` | `''` | Custom certificate button text; the built-in text is used when empty |
| `renewText` | `string` | `''` | Custom renew button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy course code button |
| `isShowProgress` | `boolean` | `true` | Whether to show the learning progress (completed/total lessons and progress percentage bar) |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (start while notStarted, continue while learning, review and certificate while completed, view details and renew while expired) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Course", course title, course code and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onStart` | `status: CourseCardStatus` | Start button clicked while notStarted (does not emit onClick; not emitted when disabled) |
| `onContinue` | `status: CourseCardStatus` | Continue button clicked while learning (does not emit onClick; not emitted when disabled) |
| `onReview` | `status: CourseCardStatus` | Review button clicked while completed (does not emit onClick; not emitted when disabled) |
| `onCertificate` | `status: CourseCardStatus` | Certificate button clicked while completed (does not emit onClick; not emitted when disabled) |
| `onRenew` | `status: CourseCardStatus` | Renew button clicked while expired (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: CourseCardStatus` | View details button clicked while expired (does not emit onClick; not emitted when disabled) |
| `onCopy` | `courseCode: string` | Emitted after the course code is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `CourseCardStatus` | Current status (invalid values fall back to notStarted) |
| `progress` | `number` | Learning progress percentage (integer 0-100; 0 when there is no valid total) |
| `start` | `() => void` | Start (emits onStart only while notStarted and not disabled) |
| `continue` | `() => void` | Continue (emits onContinue only while learning and not disabled) |
| `review` | `() => void` | Review (emits onReview only while completed and not disabled) |
| `certificate` | `() => void` | Certificate (emits onCertificate only while completed and not disabled) |
| `renew` | `() => void` | Renew (emits onRenew only while expired and not disabled) |
| `copy` | `() => void` | Copy the course code (does nothing when disabled or not copyable) |
