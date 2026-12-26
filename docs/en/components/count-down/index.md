---
layout: doc
outline: deep
title: CountDown
titleTemplate: SeeYouUI - CountDown
description: SeeYouUI Component Library seeCountDown component
iframeSrc: /pages/seeCountDown/index
---

# CountDown

> Used for verification code countdowns, event countdowns, payment time remaining, and order timeout scenarios.

::: tip Note
This component is implemented based on the `useCountdown` Hook, supporting precise wall-clock time calibration, millisecond-level precision, and custom formatting.
:::

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Set the countdown duration (in milliseconds) via `time`.
- The countdown starts automatically by default.

```html:line-numbers {}
<see-count-down :time="60000" />
```

## Custom Format

- Customize the display format via `format`.
- Supported placeholders: `DD` (days), `HH`/`hh` (hours), `mm` (minutes), `ss` (seconds), `SSS` (milliseconds), and `SS` (centiseconds: the first two digits of the milliseconds padded to three digits). Unpadded `D`, `H`, `h`, `m`, `s`, and `S` are also supported. Placeholders are matched as a whole run of the same letter, so an unknown run such as `sss` stays literal instead of being split into `ss` plus `s`.

```html:line-numbers {}
<!-- Show minutes and seconds only -->
<see-count-down :time="120000" format="mm:ss" />

<!-- Show days -->
<see-count-down :time="86400000" format="DDd HH:mm:ss" />
```

## Separator

- Customize the separator via `separator`, defaults to `:`.
- Only takes effect when `format` is not set.

```html:line-numbers {}
<see-count-down :time="60000" separator="-" />
<see-count-down :time="60000" separator=" " />
```

## Show Days

- Set whether to show days via `showDays`, defaults to `false`.

```html:line-numbers {}
<see-count-down :time="172800000" showDays />
```

## Millisecond Precision

- Enable millisecond-level precision display via `millisecond`.

```html:line-numbers {}
<see-count-down :time="10000" millisecond />
```

## Manual Control

- Set `autoStart` to `false` to disable auto-start.
- Manually control via component instance methods: `start()`, `pause()`, `reset()`.

::: code-group

```vue [Composition]:line-numbers {}
<see-count-down ref="countdownRef" :time="60000" :autoStart="false" />
<button @tap="countdownRef?.start()">Start</button>
<button @tap="countdownRef?.pause()">Pause</button>
<button @tap="countdownRef?.reset()">Reset</button>

<script lang="ts" setup>
import { ref } from 'vue'
const countdownRef = ref()
</script>
```

```vue [Options]:line-numbers {}
<see-count-down ref="countdownRef" :time="60000" :autoStart="false" />
<button @tap="$refs.countdownRef.start()">Start</button>
<button @tap="$refs.countdownRef.pause()">Pause</button>
<button @tap="$refs.countdownRef.reset()">Reset</button>

<script>
export default {
  data() {
    return {}
  }
}
</script>
```

:::

## Server Time

- Pass the server timestamp via `serverTime`, used with `endTime` for precise cross-client countdowns.

```html:line-numbers {}
<see-count-down :serverTime="1700000000000" :endTime="1700003600000" />
```

## Slot Usage

