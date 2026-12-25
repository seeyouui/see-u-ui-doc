---
layout: doc
outline: deep
title: GroupBuy 拼团
titleTemplate: SeeYouUI - GroupBuy 拼团
description: SeeYouUI 组件库 seeGroupBuy 拼团组件
iframeSrc: /pages/seeGroupBuy/index
---

# GroupBuy 拼团

拼团商品卡片：展示商品图片、标题、拼团价、原价、成团人数、成员头像、还差人数、时间提示与参团按钮，支持进行中/已成团/已失败/已结束状态，常用于拼团活动与社交电商列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-group-buy
    title="坚果礼盒"
    :price="59"
    :origin-price="99"
    :group-size="3"
    :joined="2"
    time-text="剩余 02:10:00"
    @onJoin="onJoin"
    @onClick="onClick"
  />
</template>

<script setup>
const onJoin = () => console.log('join')
const onClick = () => console.log('click')
<\/script>
```

还差人数按 groupSize - joined 计算。点击参团按钮触发 onJoin，不会触发 onClick；点击卡片其他区域触发 onClick。originPrice 为 0 时不显示原价，image 为空时显示占位图。组件不内置倒计时，可配合 CountDown 更新 timeText。

## 成员头像

```vue
<template>
  <see-group-buy title="纯棉四件套" :price="129" :group-size="5" :joined="3" :avatars="avatars" />
  <see-group-buy title="纯棉四件套" :price="129" :group-size="5" :joined="3" :is-show-avatars="false" />
</template>

<script setup>
const avatars = ['/static/a.png', '/static/b.png', '/static/c.png']
<\/script>
```

头像位数量等于成团人数，最多显示 5 个；前 joined 个位置显示为已参团，其中 avatars 提供了对应地址的位置显示头像图片，其余位置显示虚线 + 占位。

## 状态

```vue
<template>
  <see-group-buy title="保温杯" status="success" :price="19.9" :group-size="2" :joined="2" />
  <see-group-buy title="蓝牙音箱" status="failed" :price="89" :group-size="3" :joined="1" />
  <see-group-buy title="充电宝" status="ended" :price="79" :group-size="4" :joined="2" />
</template>
```

只有 ongoing 状态且未禁用时参团按钮可点击；success、failed、ended 状态下按钮置灰且不触发 onJoin，按钮文案按状态显示内置文案。success 状态下还差人数为 0。非法的 status 回退为 ongoing。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 商品标题 |
| `image` | `string` | `''` | 商品图片地址；为空时显示占位图 |
| `price` | `number` | `0` | 拼团价；无法转成有限数字时按 0 处理 |
| `originPrice` | `number` | `0` | 原价；小于等于 0 时不显示 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `decimals` | `number` | `2` | 小数位数。先向下取整，再限制在 0 到 4；无法转成有限数字时按 0 处理 |
| `groupSize` | `number` | `2` | 成团所需人数。向下取整，小于 1 或无法转成有限数字时按 1 处理 |
| `joined` | `number` | `0` | 已参团人数。向下取整并限制在 0 到 groupSize 之间；无法转成有限数字时按 0 处理 |
| `avatars` | `string[]` | `[]` | 已参团成员头像地址列表；不是数组时按空数组处理 |
| `timeText` | `string` | `''` | 倒计时或时间提示文案；为空时不显示 |
| `status` | `'ongoing' \\| 'success' \\| 'failed' \\| 'ended'` | `'ongoing'` | 状态；非法值回退为 ongoing |
| `buttonText` | `string` | `''` | 按钮文案；为空时按状态使用内置文案 |
| `isShowAvatars` | `boolean` | `true` | 是否显示成员头像 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由拼团标题、商品标题、拼团价与还差人数文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onJoin` | - | 点击参团按钮（仅进行中且未禁用时触发，不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `GroupBuyStatus` | 当前状态（非法值回退为 ongoing） |
| `remaining` | `number` | 还差人数（已成团时为 0） |
| `formattedPrice` | `string` | 格式化后的拼团价（含货币符号） |
