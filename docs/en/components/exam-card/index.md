---
layout: doc
outline: deep
title: ExamCard
titleTemplate: SeeYouUI - ExamCard
description: SeeYouUI component library seeExamCard exam card component
iframeSrc: /pages/seeExamCard/index
---

# ExamCard

Exam card: shows the exam title, exam code (copyable), subject/category, start/end time and duration, question count, score and pass score. Supports upcoming/ongoing/grading/passed/failed/missed statuses; ongoing shows an enter exam button, upcoming shows view details and remind buttons, passed shows a view report button, failed shows view report and retake buttons, missed shows view details and retake buttons, and grading shows a view details button. Useful for online exams, professional certification and course assessment lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-exam-card
    title="Frontend Engineer Certification"
    subject="Frontend"
    exam-code="EX20261226001"
    start-time="2026-12-26 09:00"
    end-time="2026-12-26 11:00"
    :duration="120"
    :question-count="100"
    :pass-score="60"
    status="upcoming"
    @onRemind="onRemind"
    @onDetail="onDetail"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onRemind = (status) => console.log('remind', status)
const onDetail = (status) => console.log('detail', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

subject is hidden when empty; examCode and its copy button are hidden when examCode is empty; the time row is hidden when both startTime and endTime are empty; the duration and question count row is hidden when both duration and questionCount are empty or invalid; the score row is hidden when both score and passScore are empty or invalid.

duration and questionCount accept a number or string: a non-negative finite number or numeric string is floored; duration is shown as "N min" (Chinese: "N 分钟") and question count as "N questions" (Chinese: "N 题"); a non-numeric string is shown as is, and an empty, negative or non-finite value is hidden.

score and passScore accept a number or string: a non-negative finite number or numeric string is shown as the number, a non-numeric string is shown as is, and an empty, negative or non-finite value is hidden.

While ongoing, clicking enter exam emits onEnter; while upcoming, clicking view details emits onDetail and clicking remind emits onRemind; while passed, clicking view report emits onReport; while failed, clicking view report emits onReport and clicking retake emits onRetake; while missed, clicking view details emits onDetail and clicking retake emits onRetake; while grading, clicking view details emits onDetail. Each of these events passes the current status, and button clicks do not emit onClick; clicking elsewhere on the card emits onClick.

## Copy Exam Code

Clicking the copy button copies the exam code through `uni.setClipboardData` and emits onCopy with the exam code after a successful copy; clicking the copy button does not emit onClick. The copy button is hidden when isCopyable is false, and copyText customizes its text. When isDisabled is true the copy button is hidden and calling the exposed copy does nothing.

## Status

```vue
<template>
  <see-exam-card title="Java Programming Final" exam-code="EX20261225003" status="ongoing" @onEnter="onEnter" />
  <see-exam-card title="CET-4 Mock Exam" exam-code="EX20261224006" status="grading" @onDetail="onDetail" />
  <see-exam-card title="Work Safety Assessment" exam-code="EX20261220002" :score="88" :pass-score="60" status="passed" @onReport="onReport" />
  <see-exam-card title="Accounting Qualification Exam" exam-code="EX20261218009" :score="52.5" :pass-score="60" status="failed" @onReport="onReport" @onRetake="onRetake" />
  <see-exam-card title="Project Management Certification" exam-code="EX20261215004" status="missed" @onDetail="onDetail" @onRetake="onRetake" />
</template>

<script setup>
const onEnter = (status) => console.log('enter', status)
const onDetail = (status) => console.log('detail', status)
const onReport = (status) => console.log('report', status)
const onRetake = (status) => console.log('retake', status)
</script>
```

The status tag shows "Upcoming" for upcoming, "Ongoing" for ongoing, "Grading" for grading, "Passed" for passed, "Failed" for failed and "Missed" for missed. ongoing shows the "Enter exam" button; upcoming shows "View details" and "Remind me" buttons; passed shows the "View report" button; failed shows "View report" and "Retake" buttons; missed shows "View details" and "Retake" buttons; grading shows the "View details" button. An invalid status falls back to upcoming. enterText, remindText, reportText, retakeText and detailText customize the button texts.

The exposed enter emits onEnter only while ongoing and not disabled; the exposed remind emits onRemind only while upcoming and not disabled; the exposed report emits onReport only while passed or failed and not disabled; the exposed retake emits onRetake only while failed or missed and not disabled; the exposed detail emits onDetail only while upcoming, missed or grading and not disabled. Otherwise calling them emits nothing.

## Hide Buttons and Disabled

```vue
<template>
  <see-exam-card title="Frontend Engineer Certification" exam-code="EX20261226001" status="upcoming" :is-show-actions="false" />
  <see-exam-card title="Frontend Engineer Certification" exam-code="EX20261226001" status="ongoing" is-disabled />
</template>
```

The action area is hidden when isShowActions is false. When isDisabled is true the action buttons are greyed out and clicks emit nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Exam title |
| `subject` | `string` | `''` | Subject / category; hidden when empty |
| `examCode` | `string` | `''` | Exam code; hidden when empty |
| `startTime` | `string` | `''` | Start time text; the row is hidden when the end time is also empty |
| `endTime` | `string` | `''` | End time text; the row is hidden when the start time is also empty |
| `duration` | `number \| string` | `''` | Duration; a non-negative finite number or numeric string is floored and shown as "N min", a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `questionCount` | `number \| string` | `''` | Question count; a non-negative finite number or numeric string is floored and shown as "N questions", a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `score` | `number \| string` | `''` | Score; a non-negative finite number or numeric string is shown as the number, a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `passScore` | `number \| string` | `''` | Pass score; a non-negative finite number or numeric string is shown as the number, a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `status` | `'upcoming' \| 'ongoing' \| 'grading' \| 'passed' \| 'failed' \| 'missed'` | `'upcoming'` | Status; an invalid value falls back to upcoming |
| `enterText` | `string` | `''` | Custom enter exam button text; built-in text is used when empty |
| `remindText` | `string` | `''` | Custom remind button text; built-in text is used when empty |
| `reportText` | `string` | `''` | Custom view report button text; built-in text is used when empty |
| `retakeText` | `string` | `''` | Custom retake button text; built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy exam code button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (enter exam while ongoing, view details and remind while upcoming, view report while passed, view report and retake while failed, view details and retake while missed, view details while grading) |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks, copy and action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; when empty it joins "Exam", title, exam code and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onEnter` | `status: ExamCardStatus` | Enter exam button clicked while ongoing (does not emit onClick; not emitted when disabled) |
| `onRemind` | `status: ExamCardStatus` | Remind button clicked while upcoming (does not emit onClick; not emitted when disabled) |
| `onReport` | `status: ExamCardStatus` | View report button clicked while passed or failed (does not emit onClick; not emitted when disabled) |
| `onRetake` | `status: ExamCardStatus` | Retake button clicked while failed or missed (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ExamCardStatus` | View details button clicked while upcoming, missed or grading (does not emit onClick; not emitted when disabled) |
| `onCopy` | `examCode: string` | Emitted after the exam code is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ExamCardStatus` | Current status (an invalid value falls back to upcoming) |
| `enter` | `() => void` | Enter exam (emits onEnter only while ongoing and not disabled) |
| `remind` | `() => void` | Remind (emits onRemind only while upcoming and not disabled) |
| `report` | `() => void` | View report (emits onReport only while passed or failed and not disabled) |
| `retake` | `() => void` | Retake (emits onRetake only while failed or missed and not disabled) |
| `detail` | `() => void` | View details (emits onDetail only while upcoming, missed or grading and not disabled) |
| `copy` | `() => void` | Copy the exam code (does nothing when disabled or not copyable) |
