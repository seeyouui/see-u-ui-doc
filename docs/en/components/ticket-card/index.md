---
layout: doc
outline: deep
title: TicketCard
titleTemplate: SeeYouUI - TicketCard
description: SeeYouUI seeTicketCard ticket card
iframeSrc: /pages/seeTicketCard/index
---

# TicketCard

Ticket card: shows the title, session, time, venue, seat and grouped ticket code, with unused/used/expired/refunded status, copy ticket code, a use button and primary/orange/dark themes. Commonly used for movie tickets, show tickets and admission orders.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-ticket-card
    title="Interstellar Re-release"
    subtitle="IMAX 3D"
    time="2026-12-31 19:30"
    venue="Wanda Cinema Hall 3"
    seat="Row 6 Seat 8"
    code="TK20261231001"
    @onAction="onAction"
    @onCopy="onCopy"
  />
</template>

<script setup>
const onAction = () => console.log('action')
const onCopy = (code) => console.log(code)
<\/script>
```

The ticket code is shown in groups of 4 after whitespace is removed. Tapping the copy button writes the raw ticket code with `uni.setClipboardData` and emits onCopy on success. Tapping the use button emits onAction. Neither emits onClick. When subtitle, time, venue, seat or code is empty, the corresponding content is hidden.

## Status and Theme

```vue
<template>
  <see-ticket-card title="City Music Festival" status="used" code="MF88001234" theme="orange" />
  <see-ticket-card title="Aquarium Ticket" status="expired" code="AQ55667788" />
  <see-ticket-card title="Concert VIP" status="refunded" code="VIP00000001" theme="dark" />
</template>
```

When status is used, expired or refunded, the use button is hidden. An invalid status falls back to unused, and an invalid theme falls back to primary.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Ticket title |
| `subtitle` | `string` | `''` | Subtitle (such as session or ticket type); hidden when empty |
| `time` | `string` | `''` | Usage time; hidden when empty |
| `venue` | `string` | `''` | Venue; hidden when empty |
| `seat` | `string` | `''` | Seat; hidden when empty |
| `code` | `string` | `''` | Ticket code (shown in groups of 4); the code area is hidden when empty |
| `status` | `'unused' \\| 'used' \\| 'expired' \\| 'refunded'` | `'unused'` | Status; invalid values fall back to unused |
| `isActionable` | `boolean` | `true` | Whether to show the action button (only shown when unused) |
| `actionText` | `string` | `''` | Action button text; uses the built-in text when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy ticket code button |
| `theme` | `'primary' \\| 'orange' \\| 'dark'` | `'primary'` | Theme; invalid values fall back to primary |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from title and status text with a space when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | - | Use button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `(code: string)` | Emitted after the ticket code is copied, with the raw ticket code (does not emit onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `TicketCardStatus` | Current status (invalid values fall back to unused) |
| `formattedCode` | `string` | Ticket code shown in groups |
| `copy` | `() => void` | Copy the ticket code |
