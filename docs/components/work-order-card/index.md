---
layout: doc
outline: deep
title: WorkOrderCard 工单卡片
titleTemplate: SeeYouUI - WorkOrderCard 工单卡片
description: SeeYouUI 组件库 seeWorkOrderCard 工单卡片组件
iframeSrc: /pages/seeWorkOrderCard/index
---

# WorkOrderCard 工单卡片

工单卡片：展示工单标题、工单编号（可复制）、优先级（低/中/高/紧急）、分类、报修人、处理人、创建时间、截止时间与问题描述，支持待受理/处理中/已解决/已关闭/已取消状态；待受理时显示接单与开始处理按钮，处理中显示解决与完成按钮，已解决/已关闭/已取消显示查看详情与重新打开按钮，常用于客服工单、IT 服务台、物业报修与 OA 工单列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-work-order-card
    title="打印机无法连接网络"
    order-no="WO202612250001"
    priority="high"
    category="IT 设备"
    reporter="张三"
    assignee="李四"
    created-time="2026-12-25 09:00"
    due-time="2026-12-26 18:00"
    description="三楼打印机无法连接公司网络"
    status="open"
    @onAccept="onAccept"
    @onStart="onStart"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onAccept = () => console.log('accept')
const onStart = () => console.log('start')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

orderNo 为空时不显示工单编号与复制按钮；category 为空时不显示分类标签；reporter、assignee、createdTime 与 dueTime 为空时分别不显示对应行；description 为空时不显示问题描述，描述最多显示 2 行，超出部分省略。

待受理时点击接单按钮触发 onAccept，点击开始处理按钮触发 onStart；处理中点击解决按钮触发 onResolve，点击完成按钮触发 onComplete；已解决、已关闭或已取消时点击查看详情按钮触发 onDetail，点击重新打开按钮触发 onReopen，参数均为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制工单编号

点击复制按钮通过 `uni.setClipboardData` 复制工单编号，复制成功后触发 onCopy，参数为工单编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 优先级

```vue
<template>
  <see-work-order-card title="低优先级工单" order-no="WO202612250006" priority="low" category="其他" status="open" />
  <see-work-order-card title="中优先级工单" order-no="WO202612250007" priority="medium" category="其他" status="open" />
  <see-work-order-card title="打印机无法连接网络" order-no="WO202612250001" priority="high" category="IT 设备" status="open" />
  <see-work-order-card title="会议室投影仪故障" order-no="WO202612250002" priority="urgent" category="会议设备" status="open" />
</template>
```

优先级标签显示为“优先级：低/中/高/紧急”，high 使用警告色，urgent 使用错误色，low 使用次要文字色。非法的 priority 回退为 medium。

## 处理中

```vue
<template>
  <see-work-order-card
    title="会议室投影仪故障"
    order-no="WO202612250002"
    priority="urgent"
    category="会议设备"
    reporter="王五"
    assignee="赵六"
    description="投影仪开机无画面"
    status="processing"
    @onResolve="onResolve"
    @onComplete="onComplete"
  />
</template>

<script setup>
const onResolve = () => console.log('resolve')
const onComplete = () => console.log('complete')
</script>
```

expose 的 resolve 与 complete 仅在 processing 状态且未禁用时分别触发 onResolve 与 onComplete，其他情况下调用不会触发事件。

## 状态

```vue
<template>
  <see-work-order-card title="办公软件安装申请" order-no="WO202612250003" priority="medium" status="resolved" @onDetail="onDetail" @onReopen="onReopen" />
  <see-work-order-card title="门禁卡补办" order-no="WO202612250004" priority="low" status="closed" @onDetail="onDetail" @onReopen="onReopen" />
  <see-work-order-card title="工位调整申请" order-no="WO202612250005" status="canceled" @onDetail="onDetail" @onReopen="onReopen" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
const onReopen = (status) => console.log('reopen', status)
</script>
```

状态标签按状态显示：open 为“待受理”，processing 为“处理中”，resolved 为“已解决”，closed 为“已关闭”，canceled 为“已取消”。open 状态显示“接单”与“开始处理”按钮；processing 状态显示“解决”与“完成”按钮；resolved、closed 与 canceled 状态显示“查看详情”与“重新打开”按钮。非法的 status 回退为 open。可通过 acceptText、startText、resolveText、completeText、detailText 与 reopenText 自定义按钮文案。

expose 的 accept 与 start 仅在 open 状态且未禁用时分别触发 onAccept 与 onStart；expose 的 reopen 仅在 resolved、closed 或 canceled 状态且未禁用时触发 onReopen，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-work-order-card title="打印机无法连接网络" order-no="WO202612250008" priority="high" status="open" :is-show-actions="false" />
  <see-work-order-card title="打印机无法连接网络" order-no="WO202612250008" priority="high" status="open" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 工单标题 |
| `orderNo` | `string` | `''` | 工单编号；为空时不显示 |
| `priority` | `'low' \| 'medium' \| 'high' \| 'urgent'` | `'medium'` | 优先级；非法值回退为 medium |
| `category` | `string` | `''` | 工单分类；为空时不显示 |
| `reporter` | `string` | `''` | 报修人/提交人；为空时不显示 |
| `assignee` | `string` | `''` | 处理人；为空时不显示 |
| `createdTime` | `string` | `''` | 创建时间文案；为空时不显示 |
| `dueTime` | `string` | `''` | 截止时间文案；为空时不显示 |
| `description` | `string` | `''` | 问题描述；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'open' \| 'processing' \| 'resolved' \| 'closed' \| 'canceled'` | `'open'` | 状态；非法值回退为 open |
| `acceptText` | `string` | `''` | 自定义接单按钮文案；为空时使用内置文案 |
| `startText` | `string` | `''` | 自定义开始处理按钮文案；为空时使用内置文案 |
| `resolveText` | `string` | `''` | 自定义解决按钮文案；为空时使用内置文案 |
| `completeText` | `string` | `''` | 自定义完成按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `reopenText` | `string` | `''` | 自定义重新打开按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制工单编号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待受理为接单与开始处理，处理中为解决与完成，已解决/已关闭/已取消为查看详情与重新打开） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“工单”、工单标题、工单编号、优先级文案与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAccept` | - | 待受理时点击接单按钮（不会触发 onClick；禁用时不触发） |
| `onStart` | - | 待受理时点击开始处理按钮（不会触发 onClick；禁用时不触发） |
| `onResolve` | - | 处理中点击解决按钮（不会触发 onClick；禁用时不触发） |
| `onComplete` | - | 处理中点击完成按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: WorkOrderCardStatus` | 已解决、已关闭或已取消时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onReopen` | `status: WorkOrderCardStatus` | 已解决、已关闭或已取消时点击重新打开按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `orderNo: string` | 复制工单编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `WorkOrderCardStatus` | 当前状态（非法值回退为 open） |
| `priority` | `WorkOrderCardPriority` | 当前优先级（非法值回退为 medium） |
| `accept` | `() => void` | 接单（仅 open 状态且未禁用时触发 onAccept） |
| `start` | `() => void` | 开始处理（仅 open 状态且未禁用时触发 onStart） |
| `resolve` | `() => void` | 解决（仅 processing 状态且未禁用时触发 onResolve） |
| `complete` | `() => void` | 完成（仅 processing 状态且未禁用时触发 onComplete） |
| `reopen` | `() => void` | 重新打开（仅 resolved/closed/canceled 状态且未禁用时触发 onReopen） |
| `copy` | `() => void` | 复制工单编号（禁用或不可复制时不执行） |
