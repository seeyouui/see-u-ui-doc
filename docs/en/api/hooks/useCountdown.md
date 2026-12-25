---
layout: doc
outline: deep
title: Countdown
titleTemplate: SeeYouUI - Countdown
description: SeeYouUI Component Library Countdown Hook
iframeSrc: /pages/index/index
---

# Countdown (useCountdown)

> `useCountdown` is a Vue composable for countdown management, supporting precise wall-clock time calibration, millisecond-level precision, and custom formatting.
>
> It helps you easily handle: verification code countdowns, event countdowns, payment time remaining, order timeout scenarios, and more.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useCountdown/index.ts)

## Usage

::: code-group

```vue [Basic Usage]
<template>
  <text>{{ formatted }}</text>
  <button @tap="countdown.start()">Start</button>
  <button @tap="countdown.pause()">Pause</button>
  <button @tap="countdown.reset()">Reset</button>
</template>

<script setup>
import { computed } from 'vue'
import { useCountdown, formatCountdown } from 'see-u-ui'

const countdown = useCountdown({
  time: 60000,
  onChange: (timeData) => console.log('Changed:', timeData),
  onFinish: () => console.log('Countdown finished')
})

const formatted = computed(() => formatCountdown(countdown.current.value, 'mm:ss'))
</script>
```

```vue [Server Time Sync]
<script setup>
import { useCountdown } from 'see-u-ui'

// Use server timestamp for cross-client consistency
const countdown = useCountdown({
  serverTime: 1700000000000,
  endTime: 1700003600000,  // Ends in 1 hour
  onFinish: () => console.log('Event ended')
})
</script>
```

```vue [Millisecond Precision]
<script setup>
import { useCountdown } from 'see-u-ui'

const countdown = useCountdown({
  time: 10000,
  millisecond: true,
  onChange: (timeData) => {
    console.log(`${timeData.seconds}.${timeData.milliseconds}`)
  }
})
</script>
```

:::

## Format Rules

`formatCountdown` supports the following placeholders:

| Placeholder | Description              | Example |
| ----------- | ------------------------ | ------- |
| `DD`        | Days (zero-padded)       | `01`    |
| `D`         | Days                     | `1`     |
| `HH`        | Hours (zero-padded)      | `02`    |
| `H`         | Hours                    | `2`     |
| `mm`        | Minutes (zero-padded)    | `05`    |
| `m`         | Minutes                  | `5`     |
| `ss`        | Seconds (zero-padded)    | `09`    |
| `s`         | Seconds                  | `9`     |
| `SSS`       | Milliseconds (zero-padded) | `012` |
| `S`         | Milliseconds             | `12`    |

## API

### `useCountdown(options)`

**Countdown management Hook**

| Parameter           | Type                        | Default     | Description                                            |
| ------------------- | --------------------------- | ----------- | ------------------------------------------------------ |
| options.time        | `number`                    | `0`         | Countdown duration (ms). Used when `endTime` is not a number; a negative value is treated as 0 |
| options.interval    | `number`                    | `auto`      | Countdown interval (ms), 16ms for millisecond, 1000ms otherwise. The actual interval is at least 16ms; a smaller value is treated as 16ms |
| options.millisecond | `boolean`                   | `false`     | Enable millisecond precision                           |
| options.serverTime  | `number`                    | `undefined` | Server current timestamp (ms)                          |
| options.endTime     | `number`                    | `undefined` | End timestamp (ms). When it is a number, the remaining time is `endTime - (serverTime if serverTime is a number, otherwise the current time)`, clamped to at least 0, and `time` is ignored |
| options.onChange     | `(timeData) => void`        | `undefined` | Countdown change callback. Fires when days, hours, minutes, or seconds change, and also when milliseconds change if `millisecond` is true. It does not fire again while the displayed value is unchanged |
| options.onFinish    | `() => void`                | `undefined` | Countdown finish callback. Fires only once for the same countdown, and can fire again after `reset` |

**Returns:**

| Property/Method | Type                    | Description                              |
| --------------- | ----------------------- | ---------------------------------------- |
| current         | `Ref<CountdownTimeData>` | Current countdown data                   |
| isRunning       | `Ref<boolean>`          | Whether running                          |
| start           | `() => void`            | Start countdown. Does nothing when it is already running, or when the remaining time is 0 or less |
| pause           | `() => void`            | Pause countdown                          |
| reset           | `(time?: number) => void` | Reset countdown and stop the timer; it does not start again automatically. A numeric argument resets to that duration; otherwise the initial rule is applied again. If no duration is passed, `endTime` is a number, and `serverTime` is not a number, the remaining time is recalculated from the current time at the call. The result is floored, and a negative value is treated as 0 |
| finish          | `() => void`            | Immediately finish countdown, set the remaining time to 0, and stop. `onFinish` fires only once if it has not already finished |
| cleanup         | `() => void`            | Cleanup timer. It clears the timer and sets `isRunning` to `false`, keeps the current remaining time, and does not call `onFinish`. It behaves the same as `pause` |

---

### `parseCountdownTime(time)`

**Parse countdown data**

| Parameter | Type     | Description                    |
| --------- | -------- | ------------------------------ |
| time      | `number` | Remaining time (ms)            |

**Returns:** `CountdownTimeData`

---

### `formatCountdown(timeData, format?)`

**Format countdown display**

| Parameter | Type                | Default       | Description      |
| --------- | ------------------- | ------------- | ---------------- |
| timeData  | `CountdownTimeData` | —             | Countdown data   |
| format    | `string`            | `'HH:mm:ss'` | Format template  |

**Returns:** `string`

---

### `CountdownTimeData`

```typescript
interface CountdownTimeData {
  days: number         // Days
  hours: number        // Hours
  minutes: number      // Minutes
  seconds: number      // Seconds
  milliseconds: number // Milliseconds
  total: number        // Total remaining milliseconds
}
```
