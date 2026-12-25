---
layout: doc
outline: deep
title: Coupon
titleTemplate: SeeYouUI - Coupon
description: SeeYouUI Component Library seeCoupon component
iframeSrc: /pages/seeCoupon/index
---

# Coupon

> An e-commerce coupon card component with a two-column layout (amount area + info area), a gear-notch divider decoration in the middle, four theme colors, multiple statuses (available/received/used/expired), and a top-right tag slot. Suitable for coupon lists, card centers, and similar scenarios.

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Set `amount`, `unit`, and `condition` for a basic amount-based coupon.

```html:line-numbers {}
<see-coupon :amount="10" unit="¥" condition="Over ¥100" title="New User Coupon" />
```

## Discount Coupon

- Use `discountText` for discount display (takes priority over `amount`).

```html:line-numbers {}
<see-coupon discount-text="12% off" condition="Over ¥50" title="Store-wide" type="warning" />
```

## Theme Colors

- Set `type` to one of: `primary` (blue), `warning` (orange), `success` (green), `error` (red).

```html:line-numbers {}
<see-coupon :amount="20" title="New user" type="primary" />
<see-coupon :amount="15" title="Discount" type="success" />
<see-coupon :amount="30" title="Flash sale" type="warning" />
<see-coupon :amount="5" title="Used" type="error" />
```

## Status

- `available` — can be claimed.
- `received` — already claimed (button text changes).
- `used` — shows a "used" stamp and disables interactions.
- `expired` — shows an "expired" stamp and disables interactions.
- An unknown `status` falls back to `available`, and an unknown `type` falls back to `primary`.
- When the coupon is disabled, used, or expired, the card exposes `aria-disabled="true"` and a card click does not emit `onClick`. A received coupon can still be clicked.

```html:line-numbers {}
<see-coupon :amount="10" title="Available" status="available" />
<see-coupon :amount="10" title="Received" status="received" />
<see-coupon :amount="20" title="Used" status="used" />
<see-coupon :amount="30" title="Expired" status="expired" />
```

## Top-right Tag

- Use `tag` to display a small label in the top-right corner.

```html:line-numbers {}
<see-coupon :amount="10" title="Flash sale" tag="Limited" type="warning" />
```

## Events

- `onClick` fires when the entire card is tapped. It does not fire when the coupon is disabled, used, or expired. The card responds to both `click` and `tap`. On H5, if both fire for the same click, it is handled only once within 50ms. The `status` in the payload is the normalized status.
- `onButtonClick` fires when the button is tapped (only when `status` is `'available'` and not disabled). The button responds to both `click` and `tap`, and stops propagation, so the card `onClick` is not emitted. On H5, the same click is handled only once within 50ms.

## Keyboard and accessibility

The built-in action button has `role="button"`, `aria-disabled`, and a `tabindex`. When the coupon is available and not disabled, `tabindex` is `0`. When it is disabled, received, used, or expired, `tabindex` is `-1`, the button leaves the tab order, and `aria-disabled` is `true`.

On H5, Enter or Space on the button activates it the same way as a click, and Space does not scroll the page. Repeated keydown events are ignored. A custom `button` slot replaces the built-in button, and this keyboard handling applies only to the built-in button.

```html:line-numbers {}
<see-coupon :amount="15" title="Claim now" @on-click="onClick" @on-button-click="onButtonClick" />

<script lang="ts" setup>
const onClick = (payload) => console.log('Card clicked', payload)
const onButtonClick = (payload) => console.log('Button clicked', payload)
</script>
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| amount | Main amount. `NaN` or `Infinity` is shown as empty; `null` or `undefined` is shown as empty | `string \| number` | `''` |
| unit | Amount unit prefix. `null`, `undefined`, `NaN`, or `Infinity` is shown as empty | `string` | `'¥'` |
| discountText | Discount text (overrides amount display) | `string` | `''` |
| condition | Usage condition | `string` | `''` |
| title | Main title. `null`, `undefined`, `NaN`, or `Infinity` is shown as empty | `string` | `''` |
| description | Description. `null`, `undefined`, `NaN`, or `Infinity` is shown as empty | `string` | `''` |
| validDate | Validity text. `null`, `undefined`, `NaN`, or `Infinity` is shown as empty | `string` | `''` |
| buttonText | Button label. Empty uses the locale pack: `立即领取` in Chinese, `Claim Now` in English. `null`, `undefined`, `NaN`, or `Infinity` is treated as empty | `string` | `''` |
| isDisabled | Disabled state | `boolean` | `false` |
| status | Status. An unknown value falls back to `available` | `'available' \| 'received' \| 'used' \| 'expired'` | `'available'` |
| type | Theme color. An unknown value falls back to `primary` | `'primary' \| 'warning' \| 'success' \| 'error'` | `'primary'` |
| tag | Top-right tag text. `null`, `undefined`, `NaN`, or `Infinity` is shown as empty | `string` | `''` |

### Events

| Event | Description | Payload |
| --- | --- | --- |
| onClick | Card tapped. Not emitted when the coupon is disabled, used, or expired | `{ amount, status }` |
| onButtonClick | Button tapped, or activated with Enter / Space on H5. Emitted only when the coupon is available and not disabled | `{ amount, status }` |

### Slots

| Name | Description |
| --- | --- |
| amount | Customize the amount area |
| title | Customize the title |
| description | Customize the description |
| button | Customize the button |
| stamp | Customize the stamp image |
