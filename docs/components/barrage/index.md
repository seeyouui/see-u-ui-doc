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

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| list | 弹幕列表。仅在 `auto-play` 为 `true` 时投放。同一个数组变长时，只投放新增的末尾项；换成新的数组时，会从第一项重新投放，包括之前已经投放过的内容。修改已有项的字段不会重新投放 | `BarrageItem[]` | `[]` |
| rows | 通道数。小于 1 时按 1 处理 | `number` | `4` |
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
