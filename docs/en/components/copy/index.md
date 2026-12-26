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

When using both APIs in one `<script setup>` page, alias the helper to `clipboard`. Otherwise Vue may treat the local `seeCopy` object as the `<see-copy>` component and leave the slot empty.

The example uses the Git source. In the JavaScript starter with `see-u-ui@1.3.3`, use `import { copy as clipboard } from 'see-u-ui/src/components/see-copy/index.ts'` to avoid loading the [full package in WeChat Mini Programs](/en/config#npm-133).

```vue
<script setup>
import { seeCopy as clipboard } from '@/uni_modules/see-u-ui'

const copyCode = () => clipboard.copy('A123')
</script>

<template>
  <see-copy text="A123"><text>A123</text></see-copy>
  <see-button title="Copy code" @click="copyCode" />
</template>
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
import { seeCopy as clipboard } from '@/uni_modules/see-u-ui'

/**
 * Copy text to clipboard
 * @param text Text to copy
 * @param options Optional: showToast, toastMessage
 * @returns Promise<boolean> whether the copy succeeded
 */
const success = await clipboard.copy('Text to copy')
```

### Platform Notes

| Feature | WeChat Mini Program | H5 | App |
|------|-----------|-----|-----|
| text | Yes | Yes | Yes |
| isShowToast | Yes | Yes | Yes |
| toastMessage | Yes | Yes | Yes |
| isHighlight | Yes | Yes | Yes |
| seeCopy.copy() imperative | Yes | Yes | Yes |

In the Git source, `<see-copy>`, `clipboard.copy()` and `useCopy` share the same H5 fallback. They try `navigator.clipboard.writeText()` in a secure context. If it is unavailable or fails, they try `document.execCommand('copy')` and remove the temporary text area even on failure. In `see-u-ui@1.3.3`, the component skips the fallback when `navigator.clipboard` is missing.

Mini Programs and App use `uni.setClipboardData`. To show a custom message, disable the built-in toast and check the method’s boolean result or listen for `@on-success` and `@on-error`.
