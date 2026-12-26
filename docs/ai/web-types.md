---
layout: doc
outline: deep
title: IDE 补全
titleTemplate: SeeYouUI - IDE 补全
description: SeeYouUI 内置 web-types.json，支持 JetBrains 系 IDE 自动补全
iframeSrc: /pages/index/index
---

# IDE 补全

> WebStorm、IntelliJ IDEA 等 [JetBrains](https://www.jetbrains.com/) IDE 可以通过 `web-types.json` 提示组件标签、属性和事件。

## 什么是 web-types

[Web Types](https://github.com/JetBrains/web-types) 用来向 IDE 描述组件 API。SeeYouUI 从 `registry.json` 生成 `web-types.json`。安装包可通过 `package.json` 的 `web-types` 字段声明文件位置。

## 覆盖范围

| 来源 | 组件标签 | 属性 | 事件 | 插槽 |
| --- | ---: | ---: | ---: | ---: |
| 当前 Git 源码 | 213 | 2636 | 720 | 220 |
| 已发布的 `see-u-ui@1.3.3` | 84 | 959 | 149 | 124 |

表中数据来自各版本的 `web-types.json`。[MCP 服务](./mcp)使用独立的注册表快照。

## 怎么用

若 IDE 没有显示补全提示，请先按安装方式核对文件位置和声明。

- **Git 源码**中，`uni_modules/see-u-ui/package.json` 声明了 `"web-types": "./web-types.json"`。当前 [npm 打包项目](https://github.com/seeyouui/see-u-ui-npm)则在包根目录声明 `"web-types": "./src/web-types.json"`。
- 已发布的 **`see-u-ui@1.3.3`** 将文件放在 `node_modules/see-u-ui/src/web-types.json`，仅在嵌套的 `src/package.json` 中声明。包根目录的 `package.json` 没有 `web-types` 字段，安装后可能无法自动获得补全。

可在 Vue 模板中输入 `<see-` 检查标签提示。选中 `<see-button>` 后，查看 `type` 是否提示 `primary`、`warning` 等取值。可用值请结合[按钮文档](/components/button/index)和已安装版本的元数据核对。
