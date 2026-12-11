---
layout: doc
outline: deep
title: ContactCard 联系人卡片
titleTemplate: SeeYouUI - ContactCard 联系人卡片
description: SeeYouUI 组件库 SeeContactCard 联系人卡片
iframeSrc: /pages/seeContactCard/index
---

# ContactCard 联系人卡片

> 订单页联系人卡片。支持添加态与编辑态，展示姓名与电话，适用于确认订单与收货人信息入口。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 添加联系人

```html:line-numbers {}
<see-contact-card type="add" @on-click="onAdd" />
```

### 展示联系人

```html:line-numbers {}
<see-contact-card type="edit" name="张三" tel="13000000000" @on-click="onEdit" />
```

### 不可编辑

```html:line-numbers {}
<see-contact-card type="edit" name="李四" tel="13100000000" :editable="false" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| type | 卡片类型：`add` / `edit` | `ContactCardType` | `add` |
| name | 联系人姓名（edit） | `string` | `''` |
| tel | 联系人电话（edit） | `string` | `''` |
| add-text | 添加态文案 | `string` | `添加联系人` |
| editable | 是否可点击（显示箭头） | `boolean` | `true` |
| aria-label | 无障碍标签 | `string` | `''` |

### Events

| 事件名 | 说明 |
|------|------|
| on-click | 点击卡片（editable 为 true 时） |

### Slots

| 名称 | 说明 |
|------|------|
| icon | 自定义左侧图标 |
| extra | 自定义右侧区域（默认箭头） |
| default | edit 态姓名电话下方扩展内容 |
