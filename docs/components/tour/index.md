---
layout: doc
outline: deep
title: Tour 漫游式引导
titleTemplate: SeeYouUI - Tour 漫游式引导
description: SeeYouUI 组件库 SeeTour 漫游式引导
iframeSrc: /pages/seeTour/index
---

# Tour 漫游式引导

> 分步高亮引导，帮助用户了解页面功能。支持步骤列表、遮罩镂空、提示面板、目标滚动入视、缺失元素策略与自定义高亮插槽。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

```html:line-numbers {}
<see-tour v-model="show" :steps="[{ element: '#step1', content: '第一步说明' }]" />
```

```html:line-numbers {}
<see-tour
  v-model="show"
  v-model:current="current"
  :steps="steps"
  :is-scroll-into-view="true"
  missing-strategy="center"
  :is-click-mask-next="true"
/>
```

```html:line-numbers {}
<see-tour v-model="show" :steps="steps" missing-strategy="skip" />
```

```html:line-numbers {}
<see-tour v-model="show" :steps="steps">
  <template #highlight="{ rect }">
    <view v-if="rect" class="my-highlight" :style="{ left: rect.left + 'px', top: rect.top + 'px' }" />
  </template>
</see-tour>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| model-value | 是否显示（v-model） | boolean | false |
| steps | 步骤列表 | TourStep[] | [] |
| current | 当前步骤（v-model:current） | number | 0 |
| is-mask | 是否显示遮罩 | boolean | true |
| mask-color | 遮罩颜色 | string | rgba(0,0,0,0.55) |
| offset | 面板与高亮间距 | number | 12 |
| padding | 高亮内边距 | number | 8 |
| border-radius | 高亮圆角 | number | 8 |
| prev-text | 上一步文案 | string | 上一步 |
| next-text | 下一步文案 | string | 下一步 |
| skip-text | 跳过文案 | string | 跳过 |
| finish-text | 完成文案 | string | 完成 |
| is-click-mask-next | 点遮罩进入下一步 | boolean | false |
| is-show-buttons | 显示操作按钮 | boolean | true |
| z-index | 层级 | number | 1100 |
| custom-class | 自定义 class | string | '' |
| aria-label | 根节点无障碍标签；为空时使用「引导」 | string | '' |
| aria-actions-label | 操作区无障碍标签；为空时使用「引导操作」 | string | '' |
| is-scroll-into-view | 目标不在视口时自动滚动入视 | boolean | true |
| scroll-duration | 滚动动画时长（ms） | number | 280 |
| missing-strategy | 找不到目标时：center / skip / finish / wait | string | center |

### TourStep

| 参数 | 说明 | 类型 |
|------|------|------|
| element | 高亮选择器 | string |
| content | 说明文案 | string |
| padding | 覆盖高亮内边距 | number |
| offset | 覆盖面板间距 | number |
| placement | auto / top / bottom / left / right | string |
| missing-strategy | 覆盖全局缺失策略 | string |
| is-scroll-into-view | 覆盖是否滚动入视 | boolean |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | 显隐变化 | `(show: boolean)` |
| update:current | 步骤变化 | `(current: number)` |
| on-change | 步骤变化 | `(payload: { current: number })` |
| on-prev / on-next | 上一步 / 下一步 | `(payload: { current: number; total: number })` |
| on-finish / on-skip | 完成 / 跳过 | `(payload: { current: number; total: number })` |
| on-missing | 目标未找到 `{ current, element, strategy }` | `(payload: { current: number; element?: string; strategy: TourMissingStrategy })` |

### Methods

| 方法名 | 说明 |
|------|------|
| next / prev / finish / skip | 控制引导 |
| refresh | 重新测量当前目标 |

### Slots

| 名称 | 说明 |
|------|------|
| content | 自定义说明内容（`step` / `current` / `total`） |
| highlight | 自定义高亮镂空（`rect` / `step` / `padding`） |

---

### 跨平台说明

- `isScrollIntoView` 为 `true` 且目标不在视口内时，H5 端优先调用目标元素的 `scrollIntoView`（平滑滚动、居中），等待时间最多为 `scrollDuration` 与 320ms 中的较小值。
- 其他端，以及 H5 上无法使用 `scrollIntoView` 时，使用 `uni.pageScrollTo` 把目标滚动到视口中央，动画时长为 `scrollDuration`。
