---
layout: doc
outline: deep
title: 快速上手
titleTemplate: SeeYouUI - 快速上手
description: SeeYouUI 组件库 快速上手
iframeSrc: /pages/index/index
---

# 快速上手

## 如何使用

[配置 easycom](/config) 后，可以在页面模板里直接使用已安装的组件，无需手动导入。

::: code-group

```vue [组合式]
<template>
  <view class="container">
    <see-button :title="title" />
  </view>
</template>

<script lang="ts" setup>
import { ref } from "vue";
const title = ref("默认按钮");
</script>
```

```vue [选项式]
<template>
  <view class="container">
    <see-button :title="title" />
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: "默认按钮",
    };
  },
};
</script>
```

:::

> **_:rocket: 你已经完成了快速上手，现在可以开始使用 SeeYouUI 组件库了。_**

::: tip 小程序主题
若在小程序端使用 `useTheme` / `useThemeColor`，请用 `<see-config>` 包裹每个页面根节点，详见 [注意事项](/precautions) 与 [主题定制](/theme)。
:::
