---
layout: doc
title: Upload 上传
description: SeeYouUI 组件库 seeUpload 组件
iframeSrc: /pages/seeUpload/index
---

# Upload 上传

> 用于文件/图片/视频的上传组件，支持多选、压缩、预览、自定义上传等功能。
>
> - 支持图片、视频、文件等多种类型上传
> - 支持多选和数量限制
> - 支持图片压缩
> - 支持自定义上传逻辑
> - 支持禁用、只读状态

::: warning 注意
该组件在不同平台上的表现可能存在细微差异，请以实际效果为准。
:::

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `v-model` 绑定文件列表，默认为空数组。`preview` 插槽的 `file` 是一个 `UploadFileItem`，实例方法 `getFileList()` 返回 `UploadFileItem[]`。在 H5 上读取原始文件前，请先确认 `file.file` 存在。
- 通过 `accept` 设置接受的文件类型，默认为 `image`。

```html:line-numbers {}
<see-upload v-model="fileList">
  <template #preview="{ file, index }">
    <text>{{ file.name || index + 1 }}</text>
  </template>
</see-upload>

<script lang="ts" setup>
import { ref } from 'vue';
import type { UploadFileItem } from 'see-u-ui';
const fileList = ref<UploadFileItem[]>([]);
</script>
```

## 多选上传

- 通过设置 `isMultiple` 为 `true` 启用多选。
- 通过 `maxCount` 设置最大文件数量，默认为 `9`。

```html:line-numbers {}
<see-upload v-model="fileList" isMultiple :maxCount="9" />

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);
</script>
```

## 文件大小限制

- 通过 `maxSize` 设置单个文件大小限制，单位为 MB。
- 超出限制时会触发 `onOversize` 事件。

```html:line-numbers {}
<see-upload v-model="fileList" :maxSize="5" @on-oversize="handleOversize" />

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);

const handleOversize = (file) => {
  console.log('文件大小超出限制', file);
};
</script>
```

## 视频上传

- 将 `accept` 设置为 `video` 可上传视频文件。
- 设置为 `media` 可同时支持图片和视频。

```html:line-numbers {}
<see-upload v-model="fileList" accept="video" :maxCount="3" />

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);
</script>
```

## 自定义上传

- 通过 `upload` 属性传入自定义上传函数，返回文件 URL。
- 通过 `beforeRead` 在上传前进行校验。
- 通过 `afterRead` 在上传后执行回调。

```html:line-numbers {}
<see-upload
  v-model="fileList"
  :upload="customUpload"
  :before-read="beforeRead"
  :after-read="afterRead"
/>

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);

const customUpload = async (file) => {
  // 自定义上传逻辑，返回文件 URL
  const url = await uploadToServer(file);
  return url;
};

const beforeRead = (file) => {
  // 返回 false 阻止上传
  return file.size < 10 * 1024 * 1024;
};

const afterRead = (file) => {
  console.log('上传完成', file);
};
</script>
```

## 禁用和只读

- 通过设置 `isDisabled` 为 `true` 禁用上传。
- 通过设置 `isReadonly` 为 `true` 设置只读模式，可预览但不能增删。

```html:line-numbers {}
<see-upload v-model="fileList" isDisabled />
<see-upload v-model="fileList" isReadonly />
```

## 图片压缩

- 通过设置 `isCompress` 为 `true` 启用图片压缩，默认开启。
- 通过 `compressQuality` 设置压缩质量，范围 0-100，默认为 `80`。

