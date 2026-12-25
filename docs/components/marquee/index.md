---
layout: doc
outline: deep
title: Marquee 跑马灯
titleTemplate: SeeYouUI - Marquee 跑马灯
description: SeeYouUI seeMarquee 跑马灯
iframeSrc: /pages/seeMarquee/index
---

# Marquee 跑马灯

通用无限跑马灯：支持左右/上下方向、速度/间距/延迟、触摸暂停与受控暂停，默认插槽可放文字、标签或图片。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础

```html:line-numbers {}
<see-marquee text="欢迎使用 SeeYouUI 组件库，跨端 · 主题化 · 开箱即用" is-force-scroll />
```

### 反向 / 垂直

```html:line-numbers {}
<see-marquee text="从左向右" direction="right" is-force-scroll />
<see-marquee text="向上滚动" direction="up" :height="48" is-force-scroll />
```

### 自定义插槽

```html:line-numbers {}
<see-marquee :gap="40" is-force-scroll>
  <see-tag type="primary">新品</see-tag>
  <text> SeeYouUI </text>
</see-marquee>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| text | 纯文本（也可用默认插槽） | string | '' |
| direction | 方向 | left \| right \| up \| down | left |
| speed | 速度 px/s。小于 1 时按 1 计算；单次滚动时长最短为 0.5 秒 | number | 50 |
| delay | 开始前延迟 ms | number | 0 |
| gap | 两段内容间距。数字会拼上 `px`；非空字符串原样使用，空字符串按 `0` 处理。计算滚动时长时，字符串会按 parseFloat 解析，无法解析为有限数字时按 0 计入 | number \| string | 24 |
| height | 垂直方向高度。数字会拼上 `px`；字符串原样使用 | number \| string | 40 |
| is-loop | 循环 | boolean | true |
| is-paused | 受控暂停 | boolean | false |
| is-pause-on-touch | 触摸暂停 | boolean | true |
| is-force-scroll | 不足一屏仍滚动 | boolean | false |
| aria-label | 无障碍；为空时使用 text，text 也为空时使用「跑马灯」 | string | '' |

### Events

| 事件名 | 说明 |
|--------|------|
| on-click | 点击 |

### Methods

| 方法名 | 说明 |
|--------|------|
| play | 开始/继续 |
| pause | 暂停 |
| reset | 重置后重新播放 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义滚动内容 |
