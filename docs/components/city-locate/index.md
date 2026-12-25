---
layout: doc
outline: deep
title: CityLocate 城市定位选择器
titleTemplate: SeeYouUI - CityLocate 城市定位选择器
description: SeeYouUI 组件库 seeCityLocate 城市定位选择器组件
iframeSrc: /pages/seeCityLocate/index
---

# CityLocate 城市定位选择器

出行/电商类应用的城市选择基础设施。支持 GPS 定位、热门城市、字母索引、拼音搜索、最近访问缓存。

## 基础用法

```vue
<template>
  <see-city-locate @on-select="onSelect" />
</template>

<script setup>
const onSelect = (city) => {
  console.log('选择了:', city)
}
</script>
```

## 自定义热门城市

```vue
<template>
  <see-city-locate :hot-cities="hotCities" @on-select="onSelect" />
</template>

<script setup>
const hotCities = [
  { id: 'beijing', name: '北京', level: 'city' },
  { id: 'shanghai', name: '上海', level: 'city' }
]
</script>
```


## 隐藏搜索 / 定位 / 最近访问

```vue
<template>
  <see-city-locate :is-show-search="false" />
  <see-city-locate :is-show-location="false" />
  <see-city-locate :is-show-history="false" />
</template>
```

## 自定义搜索占位与定位文案

```vue
<template>
  <see-city-locate
    search-placeholder="输入城市名 / 拼音"
    locate-text="重新定位"
    @on-select="onSelect"
  />
</template>
```

## CityInfo

| 属性 | 类型 | 说明 |
|------|------|------|
| id | string \| number | 城市 ID |
| name | string | 城市名称 |
| nameEn | string | 英文名称 |
| pinyin | string | 拼音 |
| firstLetter | string | 首字母 |
| parentId | string | 父级 ID |
| level | `'country' \| 'province' \| 'city' \| 'district'` | 层级 |
| latitude | number | 纬度 |
| longitude | number | 经度 |
| hot | boolean | 是否热门城市 |

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | CityInfo \| null | `null` | 当前选中的城市 |
| hotCities | CityInfo[] | 内置热门城市 | 热门城市列表。不是数组时视为空；会去掉 `null`、非对象、缺少 `id`，或 `name` 既不是字符串也不是数字的条目。过滤后为空时使用内置热门城市 |
| cities | CityInfo[] | 内置城市数据 | 城市数据列表。不是数组时视为空；会去掉 `null`、非对象、缺少 `id`，或 `name` 既不是字符串也不是数字的条目。过滤后为空时使用内置城市数据 |
| isShowSearch | boolean | `true` | 是否显示搜索框 |
| isShowLocation | boolean | `true` | 是否显示定位功能 |
| isShowHistory | boolean | `true` | 是否显示最近访问 |
| isInternational | boolean | `false` | 是否支持国际城市。当前实现不会读取该属性，开启后不会改变城市列表 |
| maxHistory | number | `10` | 最近访问最大数量。无效或负数回退为 `10`，小数向下取整。`0` 会保留 0 条历史 |
| searchPlaceholder | string | `''` | 搜索框占位文字；为空时使用语言包：中文「搜索城市」，英文「Search City」 |
| locateText | string | `''` | 定位按钮文字；为空时使用语言包：中文「定位中...」，英文「Locating...」 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(city: CityInfo)` | 选择城市时更新 `v-model`。点击定位按钮不会触发该事件 |
| onSelect | city | 选择城市 |
| onLocate | city | 定位成功 |
| onLocateError | error | 定位失败 |

## 键盘与定位

定位按钮、热门城市、最近访问、城市列表项和右侧索引字母带有 `role="button"` 和 `tabindex="0"`。热门城市和城市列表项还会按是否选中设置 `aria-pressed`。定位按钮的 `aria-label` 是已定位城市名，否则是定位文案；索引字母的 `aria-label` 是该字母。

H5 下，在这些元素上按 Enter 或 Space 会触发与点击相同的操作，并阻止 Space 滚动页面。按键重复（`repeat`）会被忽略。

定位进行中再次点击定位按钮不会发起新的定位。组件卸载后返回的定位结果，以及权限引导弹窗的确认回调，都会被忽略。

最近访问缓存可以是 JSON 字符串，也可以是数组。缓存中的无效条目会被跳过。

## 平台差异说明

- 定位调用 `uni.getLocation`（`gcj02`）。源码注释说明部分小程序端支持超时设置，组件将超时设为 `10000` ms，避免长时间停在定位中。
- 定位失败且错误信息匹配权限拒绝（`deny` / `denied` / `disable` / `auth`）时：在微信、支付宝、百度、头条、QQ 小程序会弹出引导弹窗，确认后调用 `uni.openSetting`；同时触发 `onLocateError`。H5 / App 不会弹出该设置引导。
