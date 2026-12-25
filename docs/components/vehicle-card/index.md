---
layout: doc
outline: deep
title: VehicleCard 车辆卡片
titleTemplate: SeeYouUI - VehicleCard 车辆卡片
description: SeeYouUI 组件库 seeVehicleCard 车辆卡片组件
iframeSrc: /pages/seeVehicleCard/index
---

# VehicleCard 车辆卡片

车辆卡片：展示车辆品牌/型号、车牌号（可复制）、驾驶员/车主、行驶里程、油量/电量、年检与保险到期日，支持可预约/使用中/已预约/维修中/离线状态；可预约时显示预约用车按钮，使用中显示上报异常与还车按钮，已预约显示取消预约按钮，维修中/离线显示查看详情按钮，常用于企业车队管理、公务用车预约与车辆调度。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-vehicle-card
    name="丰田 凯美瑞 2.5G"
    plate-no="沪A·D12345"
    driver="张三"
    :mileage="32580"
    :energy-level="68"
    inspection-expiry="2027-03-18"
    insurance-expiry="2027-01-05"
    status="available"
    @onReserve="onReserve"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onReserve = () => console.log('reserve')
const onCopy = (plate) => console.log('copy', plate)
const onClick = () => console.log('click')
</script>
```

plateNo 为空时不显示车牌号与复制按钮；driver、mileage、energyLevel、inspectionExpiry 与 insuranceExpiry 为空时分别不显示对应行。

可预约时点击预约用车按钮触发 onReserve；使用中时点击上报异常按钮触发 onReport，点击还车按钮触发 onReturn，参数均为当前状态；已预约时点击取消预约按钮触发 onCancel，参数为当前状态；维修中或离线时点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制车牌号

点击复制按钮通过 `uni.setClipboardData` 复制车牌号，复制成功后触发 onCopy，参数为车牌号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 里程与油量/电量

```vue
<template>
  <see-vehicle-card name="丰田 凯美瑞 2.5G" plate-no="沪A·D12345" :mileage="32580" :energy-level="68" status="available" />
  <see-vehicle-card name="比亚迪 汉 EV" plate-no="沪A·E67890" mileage="18,200" :energy-level="42" energy-type="battery" status="inUse" />
  <see-vehicle-card name="大众 帕萨特" plate-no="沪A·G13579" mileage="未知" energy-level="维修中" status="maintenance" />
</template>
```

mileage 为数字或数字字符串（可含千分位逗号）时，按千分位格式化并在后面加上 km；其他字符串原样显示；mileage 为 0 时显示为 0 km。

energyLevel 为数字或数字字符串时，限制在 0-100 之间（四舍五入为整数）并显示为百分比，同时显示进度条；小于等于 20% 时进度条显示为警告色；其他字符串原样显示且不显示进度条。energyType 为 battery 时标签显示“电量”，为 fuel 时显示“油量”，非法值回退为 fuel。

## 使用中与已预约

```vue
<template>
  <see-vehicle-card name="比亚迪 汉 EV" plate-no="沪A·E67890" driver="李四" :energy-level="42" energy-type="battery" status="inUse" @onReport="onReport" @onReturn="onReturn" />
  <see-vehicle-card name="别克 GL8" plate-no="沪A·F24680" driver="王五" status="reserved" @onCancel="onCancel" />
</template>

<script setup>
const onReport = (status) => console.log('report', status)
const onReturn = (status) => console.log('return', status)
const onCancel = (status) => console.log('cancel', status)
</script>
```

expose 的 returnVehicle 与 report 仅在 inUse 状态且未禁用时分别触发 onReturn 与 onReport；expose 的 cancel 仅在 reserved 状态且未禁用时触发 onCancel；expose 的 reserve 仅在 available 状态且未禁用时触发 onReserve。其他情况下调用不会触发事件。

## 状态

```vue
<template>
  <see-vehicle-card name="别克 GL8" plate-no="沪A·F24680" driver="王五" status="reserved" @onCancel="onCancel" />
  <see-vehicle-card name="大众 帕萨特" plate-no="沪A·G13579" status="maintenance" @onDetail="onDetail" />
  <see-vehicle-card name="本田 雅阁" plate-no="沪A·H11223" status="offline" @onDetail="onDetail" />
</template>

<script setup>
const onCancel = (status) => console.log('cancel', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：available 为“可预约”，inUse 为“使用中”，reserved 为“已预约”，maintenance 为“维修中”，offline 为“离线”。available 状态显示“预约用车”按钮；inUse 状态显示“上报异常”与“还车”按钮；reserved 状态显示“取消预约”按钮；maintenance 与 offline 状态显示“查看详情”按钮。非法的 status 回退为 available。可通过 reserveText、returnText、reportText、cancelText 与 detailText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-vehicle-card name="丰田 凯美瑞 2.5G" plate-no="沪A·D12345" status="available" :is-show-actions="false" />
  <see-vehicle-card name="丰田 凯美瑞 2.5G" plate-no="沪A·D12345" status="available" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 车辆品牌/型号 |
| `plateNo` | `string` | `''` | 车牌号；为空时不显示 |
| `driver` | `string` | `''` | 驾驶员/车主；为空时不显示 |
| `mileage` | `string \| number` | `''` | 行驶里程；数字或数字字符串按千分位格式化并加 km，其他字符串原样显示；为空时不显示 |
| `energyLevel` | `string \| number` | `''` | 油量/电量；数字或数字字符串限制在 0-100 并显示为百分比与进度条，其他字符串原样显示；为空时不显示 |
| `energyType` | `'fuel' \| 'battery'` | `'fuel'` | 能源类型；fuel 显示油量，battery 显示电量；非法值回退为 fuel |
| `inspectionExpiry` | `string` | `''` | 年检到期日文案；为空时不显示 |
| `insuranceExpiry` | `string` | `''` | 保险到期日文案；为空时不显示 |
| `status` | `'available' \| 'inUse' \| 'reserved' \| 'maintenance' \| 'offline'` | `'available'` | 状态；非法值回退为 available |
| `reserveText` | `string` | `''` | 自定义预约按钮文案；为空时使用内置文案 |
| `returnText` | `string` | `''` | 自定义还车按钮文案；为空时使用内置文案 |
| `reportText` | `string` | `''` | 自定义上报按钮文案；为空时使用内置文案 |
| `cancelText` | `string` | `''` | 自定义取消预约按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制车牌号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（可预约为预约，使用中为上报与还车，已预约为取消预约，维修中/离线为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“车辆”、品牌/型号、车牌号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onReserve` | - | 可预约时点击预约用车按钮（不会触发 onClick；禁用时不触发） |
| `onReturn` | `status: VehicleCardStatus` | 使用中时点击还车按钮（不会触发 onClick；禁用时不触发） |
| `onReport` | `status: VehicleCardStatus` | 使用中时点击上报异常按钮（不会触发 onClick；禁用时不触发） |
| `onCancel` | `status: VehicleCardStatus` | 已预约时点击取消预约按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: VehicleCardStatus` | 维修中或离线时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `plateNo: string` | 复制车牌号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `VehicleCardStatus` | 当前状态（非法值回退为 available） |
| `reserve` | `() => void` | 预约（仅 available 状态且未禁用时触发 onReserve） |
| `returnVehicle` | `() => void` | 还车（仅 inUse 状态且未禁用时触发 onReturn） |
| `report` | `() => void` | 上报（仅 inUse 状态且未禁用时触发 onReport） |
| `cancel` | `() => void` | 取消预约（仅 reserved 状态且未禁用时触发 onCancel） |
| `copy` | `() => void` | 复制车牌号（禁用或不可复制时不执行） |
