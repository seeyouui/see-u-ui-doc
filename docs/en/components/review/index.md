---
layout: doc
outline: deep
title: Review
titleTemplate: SeeYouUI - Review
description: SeeYouUI seeReview product review card
iframeSrc: /pages/seeReview/index
---

# Review

Product review card: avatar, nickname (anonymous supported), stars, time, purchased spec, review content, image list, seller reply and like.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-review
    nickname="Ming"
    :rate="4"
    time="2026-12-18"
    spec="White / Standard"
    content="Great sound and comfortable to wear."
    :like-count="12"
  />
</template>
```

## With Images and Seller Reply

```vue
<template>
  <see-review
    nickname="Hong"
    :rate="5"
    content="Fast delivery"
    :images="images"
    reply="Thanks for your support!"
    is-liked
    @onImageClick="onImage"
  />
</template>

<script setup>
const images = ['https://www.seeuui.cn/logo.png', 'https://www.seeuui.cn/logo.png']
const onImage = (index, src) => console.log(index, src)
</script>
```

## Anonymous Review

```vue
<template>
  <see-review is-anonymous :rate="3" time="2026-12-16" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| nickname | `string` | `''` | User nickname. Empty, or isAnonymous true, shows the locale anonymous text: `Anonymous` in English, `匿名用户` in Chinese |
| avatar | `string` | `''` | Avatar URL |
| isAnonymous | `boolean` | `false` | Anonymous review (shows the anonymous name and default avatar) |
| rate | `number` | `5` | Rating (0-5, decimals allowed, rounded to whole stars). After rounding, the value is clamped between 0 and 5; a value that is not a finite number is treated as 0 |
| isRate | `boolean` | `true` | Show the star rating |
| time | `string` | `''` | Review time |
| spec | `string` | `''` | Purchased spec |
| content | `string` | `''` | Review content. Empty shows the locale pack text: `This user left no review` in English, `此用户没有填写评价` in Chinese |
| images | `string[]` | `[]` | Review images |
| reply | `string` | `''` | Seller reply |
| isLikeable | `boolean` | `true` | Show the like button |
| isLiked | `boolean` | `false` | Whether liked |
| likeCount | `number` | `0` | Like count |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the display name, star rating and content |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Review card clicked |
| onImageClick | `(index: number, src: string)` | Review image clicked (does not trigger onClick) |
| onLike | `(liked: boolean)` | Like clicked; payload is the target state (`!isLiked`) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| displayName | `string` | Displayed nickname (anonymous text when anonymous) |
| stars | `number` | Displayed whole stars (0-5) |
