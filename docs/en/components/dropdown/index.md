---
layout: doc
outline: deep
title: Dropdown Menu
titleTemplate: SeeYouUI - Dropdown Menu
description: SeeYouUI component library seeDropdown dropdown menu component
iframeSrc: /pages/seeDropdown/index
---

# Dropdown Menu

A dropdown menu panel. Composed of three parts: the `see-dropdown` container, `see-dropdown-item` menu items, and `see-dropdown-panel` panels — linked by their `name` attribute.

> Usage note: Inside the `#panels` slot, you **must** wrap each panel with `see-dropdown-panel` and bind its `name` to the corresponding `see-dropdown-item`. The component automatically shows the panel matching the currently active item.

## Basic Usage

The Git source supports `import { SeeDropdown, SeeDropdownItem, SeeDropdownPanel } from '@/uni_modules/see-u-ui'`. With npm `see-u-ui@1.3.3`, use easycom or import the panel directly from `see-u-ui/src/components/see-dropdown-panel/see-dropdown-panel.vue`.

```vue
<template>
  <see-dropdown>
    <template #menu>
      <see-dropdown-item name="sort" title="Sort" />
      <see-dropdown-item name="filter" title="Filter" />
    </template>
    <template #panels>
      <see-dropdown-panel name="sort">
        <view>Sort panel content</view>
      </see-dropdown-panel>
      <see-dropdown-panel name="filter">
        <view>Filter panel content</view>
      </see-dropdown-panel>
    </template>
  </see-dropdown>
</template>
```

## Disabled Item

```vue
<template>
  <see-dropdown>
    <template #menu>
      <see-dropdown-item name="enabled" title="Enabled" />
      <see-dropdown-item name="disabled" title="Disabled" :is-disabled="true" />
    </template>
    <template #panels>
      <see-dropdown-panel name="enabled">
        <view>Enabled panel content</view>
      </see-dropdown-panel>
    </template>
  </see-dropdown>
</template>
```

## Without Overlay

```vue
<template>
  <see-dropdown :is-overlay="false">
    <template #menu>
      <see-dropdown-item name="sort" title="Sort" />
    </template>
    <template #panels>
      <see-dropdown-panel name="sort">
        <view>Sort panel content</view>
      </see-dropdown-panel>
    </template>
  </see-dropdown>
</template>
```

## Open State and Keyboard

- Tapping a menu item toggles its panel: tapping the item that is already open closes it. Tapping another item closes the current panel and emits `onClose`, then opens the new panel and emits `onOpen`.
- The menu bar sits above the overlay, so another menu item can still be tapped directly while a panel is open.
- Calling the exposed `open` method does nothing if that panel is already open; it does not close it. It also does not open a disabled menu item.
- If the open menu item is removed, or becomes disabled while open, the panel and overlay close and `onClose` is emitted.
- A menu item has `role="button"`, plus `aria-expanded` and `aria-disabled`. `tabindex` is `0` when enabled and `-1` when disabled.
- On H5, a focused menu item toggles its panel with Enter or Space, and Escape closes the currently open panel.

## Props (Dropdown)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | Record<string, any> | `{}` | Current selected values. The current implementation does not read this prop, and it does not sync the selected state |
| zIndex | number | `100` | z-index |
| duration | number | `200` | Animation duration (ms). The current implementation does not read this prop, so changing it does not change the open or close animation |
| isOverlay | boolean | `true` | Whether to show overlay |
| closeOnClickOverlay | boolean | `true` | Whether to close on overlay click |

## Props (DropdownItem)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| name | string | - | Unique identifier (required), matches the `name` of a `see-dropdown-panel` |
| title | string | `''` | Display title |
| menuType | `'single' \| 'multiple' \| 'cascade' \| 'date' \| 'custom'` | `'single'` | Menu type. The current implementation only stores it on the registered menu item; neither the menu nor the panel reads it, so changing it does not change the display |
| options | DropdownOption[] | `[]` | Option list. The current implementation only stores it on the registered menu item; neither the menu nor the panel reads it. Panel content comes only from the `see-dropdown-panel` slot, so passing options does not render options |
| isDisabled | boolean | `false` | Whether disabled |
| placeholder | string | `''` | Placeholder text; when both title and placeholder are empty, shows the locale text “请选择” / “Please select” |

## Props (DropdownPanel)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| name | string | - | Unique identifier (required), matches the `name` of a `see-dropdown-item` |

## Events (Dropdown)

| Event | Parameters | Description |
|-------|-----------|-------------|
| onChange | value, name | Value change |
| onOpen | name | Panel open |
| onClose | name | Panel close |

## Expose (Dropdown)

| Method | Parameters | Description |
|--------|-----------|-------------|
| open | name | Open the specified panel. No change if that panel is already open; does not open a disabled menu item |
| close | name | Close specified panel |
| closeAll | - | Close all panels |
| reset | - | Reset all options |

## Slots

| Component | Slot | Description |
|-----------|------|-------------|
| `see-dropdown` | menu | Menu bar (place `see-dropdown-item`s here) |
| `see-dropdown` | panels | Panels container (place `see-dropdown-panel`s here) |
| `see-dropdown-panel` | default | Content of a single panel |