In the Git source, the default slot exposes the same seven fields on H5 and WeChat Mini Programs. For WeChat builds, see the [npm 1.3.3 compatibility notes](/en/config#npm-133). Use `formatted` for the display text and `total` for the remaining time in milliseconds. The `milliseconds` field is the fraction of the current second, from 0 to 999.

```html:line-numbers {}
<see-count-down :time="60000">
  <template #default="{ minutes, seconds }">
    <text>{{ minutes }}m {{ seconds }}s</text>
  </template>
</see-count-down>

<see-count-down :time="60000" format="mm:ss">
  <template #default="{ formatted, total }">
    <text>{{ total > 0 ? formatted : 'Time’s up' }}</text>
  </template>
</see-count-down>
```

## Custom Styling

- Set text color via `textColor`.
- Set font size via `fontSize`.
- Set block-level display via `block`.

```html:line-numbers {}
<see-count-down :time="60000" textColor="#ff0000" fontSize="32rpx" />
<see-count-down :time="60000" block />
```

## Accessibility

- Root `role="timer"` with `aria-atomic="true"`
- `ariaLabel` override; falls back to formatted countdown text
- `ariaLive` defaults to `off` (avoid spam); use `polite` when finish should be announced

## API

### Props

| Parameter   | Description                          | Type      | Default                                     | Optional Values                          | Platform Notes |
| ----------- | ------------------------------------ | --------- | ------------------------------------------- | ---------------------------------------- | -------------- |
| time        | Countdown duration (ms). `NaN`, `Infinity`, a non-number, or a negative value is treated as 0, so the display is `00:00:00` instead of `NaN:NaN:NaN`. A numeric string is converted to a number first | Number    | `0`                                         | Any non-negative integer                 | -              |
| format      | Custom display format                | String    | `''` (auto: `HH:mm:ss` or `DD:HH:mm:ss`)   | String with `DD/HH/mm/ss/SSS`           | -              |
| autoStart   | Whether to auto-start the countdown  | Boolean   | `true`                                      | `true`, `false`                          | -              |
| millisecond | Enable millisecond precision         | Boolean   | `false`                                     | `true`, `false`                          | -              |
| interval    | Countdown interval (ms). `0` selects the automatic interval: 16ms in millisecond mode, 1000ms otherwise. The actual interval is never below 16ms; a positive value below 16 runs at 16ms | Number    | `0` (auto: 16ms for millisecond, 1000ms)    | Any positive integer                     | -              |
| serverTime  | Server timestamp (ms). A non-finite value is treated as not provided, and the current time is used instead | Number    | `undefined`                                 | Any timestamp                            | -              |
| endTime     | End timestamp (ms). When it is a finite number, the remaining time is `endTime - (serverTime ?? now)`, and a negative result is treated as 0. `time` is not used in that case. A non-finite value is treated as not provided | Number    | `undefined`                                 | Any timestamp                            | -              |
| separator   | Separator character                  | String    | `':'`                                       | Any string                               | -              |
| showDays    | Whether to show days                 | Boolean   | `false`                                     | `true`, `false`                          | -              |
| zeroPad     | Whether to zero-pad numbers. The current implementation does not read this prop, so setting it to `false` does not remove padding. The default format is always padded; to show unpadded numbers, use unpadded placeholders in `format`, such as `D`, `H`, `m`, or `s` | Boolean   | `true`                                      | `true`, `false`                          | -              |
| textColor   | Text color                           | String    | `'var(--see-text-color, #303133)'`          | Any CSS color value                      | -              |
| fontSize    | Font size                            | String    | `'28rpx'`                                   | Any CSS font size value                  | -              |
| block       | Whether to display as block          | Boolean   | `false`                                     | `true`, `false`                          | -              |
| ariaLabel    | Accessibility label (falls back to formatted text) | String    | `''`                                       | -                      | All      |
| ariaLive     | aria-live strategy                                 | String    | `'off'`                                   | off / polite / assertive | All      |

### Events

| Event     | Description                              | Callback Parameters                             | Platform Notes |
| --------- | ---------------------------------------- | ----------------------------------------------- | -------------- |
| onChange   | Triggered when days, hours, minutes, or seconds change, and also when milliseconds change if `millisecond` is true. It does not fire again while the displayed value is unchanged | `timeData: { days, hours, minutes, seconds, milliseconds, total }` | -              |
| onFinish  | Triggered when the countdown finishes. Fires only once for the same countdown, and can fire again after `reset` | None                                            | -              |
| onStart   | Triggered when `start` is called, including the automatic start on mount. If the countdown is already running, or the remaining time is 0 or less, timing does not start, but the event is still emitted | None                                            | -              |
| onPause   | Triggered when `pause` is called, even if the countdown is not running | None                                            | -              |
| onReset   | Triggered when `reset` is called. The internal reset caused by a change to `time`, `endTime`, or `serverTime` does not emit it | None                                            | -              |

### Slots

| Slot Name | Description            | Scope Data                                  |
| --------- | ---------------------- | ------------------------------------------- |
| default   | Custom display content | `{ days, hours, minutes, seconds, milliseconds, total, formatted }` |

### Methods

Call via component instance obtained through `ref`.

| Method | Description              | Parameters                          |
| ------ | ------------------------ | ----------------------------------- |
| start  | Start the countdown and emit `onStart`. If it is already running, or the remaining time is 0 or less, timing does not start, but `onStart` is still emitted | None                                |
| pause  | Pause the countdown and emit `onPause`, even if it is not running | None                                |
| reset  | Reset the countdown and stop the timer; it does not start again automatically, and `onReset` is emitted. A numeric argument resets to that duration. With no argument, it returns to the initial duration from when the component was created, not to a later `time`, `endTime`, or `serverTime`. If `endTime` was a number at creation and `serverTime` was not, omitting the duration recalculates from the current time at the call. The result is floored, and a negative value is treated as 0. A numeric argument of `NaN` or `Infinity` is treated as 0 | `time?: number` Optional, reset to specified duration |
| finish | Immediately finish the countdown, set the remaining time to 0, and stop. `onFinish` fires only once if it has not already finished | None                                |

When `time`, `endTime`, or `serverTime` changes, the countdown is reset internally to the new remaining time, and `onReset` is not emitted. If it was running before the change, it keeps counting, but `onStart` is not emitted; it does not continue if the new remaining time is 0 or less. If it was paused, or had never started, it stays stopped.
