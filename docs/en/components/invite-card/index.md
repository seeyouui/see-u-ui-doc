---
layout: doc
outline: deep
title: InviteCard
titleTemplate: SeeYouUI - InviteCard
description: SeeYouUI seeInviteCard invite card
iframeSrc: /pages/seeInviteCard/index
---

# InviteCard

Invite friends card: shows a title, description, invite code (copyable), reward text, number of invited friends, total rewards and target progress, with active/completed/ended status and an invite button. Commonly used for referral campaigns, affiliate promotion and member invitations.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-invite-card
    desc="Invite friends to sign up and both get rewards"
    invite-code="SEE2026"
    reward-text="Earn 20 points for each friend invited"
    :invited="3"
    :reward="60"
    :target="5"
    @onCopy="onCopy"
    @onInvite="onInvite"
    @onClick="onClick"
  />
</template>

<script setup>
const onCopy = (code) => console.log('copy', code)
const onInvite = () => console.log('invite')
const onClick = () => console.log('click')
</script>
```

When title is empty the built-in title "Invite Friends" is used. When inviteCode is empty the code shows - and the copy button is hidden. The description and reward text are hidden when desc and rewardText are empty. When target is greater than 0 a target progress bar is shown; the percentage is invited divided by target, rounded to an integer and capped at 100.

Tapping copy writes the invite code with `uni.setClipboardData` and emits onCopy with the code after the write succeeds. Tapping invite now emits onInvite. Neither emits onClick. Tapping the rest of the card emits onClick.

## Number Rules

- invited and target are floored and clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0.
- reward is clamped to 0 or more and rounded to at most 2 decimals; a value that is not a finite number is treated as 0.
- When target is 0 or invalid the progress bar is hidden and the completion percentage is 0.

## Status

```vue
<template>
  <see-invite-card invite-code="SEE2026" :invited="5" :reward="100" :target="5" status="completed" />
  <see-invite-card invite-code="OLD2025" :invited="2" :target="5" status="expired" />
</template>
```

The copy and invite buttons are shown only in the active status when the card is not disabled. Both are hidden in the completed and expired states. An invalid status falls back to active. Use statusText to customize the status text.

## Hiding Buttons and Disabling

```vue
<template>
  <see-invite-card invite-code="SEE2026" :is-copyable="false" />
  <see-invite-card invite-code="SEE2026" is-disabled />
</template>
```

isCopyable and isShowInvite hide the copy and invite buttons separately. When isDisabled is true both buttons are hidden and tapping the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Title; uses the built-in text when empty |
| `desc` | `string` | `''` | Description; hidden when empty |
| `inviteCode` | `string` | `''` | Invite code; shows - and hides the copy button when empty |
| `rewardText` | `string` | `''` | Reward text; hidden when empty |
| `invited` | `number` | `0` | Number of invited friends. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `reward` | `number` | `0` | Total rewards. Clamped to 0 or more and rounded to at most 2 decimals; a value that is not a finite number is treated as 0 |
| `target` | `number` | `0` | Target number of invites. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; the progress bar shows when greater than 0 |
| `status` | `'active' \\| 'completed' \\| 'expired'` | `'active'` | Status; invalid values fall back to active |
| `statusText` | `string` | `''` | Custom status text; uses the built-in text for the status when empty |
| `copyText` | `string` | `''` | Copy button text; uses the built-in text when empty |
| `inviteText` | `string` | `''` | Invite button text; uses the built-in text when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy button |
| `isShowInvite` | `boolean` | `true` | Whether to show the invite button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and hide the action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the title, invite code and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onCopy` | `code: string` | Emitted after the invite code is written to the clipboard (does not emit onClick) |
| `onInvite` | - | Invite now button clicked (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `InviteCardStatus` | Current status (invalid values fall back to active) |
| `invited` | `number` | Number of invited friends (floored, 0 or more) |
| `percent` | `number` | Target completion percentage (integer from 0 to 100) |
| `copy` | `() => void` | Copy the invite code (same as tapping the copy button; does nothing when copying is unavailable) |
