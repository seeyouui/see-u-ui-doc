---
layout: doc
outline: deep
title: AddressCard 收货地址卡片
titleTemplate: SeeYouUI - AddressCard 收货地址卡片
description: SeeYouUI 组件库 seeAddressCard 收货地址卡片组件
iframeSrc: /pages/seeAddressCard/index
---

# AddressCard 收货地址卡片

收货地址卡片：展示收货人、手机号、详细地址、默认标签与自定义标签，支持右侧箭头、编辑按钮与未选择地址的空状态，常用于订单确认页。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-address-card
    name="张三"
    phone="138****0000"
    address="上海市黄浦区人民大道 1 号"
    is-default
    @onClick="onSelect"
  />
</template>

<script setup>
const onSelect = () => console.log('select address')
</script>
```

## 编辑按钮与自定义标签

```vue
<template>
  <see-address-card
    name="张三"
    phone="138****0000"
    address="上海市黄浦区人民大道 1 号"
    tag="公司"
    is-editable
    :is-arrow="false"
    @onEdit="onEdit"
  />
</template>

<script setup>
const onEdit = () => console.log('edit address')
</script>
```

## 空状态

姓名与地址都为空时显示空状态文案，此时不显示编辑按钮。

```vue
<template>
  <see-address-card @onClick="onSelect" />
  <see-address-card empty-text="添加收货地址" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | `string` | `''` | 收货人姓名 |
| phone | `string` | `''` | 手机号 |
| address | `string` | `''` | 详细地址 |
| isDefault | `boolean` | `false` | 是否默认地址（显示默认标签） |
| defaultText | `string` | `''` | 默认标签文案；为空时使用内置文案「默认」 |
| tag | `string` | `''` | 自定义标签（如公司、家） |
| isArrow | `boolean` | `true` | 是否显示右侧箭头 |
| isEditable | `boolean` | `false` | 是否显示编辑按钮（空状态时不显示） |
| emptyText | `string` | `''` | 空状态文案；为空时使用内置文案「请选择收货地址」 |
| isDisabled | `boolean` | `false` | 是否禁用点击与编辑 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由姓名、手机号与地址以空格拼接，空状态时为空白文案 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片（禁用时不触发） |
| onEdit | - | 点击编辑按钮（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| isEmpty | `boolean` | 是否为空（姓名与地址都为空） |
