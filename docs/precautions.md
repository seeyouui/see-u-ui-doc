---
layout: doc
outline: deep
title: 注意事项
titleTemplate: SeeYouUI - 注意事项
description: SeeYouUI 组件库 注意事项
iframeSrc: /pages/index/index
---

# 注意事项

## Sass 报警

在 `sass 1.80.0` 以上版本报错 _Deprecation Warning: Sass @import rules are deprecated and will be removed in Dart Sass 3.0.0._ 因为新版本 Sass 的 `@use` 语法较为激进，如果升级为 `@use` 将会是破坏式更新，所以推荐将 `sass` 固定在以下版本结局报警。

```json
"sass": "1.63.2",
"sass-loader": "10.4.1",
```

## 微信小程序

::: tip 提示
微信小程序基础库需要设置在 2.19.2 及以上版本，否则会报错。
:::

## 支付宝小程序

::: tip 提示
SeeYouUI 需要开启了 component2 模式才支持支付宝小程序
:::

- 支付宝在很早前，已升级为 component2 模式，此模式支持更多的功能和特性，uni-app 上，很多的特性，如 provide/inject、$slots 等，需要开启此模式才能支持， 而此模式在 uni-app 新建项目中默认是关闭的，因而需要在项目根目录的 manifest.json 中开启，如没有 alipay 属性节点，新增即可：

```json
"mp-alipay" : {
	"component2": true
},
```

## uni.scss 的优缺点

`uni.scss`为 uni-app 新建项目自带工程文件，使用的预处理器为`sass/scss`，由此可见，uni-app 官方推荐的是`scss`，同时我们 SeeYouUI 也是`scss`的坚定推崇者，不建议在 `uni-app`中使用`less`、`stylus`等。

uni.scss 具有如下一些特点：

- 无需引入，uni-app 在编译时，会自动引入此文件

- 在此中定义的 scss 变量，可以全局使用，可以在此定义一些颜色，主题，尺寸等变量

- uni.scss 会编译到每个 scss 文件中(请着重理解这一句话)

> 综上所述，我们可以得知，`uni.scss`主要是利用`scss`的特性，定义一些全局变量，供各个写了`lang=scss`的 style 标签引用，但是这引出了一个问题：
>
> > uni.scss 中所写的一切内容，都会注入到每个声明了 scss 的文件中，这意味着，如果您的 uni.scss 如果有几百行，大小 10k 左右，那么这个 10k 都会被注入所有的 其他 scss 文件(页面)中，如果您的应用有 50 个页面，那么有可能因此导致整体的包体积多了 50 \* 10 = 500k 的大小，这可能会导致小程序包太大而无法预览和发布， 所以，我们建议您只将 scss 变量相关的内容放到 uni.scss 中。

## 小程序样式隔离与自定义样式

微信小程序自定义组件默认开启样式隔离，父页面直接写子组件内部类名通常不会生效：

- **优先使用组件提供的 Props 与 CSS 变量**：通过主题变量（如 `--see-primary`）或 `customStyle` / `inputStyle` 等属性覆写样式，跨 H5、App 与小程序表现一致。
- **需要深度覆写时**：在小程序页面或组件 `options` 中配置 `styleIsolation: 'shared'`，再结合 `:deep()` 选择器修改内部样式。
- **小程序动态主题**：由于小程序无法在全局 `<html>` 上注入内联变量，使用 `useTheme` / `useThemeColor` 时务必用 `<see-config>` 包裹每个页面根节点（详见 [主题定制](/theme) 与 [useThemeColor](/api/theme/useThemeColor)）。

## H5 与小程序跨端差异速查

| 场景 | H5 表现 | 微信小程序 / App 表现 | 建议做法 |
| --- | --- | --- | --- |
| 拨号与分享 | 浏览器限制直接拨号；支持 Web Share API | 调用 `uni.makePhoneCall` / `uni.share` | 监听点击事件按平台分支处理 |
| 软键盘事件 | 无原生键盘高度回调 | 支持 `onKeyboardHeightChange` | 底部吸底操作栏结合键盘高度动态适配 |
| 长列表渲染 | DOM 节点过多易掉帧 | `setData` 传输体积大易卡顿 | 对 `IndexList` / `Tree` 等大数据场景开启 `isVirtual` 虚拟列表；`Select` 在扁平选项超过 50 条且不含分组时自动启用虚拟渲染 |
| 尺寸单位 | 支持 `px` / `rpx` / `rem` | 推荐统一使用 `rpx` 或数字（默认 `px`） | 避免混用不同基准单位导致跨端缩放偏差 |

## 常见问题 FAQ

### 1. 配置 `easycom` 后组件依然无法自动引入？

- 检查 `pages.json` 中的 `easycom.custom` 正则是否与安装方式一致（npm 安装指向 `see-u-ui/src/components/...`，uni_modules 安装指向 `@/uni_modules/see-u-ui/components/...`，详见 [配置指南](/config)）。
- 修改 `pages.json` 后，需要**重启** HBuilderX 或重新运行开发服务器使 `easycom` 规则生效。

### 2. 微信小程序中手动切换主题或修改主题色不生效？

- 请确认页面最外层已包裹 `<see-config>` 组件（小程序端无法向全局 `<html>` 写入 class 或 inline CSS 变量）。
- 如使用了 `useThemeColor` 自定义主题色，请确保在 `App.vue` 的 `onLaunch` 中最早调用 `applyThemeColorOnLaunch()`，防止首屏闪烁。

### 3. 长列表、高频手势或弹幕场景如何优化性能？

- **虚拟窗口渲染**：当 `IndexList` 或 `Tree` 渲染数百至数千条数据时，建议开启 `isVirtual`，仅渲染可视区域内节点；`Select` 没有 `isVirtual` 属性，扁平选项超过 50 条且不含分组时会自动启用虚拟渲染，显著降低 H5 DOM 数量与小程序 `setData` 体积。
- **弹幕增量追加**：使用 `Barrage` 组件时，优先通过实例方法 `add()` 或向 `list` 尾部追加条目，避免频繁整表替换触发全量重排。
- **避免在高频回调中做重计算**：`Slider`、`FloatingPanel`、`FloatingBubble`、`ColorPicker`、`ImagePreview`、`ImgCropper`、`Tabs` 与 `Anchor` 内部已做 `requestAnimationFrame` 帧合并；业务侧在 `onChange` / `onScroll` 回调中应避免同步复杂计算或触发无关的大面积响应式更新。
