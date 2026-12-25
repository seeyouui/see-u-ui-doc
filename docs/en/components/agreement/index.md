---
layout: doc
outline: deep
title: Agreement
titleTemplate: SeeYouUI - Agreement
description: SeeYouUI seeAgreement consent checkbox row
iframeSrc: /pages/seeAgreement/index
---

# Agreement

Consent checkbox row: checkbox + prefix text + clickable agreement links, with `shake` to hint when unchecked. Common on login, sign-up and order confirmation.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-agreement
    v-model="agreed"
    :links="[{ text: 'Terms of Service' }, { text: 'Privacy Policy' }]"
    @onLinkClick="onLink"
  />
</template>
```

## Shake When Unchecked

```vue
<template>
  <see-agreement ref="agreeRef" v-model="agreed" :links="[{ text: 'Terms of Service' }]" />
  <see-button @click="submit">Submit</see-button>
</template>

<script setup>
import { ref } from 'vue'
const agreed = ref(false)
const agreeRef = ref()
const submit = () => {
  if (!agreed.value) agreeRef.value?.shake()
}
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `boolean` | `false` | Checked state (v-model) |
| prefix | `string` | `''` | Prefix text. Empty uses the locale pack: `我已阅读并同意` in Chinese, `I have read and agree to ` in English |
| links | `AgreementLink[]` | `[]` | Agreement links (`{ text, value? }`) |
| separator | `string` | `''` | Separator between links. Empty uses the locale pack: `、` in Chinese, ` and ` in English |
| suffix | `string` | `''` | Suffix text |
| checkedColor | `string` | `''` | Checked color |
| isDisabled | `boolean` | `false` | Disabled |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the non-empty prefix, link texts and suffix with spaces |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: boolean)` | Checked state changed (v-model) |
| onChange | `(value: boolean)` | Checked state changed |
| onLinkClick | `(link: AgreementLink, index: number)` | Agreement link clicked (does not toggle) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| toggle | `() => void` | Toggle checked state |
| shake | `() => void` | Shake hint (call when unchecked) |

::: info Keyboard
On H5 the checkbox is focusable with Tab (`tabindex` is `0`, or `-1` when disabled so it leaves the tab order). When focused, Space or Enter toggles the checked state, and Space does not scroll the page. Keyboard toggles emit `update:modelValue` and `onChange`, the same as a tap.
:::
