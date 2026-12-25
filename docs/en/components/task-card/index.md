---
layout: doc
outline: deep
title: TaskCard
titleTemplate: SeeYouUI - TaskCard
description: SeeYouUI seeTaskCard task card
iframeSrc: /pages/seeTaskCard/index
---

# TaskCard

Task card: shows the task title, description, reward text and completion progress, with todo/doing/claimable/claimed status and an action button. Commonly used for points tasks, new user tasks and growth task lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-task-card
    title="Browse 3 products"
    desc="Resets daily at 00:00"
    reward-text="+20 points"
    :current="1"
    :target="3"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
<\/script>
```

The description and reward tag are hidden when desc and rewardText are empty. When target is greater than 0 a progress bar is shown; the percentage is current divided by target, rounded to an integer and capped at 100. The progress text shows current/target, and current is shown as target when it exceeds target.

Tapping the action button emits onAction with the current status (an invalid status falls back to todo) and does not emit onClick. Tapping the rest of the card emits onClick.

## Number Rules

- current and target are floored and clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0.
- When target is 0 or invalid the progress bar is hidden and the completion percentage is 0.

## Status

```vue
<template>
  <see-task-card title="Share with friends" reward-text="+10 points" :current="1" :target="2" status="doing" />
  <see-task-card title="Complete first order" reward-text="+50 points" :current="1" :target="1" status="claimable" />
  <see-task-card title="Complete profile" reward-text="+5 points" status="claimed" />
</template>
```

The action button text depends on the status: "Go" for todo, "Continue" for doing, "Claim" for claimable and "Claimed" for claimed. In the claimed status the button is greyed out and tapping it does not emit onAction. An invalid status falls back to todo. Use buttonText to customize the button text.

## Hiding the Button and Disabling

```vue
<template>
  <see-task-card title="Browse 3 products" :is-show-button="false" />
  <see-task-card title="Invite 5 friends" :current="2" :target="5" is-disabled />
</template>
```

When isDisabled is true the action button is greyed out and tapping it does not emit onAction, and tapping the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Task title |
| `desc` | `string` | `''` | Task description; hidden when empty |
| `rewardText` | `string` | `''` | Reward text (such as +20 points); hidden when empty |
| `current` | `number` | `0` | Current progress. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `target` | `number` | `0` | Target progress. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; the progress bar shows when greater than 0 |
| `status` | `'todo' \\| 'doing' \\| 'claimable' \\| 'claimed'` | `'todo'` | Status; invalid values fall back to todo |
| `buttonText` | `string` | `''` | Custom button text; uses the built-in text for the status when empty |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the action button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the task label, title and reward text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: TaskCardStatus` | Action button clicked (does not emit onClick; not emitted when claimed or disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `TaskCardStatus` | Current status (invalid values fall back to todo) |
| `current` | `number` | Current progress (floored, 0 or more) |
| `percent` | `number` | Completion percentage (integer from 0 to 100) |
