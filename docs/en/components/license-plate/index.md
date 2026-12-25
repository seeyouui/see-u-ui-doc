---
layout: doc
outline: deep
title: LicensePlate
titleTemplate: SeeYouUI - LicensePlate
description: SeeYouUI seeLicensePlate license plate input
iframeSrc: /pages/seeLicensePlate/index
---

# LicensePlate

License plate cell display and input: province + letter + separator dot + serial, with new-energy 8-character mode, active cell highlight and cell clicks, meant to be driven by a keyboard.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-license-plate
    v-model="plate"
    is-active
    :active-index="active"
    @onCellClick="active = $event"
  />
</template>

<script setup>
import { ref } from 'vue'
const plate = ref('沪A')
const active = ref(2)
</script>
```

## New Energy Plate

```vue
<template>
  <see-license-plate v-model="plate" v-model:is-new-energy="newEnergy" is-new-energy-toggle />
</template>

<script setup>
import { ref } from 'vue'
const plate = ref('京AD12345')
const newEnergy = ref(true)
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string` | `''` | Plate value (v-model; uppercased, spaces and separator dots ignored). The display is truncated to the current maximum length: 7 for a normal plate, 8 for a new-energy plate. Extra characters affect only the display and do not rewrite the bound value. The bound value is truncated only when switching back to a normal plate and the normalized value is longer than 7 |
| isNewEnergy | `boolean` | `false` | New-energy plate (8 characters, supports v-model:is-new-energy) |
| isNewEnergyToggle | `boolean` | `false` | Show the new-energy toggle |
| activeIndex | `number` | `-1` | Highlighted character index (0-based, -1 for none) |
| isActive | `boolean` | `false` | Show the active cell highlight |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| isDisabled | `boolean` | `false` | Disabled |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the localized "License plate" with the current value |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: string)` | Plate changed (v-model) |
| update:isNewEnergy | `(value: boolean)` | New-energy mode changed (switching back trims characters beyond 7) |
| onChange | `(value: string)` | Fired when switching back to a normal plate trims the value |
| onCellClick | `(index: number)` | Character cell clicked (character index; the separator dot does not fire) |
| onFocus | `(index: number)` | Fired together with onCellClick |

## Expose

| Name | Type | Description |
|------|------|-------------|
| isComplete | `boolean` | Whether the plate is fully filled |
| maxLength | `number` | Current maximum length (7 or 8) |
