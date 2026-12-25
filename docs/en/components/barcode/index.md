---
layout: doc
outline: deep
title: Barcode
titleTemplate: SeeYouUI - Barcode
description: SeeYouUI SeeBarcode Code128 component
iframeSrc: /pages/seeBarcode/index
---

# Barcode

> Dependency-free Code128 (subset B) barcode with SVG rendering for logistics IDs, tickets, and product codes.

## Platform Support

| App (vue) | App (nvue) | H5 | Mini Program |
| :-------: | :--------: | :-: | :----------: |
|     √     |      √     |  √  |       √      |

## Basic Usage

- Pass content via `value` (ASCII 32–126).
- Human-readable text is shown by default.

```html:line-numbers {}
<see-barcode value="SEE-U-UI-2026" />
```

## Color & Size

```html:line-numbers {}
<see-barcode value="ABC-12345" color="#3c9cff" :height="100" :width="280" />
```

## Hide Text / Bordered

```html:line-numbers {}
<see-barcode value="NO-TEXT-001" :is-show-text="false" />
<see-barcode value="BORDER-7788" is-bordered />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Barcode content (Code128B) | `string` | `''` |
| format | Format | `'code128'` | `'code128'` |
| width | Width. A number is suffixed with `px` as the CSS width; a string is used as the CSS width as-is. When drawing the barcode, a string is parsed with parseInt; a result of 0 or an unparsable string uses 240 | `number \| string` | `240` |
| height | Bar height. A number is used as pixels; a string is parsed with parseInt, and a result of 0 or an unparsable string uses 80 | `number \| string` | `80` |
| color | Foreground | `string` | `'#000000'` |
| backgroundColor | Background | `string` | `'#ffffff'` |
| quietZone | Quiet-zone modules | `number` | `10` |
| isShowText | Show human-readable text | `boolean` | `true` |
| isBordered | Show border | `boolean` | `false` |
| ariaLabel | Accessibility label (EN gloss: Barcode) | `string` | `(zh-CN)` |

### Events

| Event | Description | Payload |
| --- | --- | --- |
| onClick | Tap barcode | — |
| onError | Encode failure | `(error: Error)` | Emitted only when `value` changes and the new value cannot be encoded. An initial value that cannot be encoded does not emit this event, and the barcode image is not rendered |
