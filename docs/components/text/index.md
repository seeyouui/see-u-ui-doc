---
layout: doc
outline: deep
title: Text 文本
titleTemplate: SeeYouUI - Text 文本
description: SeeYouUI 组件库 seeText 文本组件
iframeSrc: /pages/seeText/index
---

# Text 文本

> 文本组件，此组件集成了文本类在项目中的常用功能，包括设置主题，拨打电话，格式化日期，显示金额，超链接...等功能。 您大可不必在使用特殊文本时自己定义，text 组件几乎涵盖您能使用的大部分场景。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `text` 参数设置文本内容。

```html:line-numbers {}
<see-text text="我的愿望是世界上没有加班"></see-text>
```

## 设置主题

- 通过 `type` 参数设置文本主题，我们提供了五类属性：`primary` `error` `success` `warning` `info`

```html:line-numbers {}
<see-text text="默认" />
<see-text text="主色" type="primary" />
<see-text text="失败" type="error" />
<see-text text="警告" type="warning" />
<see-text text="成功" type="success" />
<see-text text="自定义颜色" color="#52f7bd" />
```

## 链接

::: warning 注意

如需更完整功能,请查看 [Link 链接](../link/index.md) 组件

:::

- 通过 `mode` 参数设置 `link` 模式
- `link` 模式下，文本会被渲染为链接，点击后会跳转到指定的 URL。
- 通过 `href` 参数设置链接的目标 URL。

```html:line-numbers {}
<see-text text="这是SeeYouUI的官方文档" type="primary" mode="link" href="https://www.baidu.com" />
<see-text text="如需更完整功能,请查看Link链接组件" type="warning" mode="link" href="https://www.baidu.com" />
```

## 拨打电话

- 通过 `mode="phone"` 开启拨打电话模式
- 点击文本后会自动唤起系统拨号
- 通过 `phone-number` 指定要拨打的手机号
- `text` 用于控制显示内容，可与号码不同

```html:line-numbers {}
<see-text text="18888888888" type="primary" mode="phone" phone-number="18888888888" />
<see-text text="自定义文本" type="primary" mode="phone" phone-number="19999999999" />
```

## 显示金额

::: tip 提示

我们为 `余额格式化` 封装了 Hook，详见 [余额格式化（useCurrencyFormat）](../../api/hooks/useCurrencyFormat.md)

:::

- 通过 `mode="price"` 开启金额显示模式
- 自动进行金额格式化（千分位、小数位）
- 支持 `String` / `Number` 类型
- 适用于金额、价格、统计数据等场景

```html:line-numbers {}
<see-text text="一千块：" />
<see-text text="1000" type="primary" mode="price" />

<see-text text="好多钱：" />
<see-text :text="9999999999999.99" type="primary" mode="price" />
```

## 日期格式化

::: tip 提示

我们为 `日期格式化` 封装了 Hook，详见 [日期格式化（useDateFormat）](../../api/hooks/useDateFormat.md)

:::

- 通过 `mode="date"` 开启日期格式化
- `date` 支持多种类型：
  - 时间戳（字符串 / 数字）
  - `Date` 对象
- 通过 `date-format` 指定显示格式

```html:line-numbers {}
<see-text text="字符串时间戳：" />
<see-text type="primary" mode="date" date="1672502400000" date-format="YYYY-MM-DD" />

<see-text text="数字时间戳 + 时分秒：" />
<see-text type="primary" mode="date" :date="1715668235000" date-format="YYYY-MM-DD HH:mm:ss" />

<see-text text="显示星期：" />
<see-text type="primary" mode="date" :date="1715668235000" date-format="YYYY年MM月DD日 WWW" />

<see-text text="Date形式：" />
<see-text type="primary" mode="date" :date="new Date()" date-format="YYYY年MM月DD日" />

<see-text text="实时：" />
<see-text type="primary" mode="date" :date="currentTime" date-format="YYYY年MM月DD日 HH:mm:ss.S" />
```

## 时间距今

::: tip 提示

我们为 `时间距今` 封装了 Hook，详见 [时间距今（useTimeAgo）](../../api/hooks/useTimeAgo.md)

:::

- 通过 `mode="timeago"` 开启「时间距今」模式
- 根据当前时间自动计算：
  - 刚刚
  - 几分钟前
  - 几小时前
  - 几天前
- 当时间跨度过大时，可回退使用 `date-format`

```html:line-numbers {}
<see-text text="当前时间 + 1秒：" />
<see-text type="primary" mode="timeago" :date="Date.now() + 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 30秒：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 30 * 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 30分钟：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 30 * 60 * 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 5小时：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 5 * 3600 * 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 3天：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 3 * 86400 * 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 15天：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 15 * 86400 * 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 150天：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 150 * 86400 * 1000" date-format="YYYY-MM-DD" />

<see-text text="当前时间 - 800天：" />
<see-text type="primary" mode="timeago" :date="Date.now() - 800 * 86400 * 1000" date-format="YYYY-MM-DD" />
```

