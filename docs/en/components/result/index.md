---
layout: doc
outline: deep
title: Result
titleTemplate: SeeYouUI - Result
description: SeeYouUI SeeResult status page
iframeSrc: /pages/seeResult/index
---

# Result

Operation result page: success / error / info / warning / waiting, with primary/secondary actions and slots.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Success

```html:line-numbers {}
<see-result
  status="success"
  title="Paid"
  description="Order submitted"
  primary-text="View order"
  @on-primary="goOrder"
/>
```

### Error

```html:line-numbers {}
<see-result
  status="error"
  title="Failed"
  primary-text="Retry"
  secondary-text="Back"
/>
```

### Custom content

```html:line-numbers {}
<see-result status="info" title="Custom">
  <view>Order ID: SY001</view>
</see-result>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| status | Status | success / error / info / warning / waiting | info |
| title | Title. Empty uses the preset text for the status (for example success shows 操作成功) | string | `''` |
| description | Description | string | empty |
| icon | Custom icon char | string | empty |
| image | Custom image | string | empty |
| icon-size | Icon size | string | 200rpx |
| primary-text | Primary action | string | empty |
| secondary-text | Secondary action | string | empty |
| aria-label | A11y label. Empty uses the displayed title | string | `''` |

### Events

| Event | Description |
|-------|-------------|
| on-primary | Primary tap |
| on-secondary | Secondary tap |

### Slots

| Slot | Description |
|------|-------------|
| default | Extra body content |
| icon | Custom icon area |
| extra | Custom bottom actions |

## Accessibility

`role=status`; action buttons expose `aria-label`.
