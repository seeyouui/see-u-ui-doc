---
layout: doc
outline: deep
title: Alert
titleTemplate: SeeYouUI - Alert
description: SeeYouUI SeeAlert inline warning
iframeSrc: /pages/seeAlert/index
---

# Alert

> Inline alert for important page messages. Supports types, effects, closable, collapsible content, and action text.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## Basic Usage

- Set `type` (`info` by default).

```html:line-numbers {}
<see-alert type="info" title="Info" content="This is an info alert." />
<see-alert type="success" title="Success" content="This is a success alert." />
<see-alert type="warning" title="Warning" content="This is a warning alert." />
<see-alert type="error" title="Error" content="This is an error alert." />
```

## Effect

- `effect`: `light` (default), `dark`, `border`.

```html:line-numbers {}
<see-alert type="success" effect="light" title="Light" content="Light background." />
<see-alert type="success" effect="dark" title="Dark" content="Filled background." />
<see-alert type="success" effect="border" title="Border" content="Outlined style." />
```

## Closable

- Set `isClosable` to show a close button; emits `onClose`.

```html:line-numbers {}
<see-alert type="warning" is-closable title="Closable" content="Close with the right button." />
```

## Icon

- Hide with `isShowIcon="false"`; customize with `icon`.

```html:line-numbers {}
<see-alert type="info" title="With icon" content="Icon shown by default." />
<see-alert type="info" :is-show-icon="false" title="No icon" content="Icon hidden." />
<see-alert type="info" icon="🔔" title="Custom icon" content="Custom icon." />
```

## Collapsible Content

- Enable with `isCollapsible`; default collapsed state via `isCollapsed`.

```html:line-numbers {}
<see-alert
  type="info"
  is-collapsible
  title="Collapsible"
  content="Long content that can expand and collapse."
/>
<see-alert
  type="info"
  is-collapsible
  is-collapsed
  title="Collapsed by default"
  content="Long content starts collapsed."
/>
```

## Action Text

- `actionText` emits `onAction` when clicked.

```html:line-numbers {}
<see-alert type="info" title="Action" content="Alert with action." action-text="Details" @on-action="handleAction" />
```

## Center Text

- Set `isCenter` to `true` to center the text.

```html:line-numbers {}
<see-alert type="info" is-center title="Centered" content="Centered text." />
```

## Animation

- Animation is enabled by default. Set `isAnimated` to `false` to turn it off.

```html:line-numbers {}
<see-alert type="success" title="Animated" content="Transition on by default." />
<see-alert type="success" :is-animated="false" title="No animation" content="Animation off." />
```

## Controlled Visibility

- Control with `v-model:isShow`.

```html:line-numbers {}
<see-alert v-model:is-show="visible" type="info" title="Controlled" content="Visibility via v-model." />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| type | Alert type | `'success' \| 'error' \| 'warning' \| 'info'` | `'info'` |
| title | Title | String | `''` |
| content | Body text | String | `''` |
| effect | Display effect | `'light' \| 'dark' \| 'border'` | `'light'` |
| isClosable | Show close button | Boolean | `false` |
| isShowIcon | Show type icon | Boolean | `true` |
| icon | Custom icon | String | `''` |
| isCollapsible | Collapsible long content | Boolean | `false` |
| isCollapsed | Default collapsed | Boolean | `false` |
| actionText | Action label | String | `''` |
| isCenter | Center text | Boolean | `false` |
| isShow | Visible (v-model) | Boolean | `true` |
| isAnimated | Enable animation | Boolean | `true` |

### Events

| Event | Description | Callback args |
|-------|-------------|------|
| onClose | Closed | `(event: Event)` |
| onAction | Action clicked | `(event: Event)` |
| update:isShow | v-model sync | `(value: boolean)` |
| update:isCollapsed | Collapse state sync | `(value: boolean)` |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom body |
| icon | Custom icon |
| action | Custom action area |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| show | Show the alert (emits `update:isShow` as `true`) | `() => void` |
| close | Close the alert | `() => void` |
