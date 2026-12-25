---
layout: doc
outline: deep
title: PickupCode 取货码
titleTemplate: SeeYouUI - PickupCode 取货码
description: SeeYouUI 组件库 seePickupCode 取货码组件
iframeSrc: /pages/seePickupCode/index
---

# PickupCode 取货码

到店自提取货码卡片：分组展示取货码并支持复制，显示状态（待取货/已取货/已失效）、自提点名称、地址、有效期与提示文案。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-pickup-code
    code="83651209"
    store-name="See 自提点（人民广场店）"
    address="上海市黄浦区人民大道 1 号"
    expire-text="请在 12-26 20:00 前取货"
    @onCopy="onCopy"
  />
</template>

<script setup>
const onCopy = (code) => console.log(code)
</script>
```

## 已取货 / 已失效

```vue
<template>
  <see-pickup-code code="520913" status="used" :group-size="3" />
  <see-pickup-code code="10248877" status="expired" tip="取货码已过期，请联系客服" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| code | `string` | `''` | 取货码。展示时会先去掉其中的空白再按 groupSize 分组；复制时复制的是传入的原始值，包含其中的空白 |
| groupSize | `number` | `4` | 每隔几位插入一个空格（0 表示不分组）。会向下取整；向下取整后不大于 0 时不分组 |
| title | `string` | `''` | 标题；为空时使用语言包：中文「取货码」，英文「Pickup code」 |
| status | `'pending' \| 'used' \| 'expired'` | `'pending'` | 状态 |
| statusText | `string` | `''` | 自定义状态文案；为空时按 status 使用语言包：pending 为「待取货」/「Awaiting pickup」，used 为「已取货」/「Picked up」，expired 为「已失效」/「Expired」 |
| storeName | `string` | `''` | 自提点名称 |
| address | `string` | `''` | 自提点地址 |
| expireText | `string` | `''` | 有效期说明 |
| tip | `string` | `''` | 提示文案；为空时使用语言包：中文「请向店员出示取货码」，英文「Show this code to the staff」 |
| isCopyable | `boolean` | `true` | 是否显示复制按钮（仅待取货状态显示） |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由标题、分组后的取货码与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片 |
| onCopy | `(code: string)` | 复制取货码成功（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| formattedCode | `string` | 分组后的取货码 |
| statusLabel | `string` | 当前状态文案 |
| copy | `() => void` | 复制取货码 |