## API

### Props

| 参数名      | 说明                                                | 类型                                                                               | 默认值                                                               | 可选值                                                          | 平台差异      |
| ----------- | --------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------- | ------------- |
| text        | 文本内容                                            | `string \| number`                                                               | `''`                                                                 | 任意字符串 / 数字                                               | -             |
| mode        | 文本处理模式                                        | `'text' \| 'link' \| 'phone' \| 'price' \| 'date' \| 'timeago'`                 | `'text'`                                                             | `text`、`link`、`phone`、`price`、`date`、`timeago`             | -             |
| type        | 文本预置主题样式                                    | `'info' \| 'primary' \| 'error' \| 'warning' \| 'success'`                        | `'info'`                                                             | `info`、`primary`、`error`、`warning`、`success`                | -             |
| color       | 自定义文本颜色（设置后 `type` 失效）                | `string`                                                                           | `''`                                                                 | 任意 CSS 颜色值                                                 | -             |
| size        | 文本字体大小                                        | `string \| number`                                                               | `16`                                                                 | 数字（默认 `px`）或合法 CSS 尺寸（如 `14px`、`1.2em`、`32rpx`） | -             |
| href        | 链接地址（`mode="link"` 时生效）                    | `string`                                                                           | `''`                                                                 | 合法 URL                                                        | -             |
| phoneNumber | 手机号（`mode="phone"` 时生效）                     | `string`                                                                           | `''`                                                                 | 合法手机号                                                      | H5 不支持拨号 |
| date        | 日期数据（`mode="date"` / `mode="timeago"` 时生效） | `string \| number \| Date`                                                        | `''`                                                                 | 时间戳 / Date 对象                                              | -             |
| dateFormat  | 日期格式化规则（`mode="date"` 时生效）              | `string`                                                                           | `'YYYY-MM-DD'`                                                       | 任意合法日期格式字符串                                          | -             |
| isCountUp   | 是否开启数字滚动递增动画                            | `boolean`                                                                          | `false`                                                              | -                                                               | -             |
| countUp     | 数字滚动动画配置                                    | `{ duration?: number; animateDuration?: number; decimals?: number; thousand?: boolean }` | `{ duration: 300, animateDuration: 1000, decimals: 2, thousand: true }` | -                                                               | -             |
| isTextUp    | 是否开启打字机逐字输出动画                          | `boolean`                                                                          | `false`                                                              | -                                                               | -             |
| textUp      | 打字机动画配置                                      | `{ speed?: number; showCursor?: boolean; autoStart?: boolean }`                   | `{ speed: 100, showCursor: true, autoStart: true }`                  | -                                                               | -             |

---

### Events

| 事件名           | 说明                       | 回调参数                  | 平台差异说明 |
| ---------------- | -------------------------- | ------------------------- | ------------ |
| onClick          | 点击文本时触发             | `-`                       | -            |
| onTextUpComplete | 打字机动画输出完成时触发   | `-`                       | -            |
| onTextUpTyping   | 打字机每输出一个字符时触发 | `currentText: string`     | -            |

---

### Expose

通过 `ref` 可控制打字机与数字滚动动画：

| 方法名       | 说明                                             | 类型                         |
| ------------ | ------------------------------------------------ | ---------------------------- |
| startTyping  | 开始打字机动画（不传 `text` 则使用当前 `props.text`） | `(text?: string) => void`    |
| stopTyping   | 停止打字机动画                                   | `() => void`                 |
| resetTyping  | 重置打字机状态                                   | `() => void`                 |
| showAllText  | 立即显示全部文本                                 | `(text?: string) => void`    |
| pauseTyping  | 暂停打字机动画                                   | `() => void`                 |
| resumeTyping | 恢复打字机动画                                   | `(text?: string) => void`    |
| startCount   | 开始数字滚动动画（不传 `target` 则使用 `Number(props.text)`） | `(target?: number) => void`  |
| stopCount    | 停止数字滚动动画                                 | `() => void`                 |
| resetCount   | 重置数字滚动状态                                 | `() => void`                 |

---

### 跨平台说明

- **拨号模式（`mode="phone"`）**：在 App 与微信小程序端调用 `uni.makePhoneCall` 拉起系统拨号；H5 端受浏览器限制不支持直接拨号。
- **链接模式（`mode="link"`）**：内部渲染 `SeeLink`。设置了 `href` 时，App 使用 `plus.runtime.openURL` 打开，H5 使用 `window.open` 打开，小程序使用 `uni.setClipboardData` 复制 `href`，并提示「链接已复制，请在浏览器打开」。协议白名单为 `http:`、`https:`、`tel:`、`mailto:`；能解析成 URL 且协议不在白名单内时停止跳转。
