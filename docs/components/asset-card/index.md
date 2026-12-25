---
layout: doc
outline: deep
title: AssetCard 资产卡片
titleTemplate: SeeYouUI - AssetCard 资产卡片
description: SeeYouUI 组件库 seeAssetCard 资产卡片组件
iframeSrc: /pages/seeAssetCard/index
---

# AssetCard 资产卡片

资产卡片：展示资产名称、资产编码（可复制）、分类、型号、保管人、部门、存放位置、购置日期与资产价值，支持使用中/闲置/维修中/已借出/已报废状态；闲置时显示借用与领用按钮，使用中/已借出显示报修与归还按钮，维修中/已报废显示查看详情按钮，常用于企业固定资产、IT 设备台账与设备借用管理。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-asset-card
    name="MacBook Pro 14"
    asset-code="ZC202612250001"
    category="电子设备"
    model="M4 Pro / 24GB"
    custodian="张三"
    department="研发部"
    location="总部大楼 3F-A12"
    purchase-date="2026-03-18"
    :value="16999"
    status="inUse"
    @onReturn="onReturn"
    @onRepair="onRepair"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onReturn = (status) => console.log('return', status)
const onRepair = (status) => console.log('repair', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

assetCode 为空时不显示资产编码与复制按钮；category 与 model 都为空时不显示标签行，其中一个为空时只显示另一个；custodian、department、location、purchaseDate 与 value 为空时分别不显示对应行。

使用中或已借出时点击报修按钮触发 onRepair，点击归还按钮触发 onReturn，参数均为当前状态；闲置时点击借用按钮触发 onBorrow，点击领用按钮触发 onClaim；维修中或已报废时点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制资产编码

点击复制按钮通过 `uni.setClipboardData` 复制资产编码，复制成功后触发 onCopy，参数为资产编码；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 资产价值

```vue
<template>
  <see-asset-card name="MacBook Pro 14" asset-code="ZC202612250001" :value="16999" status="inUse" />
  <see-asset-card name="单反相机" asset-code="ZC202612250003" value="18,499" status="inUse" />
  <see-asset-card name="激光打印机" asset-code="ZC202612250004" :value="2599.5" currency="$" status="inUse" />
  <see-asset-card name="古董摆件" asset-code="ZC202612250009" value="待评估" status="inUse" />
</template>
```

value 为数字或数字字符串（可含千分位逗号）时，按千分位与两位小数格式化，并在前面加上 currency（默认 ¥）；其他字符串原样显示；value 为 0 时显示为 ¥0.00。

## 闲置

```vue
<template>
  <see-asset-card
    name="便携投影仪"
    asset-code="ZC202612250002"
    category="会议设备"
    model="XGIMI H6"
    department="行政部"
    location="仓库 B-02"
    :value="3999"
    status="idle"
    @onBorrow="onBorrow"
    @onClaim="onClaim"
  />
</template>

<script setup>
const onBorrow = () => console.log('borrow')
const onClaim = () => console.log('claim')
</script>
```

expose 的 borrow 与 claim 仅在 idle 状态且未禁用时分别触发 onBorrow 与 onClaim，其他情况下调用不会触发事件。

## 状态

```vue
<template>
  <see-asset-card name="单反相机" asset-code="ZC202612250003" custodian="李四" status="lentOut" @onReturn="onReturn" @onRepair="onRepair" />
  <see-asset-card name="激光打印机" asset-code="ZC202612250004" location="维修间" status="maintenance" @onDetail="onDetail" />
  <see-asset-card name="台式电脑" asset-code="ZC202612250005" location="报废库" status="scrapped" @onDetail="onDetail" />
</template>

<script setup>
const onReturn = (status) => console.log('return', status)
const onRepair = (status) => console.log('repair', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：inUse 为“使用中”，idle 为“闲置”，maintenance 为“维修中”，lentOut 为“已借出”，scrapped 为“已报废”。idle 状态显示“借用”与“领用”按钮；inUse 与 lentOut 状态显示“报修”与“归还”按钮；maintenance 与 scrapped 状态显示“查看详情”按钮。非法的 status 回退为 inUse。可通过 claimText、borrowText、returnText、repairText 与 detailText 自定义按钮文案。

expose 的 returnAsset 与 repair 仅在 inUse 或 lentOut 状态且未禁用时分别触发 onReturn 与 onRepair，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-asset-card name="便携投影仪" asset-code="ZC202612250006" status="idle" :is-show-actions="false" />
  <see-asset-card name="便携投影仪" asset-code="ZC202612250006" status="idle" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 资产名称 |
| `assetCode` | `string` | `''` | 资产编码；为空时不显示 |
| `category` | `string` | `''` | 资产分类；为空时不显示 |
| `model` | `string` | `''` | 型号/规格；为空时不显示 |
| `custodian` | `string` | `''` | 保管人；为空时不显示 |
| `department` | `string` | `''` | 所属部门；为空时不显示 |
| `location` | `string` | `''` | 存放位置；为空时不显示 |
| `purchaseDate` | `string` | `''` | 购置日期文案；为空时不显示 |
| `value` | `string \| number` | `''` | 资产价值；数字或数字字符串按千分位与两位小数格式化并加货币符号，其他字符串原样显示；为空时不显示 |
| `currency` | `string` | `'¥'` | 货币符号；仅在资产价值为数字或数字字符串时显示在前面 |
| `status` | `'inUse' \| 'idle' \| 'maintenance' \| 'lentOut' \| 'scrapped'` | `'inUse'` | 状态；非法值回退为 inUse |
| `claimText` | `string` | `''` | 自定义领用按钮文案；为空时使用内置文案 |
| `borrowText` | `string` | `''` | 自定义借用按钮文案；为空时使用内置文案 |
| `returnText` | `string` | `''` | 自定义归还按钮文案；为空时使用内置文案 |
| `repairText` | `string` | `''` | 自定义报修按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制资产编码按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（闲置为借用与领用，使用中/已借出为报修与归还，维修中/已报废为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“资产”、资产名称、资产编码与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onClaim` | - | 闲置时点击领用按钮（不会触发 onClick；禁用时不触发） |
| `onBorrow` | - | 闲置时点击借用按钮（不会触发 onClick；禁用时不触发） |
| `onReturn` | `status: AssetCardStatus` | 使用中或已借出时点击归还按钮（不会触发 onClick；禁用时不触发） |
| `onRepair` | `status: AssetCardStatus` | 使用中或已借出时点击报修按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: AssetCardStatus` | 维修中或已报废时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `assetCode: string` | 复制资产编码成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `AssetCardStatus` | 当前状态（非法值回退为 inUse） |
| `claim` | `() => void` | 领用（仅 idle 状态且未禁用时触发 onClaim） |
| `borrow` | `() => void` | 借用（仅 idle 状态且未禁用时触发 onBorrow） |
| `returnAsset` | `() => void` | 归还（仅 inUse/lentOut 状态且未禁用时触发 onReturn） |
| `repair` | `() => void` | 报修（仅 inUse/lentOut 状态且未禁用时触发 onRepair） |
| `copy` | `() => void` | 复制资产编码（禁用或不可复制时不执行） |
