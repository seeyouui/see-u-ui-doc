---
layout: doc
outline: deep
title: AssetCard
titleTemplate: SeeYouUI - AssetCard
description: SeeYouUI component library seeAssetCard asset card component
iframeSrc: /pages/seeAssetCard/index
---

# AssetCard

Asset card: shows the asset name, asset code (copyable), category, model, custodian, department, location, purchase date and value. Supports inUse/idle/maintenance/lentOut/scrapped statuses; the idle status shows borrow and claim buttons, the inUse and lentOut statuses show repair and return buttons, and the maintenance and scrapped statuses show a view details button. Useful for enterprise fixed assets, IT equipment ledgers and equipment lending management.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-asset-card
    name="MacBook Pro 14"
    asset-code="ZC202612250001"
    category="Electronics"
    model="M4 Pro / 24GB"
    custodian="Zhang San"
    department="R&D"
    location="HQ Building 3F-A12"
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

When assetCode is empty the asset code and copy button are hidden; when both category and model are empty the tag row is hidden, and when only one is empty only the other is shown; when custodian, department, location, purchaseDate or value is empty the corresponding row is hidden.

While in use or lent out, clicking the repair button emits onRepair and clicking the return button emits onReturn, both with the current status; while idle, clicking the borrow button emits onBorrow and clicking the claim button emits onClaim; while in maintenance or scrapped, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Asset Code

Clicking the copy button copies the asset code with `uni.setClipboardData` and emits onCopy with the asset code after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Asset Value

```vue
<template>
  <see-asset-card name="MacBook Pro 14" asset-code="ZC202612250001" :value="16999" status="inUse" />
  <see-asset-card name="Camera" asset-code="ZC202612250003" value="18,499" status="inUse" />
  <see-asset-card name="Laser printer" asset-code="ZC202612250004" :value="2599.5" currency="$" status="inUse" />
  <see-asset-card name="Antique ornament" asset-code="ZC202612250009" value="Pending appraisal" status="inUse" />
</template>
```

When value is a number or a numeric string (thousands separators allowed), it is formatted with thousands separators and two decimals and prefixed with currency (default ¥); other strings are shown as-is; a value of 0 is shown as ¥0.00.

## Idle

```vue
<template>
  <see-asset-card
    name="Portable projector"
    asset-code="ZC202612250002"
    category="Meeting equipment"
    model="XGIMI H6"
    department="Administration"
    location="Warehouse B-02"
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

The exposed borrow and claim emit onBorrow and onClaim only in the idle status and when not disabled; calling them otherwise emits nothing.

## Status

```vue
<template>
  <see-asset-card name="Camera" asset-code="ZC202612250003" custodian="Li Si" status="lentOut" @onReturn="onReturn" @onRepair="onRepair" />
  <see-asset-card name="Laser printer" asset-code="ZC202612250004" location="Repair room" status="maintenance" @onDetail="onDetail" />
  <see-asset-card name="Desktop computer" asset-code="ZC202612250005" location="Scrap storage" status="scrapped" @onDetail="onDetail" />
</template>

<script setup>
const onReturn = (status) => console.log('return', status)
const onRepair = (status) => console.log('repair', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "In use" for inUse, "Idle" for idle, "Maintenance" for maintenance, "Lent out" for lentOut and "Scrapped" for scrapped. The idle status shows "Borrow" and "Claim" buttons; the inUse and lentOut statuses show "Repair" and "Return" buttons; the maintenance and scrapped statuses show a "View details" button. An invalid status falls back to inUse. Use claimText, borrowText, returnText, repairText and detailText to customize the button texts.

The exposed returnAsset and repair emit onReturn and onRepair only while in use or lent out and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-asset-card name="Portable projector" asset-code="ZC202612250006" status="idle" :is-show-actions="false" />
  <see-asset-card name="Portable projector" asset-code="ZC202612250006" status="idle" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Asset name |
| `assetCode` | `string` | `''` | Asset code; hidden when empty |
| `category` | `string` | `''` | Category; hidden when empty |
| `model` | `string` | `''` | Model/specification; hidden when empty |
| `custodian` | `string` | `''` | Custodian; hidden when empty |
| `department` | `string` | `''` | Department; hidden when empty |
| `location` | `string` | `''` | Location; hidden when empty |
| `purchaseDate` | `string` | `''` | Purchase date text; hidden when empty |
| `value` | `string \| number` | `''` | Asset value; numbers and numeric strings are formatted with thousands separators, two decimals and the currency symbol, other strings are shown as-is; hidden when empty |
| `currency` | `string` | `'¥'` | Currency symbol; prefixed only when the value is a number or numeric string |
| `status` | `'inUse' \| 'idle' \| 'maintenance' \| 'lentOut' \| 'scrapped'` | `'inUse'` | Status; invalid values fall back to inUse |
| `claimText` | `string` | `''` | Custom claim button text; the built-in text is used when empty |
| `borrowText` | `string` | `''` | Custom borrow button text; the built-in text is used when empty |
| `returnText` | `string` | `''` | Custom return button text; the built-in text is used when empty |
| `repairText` | `string` | `''` | Custom repair button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy asset code button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (borrow and claim while idle, repair and return while in use or lent out, view details while in maintenance or scrapped) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Asset", asset name, asset code and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onClaim` | - | Claim button clicked while idle (does not emit onClick; not emitted when disabled) |
| `onBorrow` | - | Borrow button clicked while idle (does not emit onClick; not emitted when disabled) |
| `onReturn` | `status: AssetCardStatus` | Return button clicked while in use or lent out (does not emit onClick; not emitted when disabled) |
| `onRepair` | `status: AssetCardStatus` | Repair button clicked while in use or lent out (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: AssetCardStatus` | View details button clicked while in maintenance or scrapped (does not emit onClick; not emitted when disabled) |
| `onCopy` | `assetCode: string` | Emitted after the asset code is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `AssetCardStatus` | Current status (invalid values fall back to inUse) |
| `claim` | `() => void` | Claim (emits onClaim only while idle and not disabled) |
| `borrow` | `() => void` | Borrow (emits onBorrow only while idle and not disabled) |
| `returnAsset` | `() => void` | Return (emits onReturn only while in use or lent out and not disabled) |
| `repair` | `() => void` | Repair (emits onRepair only while in use or lent out and not disabled) |
| `copy` | `() => void` | Copy the asset code (does nothing when disabled or not copyable) |
