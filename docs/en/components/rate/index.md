---
layout: doc
outline: deep
title: Rate
titleTemplate: SeeYouUI - Rate
description: SeeYouUI Component Library seeRate component
iframeSrc: /pages/seeRate/index
---

# Rate

> This component is used for rating operations, such as product ratings, service reviews, and similar scenarios.
>
> - Supports half-star rating
> - Supports custom icons and colors
> - Supports clearing selected rating
> - Customizable star count and spacing

::: warning Notice
This component may have slight differences in appearance across platforms. Please refer to the actual effect.
:::

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Bind the rating value via `v-model`, default value is `0`.
- Set the total number of stars via `count`, default is `5`.

```html:line-numbers {}
<see-rate v-model="value" />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(3);
</script>
```

## Half Star Rating

- Set `allowHalf` to `true` to enable half-star rating.

```html:line-numbers {}
<see-rate v-model="value" allowHalf />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(3.5);
</script>
```

## Custom Icons

- Set the active icon via `icon`.
- Set the inactive icon via `voidIcon`.

```html:line-numbers {}
<see-rate v-model="value" icon="♥" voidIcon="♡" />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(3);
</script>
```

## Custom Colors

- Set the active color via `color`.
- Set the inactive color via `voidColor`.

```html:line-numbers {}
<see-rate v-model="value" color="#ff6b00" voidColor="#ddd" />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(4);
</script>
```

## Clearable

- Set `isClearable` to `true` to allow clicking the same rating again to clear it (value resets to `0`).

```html:line-numbers {}
<see-rate v-model="value" isClearable />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(3);
</script>
```

## Disabled State

- Set `isDisabled` to `true` to disable the rate component.
- In disabled state, click events will not trigger, and the style will turn gray or reduce in transparency.

```html:line-numbers {}
<see-rate v-model="value" isDisabled />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(3);
</script>
```

## Readonly State

- Set `isReadonly` to `true` to set the rate component to readonly state.
- In readonly state, click events will not trigger, but the style remains unchanged. Suitable for displaying existing ratings.

```html:line-numbers {}
<see-rate v-model="value" isReadonly />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(4.5);
</script>
```

## API

### Props

| Parameter | Description | Type | Default | Optional Values | Platform Notes |
| --- | --- | --- | --- | --- | --- |
| modelValue | Binding value. The stars use the raw value and are not clamped to 0 through `count`: a value greater than `count` fills every star, and a value less than or equal to 0, or a non-finite value, fills none. When `allowHalf` is false, any positive fraction within a star is shown as a full star; when it is true, any positive fraction within a star is shown as a half star | `number` | `0` | - | - |
| count | Total number of stars | `number` | `5` | Any positive integer | - |
| size | Star size (px) | `number` | `24` | Any positive number | - |
| isDisabled | Whether disabled | `boolean` | `false` | `true`, `false` | - |
| isReadonly | Whether readonly | `boolean` | `false` | `true`, `false` | - |
| allowHalf | Whether to allow half star | `boolean` | `false` | `true`, `false` | - |
| isClearable | Whether to allow clearing | `boolean` | `false` | `true`, `false` | - |
| color | Active color | `string` | - | Any CSS color value | - |
| voidColor | Inactive color | `string` | - | Any CSS color value | - |
| icon | Active icon | `string` | `'★'` | Any character or icon | - |
| voidIcon | Inactive icon | `string` | `'☆'` | Any character or icon | - |
| gap | Star spacing (px) | `number` | `4` | Any positive number | - |
| name | Form field name | `string` | `''` | - | - |

### Events

| Event Name | Description | Callback Parameters |
| --- | --- | --- |
| onChange | Triggered when rating value changes | value: Current rating value |
| update:modelValue | `v-model` update event | `value: number` |

### Expose

| Method | Description | Type |
| ------ | ----------- | ---- |
| currentValue | Get the current rating value | `() => number` |
| isDisabled | Check whether disabled (including parent Form) | `() => boolean` |
| isReadonly | Check whether readonly (including parent Form) | `() => boolean` |

## Keyboard and accessibility

The root has `role="slider"`. `tabindex` is `0` when the control is neither disabled nor readonly, so it can receive focus, and `-1` when it is disabled or readonly. The half-star hit areas have `aria-hidden="true"`.

Keyboard adjustment works on H5 only, and is ignored when disabled or readonly:

- `ArrowRight` / `ArrowUp`: increase by one step. The step is 0.5 when `allowHalf` is true, otherwise 1. If the current value is not on a step, it first snaps to the next step.
- `ArrowLeft` / `ArrowDown`: decrease by one step, with the same step size. If the current value is not on a step, it first snaps to the previous step.
- `Home`: set the value to 0.
- `End`: set the value to `count`.

For keyboard changes, a non-finite `modelValue` is treated as 0, and the result is clamped between 0 and `count`. No update is emitted when the value does not change.
