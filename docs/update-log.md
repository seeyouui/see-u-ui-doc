---
layout: doc
outline: deep
title: 更新日志
titleTemplate: SeeYouUI - 更新日志
description: SeeYouUI 组件库 更新日志
iframeSrc: /pages/index/index
---

# 更新日志

> 日志说明：<Badge type="info" text="修改" /> <Badge type="tip" text="新增" /> <Badge type="warning" text="修复" /> <Badge type="danger" text="删除" />

## 未发布

> > - <Badge type="tip" text="新增" /> 新增 NumberKeyboard 数字键盘组件，支持 number/decimal/idcard/custom 模式与随机布局（see-u-ui #169）

> > - <Badge type="warning" text="修复" /> Upload：H5 取消选择不再悬挂 Promise、clearFiles 释放 blob URL、进度条钳制 0-100，并补齐无障碍与小程序测试（see-u-ui #168）


> > - <Badge type="tip" text="新增" /> 新增 AutoComplete 自动补全组件，支持静态过滤、异步防抖联想、匹配高亮与键盘导航（see-u-ui #167）

> > - <Badge type="warning" text="修复" /> Popover：阻止小程序透明遮罩点击冒泡导致关闭后立即重开、关闭态不重复触发 click-outside、修正超宽边界负坐标并补齐无障碍与小程序测试（see-u-ui #166）

> > - <Badge type="warning" text="修复" /> Tooltip：长按未到 delay 松手时取消待显示定时器、修正超宽气泡边界负坐标、补齐无障碍属性与小程序测试（see-u-ui #165）

> > - <Badge type="tip" text="新增" /> 新增 SlideVerify 滑动验证组件，支持触摸/鼠标拖动、自定义阈值配色、耗时回调与重置（see-u-ui #164）

> > - <Badge type="warning" text="修复" /> Popup：关闭/卸载时取消入场定时器与 rAF、按实例隔离滚动锁避免未打开弹窗卸载误解锁，并补齐小程序测试（see-u-ui #163）

> > - <Badge type="tip" text="新增" /> 新增 InputTag 标签输入框组件，支持回车/分隔符/失焦添加、退格移除、去重、数量上限与快捷推荐（see-u-ui #162）

> > - <Badge type="tip" text="优化" /> 性能：Area 选中同步去掉对选项文案的 deep watch（see-u-ui perf P25）

> > - <Badge type="tip" text="优化" /> 性能：Barrage list 按引用/长度追加，去掉 deep watch（see-u-ui perf P24）

> > - <Badge type="tip" text="优化" /> 性能：Tour steps 仅布局相关字段变化时重测（see-u-ui perf P23）

> > - <Badge type="tip" text="优化" /> 性能：Anchor H5 滚动高亮按帧合并（see-u-ui perf P22）