---
layout: doc
outline: deep
title: ChargingCard 充电卡片
titleTemplate: SeeYouUI - ChargingCard 充电卡片
description: SeeYouUI 组件库 seeChargingCard 充电卡片组件
iframeSrc: /pages/seeChargingCard/index
---

# ChargingCard 充电卡片

充电卡片：展示充电站名称、充电枪编号（可复制）、接口类型（直流/交流）、功率（kW）、电池 SOC 百分比与进度条、已充电量（kWh）、已充时长与费用，支持空闲/充电中/已完成/故障/已预约状态；空闲显示预约与开始充电按钮，充电中显示停止充电按钮，已完成显示查看详情与支付按钮，故障显示查看详情与报修按钮，已预约显示取消预约与开始充电按钮，常用于新能源汽车充电、充电站运营与充电订单列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-charging-card
    station-name="科技园超级充电站"
    charger-code="GUN-A03"
    connector-type="直流快充"
    :power="120"
    :soc="62"
    :energy="18.6"
    duration="00:25:40"
    :amount="27.9"
    status="charging"
    @onStop="onStop"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onStop = (status) => console.log('stop', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

chargerCode 为空时不显示充电枪编号与复制按钮；connectorType 与 power 都为空时不显示该行；energy、duration 与 amount 都为空时不显示统计行。

power 与 energy 支持数字或字符串：非负有限数字或数字字符串分别显示为“数值 kW”与“数值 kWh”，非数字字符串原样显示，负数或非有限数字不显示。amount 为非负有限数字或数字字符串时保留两位小数并加上 currency（默认 ¥），非数字字符串原样显示，负数或非有限数字不显示。

soc 支持数字或字符串：数字或数字字符串四舍五入为整数并限制在 0-100，按百分比显示并带进度条；非数字字符串原样显示且不带进度条；为空或非有限数字时不显示。isShowSoc 为 false 时不显示电池 SOC。

空闲时，点击预约按钮触发 onReserve，点击开始充电按钮触发 onStart；充电中时，点击停止充电按钮触发 onStop；已完成时，点击查看详情按钮触发 onDetail，点击支付按钮触发 onPay；故障时，点击查看详情按钮触发 onDetail，点击报修按钮触发 onReport；已预约时，点击取消预约按钮触发 onCancel，点击开始充电按钮触发 onStart。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制充电枪编号

点击复制按钮通过 `uni.setClipboardData` 复制充电枪编号，复制成功后触发 onCopy，参数为充电枪编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-charging-card station-name="市民中心充电站" charger-code="GUN-B12" connector-type="交流慢充" :power="7" status="idle" @onReserve="onReserve" @onStart="onStart" />
  <see-charging-card station-name="市民中心充电站" charger-code="GUN-B12" :soc="100" :energy="32.4" :amount="35.64" status="completed" @onDetail="onDetail" @onPay="onPay" />
  <see-charging-card station-name="会展中心充电站" charger-code="GUN-C07" status="fault" @onDetail="onDetail" @onReport="onReport" />
  <see-charging-card station-name="科技园超级充电站" charger-code="GUN-A05" :soc="35" status="reserved" @onCancel="onCancel" @onStart="onStart" />
</template>

<script setup>
const onReserve = (status) => console.log('reserve', status)
const onStart = (status) => console.log('start', status)
const onDetail = (status) => console.log('detail', status)
const onPay = (status) => console.log('pay', status)
const onReport = (status) => console.log('report', status)
const onCancel = (status) => console.log('cancel', status)
</script>
```

状态标签按状态显示：idle 为“空闲”，charging 为“充电中”，completed 为“已完成”，fault 为“故障”，reserved 为“已预约”。idle 状态显示“预约”与“开始充电”按钮；charging 状态显示“停止充电”按钮；completed 状态显示“查看详情”与“去支付”按钮；fault 状态显示“查看详情”与“报修”按钮；reserved 状态显示“取消预约”与“开始充电”按钮。非法的 status 回退为 idle。可通过 reserveText、startText、stopText、payText、detailText、reportText 与 cancelText 自定义按钮文案。

expose 的 reserve 仅在 idle 状态且未禁用时触发 onReserve；expose 的 start 仅在 idle 或 reserved 状态且未禁用时触发 onStart；expose 的 stop 仅在 charging 状态且未禁用时触发 onStop；expose 的 pay 仅在 completed 状态且未禁用时触发 onPay；expose 的 report 仅在 fault 状态且未禁用时触发 onReport；expose 的 cancel 仅在 reserved 状态且未禁用时触发 onCancel，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-charging-card station-name="科技园超级充电站" charger-code="GUN-A03" :soc="62" status="charging" :is-show-actions="false" />
  <see-charging-card station-name="科技园超级充电站" charger-code="GUN-A03" :soc="62" status="charging" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `stationName` | `string` | `''` | 充电站名称 |
| `chargerCode` | `string` | `''` | 充电枪 / 充电桩编号；为空时不显示 |
| `connectorType` | `string` | `''` | 接口类型，如直流快充 / 交流慢充；为空时不显示 |
| `power` | `number \| string` | `''` | 充电功率；非负有限数字或数字字符串显示为 kW，非数字字符串原样显示，负数或非有限数字不显示 |
| `soc` | `number \| string` | `''` | 电池 SOC；数字或数字字符串按百分比显示并带进度条，限制在 0-100，非数字字符串原样显示且不带进度条，为空或非有限数字不显示 |
| `energy` | `number \| string` | `''` | 已充电量；非负有限数字或数字字符串显示为 kWh，非数字字符串原样显示，负数或非有限数字不显示 |
| `duration` | `string` | `''` | 已充时长文案；为空时不显示 |
| `amount` | `number \| string` | `''` | 充电费用；非负有限数字或数字字符串保留两位小数并加货币符号，非数字字符串原样显示，负数或非有限数字不显示 |
| `currency` | `string` | `'¥'` | 货币符号（费用为数字时使用） |
| `status` | `'idle' \| 'charging' \| 'completed' \| 'fault' \| 'reserved'` | `'idle'` | 状态；非法值回退为 idle |
| `reserveText` | `string` | `''` | 自定义预约按钮文案；为空时使用内置文案 |
| `startText` | `string` | `''` | 自定义开始充电按钮文案；为空时使用内置文案 |
| `stopText` | `string` | `''` | 自定义停止充电按钮文案；为空时使用内置文案 |
| `payText` | `string` | `''` | 自定义支付按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `reportText` | `string` | `''` | 自定义报修按钮文案；为空时使用内置文案 |
| `cancelText` | `string` | `''` | 自定义取消预约按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制充电枪编号按钮 |
| `isShowSoc` | `boolean` | `true` | 是否显示电池 SOC |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（空闲为预约与开始充电，充电中为停止充电，已完成为查看详情与支付，故障为查看详情与报修，已预约为取消预约与开始充电） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“充电”、充电站名称、充电枪编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onReserve` | `status: ChargingCardStatus` | 空闲时点击预约按钮（不会触发 onClick；禁用时不触发） |
| `onStart` | `status: ChargingCardStatus` | 空闲或已预约时点击开始充电按钮（不会触发 onClick；禁用时不触发） |
| `onStop` | `status: ChargingCardStatus` | 充电中时点击停止充电按钮（不会触发 onClick；禁用时不触发） |
| `onPay` | `status: ChargingCardStatus` | 已完成时点击支付按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ChargingCardStatus` | 已完成或故障时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onReport` | `status: ChargingCardStatus` | 故障时点击报修按钮（不会触发 onClick；禁用时不触发） |
| `onCancel` | `status: ChargingCardStatus` | 已预约时点击取消预约按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `chargerCode: string` | 复制充电枪编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ChargingCardStatus` | 当前状态（非法值回退为 idle） |
| `soc` | `number` | 电池 SOC 百分比（0-100 的整数；无有效数值时为 0） |
| `reserve` | `() => void` | 预约（仅 idle 状态且未禁用时触发 onReserve） |
| `start` | `() => void` | 开始充电（仅 idle 或 reserved 状态且未禁用时触发 onStart） |
| `stop` | `() => void` | 停止充电（仅 charging 状态且未禁用时触发 onStop） |
| `pay` | `() => void` | 支付（仅 completed 状态且未禁用时触发 onPay） |
| `report` | `() => void` | 报修（仅 fault 状态且未禁用时触发 onReport） |
| `cancel` | `() => void` | 取消预约（仅 reserved 状态且未禁用时触发 onCancel） |
| `copy` | `() => void` | 复制充电枪编号（禁用或不可复制时不执行） |
