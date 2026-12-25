---
layout: doc
outline: deep
title: Statistic 统计数值
titleTemplate: SeeYouUI - Statistic 统计数值
description: SeeYouUI seeStatistic 统计数值
iframeSrc: /pages/seeStatistic/index
---

# Statistic 统计数值

展示指标数值：标题、前缀/后缀、千分位与精度、可选滚动动画与涨跌趋势，适合仪表盘与数据卡片。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-statistic title="活跃用户" :value="112893" />
```

### 前缀 / 后缀 / 精度

```html:line-numbers {}
<see-statistic title="成交额" :value="268500.56" prefix="¥" :precision="2" suffix="元" />
```

### 涨跌趋势

```html:line-numbers {}
<see-statistic title="访客" :value="8846" trend="up" trend-text="12.5%" description="较昨日" />
```

### 数字滚动

```html:line-numbers {}
<see-statistic title="累计订单" :value="156780" is-animate :duration="1500" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 标题 | string | empty |
| value | 统计数值。字符串会先去掉逗号再转成数字；为空、或无法转成有限数字时按 0 处理 | number / string | 0 |
| precision | 小数精度 | number | 0 |
| prefix | 前缀 | string | empty |
| suffix | 后缀 | string | empty |
| group-separator | 千分位分隔符（空则不分组） | string | , |
| decimal-separator | 小数点 | string | . |
| is-animate | 数字滚动动画 | boolean | false |
| start-value | 动画起始值 | number | 0 |
| duration | 动画时长（ms）。小于等于 0 时，动画按至少 1 毫秒计算 | number | 2000 |
| trend | 趋势 | up / down / none | none |
| trend-text | 趋势文案 | string | empty |
| description | 描述 | string | empty |
| size | 尺寸 | small / default / large | default |
| value-color | 数值颜色 | string | var(--see-text-color) |
| title-color | 标题颜色 | string | var(--see-tips-color) |
| align | 对齐 | left / center / right | left |
| aria-label | 无障碍标签 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| on-click | 点击 | ({ value }) |
| on-start | 动画开始 | — |
| on-finish | 动画结束 | — |

### Slots

| 名称 | 说明 |
|------|------|
| title | 自定义标题 |
| prefix | 自定义前缀 |
| suffix | 自定义后缀 |
| description | 自定义描述 |
| extra | 额外内容 |

### Methods

| 方法名 | 说明 |
|--------|------|
| restart | 重新播放动画（仅 is-animate） |

## 无障碍

`role=group`，默认根据标题/数值/趋势生成 `aria-label`。
