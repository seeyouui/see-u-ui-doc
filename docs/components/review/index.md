---
layout: doc
outline: deep
title: Review 商品评价
titleTemplate: SeeYouUI - Review 商品评价
description: SeeYouUI 组件库 seeReview 商品评价组件
iframeSrc: /pages/seeReview/index
---

# Review 商品评价

商品评价卡片：头像、昵称（支持匿名）、星级、时间、已购规格、评价内容、图片列表、商家回复与点赞。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-review
    nickname="小明"
    :rate="4"
    time="2026-12-18"
    spec="白色 / 标准版"
    content="音质不错，佩戴舒适。"
    :like-count="12"
  />
</template>
```

## 带图片与商家回复

```vue
<template>
  <see-review
    nickname="小红"
    :rate="5"
    content="物流很快"
    :images="images"
    reply="感谢您的支持！"
    is-liked
    @onImageClick="onImage"
  />
</template>

<script setup>
const images = ['https://www.seeuui.cn/logo.png', 'https://www.seeuui.cn/logo.png']
const onImage = (index, src) => console.log(index, src)
</script>
```

## 匿名评价

```vue
<template>
  <see-review is-anonymous :rate="3" time="2026-12-16" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| nickname | `string` | `''` | 用户昵称；为空或 isAnonymous 为 true 时显示语言包匿名文案：中文「匿名用户」，英文「Anonymous」 |
| avatar | `string` | `''` | 用户头像地址 |
| isAnonymous | `boolean` | `false` | 是否匿名评价（显示匿名昵称与默认头像） |
| rate | `number` | `5` | 评分（0-5，支持小数，四舍五入到整星展示）。四舍五入后限制在 0 到 5；无法转成有限数字时按 0 处理 |
| isRate | `boolean` | `true` | 是否显示评分星级 |
| time | `string` | `''` | 评价时间 |
| spec | `string` | `''` | 已购规格描述 |
| content | `string` | `''` | 评价内容；为空时显示语言包文案：中文「此用户没有填写评价」，英文「This user left no review」 |
| images | `string[]` | `[]` | 评价图片列表 |
| reply | `string` | `''` | 商家回复 |
| isLikeable | `boolean` | `true` | 是否显示点赞 |
| isLiked | `boolean` | `false` | 是否已点赞 |
| likeCount | `number` | `0` | 点赞数 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由展示昵称、星级与评价内容拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击评价卡片 |
| onImageClick | `(index: number, src: string)` | 点击评价图片（不会触发 onClick） |
| onLike | `(liked: boolean)` | 点击点赞，参数为点赞后的目标状态（`!isLiked`） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| displayName | `string` | 展示用的昵称（匿名时为匿名文案） |
| stars | `number` | 展示用的整星数量（0-5） |