```html:line-numbers {}
<see-upload v-model="fileList" isCompress :compressQuality="60" />
```

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| modelValue | 文件列表（`v-model`） | `UploadFileItem[]` | `[]` | - | - |
| accept | 接受的文件类型 | `'image' \| 'video' \| 'file' \| 'media'` | `'image'` | - | `'file'` 仅 H5 使用文件选择器；非 H5 降级为 `uni.chooseImage`。`'media'` 仅微信、支付宝、头条、飞书小程序调用 `uni.chooseMedia`，其他平台降级为 `uni.chooseImage` |
| isMultiple | 是否支持多选 | `boolean` | `false` | - | - |
| maxCount | 最大文件数量 | `number` | `9` | - | - |
| maxSize | 单个文件大小限制（MB） | `number` | `-` | - | - |
| isDisabled | 是否禁用 | `boolean` | `false` | - | - |
| isReadonly | 是否只读 | `boolean` | `false` | - | - |
| isDeletable | 是否显示删除按钮 | `boolean` | `true` | - | - |
| isPreview | 是否支持预览 | `boolean` | `true` | - | - |
| isPreviewImage | 点击图片缩略图是否支持全屏预览 | `boolean` | `true` | - | - |
| isCompress | 是否压缩图片 | `boolean` | `true` | - | - |
| compressQuality | 图片压缩质量（0-100） | `number` | `80` | - | - |
| isCapture | 是否直接调用摄像头 | `boolean` | `false` | - | H5 `capture` / 小程序 |
| isCamera | 是否使用前置摄像头 | `boolean` | `false` | - | H5 / 小程序 |
| sizeType | 图片压缩类型 | `('original' \| 'compressed')[]` | `['original', 'compressed']` | - | 小程序 / App |
| sourceType | 图片/视频来源 | `('album' \| 'camera')[]` | `['album', 'camera']` | - | 小程序 / App |
| upload | 自定义上传函数（返回上传后的 URL） | `(file: UploadFileItem) => Promise<string>` | `-` | - | - |
| beforeRead | 读取/上传前校验，返回 `false` 取消 | `(file: UploadFileItem) => boolean \| Promise<boolean>` | `-` | - | - |
| afterRead | 读取/上传完成后的回调 | `(file: UploadFileItem) => void` | `-` | - | - |
| name | 表单字段名 | `string` | `''` | - | - |
| size | 上传卡片尺寸 | `'small' \| 'default' \| 'large'` | `'default'` | - | - |
| uploadText | 上传按钮文字；为空时使用语言包：中文「选择文件」，英文「Select File」 | `string` | `''` | - | - |
| uploadIcon | 自定义上传区域图标名 | `string` | `''` | - | - |

### UploadFileItem 类型

| 属性名 | 说明 | 类型 |
| ------ | ---- | ---- |
| id | 文件唯一标识 | `string` |
| url | 文件预览/访问地址 | `string` |
| name | 文件名 | `string` |
| size | 文件大小（字节） | `number` |
| type | 文件 MIME 类型或类别 | `string` |
| status | 上传状态 | `'uploading' \| 'done' \| 'error'` |
| message | 状态提示信息（如失败原因） | `string` |
| thumb | 视频缩略图地址 | `string` |
| file | 原始 `File` 对象（仅 H5） | `File` |
| tempFilePath | 临时文件路径（小程序 / App） | `string` |
| progress | 上传进度（0-100）。进度条宽度会限制在 0 到 100 之间；不是数字或为 NaN 时按 0 | `number` |

### Events

| 事件名 | 说明 | 回调参数 |
| ------ | ---- | -------- |
| onChange | 文件列表变化时触发 | `fileList: UploadFileItem[]` |
| onOversize | 文件大小超出 `maxSize` 限制时触发 | `file: UploadFileItem` |
| onDelete | 删除文件时触发 | `file: UploadFileItem` |
| onPreview | 预览文件时触发 | `file: UploadFileItem` |
| onClickUpload | 点击上传区域时触发 | `-` |
| onError | 选择或上传出错时触发 | `error: Error` |
| update:modelValue | `v-model` 文件列表更新 | `fileList: UploadFileItem[]` |

### Slots

| 插槽名 | 说明 | 作用域参数 |
| ------ | ---- | ---------- |
| default | 自定义上传触发区域内容 | `-` |
| preview | 自定义单个已上传项的预览内容 | `{ file: UploadFileItem, index: number }` |
| preview-delete | 自定义删除按钮内容 | `-` |

### Expose

通过 `ref` 可调用以下实例方法：

| 方法名 | 说明 | 类型 |
| ------ | ---- | ---- |
| getFileList | 获取当前文件列表 | `() => UploadFileItem[]` |
| chooseFile | 手动触发文件选择流程 | `() => Promise<void>` |
| clearFiles | 清空全部已选文件 | `() => void` |
| removeFile | 按索引删除指定文件（同时释放 ObjectURL 并触发 `onDelete`） | `(index: number) => void` |

### 跨平台说明

- **H5**：返回的 `UploadFileItem` 包含原始 `file: File` 对象，适合直接构造 `FormData` 通过 `upload` 回调上传；删除文件时组件会自动释放临时 `ObjectURL`。
- **微信小程序 / App**：通过 `sourceType` 与 `sizeType` 控制相册/相机及压缩行为，文件对象提供 `tempFilePath`，可在 `upload` 回调中直接配合 `uni.uploadFile` 上传。
- **H5**：取消文件选择时会结束选择 Promise（返回空列表），避免一直悬挂；`clearFiles`、删除文件以及组件卸载时会释放 H5 的 blob URL。
- **`accept="file"`**：仅 H5 通过隐藏的 `<input type="file">` 选择任意文件。非 H5 端没有文件选择器，会降级为 `uni.chooseImage`，因此只能选到图片。
- **`accept="media"`**：仅在微信、支付宝、头条、飞书小程序调用 `uni.chooseMedia`，可同时选择图片和视频。H5、App，以及其他小程序会降级为 `uni.chooseImage`，只能选择图片。
