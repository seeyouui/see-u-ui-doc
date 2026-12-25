---
layout: doc
outline: deep
title: CityLocate City Selector
titleTemplate: SeeYouUI - CityLocate City Selector
description: SeeYouUI component library seeCityLocate city selector component
iframeSrc: /pages/seeCityLocate/index
---

# CityLocate City Selector

City selection infrastructure for travel/e-commerce applications. Supports GPS location, hot cities, alphabet index, pinyin search, and recent visit cache.

## Basic Usage

```vue
<template>
  <see-city-locate @on-select="onSelect" />
</template>

<script setup>
const onSelect = (city) => {
  console.log('Selected:', city)
}
</script>
```

## Custom Hot Cities

```vue
<template>
  <see-city-locate :hot-cities="hotCities" @on-select="onSelect" />
</template>

<script setup>
const hotCities = [
  { id: 'beijing', name: 'Beijing', level: 'city' },
  { id: 'shanghai', name: 'Shanghai', level: 'city' }
]
</script>
```


## Hide Search / Locate / Recent

```vue
<template>
  <see-city-locate :is-show-search="false" />
  <see-city-locate :is-show-location="false" />
  <see-city-locate :is-show-history="false" />
</template>
```

## Custom Search Placeholder and Locate Text

```vue
<template>
  <see-city-locate
    search-placeholder="City name / pinyin"
    locate-text="Relocate"
    @on-select="onSelect"
  />
</template>
```

## CityInfo

| Property | Type | Description |
|----------|------|-------------|
| id | string \| number | City ID |
| name | string | City name |
| nameEn | string | English name |
| pinyin | string | Pinyin |
| firstLetter | string | First letter |
| parentId | string | Parent ID |
| level | `'country' \| 'province' \| 'city' \| 'district'` | Level |
| latitude | number | Latitude |
| longitude | number | Longitude |
| hot | boolean | Whether hot city |

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | CityInfo \| null | `null` | Selected city |
| hotCities | CityInfo[] | Built-in hot cities | Hot city list. A non-array is treated as empty. Entries that are `null`, not objects, missing `id`, or whose `name` is neither a string nor a number are removed. If nothing remains, the built-in hot cities are used |
| cities | CityInfo[] | Built-in city data | City data list. A non-array is treated as empty. Entries that are `null`, not objects, missing `id`, or whose `name` is neither a string nor a number are removed. If nothing remains, the built-in city data is used |
| isShowSearch | boolean | `true` | Whether to show search box |
| isShowLocation | boolean | `true` | Whether to show location |
| isShowHistory | boolean | `true` | Whether to show recent visits |
| isInternational | boolean | `false` | Whether international cities. The current implementation does not read this prop, so turning it on does not change the city list |
| maxHistory | number | `10` | Max recent visits. An invalid or negative value falls back to `10`, and a fractional value is floored. `0` keeps no history |
| searchPlaceholder | string | `''` | Search placeholder. Empty uses the locale pack: `搜索城市` in Chinese, `Search City` in English |
| locateText | string | `''` | Locate button text. Empty uses the locale pack: `定位中...` in Chinese, `Locating...` in English |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| update:modelValue | `(city: CityInfo)` | Updates `v-model` when a city is selected. The locate button does not emit this event |
| onSelect | city | City selected |
| onLocate | city | Location success |
| onLocateError | error | Location failed |

## Keyboard and locating

The locate button, hot cities, recent visits, city list items, and index letters have `role="button"` and `tabindex="0"`. Hot cities and city list items also set `aria-pressed` from whether they are selected. The locate button's `aria-label` is the located city name, or the locate text when none is located. An index letter's `aria-label` is that letter.

On H5, Enter or Space on these elements performs the same action as a tap, and Space does not scroll the page. Repeated keydown events are ignored.

Tapping locate again while a locate request is in progress does not start another request. Locate results that arrive after unmount, and the confirm callback of the permission guide modal, are ignored.

Cached recent visits may be a JSON string or an array. Invalid cached entries are skipped.

## Platform Differences

- Location uses `uni.getLocation` (`gcj02`). Source comments note that some Mini Program platforms support a timeout; the component sets it to `10000` ms so the UI does not stay in the locating state indefinitely.
- If location fails and the error message looks like a permission denial (`deny` / `denied` / `disable` / `auth`), WeChat, Alipay, Baidu, Toutiao, and QQ Mini Programs show a guide modal; confirming calls `uni.openSetting`. `onLocateError` is still emitted. H5 / App do not show that settings guide.
