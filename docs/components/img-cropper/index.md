---
layout: doc
outline: deep
title: ImgCropper 图片裁剪
titleTemplate: SeeYouUI - ImgCropper 图片裁剪
description: SeeYouUI seeImgCropper 图片裁剪
iframeSrc: /pages/seeImgCropper/index
---

# ImgCropper 图片裁剪

图片裁剪弹层：固定裁剪框内拖动/捏合缩放图片，支持旋转与导出，适合头像、封面等上传前二次裁切。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-img-cropper v-model:show="show" :src="src" @on-confirm="onConfirm" />
```

### 宽高比 16:9

```html:line-numbers {}
<see-img-cropper v-model:show="show" :src="src" :aspect-ratio="16/9" />
```

### 导出 JPG

```html:line-numbers {}
<see-img-cropper
  v-model:show="show"
  :src="src"
  export-type="jpg"
  :quality="0.9"
  :output-width="720"
/>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show | 是否显示（v-model:show） | boolean | false |
| src | 图片地址 | string | empty |
| aspect-ratio | 裁剪框宽高比。转为数字后不大于 0，或无法转成数字时，按 1 处理 | number | 1 |
| crop-width | 裁剪框宽度提示。当前实现不会读取该属性；裁剪框宽度按舞台较短边的约 78% 计算，并受宽高比约束 | string | 560rpx |
| max-zoom | 最大缩放倍数 | number | 3 |
| is-show-rotate | 是否显示旋转 | boolean | true |
| export-type | 导出类型 | png / jpg | png |
| quality | JPG 质量 | number | 0.92 |
| output-width | 导出宽度 px。为 0 时：H5 按裁剪区域对应的原图像素宽度，非 H5 按裁剪框的显示宽度。结果小于 1 时按 1。导出高度按裁剪比例由宽度计算 | number | 0 |
| cancel-text | 取消文案 | string | 取消 |
| confirm-text | 确认文案 | string | 完成 |
| title | 标题 | string | 裁剪 |
| overlay-background | 遮罩背景 | string | rgba(0,0,0,0.9) |
| z-index | 层级 | number | 2100 |
| duration | 动画时长 ms | number | 280 |
| is-lock-scroll | 锁定背景滚动 | boolean | true |
| aria-label | 无障碍标签 | string | 图片裁剪 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:show | 显隐变化 | (show) |
| on-confirm | 确认裁剪 | (result) |
| on-cancel | 取消 | - |
| on-open | 打开 | - |
| on-close | 关闭 | - |
| on-error | 失败 | (message) |

### result

| 字段 | 说明 |
|------|------|
| dataURL | H5 data URL |
| tempFilePath | 小程序临时路径 |
| width / height | 输出尺寸 |

### Methods

通过 ref 调用：`crop()` 按当前视图导出（不自动关闭）。


## 小程序注意

- 导出画布保持在可视区域内（透明 + 负 z-index），避免移出屏幕导致 `canvasToTempFilePath` 空白/失败。
- 导出使用 canvas 的 `width` / `height` 属性设置缓冲尺寸，并优先使用 `getImageInfo` 返回的本地路径绘制。
- 旋转后导出在 uni canvas 路径下按裁剪中心映射重绘；若裁剪区无效会触发 `on-error`。

## 无障碍

`role=dialog`，`aria-modal=true`；取消/旋转/完成按钮带 `aria-label`。
