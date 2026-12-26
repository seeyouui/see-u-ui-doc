---
layout: doc
outline: deep
title: CountDown 倒计时
titleTemplate: SeeYouUI - CountDown 倒计时
description: SeeYouUI 组件库 seeCountDown 倒计时组件
iframeSrc: /pages/seeCountDown/index
---

# CountDown 倒计时

> 用于验证码倒计时、活动倒计时、支付剩余时间和订单超时关闭等场景。

::: tip 说明
该组件基于 `useCountdown` Hook 实现，支持精确的挂钟时间校准、毫秒级精度和自定义格式化。
:::

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `time` 设置倒计时时长（毫秒）。
- 默认自动开始倒计时。

```html:line-numbers {}
<see-count-down :time="60000" />
```

## 自定义格式

- 通过 `format` 自定义显示格式。
- 支持的占位符：`DD`（天）、`HH`/`hh`（时）、`mm`（分）、`ss`（秒）、`SSS`（毫秒）、`SS`（百分之一秒，取毫秒三位补零后的前两位）。不补零的 `D`、`H`、`h`、`m`、`s`、`S` 也可以使用。占位符按连续相同字母整体匹配：`sss` 这类未知写法原样显示，不会拆成 `ss` 加 `s`。

```html:line-numbers {}
<!-- 仅显示分秒 -->
<see-count-down :time="120000" format="mm:ss" />

<!-- 显示天数 -->
<see-count-down :time="86400000" format="DD天HH时mm分ss秒" />
```

## 分隔符

- 通过 `separator` 自定义分隔符，默认为 `:`。
- 仅在未设置 `format` 时生效。

```html:line-numbers {}
<see-count-down :time="60000" separator="-" />
<see-count-down :time="60000" separator=" " />
```

## 显示天数

- 通过 `showDays` 设置是否显示天数，默认为 `false`。

```html:line-numbers {}
<see-count-down :time="172800000" showDays />
```

## 毫秒级精度

- 通过 `millisecond` 开启毫秒级精度显示。

```html:line-numbers {}
<see-count-down :time="10000" millisecond />
```

## 手动控制

- 设置 `autoStart` 为 `false` 关闭自动开始。
- 通过组件实例调用 `start()`、`pause()`、`reset()` 方法手动控制。

::: code-group

```vue [组合式]:line-numbers {}
<see-count-down ref="countdownRef" :time="60000" :autoStart="false" />
<button @tap="countdownRef?.start()">开始</button>
<button @tap="countdownRef?.pause()">暂停</button>
<button @tap="countdownRef?.reset()">重置</button>

<script lang="ts" setup>
import { ref } from 'vue'
const countdownRef = ref()
</script>
```

```vue [选项式]:line-numbers {}
<see-count-down ref="countdownRef" :time="60000" :autoStart="false" />
<button @tap="$refs.countdownRef.start()">开始</button>
<button @tap="$refs.countdownRef.pause()">暂停</button>
<button @tap="$refs.countdownRef.reset()">重置</button>

<script>
export default {
  data() {
    return {}
  }
}
</script>
```

:::

## 服务端时间

- 通过 `serverTime` 传入服务端当前时间戳，配合 `endTime` 使用，可实现跨客户端的精确倒计时。

```html:line-numbers {}
<see-count-down :serverTime="1700000000000" :endTime="1700003600000" />
```

## 插槽用法

