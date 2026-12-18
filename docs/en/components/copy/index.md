---
layout: doc
outline: deep
title: Copy
titleTemplate: SeeYouUI - Copy
description: SeeYouUI SeeCopy clipboard helper
iframeSrc: /pages/seeCopy/index
---

# Copy

Copy text to the clipboard on tap. Supports custom trigger content and success toast.

## Basic Usage

```vue
<template>
  <see-copy text="Text to copy">
    <see-button>Copy</see-button>
  </see-copy>
</template>
```

## Custom Toast

```vue
<template>
  <see-copy
    text="Custom toast content"
    toast-message="Copied to clipboard"
    :toast-duration="2000"
  >
    <text>Tap to copy</text>
  </see-copy>
</template>
```

## Disable Toast / Disabled State

```vue
<see-copy text="silent" :is-show-toast="false">
  <text>Copy without toast</text>
</see-copy>

<see-copy text="disabled" is-disabled>
  <text>Disabled</text>
</see-copy>
```

## Imperative API

```ts
import { seeCopy } from 'see-u-ui'

const success = await seeCopy.copy('Text to copy')
```

## API

### Props

| Prop | Description | Type | Default |
|--------|------|------|--------|
| text | Text to copy | `String` | `''` |
| isShowToast | Show success toast | `Boolean` | `true` |
| toastMessage | Success toast text. Empty uses locale key copy.success (复制成功 in zh-CN, Copied successfully in en) | `String` | `''` |
| toastDuration | Toast duration (ms) | `Number` | `1500` |
| isDisabled | Disable copy | `Boolean` | `false` |
| isHighlight | Highlight on tap | `Boolean` | `false` |

### Events

| Event | Description | Args |
|--------|------|----------|
| onSuccess | Copy succeeded | `(text: string)` |
| onError | Copy failed | `(error: Error)` |
| onClick | Clicked before copy | `(text: string)` |

### Slots

| Slot | Description |
|--------|------|
| default | Custom trigger |

### Imperative

```ts
import { seeCopy } from 'see-u-ui'

/**
 * Copy text to clipboard
 * @param text Text to copy
 * @param options Optional: showToast, toastMessage
 * @returns Promise<boolean> whether the copy succeeded
 */
const success = await seeCopy.copy('Text to copy')
```

### Platform Notes

| Feature | WeChat Mini Program | H5 | App |
|------|-----------|-----|-----|
| text | Yes | Yes | Yes |
| isShowToast | Yes | Yes | Yes |
| toastMessage | Yes | Yes | Yes |
| isHighlight | Yes | Yes | Yes |
| seeCopy.copy() imperative | Yes | Yes | Yes |

On H5, copy prefers navigator.clipboard.writeText() in a secure context, then falls back to document.execCommand('copy'). Outside H5 (mini programs and App), it uses uni.setClipboardData.
