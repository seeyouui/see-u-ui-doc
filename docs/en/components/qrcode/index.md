---
layout: doc
outline: deep
title: Qrcode
titleTemplate: SeeYouUI - Qrcode
description: SeeYouUI SeeQrcode
iframeSrc: /pages/seeQrcode/index
---

# Qrcode

Dependency-free QR code: byte mode, L/M/Q/H ECC, SVG cross-platform render; size, color, margin, border, and center icon.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-qrcode value="https://www.seeuui.cn" />
```

### Color & size

```html:line-numbers {}
<see-qrcode value="https://www.seeuui.cn" color="#3c9cff" :size="180" />
```

### Error level

```html:line-numbers {}
<see-qrcode value="SeeYouUI" error-level="H" />
```

### Bordered

```html:line-numbers {}
<see-qrcode value="https://www.seeuui.cn" is-bordered />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| value | Content | string | '' | Encoded as UTF-8 bytes. The highest version is 10. If the content exceeds the capacity of the current error-correction level, encoding fails and the QR image is not rendered: L allows up to 271 bytes, M up to 213, Q up to 151, and H up to 119 |
| size | Size. A string is used as the CSS size as-is. When drawing the code, a string is parsed with parseInt; a result of 0 or an unparsable string uses 160 | number \| string | 160 |
| color | Foreground | string | #000000 |
| background-color | Background | string | #ffffff |
| error-level | ECC level | L \| M \| Q \| H | M |
| margin | Quiet zone modules | number | 2 |
| is-bordered | Border | boolean | false |
| icon | Center icon | string | - |
| icon-size | Icon size. A number is suffixed with `px`; a string is used as the CSS size as-is | number \| string | 40 |
| aria-label | A11y label (zh-CN: 二维码) | string | (zh-CN) |

### Events

| Event | Description | Callback |
|--------|------|------|
| on-click | Click | () |

## Accessibility

`role=img` + `aria-label`.

## Notes

- Versions 1–10 (~271 bytes @L). Oversized values throw; shorten text or lower ECC.
- SVG data-url works on H5 / Mini / App; use higher ECC (e.g. H) with a center icon.
