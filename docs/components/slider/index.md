---
layout: doc
outline: deep
title: Slider 滑动选择器
titleTemplate: SeeYouUI - Slider 滑动选择器
description: SeeYouUI 组件库 seeSlider 滑动选择器组件
iframeSrc: /pages/seeSlider/index
---

# Slider 滑动选择器

> 该组件用于在给定范围内选择一个或多个值，常用于音量调节、亮度调节、价格区间筛选等场景。
>
> - 支持单值选择和范围选择
> - 支持设置步长和刻度显示
> - 支持垂直模式
> - 可自定义滑轨颜色

::: warning 注意
该组件在不同平台上的表现可能存在细微差异，请以实际效果为准。
:::

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `v-model` 绑定滑动选择器的值，默认值为 `0`。
- 通过 `min` 和 `max` 设置取值范围，默认为 `0` ~ `100`。

```html:line-numbers {}
<see-slider v-model="value" />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(30);
</script>
```

## 范围选择

- 通过设置 `isRange` 为 `true` 来启用范围选择模式。
- 此时 `v-model` 绑定值应为一个数组，如 `[20, 80]`。

```html:line-numbers {}
<see-slider v-model="value" isRange />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref([20, 80]);
</script>
```

## 步长和刻度

- 通过 `step` 设置步长。
- 通过设置 `isShowStep` 为 `true` 来显示刻度标记。

```html:line-numbers {}
<see-slider v-model="value" :step="10" isShowStep />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(40);
</script>
```

## 显示当前值

- 通过设置 `isShowValue` 为 `true` 来在滑块旁显示当前值。

```html:line-numbers {}
<see-slider v-model="value" isShowValue />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(50);
</script>
```

## 垂直模式

- 通过设置 `isVertical` 为 `true` 来切换为垂直模式。

```html:line-numbers {}
<see-slider v-model="value" isVertical style="height: 200px;" />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(30);
</script>
```

## 自定义颜色

- 通过 `activeColor` 设置已选中部分的滑轨颜色。
- 通过 `inactiveColor` 设置未选中部分的滑轨颜色。

```html:line-numbers {}
<see-slider v-model="value" activeColor="#07c160" inactiveColor="#eee" />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(60);
</script>
```

## 禁用状态

- 通过设置 `isDisabled` 为 `true` 来禁用滑动选择器。
- 禁用状态下，拖动事件不会触发，且样式会变灰或降低透明度。

```html:line-numbers {}
<see-slider v-model="value" isDisabled />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(50);
</script>
```

## 只读状态

- 通过设置 `isReadonly` 为 `true` 来设置滑动选择器为只读状态。
- 只读状态下，拖动事件不会触发，但样式保持不变。

```html:line-numbers {}
<see-slider v-model="value" isReadonly />

<script lang="ts" setup>
import { ref } from 'vue';
const value = ref(50);
</script>
```

## API

### Props

| 参数名        | 说明                   | 类型                           | 默认值    | 可选值                         | 平台差异 |
| ------------- | ---------------------- | ------------------------------ | --------- | ------------------------------ | -------- |
| modelValue    | 绑定值                 | `number \| number[]`           | `0`       | -                              | -        |
| min           | 最小值                 | `number`                       | `0`       | -                              | -        |
| max           | 最大值                 | `number`                       | `100`     | -                              | -        |
| step          | 步长。小于等于 0 时拖动不对齐步长；H5 键盘操作此时按 1 增减 | `number`                       | `1`       | 任意正数                       | -        |
| isDisabled    | 是否禁用               | `boolean`                      | `false`   | `true`、`false`                | -        |
| isReadonly    | 是否只读               | `boolean`                      | `false`   | `true`、`false`                | -        |
| isRange       | 是否为范围选择         | `boolean`                      | `false`   | `true`、`false`                | -        |
| isVertical    | 是否为垂直模式         | `boolean`                      | `false`   | `true`、`false`                | -        |
| barHeight     | 滑轨高度（px）         | `number`                       | `4`       | 任意正数                       | -        |
| activeColor   | 已选中部分的滑轨颜色   | `string`                       | `''` | 任意 CSS 颜色值                | -        |
| inactiveColor | 未选中部分的滑轨颜色   | `string`                       | `''` | 任意 CSS 颜色值                | -        |
| isShowValue   | 是否显示当前值。显示文本按 `step` 的小数位数格式化：`step` 含小数点时，按小数点后的位数使用 toFixed；`step` 为整数时四舍五入为整数 | `boolean`                      | `false`   | `true`、`false`                | -        |
| isShowStep    | 是否显示刻度标记       | `boolean`                      | `false`   | `true`、`false`                | -        |
| size          | 尺寸                   | `"small" \| "default" \| "large"` | `'default'` | `small`、`default`、`large` | -        |
| name          | 表单字段名             | `string`                       | `''`      | -                              | -        |

### Events

| 事件名      | 说明                 | 回调参数                |
| ----------- | -------------------- | ----------------------- |
| onChange    | 值变化时触发         | value: 当前值           |
| onDragStart | 开始拖动滑块时触发   | -                       |
| onDragEnd   | 结束拖动滑块时触发   | -                       |
| update:modelValue | `v-model` 绑定值更新 | `value: number \| number[]` |

### Expose

| 方法名 | 说明 | 类型 |
| ------ | ---- | ---- |
| getValue | 获取当前滑块值 | `() => number \| number[]` |
| isDisabled | 获取当前是否禁用（含 Form 继承） | `() => boolean` |

## 键盘操作

滑块的 `role` 为 `slider`。未禁用且未只读时，`tabindex` 为 `0`；禁用或只读时为 `-1`，不进入 Tab 顺序。范围选择有两个滑块，`aria-label` 分别为「最小值」和「最大值」。

H5 下聚焦滑块后：

- `ArrowRight` / `ArrowUp`：增加一个 `step`
- `ArrowLeft` / `ArrowDown`：减少一个 `step`
- `PageUp`：增加 `step * 10`
- `PageDown`：减少 `step * 10`
- `Home`：移到该滑块允许的最小值
- `End`：移到该滑块允许的最大值

范围选择时，最小值滑块不能超过当前最大值，最大值滑块不能低于当前最小值。值变化时触发 `update:modelValue` 和 `onChange`。键盘操作不会触发 `onDragStart` 或 `onDragEnd`。

## 快速点击

点击或触摸时，组件会先测量轨道。横向滑块需要取得大于零的宽度，纵向滑块需要取得大于零的高度，才能更新滑块值。如果在测量完成前手指或鼠标已经抬起，组件仍会把值更新到点击位置，并补发 `onDragEnd`，不会一直停留在拖拽状态。
