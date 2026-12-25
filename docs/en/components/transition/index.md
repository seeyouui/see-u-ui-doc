---
layout: doc
outline: deep
title: Transition
titleTemplate: SeeYouUI - Transition
description: SeeYouUI SeeTransition
iframeSrc: /pages/seeTransition/index
---

# Transition

> Declarative enter/leave transitions with built-in fade / slide / zoom animations.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-transition :show="show" name="fade">
  <view>Content</view>
</see-transition>
```

### Slide up

```html:line-numbers {}
<see-transition v-model:show="show" name="slide-up" :duration="280">
  <view class="card">Panel</view>
</see-transition>
```

### Separate enter/leave duration

```html:line-numbers {}
<see-transition :show="show" name="zoom" :duration="{ enter: 200, leave: 150 }" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| show | Visible (`v-model:show`) | boolean | `false` |
| name | Animation name | TransitionName | `'fade'` |
| duration | ms or `{ enter, leave }`. A number below 0 is treated as 0. In an object, a missing `enter` or `leave` is treated as 300, and a value below 0 is treated as 0 | number / object | `300` |
| is-appear | Animate on first show | boolean | `false` |
| custom-class | Custom class | string | empty |
| is-destroy-on-hide | Destroy slot when hidden | boolean | `true` |

`TransitionName`: `fade` / `fade-up` / `fade-down` / `fade-left` / `fade-right` / `slide-up` / `slide-down` / `slide-left` / `slide-right` / `zoom` / `zoom-fade`

### Events

| Event | Description |
|------|------|
| update:show | Sync show |
| on-before-enter | Before enter |
| on-after-enter | After enter |
| on-before-leave | Before leave |
| on-after-leave | After leave |

### Methods

| Method | Description |
|------|------|
| enter | Play enter |
| leave | Play leave |

### Slots

| Name | Description |
|------|------|
| default | Transition content |
