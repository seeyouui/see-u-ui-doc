---
layout: doc
outline: deep
title: Barrage 弹幕
titleTemplate: SeeYouUI - Barrage 弹幕
description: SeeYouUI 组件库 SeeBarrage 弹幕
iframeSrc: /pages/seeBarrage/index
---

# Barrage 弹幕

> 轻量弹幕组件，支持多通道、自定义颜色/速度，可通过 list 或 `add()` 动态投放。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

```html:line-numbers {}
<see-barrage :list="[{ text: '你好 SeeYouUI' }, { text: '弹幕来了', color: '#3c9cff' }]" />
```

```ts:line-numbers {}
barrageRef.value?.add({ text: '新弹幕', speed: 1.2 })
```

## 无效值与列表条目

`height`、`duration` 和 `fontSize` 在非有限数字、非正数或无法转成数字时，分别回退为 `240`、`8000` 和 `28`。数字字符串会先转成数字。`duration` 回退可以避免 `0ms` 动画不触发结束事件，导致弹幕残留。

`list` 不是数组时不会投放。`list` 或 `add()` 传入的字符串按文案处理；`null`、`undefined` 或其他非对象条目会被忽略。条目的 `text` 为 `null` 或 `undefined` 时显示为空字符串，其他值会转成字符串。条目的 `speed` 在非有限数字、非正数或无法转成数字时按 1 处理。每条弹幕的 key 都会带上自增序号，因此重复的 `id` 也不会产生重复 key。

`autoPlay` 从 `false` 变为 `true` 时，会补投 `list` 中尚未投放的条目。组件卸载后，再调用 `add()` 或收到迟到的动画结束事件都会被忽略，也不会再触发 `onEnd`。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| list | 弹幕列表。仅在 `auto-play` 为 `true` 时投放。同一个数组变长时，只投放新增的末尾项；换成新的数组时，会从第一项重新投放，包括之前已经投放过的内容。修改已有项的字段不会重新投放 | `BarrageItem[]` | `[]` |
| rows | 通道数。非有限数字、非正数或无法转成数字时回退为 4；大于 0 的小数向下取整，结果小于 1 时按 1 处理。数字字符串会先转成数字 | `number` | `4` |
| height | 高度 rpx | `number` | `240` |
| duration | 基础时长 ms | `number` | `8000` |
| auto-play | 自动播放 list | `boolean` | `true` |
| is-paused | 暂停 | `boolean` | `false` |
| font-size | 字号 rpx | `number` | `28` |
| color | 默认颜色 | `string` | `''` |
| aria-label | 无障碍标签；为空时使用「弹幕」 | `string` | `''` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-end | 单条弹幕结束 | `(item: BarrageItem)` |


### BarrageItem

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一 id，不传则自动生成 | `string \| number` |
| text | 弹幕文案 | `string` |
| color | 颜色 | `string` |
| speed | 速度倍率，越大越快。未传、为 0 或不大于 0 时按 1 处理 | `number` |

### Methods

| 方法名 | 说明 |
|------|------|
| add | 动态添加弹幕（string 或 BarrageItem） |