Git 源码在 H5 和微信小程序上均通过默认插槽提供下表中的七个字段。编译微信小程序时请留意 [npm 1.3.3 的兼容性说明](/config#npm-133)。可直接用 `formatted` 显示格式化后的时间，用 `total` 判断剩余总毫秒数。`milliseconds` 只表示当前秒内的毫秒部分，取值为 0 至 999。

```html:line-numbers {}
<see-count-down :time="60000">
  <template #default="{ minutes, seconds }">
    <text>{{ minutes }}分{{ seconds }}秒</text>
  </template>
</see-count-down>

<see-count-down :time="60000" format="mm:ss">
  <template #default="{ formatted, total }">
    <text>{{ total > 0 ? formatted : '已结束' }}</text>
  </template>
</see-count-down>
```

## 自定义样式

- 通过 `textColor` 设置文字颜色。
- 通过 `fontSize` 设置字体大小。
- 通过 `block` 设置是否为块级显示。

```html:line-numbers {}
<see-count-down :time="60000" textColor="#ff0000" fontSize="32rpx" />
<see-count-down :time="60000" block />
```

## 无障碍

- 根节点 `role="timer"`，`aria-atomic="true"`
- `ariaLabel` 自定义标签；空则回退为格式化后的倒计时文本
- `ariaLive` 默认 `off`（避免倒计时刷屏），需要读出结束态时可设 `polite`

## API

### Props

| 参数名      | 说明                         | 类型      | 默认值                                      | 可选值                  | 平台差异 |
| ----------- | ---------------------------- | --------- | ------------------------------------------- | ---------------------- | -------- |
| time        | 倒计时时长（毫秒）。`NaN`、`Infinity`、非数字或负数时按 0 处理，显示 `00:00:00` 而不是 `NaN:NaN:NaN`。数字字符串会先转成数字 | Number    | `0`                                         | 任意非负整数           | -        |
| format      | 自定义显示格式               | String    | `''`（自动：`HH:mm:ss` 或 `DD:HH:mm:ss`）  | 含 `DD/HH/mm/ss/SSS` 的字符串 | -        |
| autoStart   | 是否自动开始倒计时           | Boolean   | `true`                                      | `true`、`false`        | -        |
| millisecond | 是否开启毫秒级精度           | Boolean   | `false`                                     | `true`、`false`        | -        |
| interval    | 倒计时间隔（毫秒）。`0` 时自动选择：毫秒模式 16ms，普通模式 1000ms。实际间隔不会低于 16ms，小于 16 的正数按 16ms 执行 | Number    | `0`（自动：毫秒模式 16ms，普通模式 1000ms） | 任意正整数             | -        |
| serverTime  | 服务端当前时间戳（毫秒）。非有限数时视为未传入，改用当前时间 | Number    | `undefined`                                 | 任意时间戳             | -        |
| endTime     | 结束时间戳（毫秒）。传入有限数字时，剩余时间按 `endTime - (serverTime ?? 当前时间)` 计算，小于 0 时按 0 处理，此时不再使用 `time`。非有限数时视为未传入 | Number    | `undefined`                                 | 任意时间戳             | -        |
| separator   | 分隔符                       | String    | `':'`                                       | 任意字符串             | -        |
| showDays    | 是否显示天数                 | Boolean   | `false`                                     | `true`、`false`        | -        |
| zeroPad     | 是否补零。当前实现不会读取该属性，设为 `false` 也不会取消补零。默认格式始终补零；需要不补零时，在 `format` 中使用不补零的占位符，如 `D`、`H`、`m`、`s` | Boolean   | `true`                                      | `true`、`false`        | -        |
| textColor   | 文字颜色                     | String    | `'var(--see-text-color, #303133)'`          | 任意 CSS 颜色值        | -        |
| fontSize    | 字体大小                     | String    | `'28rpx'`                                   | 任意 CSS 字体大小值    | -        |
| block       | 是否为块级显示               | Boolean   | `false`                                     | `true`、`false`        | -        |
| ariaLabel    | 无障碍标签（空则用格式化文本） | String    | `''`                                       | -                      | 全部     |
| ariaLive     | aria-live 策略               | String    | `'off'`                                   | off / polite / assertive | 全部     |

### Events

| 事件名    | 说明                         | 回调参数                                  | 平台差异 |
| --------- | ---------------------------- | ----------------------------------------- | -------- |
| onChange   | 天、时、分、秒变化时触发；`millisecond` 为 true 时毫秒变化也会触发。显示值未变化时不重复触发 | `timeData: { days, hours, minutes, seconds, milliseconds, total }` | -        |
| onFinish  | 倒计时结束时触发。同一次倒计时只触发一次，`reset` 之后可以再次触发 | 无                                        | -        |
| onStart   | 调用 `start` 时触发，包括挂载时的自动开始。已经在运行，或剩余时间小于等于 0 时，计时不会开始，但仍会触发 | 无                                        | -        |
| onPause   | 调用 `pause` 时触发，即使当前没有在运行 | 无                                        | -        |
| onReset   | 调用 `reset` 时触发。`time`、`endTime` 或 `serverTime` 变化引起的内部重置不会触发 | 无                                        | -        |

### Slots

| 插槽名  | 说明         | 作用域数据                                |
| ------- | ------------ | ----------------------------------------- |
| default | 自定义显示内容 | `{ days, hours, minutes, seconds, milliseconds, total, formatted }` |

### Methods

通过 `ref` 获取组件实例后调用。

| 方法名 | 说明                   | 参数               |
| ------ | ---------------------- | ------------------ |
| start  | 开始倒计时，并触发 `onStart`。已经在运行，或剩余时间小于等于 0 时不会开始计时，但仍会触发 `onStart` | 无                 |
| pause  | 暂停倒计时，并触发 `onPause`，即使当前没有在运行 | 无                 |
| reset  | 重置倒计时并停止计时，不会自动重新开始，并触发 `onReset`。传入数字时重置到该时长；不传时回到组件创建时的初始时长，而不是之后更新的 `time`、`endTime` 或 `serverTime`。创建时 `endTime` 是数字且 `serverTime` 不是数字时，不传时长会按调用时的当前时间重新计算。结果向下取整，小于 0 时按 0 处理。传入的数字为 `NaN` 或 `Infinity` 时按 0 处理 | `time?: number` 可选，重置到指定时长 |
| finish | 立即结束倒计时，剩余时间设为 0 并停止。`onFinish` 仅在尚未结束时触发一次 | 无                 |

`time`、`endTime` 或 `serverTime` 变化时会内部重置到新的剩余时间，不会触发 `onReset`。变化前正在运行时会继续计时，但不会触发 `onStart`；如果新的剩余时间小于等于 0，则不会继续。变化前已暂停，或从未开始时，保持停止。
