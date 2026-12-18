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
| prefix | `string` | `''` | Prefix text (empty uses built-in "I have read and agree to") |
| links | `AgreementLink[]` | `[]` | Agreement links (`{ text, value? }`) |
| separator | `string` | `''` | Separator between links (empty uses built-in) |
| suffix | `string` | `''` | Suffix text |
| checkedColor | `string` | `''` | Checked color |
| isDisabled | `boolean` | `false` | Disabled |
| ariaLabel | `string` | `''` | Accessible label |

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
