---
layout: doc
title: Upload
description: SeeYouUI Component Library seeUpload component
iframeSrc: /pages/seeUpload/index
---

# Upload

> A file/image/video upload component that supports multiple selection, compression, preview, custom upload logic, and more.
>
> - Supports image, video, and file upload types
> - Supports multiple selection and count limits
> - Supports image compression
> - Supports custom upload logic
> - Supports disabled and readonly states

::: warning Notice
This component may have slight behavioral differences across platforms. Please refer to the actual rendered result.
:::

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Bind the file list via `v-model`, which defaults to an empty array. The `preview` slot receives an `UploadFileItem` as `file`. The instance method `getFileList()` returns `UploadFileItem[]`. On H5, check that `file.file` exists before accessing the original file.
- Set the accepted file type via `accept`, which defaults to `image`.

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

## Multiple Upload

- Enable multiple selection by setting `isMultiple` to `true`.
- Set the maximum file count via `maxCount`, which defaults to `9`.

```html:line-numbers {}
<see-upload v-model="fileList" isMultiple :maxCount="9" />

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);
</script>
```

## File Size Limit

- Set the maximum file size via `maxSize` in MB.
- The `onOversize` event is triggered when a file exceeds the limit.

```html:line-numbers {}
<see-upload v-model="fileList" :maxSize="5" @on-oversize="handleOversize" />

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);

const handleOversize = (file) => {
  console.log('File size exceeds the limit', file);
};
</script>
```

## Video Upload

- Set `accept` to `video` to upload video files.
- Set it to `media` to support both images and videos.

```html:line-numbers {}
<see-upload v-model="fileList" accept="video" :maxCount="3" />

<script lang="ts" setup>
import { ref } from 'vue';
const fileList = ref([]);
</script>
```

## Custom Upload

- Pass a custom upload function via the `upload` prop that returns the file URL.
- Use `beforeRead` to validate before uploading.
- Use `afterRead` to execute a callback after uploading.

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
  // Custom upload logic, returns the file URL
  const url = await uploadToServer(file);
  return url;
};

const beforeRead = (file) => {
  // Return false to prevent upload
  return file.size < 10 * 1024 * 1024;
};

