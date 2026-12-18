---
layout: doc
outline: deep
title: PasswordStrength
titleTemplate: SeeYouUI - PasswordStrength
description: SeeYouUI seePasswordStrength password strength meter
iframeSrc: /pages/seePasswordStrength/index
---

# PasswordStrength

Evaluates password strength from length and character classes (lower/upper/digit/symbol), with a segmented bar and level label. Pairs with `SeeInput type="password"` / `SeePasswordInput`.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-input v-model="pwd" type="password" />
  <see-password-strength :password="pwd" @onChange="onChange" />
</template>
```

## Custom Labels

```vue
<template>
  <see-password-strength :password="pwd" :labels="['Poor', 'Fair', 'Good', 'Great']" :bar-height="6" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| password | `string` | `''` | Password string to evaluate |
| labels | `string[]` | `[]` | Custom labels weak→very-strong (length 4) |
| isShowLabel | `boolean` | `true` | Show level label |
| isShowBar | `boolean` | `true` | Show segmented bar |
| barHeight | `number` | `4` | Bar height in px |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the locale pack: `密码强度` in Chinese, `Password strength` in English |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onChange | `(level: 0\|1\|2\|3\|4, score: number)` | Strength changed (score 0–100) |

## Expose

| Field | Type | Description |
|-------|------|-------------|
| level | `0\|1\|2\|3\|4` | Current level |
| score | `number` | Current score |
