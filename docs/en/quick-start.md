---
layout: doc
outline: deep
title: Quick Start
titleTemplate: SeeYouUI - Quick Start
description: SeeYouUI Component Library Quick Start
iframeSrc: /pages/index/index
---

# Quick Start

## How to Use

After [configuring easycom](/en/config), you can use installed components directly in page templates without manual imports.

::: code-group

```vue [Composition]
<template>
  <view class="container">
    <see-button :title="title" />
  </view>
</template>

<script lang="ts" setup>
import { ref } from "vue";
const title = ref("Default Button");
</script>
```

```vue [Options]
<template>
  <view class="container">
    <see-button :title="title" />
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: "Default Button",
    };
  },
};
</script>
```

:::

> **_:rocket: You have completed the quick start and can now begin using the SeeYouUI component library._**

::: tip Mini Program theming
When using `useTheme` / `useThemeColor` on Mini Programs, wrap each page root with `<see-config>`. See [Precautions](/en/precautions) and [Theme](/en/theme).
:::
