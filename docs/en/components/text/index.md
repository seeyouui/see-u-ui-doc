---
layout: doc
outline: deep
title: Text
titleTemplate: SeeYouUI - Text
description: SeeYouUI Component Library seeText component
iframeSrc: /pages/seeText/index
---

# Text

> Text component. This component integrates common text-related functions used in projects, including setting themes, making phone calls, formatting dates, displaying currency, hyperlinks, and more. You don't have to define special text styles yourself; the text component covers almost most scenarios you would use.

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Set the text content via the `text` parameter.

```html:line-numbers {}
<see-text text="My wish is that there is no overtime work in the world"></see-text>

```

## Themes

* Set the text theme via the `type` parameter. We provide five attributes: `primary` `error` `success` `warning` `info`

```html:line-numbers {}
<see-text text="Default" />
<see-text text="Primary" type="primary" />
<see-text text="Error" type="error" />
<see-text text="Warning" type="warning" />
<see-text text="Success" type="success" />
<see-text text="Custom Color" color="#52f7bd" />

```

## Links

::: warning Notice

For more complete functionality, please check the [Link](../link/index.md) component.

:::

* Set `link` mode via the `mode` parameter.
* In `link` mode, the text is rendered as a link and will jump to the specified URL when clicked.
* Set the target URL via the `href` parameter.

```html:line-numbers {}
<see-text text="This is the official documentation of SeeYouUI" type="primary" mode="link" href="https://www.baidu.com" />
<see-text text="For more complete functionality, please check the Link component" type="warning" mode="link" href="https://www.baidu.com" />

```

## Phone Calls

* Enable phone call mode via `mode="phone"`.
* The system dialer will be automatically invoked after clicking the text.
* Specify the mobile number to call via `phone-number`.
* `text` is used to control the display content, which can differ from the phone number.

```html:line-numbers {}
<see-text text="18888888888" type="primary" mode="phone" phone-number="18888888888" />
<see-text text="Custom Text" type="primary" mode="phone" phone-number="19999999999" />

```

## Display Currency

::: tip Tip

We have encapsulated a Hook for `currency formatting`. See [Currency Format (useCurrencyFormat)](../../api/hooks/useCurrencyFormat.md) for details.

:::

* Enable currency display mode via `mode="price"`.
* Automatic currency formatting (thousand separators, decimal places).
* Supports `String` / `Number` types.
* Applicable for currency, price, statistical data, and other scenarios.

```html:line-numbers {}
<see-text text="One thousand yuan:" />
<see-text text="1000" type="primary" mode="price" />

<see-text text="A lot of money:" />
<see-text :text="9999999999999.99" type="primary" mode="price" />

```

## Date Formatting

::: tip Tip

We have encapsulated a Hook for `date formatting`. See [Date Format (useDateFormat)](../../api/hooks/useDateFormat.md) for details.

:::

* Enable date formatting via `mode="date"`.
* `date` supports multiple types:
* Timestamp (String / Number)
* `Date` object


* Specify the display format via `date-format`.

```html:line-numbers {}
<see-text text="String Timestamp:" />
<see-text type="primary" mode="date" date="1672502400000" date-format="YYYY-MM-DD" />

<see-text text="Number Timestamp + HMS:" />
<see-text type="primary" mode="date" :date="1715668235000" date-format="YYYY-MM-DD HH:mm:ss" />

<see-text text="Display Weekday:" />
<see-text type="primary" mode="date" :date="1715668235000" date-format="YYYY-MM-DD WWW" />

<see-text text="Date Format:" />
<see-text type="primary" mode="date" :date="new Date()" date-format="YYYY-MM-DD" />

<see-text text="Real-time:" />
<see-text type="primary" mode="date" :date="currentTime" date-format="YYYY-MM-DD HH:mm:ss.S" />

```

## Time Ago

::: tip Tip

We have encapsulated a Hook for `Time Ago`. See [Time Ago (useTimeAgo)](../../api/hooks/useTimeAgo.md) for details.

:::

* Enable "Time Ago" mode via `mode="timeago"`.
* Calculates automatically based on current time:
* Just now
* A few minutes ago
* A few hours ago
* A few days ago


* When the time span is too large, it can fall back to using `date-format`.

```html:line-numbers {}
<see-text text="Current time + 1s:" />
<see-text type="primary" mode="timeago" :date="Date.now() + 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 30s:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 30 * 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 30 minutes:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 30 * 60 * 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 5 hours:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 5 * 3600 * 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 3 days:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 3 * 86400 * 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 15 days:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 15 * 86400 * 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 150 days:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 150 * 86400 * 1000" date-format="YYYY-MM-DD" />

<see-text text="Current time - 800 days:" />
<see-text type="primary" mode="timeago" :date="Date.now() - 800 * 86400 * 1000" date-format="YYYY-MM-DD" />

```

