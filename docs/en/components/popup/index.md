---
layout: doc
outline: deep
title: Popup
titleTemplate: SeeYouUI - Popup
description: SeeYouUI SeePopup overlay container
iframeSrc: /pages/seePopup/index
---

# Popup

> Base overlay container for popup UIs: shared enter/leave animation, mask, and z-index management.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## Basic Usage

- Control with `v-model:show`.

```html
<see-popup v-model:show="showPopup">
  <view style="padding: 40rpx;">Popup content</view>
</see-popup>
```

## Placement

- `position`: `top` / `bottom` / `left` / `right` / `center`.

```html
<see-popup v-model:show="show" position="bottom">Bottom</see-popup>
<see-popup v-model:show="show" position="top">Top</see-popup>
<see-popup v-model:show="show" position="center">Center</see-popup>
```

## Header and Close Button

- `isShowHeader` + `title` for a header bar.
- `isShowCloseBtn` for a close button.

```html
<see-popup v-model:show="show" is-show-header title="Title" is-show-close-btn>
  <view style="padding: 40rpx;">With title and close</view>
</see-popup>
```

## beforeClose Hook

- `beforeClose` runs before an overlay click closes the popup, and can return `false` or `Promise<boolean>` to block closing. It is called only when `isCloseOnClickOverlay` is `true` and the overlay is clicked. The close button, the back key, and setting `show` to `false` do not call it. If the promise rejects, the popup stays open.

```html
<see-popup v-model:show="show" :before-close="onBeforeClose">
  <view>Content</view>
</see-popup>

<script setup>
const onBeforeClose = () => {
  return new Promise((resolve) => {
    uni.showModal({
      title: 'Close?',
      success: (res) => resolve(!res.cancel)
    })
  })
}
</script>
```

## API

### Props

| Prop | Description | Type | Default |
|--------|------|------|--------|
| show | Visible (v-model) | Boolean | `false` |
| position | Placement | `'top' \| 'bottom' \| 'left' \| 'right' \| 'center'` | `'bottom'` |
| zIndex | z-index | Number | `1000` |
| duration | Animation ms | Number | `300` |
| isOverlay | Show overlay | Boolean | `true` |
| overlayBackground | Overlay color | String | `'var(--see-overlay-bg)'` |
| overlayOpacity | Overlay opacity | Number | `1` |
| isCloseOnClickOverlay | Close on overlay click | Boolean | `true` |
| isLockScroll | Lock background scroll | Boolean | `true` |
| isShowCloseBtn | Show close button | Boolean | `false` |
| closeBtnPosition | Close button position | String | `'top-right'` |
| isRound | Rounded corners | Boolean | `true` |
| borderRadius | Custom radius | String | `'32rpx 32rpx 0 0'` |
| isSafeArea | Adapt safe area | Boolean | `true` |
| isShowHeader | Show header | Boolean | `false` |
| title | Header title | String | `''` |
| transitionName | Transition name | String | `'see-popup'` |
| isCloseOnPressBack | Close on back key | Boolean | `true` |
| beforeClose | Close guard. Returning `false` prevents closing. Called only when `isCloseOnClickOverlay` is `true` and the overlay is clicked. If the promise rejects, the popup stays open | `(() => boolean \| Promise<boolean>) \| null` | `null` |

### Events

| Event | Description | Args |
|--------|------|----------|
| onOpen | Opened | - |
| onOpened | Open animation done | - |
| onClose | Closed | - |
| onClosed | Close animation done | - |
| onClickOverlay | Overlay clicked | - |
| update:show | v-model sync | `value: boolean` |

### Slots

| Slot | Description |
|--------|------|
| default | Popup body |
| header | Header content |
| close-btn | Close button content |

### Expose

| Method | Description | Args |
|--------|------|------|
| open | Open popup | - |
| close | Close popup | - |
| toggle | Toggle popup | - |

---

### Cross-Platform Notes

- On H5, pressing Escape can close a popup. In the current Git version only the topmost Popup handles the key. If its `isCloseOnPressBack` is `false`, the popups below it stay open too. App and mini programs do not listen for this key.
- The current Git version shares the H5 scroll lock with [useLockScroll](/en/api/hooks/useLockScroll). You can change `isLockScroll` while the popup is visible. The original inline styles and scroll position return when the last component releases its lock.
- If you close and reopen the popup while an overlay check is pending, the earlier result cannot close the new popup.
