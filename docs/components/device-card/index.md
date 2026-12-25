---
layout: doc
outline: deep
title: DeviceCard 设备卡片
titleTemplate: SeeYouUI - DeviceCard 设备卡片
description: SeeYouUI 组件库 seeDeviceCard 设备卡片组件
iframeSrc: /pages/seeDeviceCard/index
---

# DeviceCard 设备卡片

设备卡片：展示设备名称、设备 ID / SN（可复制）、房间/位置、型号与固件版本、电量与信号强度（进度条）、最近活跃时间，支持在线/离线/故障/升级中/待机状态；在线与待机显示开关与控制按钮，离线与故障显示重新连接与诊断按钮，升级中显示查看详情按钮，常用于智能家居、IoT 设备管理与设备运维列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-device-card
    name="客厅空调"
    device-id="AC-20261225001"
    location="客厅"
    model="KFR-35GW"
    firmware="v2.3.1"
    :battery="86"
    :signal="72"
    last-active="2026-12-25 20:30"
    status="online"
    @onToggle="onToggle"
    @onControl="onControl"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onToggle = (status) => console.log('toggle', status)
const onControl = (status) => console.log('control', status)
const onCopy = (id) => console.log('copy', id)
const onClick = () => console.log('click')
</script>
```

deviceId 为空时不显示设备 ID 与复制按钮；location、model、firmware 与 lastActive 为空时分别不显示对应行。battery 与 signal 为空时不显示对应行；为数字或数字字符串时限制在 0-100 并四舍五入后按百分比显示，同时绘制进度条（不超过 20% 时进度条显示为低电量/弱信号颜色）；为非数字字符串时原样显示且不绘制进度条；为 NaN 或非有限数字时不显示。

在线或待机时，点击开关按钮触发 onToggle，点击控制按钮触发 onControl；离线或故障时，点击诊断按钮触发 onDiagnose，点击重新连接按钮触发 onReconnect；升级中时，点击查看详情按钮触发 onDetail。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制设备 ID

点击复制按钮通过 `uni.setClipboardData` 复制设备 ID，复制成功后触发 onCopy，参数为设备 ID；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-device-card name="书房台灯" device-id="LP-20261225002" location="书房" :signal="95" status="standby" @onToggle="onToggle" />
  <see-device-card name="卧室门锁" device-id="LK-20261225003" location="卧室" :battery="12" signal="弱" status="offline" @onReconnect="onReconnect" />
  <see-device-card name="厨房烟雾报警器" device-id="SM-20261225004" location="厨房" :battery="64" status="fault" @onDiagnose="onDiagnose" />
  <see-device-card name="阳台摄像头" device-id="CM-20261225005" location="阳台" firmware="v4.1.0 → v4.2.0" status="upgrading" @onDetail="onDetail" />
</template>

<script setup>
const onToggle = (status) => console.log('toggle', status)
const onReconnect = (status) => console.log('reconnect', status)
const onDiagnose = (status) => console.log('diagnose', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：online 为“在线”，offline 为“离线”，fault 为“故障”，upgrading 为“升级中”，standby 为“待机”。online 与 standby 状态显示“开关”与“控制”按钮；offline 与 fault 状态显示“诊断”与“重新连接”按钮；upgrading 状态显示“查看详情”按钮。非法的 status 回退为 online。可通过 toggleText、controlText、reconnectText、diagnoseText 与 detailText 自定义按钮文案。

expose 的 toggle 与 control 仅在 online 或 standby 状态且未禁用时分别触发 onToggle 与 onControl；expose 的 reconnect 与 diagnose 仅在 offline 或 fault 状态且未禁用时分别触发 onReconnect 与 onDiagnose，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-device-card name="客厅空调" device-id="AC-20261225006" :battery="50" status="online" :is-show-actions="false" />
  <see-device-card name="客厅空调" device-id="AC-20261225006" :battery="50" status="online" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 设备名称 |
| `deviceId` | `string` | `''` | 设备 ID / SN；为空时不显示 |
| `location` | `string` | `''` | 房间 / 位置；为空时不显示 |
| `model` | `string` | `''` | 设备型号；为空时不显示 |
| `firmware` | `string` | `''` | 固件版本；为空时不显示 |
| `battery` | `number \| string` | `''` | 电量；数字或数字字符串按百分比显示并绘制进度条，限制在 0-100；非数字字符串原样显示；为空或非有限数字时不显示 |
| `signal` | `number \| string` | `''` | 信号强度；数字或数字字符串按百分比显示并绘制进度条，限制在 0-100；非数字字符串原样显示；为空或非有限数字时不显示 |
| `lastActive` | `string` | `''` | 最近活跃时间文案；为空时不显示 |
| `status` | `'online' \| 'offline' \| 'fault' \| 'upgrading' \| 'standby'` | `'online'` | 状态；非法值回退为 online |
| `toggleText` | `string` | `''` | 自定义开关按钮文案；为空时使用内置文案 |
| `controlText` | `string` | `''` | 自定义控制按钮文案；为空时使用内置文案 |
| `reconnectText` | `string` | `''` | 自定义重新连接按钮文案；为空时使用内置文案 |
| `diagnoseText` | `string` | `''` | 自定义诊断按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制设备 ID 按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（在线/待机为开关与控制，离线/故障为诊断与重新连接，升级中为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“设备”、设备名称、设备 ID 与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onToggle` | `status: DeviceCardStatus` | 在线或待机时点击开关按钮（不会触发 onClick；禁用时不触发） |
| `onControl` | `status: DeviceCardStatus` | 在线或待机时点击控制按钮（不会触发 onClick；禁用时不触发） |
| `onReconnect` | `status: DeviceCardStatus` | 离线或故障时点击重新连接按钮（不会触发 onClick；禁用时不触发） |
| `onDiagnose` | `status: DeviceCardStatus` | 离线或故障时点击诊断按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: DeviceCardStatus` | 升级中时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `deviceId: string` | 复制设备 ID 成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `DeviceCardStatus` | 当前状态（非法值回退为 online） |
| `toggle` | `() => void` | 开关（仅 online / standby 状态且未禁用时触发 onToggle） |
| `control` | `() => void` | 控制（仅 online / standby 状态且未禁用时触发 onControl） |
| `reconnect` | `() => void` | 重新连接（仅 offline / fault 状态且未禁用时触发 onReconnect） |
| `diagnose` | `() => void` | 诊断（仅 offline / fault 状态且未禁用时触发 onDiagnose） |
| `copy` | `() => void` | 复制设备 ID（禁用或不可复制时不执行） |