## API

### Props

| Parameter   | Description                                                    | Type                                                                               | Default                                                              | Optional Values                                                   | Platform Differences  |
| ----------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------- |
| text        | Text content                                                   | `string \| number`                                                               | `''`                                                                 | Any string / number                                               | -                     |
| mode        | Text processing mode                                           | `'text' \| 'link' \| 'phone' \| 'price' \| 'date' \| 'timeago'`                 | `'text'`                                                             | `text`, `link`, `phone`, `price`, `date`, `timeago`                | -                     |
| type        | Preset theme style                                             | `'info' \| 'primary' \| 'error' \| 'warning' \| 'success'`                        | `'info'`                                                             | `info`, `primary`, `error`, `warning`, `success`                   | -                     |
| color       | Custom text color (overrides `type`)                           | `string`                                                                           | `''`                                                                 | Any valid CSS color                                               | -                     |
| size        | Text font size                                                 | `string \| number`                                                               | `16`                                                                 | Number (defaults to `px`) or CSS unit (e.g. `14px`, `32rpx`)     | -                     |
| href        | Link URL (active when `mode="link"`)                           | `string`                                                                           | `''`                                                                 | Valid URL                                                         | -                     |
| phoneNumber | Phone number (active when `mode="phone"`)                      | `string`                                                                           | `''`                                                                 | Valid phone number                                                | Not supported on H5   |
| date        | Date value (active when `mode="date"` / `mode="timeago"`)      | `string \| number \| Date`                                                        | `''`                                                                 | Timestamp / Date object                                           | -                     |
| dateFormat  | Date format pattern (active when `mode="date"`)                | `string`                                                                           | `'YYYY-MM-DD'`                                                       | Any valid date format string                                      | -                     |
| isCountUp   | Enable number count-up animation                               | `boolean`                                                                          | `false`                                                              | -                                                                 | -                     |
| countUp     | Number count-up animation options                              | `{ duration?: number; animateDuration?: number; decimals?: number; thousand?: boolean }` | `{ duration: 300, animateDuration: 1000, decimals: 2, thousand: true }` | -                                                                 | -                     |
| isTextUp    | Enable typewriter text animation                               | `boolean`                                                                          | `false`                                                              | -                                                                 | -                     |
| textUp      | Typewriter animation options                                   | `{ speed?: number; showCursor?: boolean; autoStart?: boolean }`                   | `{ speed: 100, showCursor: true, autoStart: true }`                  | -                                                                 | -                     |

---

### Events

| Event Name       | Description                                               | Callback Parameters     | Platform Differences |
| ---------------- | --------------------------------------------------------- | ----------------------- | -------------------- |
| onClick          | Triggered when text is clicked                            | `-`                     | -                    |
| onTextUpComplete | Triggered when the typewriter animation finishes          | `-`                     | -                    |
| onTextUpTyping   | Triggered on each character typed in typewriter mode      | `currentText: string`   | -                    |

---

### Expose

Control typewriter and count-up animations via component `ref`:

| Method       | Description                                                        | Type                         |
| ------------ | ------------------------------------------------------------------ | ---------------------------- |
| startTyping  | Start typewriter animation (defaults to `props.text`)              | `(text?: string) => void`    |
| stopTyping   | Stop typewriter animation                                          | `() => void`                 |
| resetTyping  | Reset typewriter state                                             | `() => void`                 |
| showAllText  | Immediately reveal all text                                        | `(text?: string) => void`    |
| pauseTyping  | Pause typewriter animation                                         | `() => void`                 |
| resumeTyping | Resume typewriter animation                                        | `(text?: string) => void`    |
| startCount   | Start number count-up animation (defaults to `Number(props.text)`) | `(target?: number) => void`  |
| stopCount    | Stop count-up animation                                            | `() => void`                 |
| resetCount   | Reset count-up state                                               | `() => void`                 |

---

### Cross-Platform Notes

- **Phone mode (`mode="phone"`)**: Calls `uni.makePhoneCall` on App and Mini Programs; H5 does not support direct native dialing.
- **Link mode (`mode="link"`)**: Renders `SeeLink`. When `href` is set, App opens it with `plus.runtime.openURL`, H5 opens it with `window.open`, and mini programs copy `href` with `uni.setClipboardData` and show `链接已复制，请在浏览器打开` in Chinese, or `Link copied, please open in browser` in English. The protocol allowlist is `http:`, `https:`, `tel:`, and `mailto:`. A parsed URL outside that list does not navigate.