const afterRead = (file) => {
  console.log('Upload complete', file);
};
</script>
```

## Disabled and Readonly

- Disable the upload by setting `isDisabled` to `true`.
- Set readonly mode by setting `isReadonly` to `true`, which allows preview but prevents adding or deleting files.

```html:line-numbers {}
<see-upload v-model="fileList" isDisabled />
<see-upload v-model="fileList" isReadonly />
```

## Image Compression

- Enable image compression by setting `isCompress` to `true`, which is enabled by default.
- Set the compression quality via `compressQuality`, ranging from 0 to 100, defaulting to `80`.

```html:line-numbers {}
<see-upload v-model="fileList" isCompress :compressQuality="60" />
```

## API

### Props

| Parameter | Description | Type | Default | Optional Values | Platform |
| --------- | ----------- | ---- | ------- | --------------- | -------- |
| modelValue | File list (`v-model`) | `UploadFileItem[]` | `[]` | - | - |
| accept | Accepted file type | `'image' \| 'video' \| 'file' \| 'media'` | `'image'` | - | `'file'` opens a file picker only on H5; non-H5 falls back to `uni.chooseImage`. `'media'` calls `uni.chooseMedia` only on WeChat, Alipay, Toutiao, and Lark mini programs, and falls back to `uni.chooseImage` elsewhere |
| isMultiple | Whether to enable multiple selection | `boolean` | `false` | - | - |
| maxCount | Maximum file count | `number` | `9` | - | - |
| maxSize | Maximum file size per file (MB) | `number` | `-` | - | - |
| isDisabled | Whether disabled | `boolean` | `false` | - | - |
| isReadonly | Whether readonly | `boolean` | `false` | - | - |
| isDeletable | Whether to show the delete button | `boolean` | `true` | - | - |
| isPreview | Whether to enable preview | `boolean` | `true` | - | - |
| isPreviewImage | Whether tapping an image thumbnail opens fullscreen preview | `boolean` | `true` | - | - |
| isCompress | Whether to compress images | `boolean` | `true` | - | - |
| compressQuality | Image compression quality (0-100) | `number` | `80` | - | - |
| isCapture | Whether to open the camera directly | `boolean` | `false` | - | H5 `capture` / Mini Program |
| isCamera | Whether to use the front-facing camera | `boolean` | `false` | - | H5 / Mini Program |
| sizeType | Image compression size options | `('original' \| 'compressed')[]` | `['original', 'compressed']` | - | Mini Program / App |
| sourceType | Image/video source options | `('album' \| 'camera')[]` | `['album', 'camera']` | - | Mini Program / App |
| upload | Custom upload handler (returns uploaded URL) | `(file: UploadFileItem) => Promise<string>` | `-` | - | - |
| beforeRead | Validation before reading; return `false` to cancel | `(file: UploadFileItem) => boolean \| Promise<boolean>` | `-` | - | - |
| afterRead | Callback invoked after reading/uploading | `(file: UploadFileItem) => void` | `-` | - | - |
| name | Form field name | `string` | `''` | - | - |
| size | Upload card size | `'small' \| 'default' \| 'large'` | `'default'` | - | - |
| uploadText | Upload button text. Empty uses the locale pack: `选择文件` in Chinese, `Select File` in English | `string` | `''` | - | - |
| uploadIcon | Custom upload icon name | `string` | `''` | - | - |

### UploadFileItem Type

| Property | Description | Type |
| -------- | ----------- | ---- |
| id | Unique file identifier | `string` |
| url | File preview / remote URL | `string` |
| name | File name | `string` |
| size | File size in bytes | `number` |
| type | File MIME type or category | `string` |
| status | Upload status | `'uploading' \| 'done' \| 'error'` |
| message | Status message (e.g. error reason) | `string` |
| thumb | Video thumbnail URL | `string` |
| file | Native `File` object (H5 only) | `File` |
| tempFilePath | Temporary file path (Mini Program / App) | `string` |
| progress | Upload progress (0-100). The progress bar width is clamped between 0 and 100; a non-number or NaN is treated as 0 | `number` |

### Events

| Event | Description | Callback Parameters |
| ----- | ----------- | ------------------- |
| onChange | Triggered when the file list changes | `fileList: UploadFileItem[]` |
| onOversize | Triggered when a file exceeds `maxSize` | `file: UploadFileItem` |
| onDelete | Triggered when a file is deleted | `file: UploadFileItem` |
| onPreview | Triggered when a file is previewed | `file: UploadFileItem` |
| onClickUpload | Triggered when the upload area is clicked | `-` |
| onError | Triggered when file selection or upload fails | `error: Error` |
| update:modelValue | `v-model` file list update event | `fileList: UploadFileItem[]` |

### Slots

| Slot | Description | Scoped Props |
| ---- | ----------- | ------------ |
| default | Custom upload trigger area content | `-` |
| preview | Custom preview item content | `{ file: UploadFileItem, index: number }` |
| preview-delete | Custom delete button content | `-` |

### Expose

Callable via component `ref`:

| Method | Description | Type |
| ------ | ----------- | ---- |
| getFileList | Get the current file list | `() => UploadFileItem[]` |
| chooseFile | Programmatically open the file picker | `() => Promise<void>` |
| clearFiles | Clear all selected files | `() => void` |
| removeFile | Remove a file by index (revokes ObjectURL and emits `onDelete`) | `(index: number) => void` |

### Cross-Platform Notes

- **H5**: `UploadFileItem` includes the native `file: File` object for `FormData` uploads inside your `upload` callback; temporary `ObjectURL`s are automatically revoked on deletion.
- **WeChat Mini Program / App**: Control album/camera and compression via `sourceType` and `sizeType`; pass `file.tempFilePath` directly to `uni.uploadFile` inside the `upload` callback.
- **H5**: Cancelling the file picker settles the selection Promise with an empty list instead of leaving it pending; `clearFiles`, deleting a file, and unmounting revoke H5 blob URLs.
- **`accept="file"`**: Only H5 opens a hidden `<input type="file">` for arbitrary files. Non-H5 platforms have no file picker and fall back to `uni.chooseImage`, so only images can be selected.
- **`accept="media"`**: `uni.chooseMedia` is used only on WeChat, Alipay, Toutiao, and Lark mini programs, where both images and videos can be selected. H5, App, and other mini programs fall back to `uni.chooseImage`, so only images can be selected.
