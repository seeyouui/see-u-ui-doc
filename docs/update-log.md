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

> > - <Badge type="tip" text="新增" /> 新增 RentCard 租赁卡片，支持房源/单元标题、合同编号与复制、房东/经纪人、月租金与货币、租期、下次应付日、地址、履约中/即将到期/已逾期/续租中/已结束状态，即将到期与已逾期显示查看详情与缴纳租金按钮，履约中与续租中显示查看详情与续租按钮，已结束显示查看详情按钮（see-u-ui #313）

> > - <Badge type="warning" text="修复" /> Barrage：list 中的 null、undefined 或非对象条目以及 add() 传入的 null 或 undefined 会被忽略，list 不是数组时按空列表处理；rows、duration、height 或 fontSize 为 NaN、无穷大、0 或负数时回退默认值，小数 rows 向下取整；弹幕 speed 为无穷大时按 1 处理；autoPlay 由 false 变为 true 时补投尚未投放的 list 条目；id 重复的弹幕相互独立，一条结束不会移除另一条；卸载后调用 add() 会被忽略（see-u-ui #312)

> > - <Badge type="tip" text="新增" /> 新增 GymCard 健身卡，支持场馆名称、卡号/预约码与复制、课程/套餐名称、教练、时间/有效期、剩余次数/天数、位置、生效中/已预约/已签到/已完成/已过期/已冻结状态，已预约显示取消预约与签到按钮，生效中显示查看详情与预约按钮，已过期显示查看详情与续费按钮，已冻结显示查看详情与解冻按钮，已签到与已完成显示查看详情与评价按钮（see-u-ui #309）

> > - <Badge type="warning" text="修复" /> CheckIn：签到按钮与日期项可聚焦，日期项带有按钮语义与无障碍标签；今日已签到或禁用时签到按钮移出 Tab 顺序，禁用时日期项移出 Tab 顺序；H5 下按 Enter 或 Space 可签到或点击日期项，Space 不会滚动页面，长按重复按键会被忽略；days 中的 null 或非对象条目会被忽略（see-u-ui #311)

> > - <Badge type="warning" text="修复" /> ContactEdit：保存与删除按钮可聚焦，保存按钮禁用时移出 Tab 顺序；H5 下按 Enter 或 Space 可保存或删除，Space 不会滚动页面，长按重复按键会被忽略；modelValue 为 null 或非对象时按空联系人处理；姓名或电话为数字时校验不再抛错；电话中的空格在校验时会被忽略（see-u-ui #310)

> > - <Badge type="warning" text="修复" /> AddressEdit：地区行与保存、删除按钮可聚焦，保存按钮禁用时移出 Tab 顺序；H5 下按 Enter 或 Space 可打开地区选择、保存或删除，Space 不会滚动页面，长按重复按键会被忽略；地区行的无障碍标签改为已选地区；modelValue 为 null 或非对象时按空地址处理；姓名、电话、详细地址或邮编为数字时校验不再抛错；地区为纯空白时校验失败；电话中的空格在校验时会被忽略；显示邮编且填写的邮编不是 6 位数字时提示邮编格式不正确（see-u-ui #308)

> > - <Badge type="tip" text="新增" /> 新增 ExamCard 考试卡片，支持考试标题、考试编号与复制、科目/分类、开始/结束时间与时长、题目数量、得分与及格分、未开始/进行中/阅卷中/已通过/未通过/缺考状态，进行中显示进入考试按钮，未开始显示查看详情与提醒按钮，已通过显示查看报告按钮，未通过显示查看报告与重新考试按钮，缺考显示查看详情与重新考试按钮，阅卷中显示查看详情按钮（see-u-ui #305）

> > - <Badge type="warning" text="修复" /> SubmitBar：price 为负数、NaN、无穷大或非数字时显示 0.00；decimalLength 为 NaN、Infinity 或非数字时回退为 2，为负数时按 0 处理，小数向下取整，最大为 100，渲染不再抛错；label、currency 或 buttonText 为 null 时回退为默认文案（see-u-ui #307)
> > - <Badge type="warning" text="修复" /> ContactList：联系人条目带有 roving tabindex，isDisabled 为 true 的联系人移出 Tab 顺序；编辑与新增按钮可聚焦；H5 下按 Enter 或 Space 可选中联系人、编辑或新增，Space 不会滚动页面，长按重复按键会被忽略，方向键、Home 与 End 只移动焦点而不改变选中项；点击或键盘激活禁用的联系人仍触发 onClickItem，但不会改变选中；list 不是数组时按空列表处理，null 或非对象的条目会被忽略（see-u-ui #306)
> > - <Badge type="warning" text="修复" /> AddressList：地址条目带有 roving tabindex，禁用条目移出 Tab 顺序；编辑与新增按钮可聚焦；H5 下按 Enter 或 Space 可选中地址、编辑或新增，Space 不会滚动页面，长按重复按键会被忽略，方向键、Home 与 End 只移动焦点而不改变选中项；list 或 disabledList 不是数组时按空列表处理，null 或非对象的条目会被忽略（see-u-ui #304)
> > - <Badge type="warning" text="修复" /> CartBar：全选复选框与结算、删除按钮带有 tabindex，禁用或不可用时移出 Tab 顺序，复选框带有 aria-disabled；H5 下按 Enter 或 Space 可切换全选、结算或删除，Space 不会滚动页面，长按重复按键会被忽略；禁用时点击全选不再切换，通过暴露的 toggleAll 调用也会被忽略；checkedCount 为 NaN、Infinity 或负数时按 0 处理，小数向下取整；totalPrice 为负数、NaN、Infinity 或非数字时显示 0.00；currency 为 null 时渲染为空（see-u-ui #303）
> > - <Badge type="tip" text="新增" /> 新增 PrescriptionCard 处方卡片，支持处方标题/诊断、处方编号与复制、患者姓名、医生与科室、开具/有效期日期、用药摘要与药品数量、费用金额、待审核/已审核/已配药/已过期/已驳回状态，已审核显示购药/配药按钮，已配药与已过期显示查看详情与再次开方按钮，待审核与已驳回显示查看详情按钮（see-u-ui #301）

> > - <Badge type="warning" text="修复" /> AmountInput：输入框在未禁用时可通过 Tab 聚焦，清空按钮可聚焦；H5 下按 Enter 或 Space 可打开键盘或清空，Space 不会滚动页面，长按重复按键会被忽略；同一次点击同时触发 tap 与 click 时只触发一次清空；继承父级 Form 的禁用与只读状态；decimals 为 NaN、Infinity 或负数时回退为 2，小数向下取整；max 或 min 为 NaN、Infinity、非数字或负数时不参与限制；非数字、多个小数点或带多余前导零的 modelValue 会在显示与输入时被规范化（see-u-ui #302）

> > - <Badge type="warning" text="修复" /> CityLocate：定位按钮、热门城市、最近访问、城市列表项与右侧索引字母带有 button 语义与 tabindex，H5 下按 Enter 或 Space 可激活，Space 不会滚动页面，长按重复按键会被忽略；hotCities 或 cities 不是数组或包含 null、缺少 id 或 name 的条目时可以安全渲染；历史记录缓存中的无效条目会被跳过，以数组形式存储的历史记录也能读取；maxHistory 为 NaN、Infinity 或负数时回退为 10，小数向下取整；组件卸载后返回的定位结果与权限弹窗回调会被忽略，定位进行中重复点击定位按钮不会重复发起定位（see-u-ui #300）

> > - <Badge type="tip" text="新增" /> 新增 ClinicCard 就诊卡片，支持医院与科室、医生姓名与职称、就诊号/排队号与复制、就诊人、就诊时间、诊室/楼层、挂号费、已预约/候诊中/就诊中/已完成/已取消/已过号状态，已预约显示取消预约与签到按钮，候诊中显示查看排队按钮，就诊中显示查看详情按钮，已完成显示查看报告与重新预约按钮，已取消与已过号显示查看详情与重新预约按钮（see-u-ui #299）

> > - <Badge type="warning" text="修复" /> Coupon：操作按钮带有 button 语义、aria-disabled 与 tabindex，在禁用、已领取、已使用或已过期状态下移出 Tab 顺序；H5 下按 Enter 或 Space 可激活按钮且不触发卡片点击，卡片和按钮同时响应 click 与 tap 并对同一次点击去重；已使用或已过期状态下点击卡片不再触发 onClick，并带有 aria-disabled；NaN 或 Infinity 金额与 null 文本字段不再渲染为文本；未知 status 或 type 分别回退为 available 与 primary（see-u-ui #298）

> > - <Badge type="tip" text="新增" /> 新增 ChargingCard 充电卡片，支持充电站名称、充电枪编号与复制、接口类型、功率、电池 SOC 百分比与进度条、已充电量、已充时长、费用、空闲/充电中/已完成/故障/已预约状态，空闲显示预约与开始充电按钮，充电中显示停止充电按钮，已完成显示查看详情与支付按钮，故障显示查看详情与报修按钮，已预约显示取消预约与开始充电按钮（see-u-ui #296）

> > - <Badge type="warning" text="修复" /> Code：容器可通过 Tab 聚焦，禁用时移出 Tab 顺序，并带有 aria-disabled 与 aria-readonly；隐藏输入框不再单独进入 Tab 顺序，容器获得焦点时将焦点交给隐藏输入框；H5 下容器获得焦点时按 Backspace 删除最后一位，按 Escape 或 Delete 清空，禁用或只读时忽略这些按键；length 为 NaN、Infinity、0、负数或 null 时回退为 4，小数向下取整，不再抛出 Invalid array length；数字 modelValue 可以正常显示，null 或 NaN 按空值处理，超过 length 的值会被截断；gap 为 NaN、Infinity 或负数时回退为 10；size 或 type 为未知值时分别回退为 default 与 box（see-u-ui #297）

> > - <Badge type="warning" text="修复" /> Textarea：清除按钮带有 button 语义、aria-label 与 tabindex，H5 下按 Enter 或 Space 可清除，按下清除按钮时不会让文本域失焦；null、undefined 或 NaN 的 modelValue 按空值处理，数字 modelValue 会以文本显示；maxlength 为 NaN、Infinity、null 或非正数时视为不限制，小数向下取整，输入内容会截断到规范化后的 maxlength；rows 为 NaN、Infinity 或小于 1 时回退为 3，小数向下取整（see-u-ui #295）

> > - <Badge type="tip" text="新增" /> 新增 CourseCard 课程卡片，支持课程标题、课程编号与复制、讲师、分类/标签、课程安排/下次上课时间、已完成/总课时与学习进度百分比条、未开始/学习中/已完成/已过期状态，未开始显示开始学习按钮，学习中显示继续学习按钮，已完成显示复习与查看证书按钮，已过期显示查看详情与续费按钮（see-u-ui #294）

> > - <Badge type="tip" text="新增" /> 新增 DeviceCard 设备卡片，支持设备名称、设备 ID / SN 与复制、房间/位置、型号与固件版本、电量与信号强度、最近活跃时间、在线/离线/故障/升级中/待机状态，在线与待机显示开关与控制按钮，离线与故障显示诊断与重新连接按钮，升级中显示查看详情按钮（see-u-ui #293）

> > - <Badge type="warning" text="修复" /> PasswordInput：容器可通过 Tab 聚焦，获得焦点时将焦点交给内部输入框，禁用时移出 Tab 顺序，并带有 aria-disabled 与 aria-readonly；H5 下容器获得焦点时按 Backspace 删除最后一位，按 Escape 或 Delete 清空，禁用或只读时忽略这些按键，长按产生的重复 Escape / Delete 不会重复触发；容器状态会继承父级 Form 的禁用与只读；length 为 NaN、Infinity、0、负数或 null 时回退为 6，小数向下取整，不再抛出 Invalid array length；数字 modelValue 可以正常显示，null 或 undefined 按空值处理，数组按元素拼接，超过 length 的值会被截断；gap 为 NaN、Infinity 或负数时回退为 16（see-u-ui #292）

> > - <Badge type="warning" text="修复" /> Sku：关闭按钮和可用的规格选项可通过 Tab 聚焦，禁用或售罄的规格选项以及当前不可用的加入购物车、立即购买按钮移出 Tab 顺序；H5 下支持 Enter / 空格键选择规格、关闭、加入购物车与立即购买，并阻止空格键滚动页面，长按产生的重复按键不会重复触发；skuTree 或 skuList 为 null 或非数组、规格项、规格值或 SKU 项为 null、规格的 values 非数组、SKU 的 specs 为 null、goods 为 null 时不再报错；modelValue 不是数组时按未选择处理；startSaleNum 为 NaN、Infinity、负数或 0 时回退为 1，小数向下取整；num 为 NaN、Infinity、0、负数或 null 时回退为起售数量，小数向下取整，匹配到 SKU 后 num 超过库存或限购时限制为上限（see-u-ui #291）

> > - <Badge type="tip" text="新增" /> 新增 OvertimeCard 加班卡片，支持加班标题、加班单号与复制、申请人、开始/结束时间与加班时长、补偿方式（加班费/调休）、加班事由、待审批/已通过/已驳回/已撤销状态，待审批时申请人视角显示撤销按钮、审批人视角显示驳回与同意按钮，其他状态显示查看详情按钮（see-u-ui #290）

> > - <Badge type="warning" text="修复" /> Input：清除按钮与密码切换按钮具有 button 语义和 aria-label，可通过 Tab 聚焦，密码切换按钮带有 aria-pressed；H5 下支持 Enter / 空格键清除或切换密码可见性，并阻止空格键滚动页面，长按产生的重复按键不会重复触发；按下清除按钮时不会因输入框失焦而提前移除按钮，点击可以正常清除；禁用或只读（包括来自父级 Form）时忽略清除与切换；maxlength 为 NaN、Infinity 或非正数时视为不限制，小数向下取整；数字、digit 类型以及使用 formatter 时同样按 maxlength 截断；modelValue 为 NaN 时按空值显示，不再显示 NaN；formatter 返回 null 或 undefined 时显示空字符串，抛错时显示原值（see-u-ui #289）

> > - <Badge type="tip" text="新增" /> 新增 ShiftCard 排班卡片，支持班次名称、班次编号与复制、日期与星期、开始/结束时间与时长、地点/岗位、值班人、交接备注、待上班/值班中/已完成/已换班/休息状态，待上班显示申请调整与换班按钮，值班中显示交接与签到按钮，已完成/已换班/休息显示查看详情按钮（see-u-ui #288）

> > - <Badge type="warning" text="修复" /> CountDown：time 为 NaN、Infinity、非数字或负数时显示 00:00:00，不再显示 NaN:NaN:NaN；endTime 为非有限数时视为未传入；reset 传入 NaN 或 Infinity 时按 0 处理；倒计时运行中 time、endTime 或 serverTime 变化后会继续计时，不再停在新的时长上，暂停中变化时保持暂停，从未开始时不会自动开始；format 按连续相同字母整体匹配占位符，sss 这类未知写法原样显示，不再被拆成 ss 加 s，SS 显示百分之一秒（see-u-ui #287）

> > - <Badge type="tip" text="新增" /> 新增 ParcelCard 包裹卡片，支持快递公司、运单号与复制、取件码、快递柜/驿站位置、收件人、到达时间、逾期时间、运输中/待取件/已取件/已逾期/已退回状态，运输中显示查看物流按钮，待取件/已逾期显示出示取件码与取件按钮，已取件/已退回显示查看详情按钮（see-u-ui #286）

> > - <Badge type="warning" text="修复" /> Area：取消、确认按钮和选项可通过 Tab 聚焦，每列采用 roving tabindex，只有该列选中且可用的选项（没有时为该列第一个可用选项）进入 Tab 顺序，禁用选项移出 Tab 顺序，每列具有 listbox 语义；H5 下支持 Enter / 空格键选择选项、取消与确认，并阻止空格键滚动页面，长按产生的重复按键不会重复触发，ArrowUp / ArrowDown、Home 与 End 在同一列的可用选项之间移动焦点，按 Escape 取消并关闭；options 为 null 或非数组时显示占位列，options 中为 null 或非对象的选项会被忽略，选项的 children 非数组时按没有下级处理，不再报错；areaList 不是对象时忽略并改用 options，province_list、city_list 或 county_list 不是对象时按空对象处理；modelValue 不是数组时按未选择处理，不再报错；columnsNum 为 null、空字符串或非有限数时回退为 3，小数向下取整，小于 2 时按 2 列、大于 3 时按 3 列处理（see-u-ui #285）

> > - <Badge type="tip" text="新增" /> 新增 VehicleCard 车辆卡片，支持品牌/型号、车牌号与复制、驾驶员、行驶里程、油量/电量、年检与保险到期日、可预约/使用中/已预约/维修中/离线状态，可预约时显示预约用车按钮，使用中显示上报异常与还车按钮，已预约显示取消预约按钮，维修中/离线显示查看详情按钮（see-u-ui #284）
> > - <Badge type="warning" text="修复" /> CheckList：选项可通过 Tab 聚焦，采用 roving tabindex，只有第一个选中且可用的选项（没有时为第一个可用选项）进入 Tab 顺序，禁用选项移出 Tab 顺序；H5 下支持 Enter / 空格键切换选项，并阻止空格键滚动页面，长按产生的重复按键不会重复触发，方向键、Home 与 End 在可用选项之间移动焦点；新增 isDisabled 与 isReadonly 属性，并继承父级 Form 的禁用与只读状态，禁用或只读时点击或按键不会改变选中值，所有选项移出 Tab 顺序；options 为 null 或非数组时不渲染选项，不再把字符串逐字符渲染成选项，options 中为 null 或非对象的选项会被忽略，不再报错；单选时 modelValue 误传数组只将第一个值显示为选中；max 为小数时向下取整（see-u-ui #283）

> > - <Badge type="tip" text="新增" /> 新增 AssetCard 资产卡片，支持资产名称、资产编码与复制、分类、型号、保管人、部门、存放位置、购置日期、资产价值、使用中/闲置/维修中/已借出/已报废状态，闲置时显示借用与领用按钮，使用中/已借出显示报修与归还按钮，维修中/已报废显示查看详情按钮（see-u-ui #282）

> > - <Badge type="warning" text="修复" /> Filter：关闭按钮、可用选项、重置与确认按钮可通过 Tab 聚焦，禁用选项移出 Tab 顺序；H5 下支持 Enter / 空格键切换选项、重置、确认与关闭，并阻止空格键滚动页面，长按产生的重复按键不会重复触发，面板内按 Escape 关闭；groups 为 null 或非数组时不渲染分组，不再报错；groups 中为 null 或非对象的分组、选项中为 null 或非对象的选项会被忽略，分组的 options 非数组时按空列表处理；modelValue 不是对象时按空草稿处理；单选分组的值误传数组时只将第一个值显示为选中，多选分组的值误传标量时视为选中一项，再选其他选项时会保留该项（see-u-ui #281）

> > - <Badge type="warning" text="修复" /> SortButton：排序按钮可通过 Tab 聚焦，禁用时移出 Tab 顺序；H5 下支持 Enter / 空格键切换排序，并阻止空格键滚动页面，长按产生的重复按键不会重复触发；modelValue 不是空字符串、asc 或 desc（如大小写不符、数字）时按未排序处理，不再出现文字显示激活色但朗读为未排序的情况，点击后切换为升序（see-u-ui #280）

> > - <Badge type="tip" text="新增" /> 新增 WorkOrderCard 工单卡片，支持工单标题、工单编号与复制、优先级（低/中/高/紧急）、分类、报修人、处理人、创建时间、截止时间、问题描述、待受理/处理中/已解决/已关闭/已取消状态，待受理时显示接单与开始处理按钮，处理中显示解决与完成按钮，已解决/已关闭/已取消显示查看详情与重新打开按钮（see-u-ui #279）

> > - <Badge type="warning" text="修复" /> TimeSelect：触发区、清空按钮、取消按钮与选项可通过 Tab 聚焦，选项使用 roving tabindex，仅选中且可用的选项（没有时为第一个可用选项）进入 Tab 顺序，禁用选项移出 Tab 顺序；H5 下支持 Enter / 空格键打开或关闭面板、清空、取消与选择选项，触发区上按方向键上 / 下打开面板，选项间可用方向键、Home / End 移动焦点并跳过禁用选项，面板内按 Escape 关闭，并阻止空格键滚动页面，长按产生的重复按键不会重复触发；新增 isReadonly 属性，并继承父级 Form 的禁用与只读状态，只读或禁用时不打开面板、不显示清空按钮，触发区移出 Tab 顺序；step 为 NaN、无穷大、0、负数、小于 1 或非数字时回退为 30 分钟，不再按 1 分钟生成大量选项，小数向下取整；start 晚于 end 时交换两者，不再不生成选项；start 或 end 无法解析时回退为默认的 09:00 或 18:00（see-u-ui #278）

> > - <Badge type="tip" text="新增" /> 新增 VisitorCard 访客卡片，支持访客姓名、单位、电话、访客单号/通行码与复制、被访人、来访时间、地点/门岗、来访事由、待审批/已通过/已签到/已完成/已驳回/已过期状态，待审批时访客视角显示取消预约按钮、审批人视角显示驳回与同意按钮，已通过时显示出示通行证与签到按钮，其他状态显示查看详情按钮（see-u-ui #277）

> > - <Badge type="tip" text="新增" /> 新增 TripCard 出差卡片，支持出差标题、出差单号与复制、申请人、出发/目的城市、开始/结束日期、出差天数、交通方式、预算、出差事由、待审批/已通过/已驳回/出差中/已完成/已撤销状态，待审批时申请人视角显示撤销按钮、审批人视角显示驳回与同意按钮，其他状态显示查看详情按钮（see-u-ui #276）

> > - <Badge type="warning" text="修复" /> Grid：可点击的宫格项增加 button 语义与 tabindex，可通过 Tab 聚焦；H5 下支持 Enter / 空格键触发可点击宫格项，并阻止空格键滚动页面，长按产生的重复按键不会重复触发，不可点击的宫格项保持不变；columns 为 NaN、无穷大、0、负数或非数字时回退为 4 列，不再丢失宫格项宽度或将宫格项压缩为 0% 宽度；columns 为小数时向下取整（see-u-ui #275）

> > - <Badge type="warning" text="修复" /> DatetimePicker：触发区与工具栏取消、确认按钮增加 button 语义，触发区增加 aria-expanded、aria-disabled，禁用或只读的触发区移出 Tab 顺序；H5 下支持 Enter / 空格键打开、确认或取消，并阻止空格键滚动页面，长按产生的重复按键不会重复触发，弹层内按 Escape 取消；minDate 晚于 maxDate 时交换两者，不再出现空的月份列；minDate 或 maxDate 非法时回退为默认边界，不再当作今天；modelValue 超出 minDate / maxDate 范围时滚轮显示收敛后的值；日期超出当月天数（如 2026-02-31）时收敛到当月最后一天，不再顺延到下个月；modelValue 为 Invalid Date 时回退为今天，不再触发 Invalid Date；time 模式支持解析 HH:mm 字符串，month-day 模式的 MM-DD 字符串保留月和日，不再被解析为 2001 年并重置为 minDate（see-u-ui #274）

> > - <Badge type="warning" text="修复" /> ShareSheet：可用选项与取消按钮可通过 Tab 聚焦，禁用选项移出 Tab 顺序；H5 下支持 Enter / 空格键选择可用选项或点击取消，并阻止空格键滚动页面，长按产生的重复按键不会重复触发；options 为 null 或非数组时不渲染选项，不再把字符串按字符逐个渲染；一维或多行 options 中为 null 或非对象的选项、以及为 null 或非数组的行会被隐藏，不再导致渲染报错，后续选项在 onSelect 中的索引保持不变；columnNum 为 NaN、无穷大、0 或负数时回退为每行 4 个，为小数时向下取整；组件卸载后返回的原生分享结果不再触发事件（see-u-ui #273）

> > - <Badge type="tip" text="新增" /> 新增 AttendanceCard 考勤卡片，支持日期/班次标题、地点/Wi-Fi 标签、上班与下班打卡时间、工作时长、备注、待打卡/正常/迟到/早退/缺勤/请假状态，待打卡时未上班打卡显示上班打卡按钮、已上班打卡显示下班打卡按钮，迟到/早退/缺勤显示补卡与申诉按钮，正常与请假显示查看详情按钮（see-u-ui #272）
> > - <Badge type="warning" text="修复" /> Calendar：每月日期区增加 grid 语义，日期格子增加 gridcell 语义、aria-selected、aria-disabled 与 aria-label，日期格子使用 roving tabindex，仅第一个选中且可用的日期（没有时为第一个可用日期）进入 Tab 顺序，禁用、只读或范围外的日期移出 Tab 顺序；H5 下支持 Enter / 空格键选择日期，方向键、Home / End 在可用日期间移动焦点而不改变选中日期；确认按钮增加 button 语义与 aria-disabled，H5 下支持 Enter / 空格键确认；monthsCount 为 NaN、无穷大、0 或负数时回退为默认 6 个月，为小数时向下取整，最多渲染 120 个月；firstDayOfWeek 超出 0-6 时按 7 取模；minDate 晚于 maxDate 时交换两者，不再禁用所有日期；formatter 返回 null 或非对象时保留默认日期格子；范围模式 modelValue 起止颠倒时按时间顺序显示，超过两个日期时只取前两个（see-u-ui #271）

> > - <Badge type="warning" text="修复" /> ActionSheet：选项与取消按钮增加 button 语义，禁用或加载中的选项标记 aria-disabled，加载中的选项标记 aria-busy，禁用与加载中的选项移出 Tab 顺序；H5 下支持 Enter / 空格键选择可用选项或点击取消，并阻止空格键滚动页面，长按产生的重复按键不会重复触发；actions 为 null 或非数组时不渲染选项，不再把字符串按字符逐个渲染；actions 中为 null 或非对象的选项会被隐藏，后续选项在 onSelect 中的索引保持不变，不再因读取 null 选项而报错（see-u-ui #270）

> > - <Badge type="tip" text="新增" /> 新增 MeetingCard 会议卡片，支持会议标题、会议号及复制、组织者、开始/结束时间、会议时长、会议室/地点或线上会议标记、参会人数、未开始/进行中/已结束/已取消状态，未开始时显示取消与加入/签到按钮，进行中显示加入/签到按钮，已结束与已取消显示查看详情按钮（see-u-ui #269）
> > - <Badge type="warning" text="修复" /> Cascader：触发区增加 button 语义、aria-expanded 与 aria-disabled，禁用或只读时移出 Tab 顺序；tab 增加 tablist / tab 语义与 aria-selected，选项增加 listbox / option 语义、aria-selected 与 aria-disabled，选项和 tab 使用 roving tabindex，禁用选项移出 Tab 顺序；H5 下支持 Enter / 空格键打开面板、选择选项、切换 tab 与操作工具栏按钮，方向键、Home / End 在选项间移动焦点并跳过禁用选项，选项上按 ArrowLeft 返回上一级，tab 上按左右方向键切换层级；H5 下按 Escape 取消并关闭面板，关闭或卸载时移除监听；options 为 null 或非数组时渲染空面板，options 与 children 中为 null 或非对象的选项会被隐藏；modelValue 为字符串或数字时视为单级路径；懒加载返回非数组时按空列表处理（see-u-ui #268）

> > - <Badge type="tip" text="新增" /> 新增 LeaveCard 请假卡片，支持请假类型/标题、请假单号及复制、申请人、开始/结束时间、请假时长、请假事由、待审批/已通过/已驳回/已撤销状态，待审批时申请人视角显示撤销按钮、审批人视角显示驳回与同意按钮，其他状态显示查看详情按钮（see-u-ui #267）
> > - <Badge type="warning" text="修复" /> TreeSelect：右侧选项区增加 listbox 语义与 aria-multiselectable，选项使用 roving tabindex，仅选中的可用选项（没有时为第一个可用选项）进入 Tab 顺序，禁用选项移出 Tab 顺序；H5 下支持方向键、Home / End 在选项间移动焦点并跳过禁用选项、循环移动，Enter / 空格键选中选项，并阻止空格键滚动页面；items 为 null 或非数组时不渲染导航与选项，items 中为 null 的分类替换为禁用占位并保持后续索引，children 非数组时按空列表处理，children 中为 null 或非对象的选项会被隐藏；mainActiveIndex 为 NaN 等非有限值时显示第一个分类，为小数时向下取整；数字与数字字符串形式的 id 视为同一选项；单选时 modelValue 误传数组只将第一个值显示为选中（see-u-ui #266）

> > - <Badge type="tip" text="新增" /> 新增 ExpenseCard 报销卡片，支持报销标题、报销单号及复制、申请人、费用类别、费用日期、报销金额、明细条数、备注、草稿/审批中/已通过/已驳回/已打款状态，草稿时显示编辑与提交按钮，已驳回时显示查看详情与编辑按钮，其他状态显示查看详情按钮（see-u-ui #265）

> > - <Badge type="warning" text="修复" /> CheckButton：可用按钮可聚焦，禁用按钮与禁用组移出 Tab 顺序；H5 下支持 Enter / 空格键切换按钮，并阻止空格键滚动页面，长按产生的重复按键不会再次切换；options 为 null 或非数组时渲染为空，options 中为 null 或非对象的选项会被隐藏；多选时 modelValue 为标量会视为选中一项，再选其他按钮时会保留该项并计入 max；单选时 modelValue 误传数组只将第一个值显示为选中（see-u-ui #264）

> > - <Badge type="tip" text="新增" /> 新增 ApprovalCard 审批卡片，支持审批标题、审批单号及复制、申请人、申请时间、金额、申请事由、待审批/已通过/已驳回/已撤回状态，待审批时显示驳回与同意按钮，其他状态显示查看详情按钮（see-u-ui #263）

> > - <Badge type="warning" text="修复" /> Subsection：根节点增加 tablist 语义，选项增加 tab 语义、aria-selected 与 aria-disabled，并使用 roving tabindex，仅选中的可用选项（选中项不可用时为第一个可用选项）进入 Tab 顺序；H5 下支持方向键、Home / End 在选项间移动并跳过禁用选项、循环切换，Enter / 空格键激活选项，并阻止空格键滚动页面；options 为 null 或非数组时渲染为空列表，options 中为 null 或非对象的选项会被隐藏；pill 模式滑块按可见选项等分，隐藏的选项不再导致滑块偏移（see-u-ui #262）

> > - <Badge type="tip" text="新增" /> 新增 InsuranceCard 保单卡片，支持保单名称、保单号及复制、被保险人、保障期限、保额、保费、剩余保障天数、待生效/保障中/已过期/已退保状态及操作按钮（see-u-ui #261）
> > - <Badge type="warning" text="修复" /> Steps：可点击时步骤可聚焦，H5 下支持 Enter / 空格键激活可达步骤，并阻止空格键滚动页面；非自由跳转时未来步骤移出 Tab 顺序并标记 aria-disabled；steps 为 null 或非数组时渲染为空列表，steps 中的 null 项不再导致渲染报错并保持后续步骤的索引；modelValue 为 NaN 时按第 0 步处理，为小数时向下取整，保证有一个步骤处于进行中（see-u-ui #260）

> > - <Badge type="warning" text="修复" /> Pagination：上一页 / 下一页、页码与每页条数按钮增加 button 语义与 tabindex，禁用的按钮与省略号移出 Tab 顺序，当前页标记 aria-current；H5 下支持 Enter / 空格键激活，并阻止空格键滚动页面；禁用时点击页码不再切换，重复点击当前页不再重复触发事件；当前页收敛到有效范围，0、负数与 NaN 按第 1 页处理，越界时上一页 / 下一页可回到有效页；total 为 NaN 或负数时按 0 处理，pageSize 为 0、负数或 NaN 时回退为默认值，maxPages 非法时回退为默认值；忽略非法的每页条数选项与非数组的 pageSizeOptions，未知 mode 按 number 模式渲染（see-u-ui #259）

> > - <Badge type="tip" text="新增" /> 新增 ContractCard 合同卡片，支持合同名称、合同编号及复制、签约方、合同期限、合同金额、签署进度、草稿/待签署/生效中/已到期/已终止状态及操作按钮（see-u-ui #258）
> > - <Badge type="warning" text="修复" /> Sidebar：使用 roving tabindex，仅选中的可用项（选中项不存在或被禁用时为第一个可用项）可聚焦，禁用项移出 Tab 顺序；H5 下支持 Enter / 空格键激活，并阻止空格键滚动页面；支持方向键、Home / End 在可用项之间移动并激活，跳过禁用项并循环，同时移动焦点；当某个选项的 name 与另一个选项的索引相同时，优先按 name 匹配，只选中一个选项；items 为 null 或非数组时渲染为空列表，忽略 null 选项并保持后续选项的索引（see-u-ui #257）

> > - <Badge type="tip" text="新增" /> 新增 BillCard 账单卡片，支持账单标题、账单号及复制、账期、应缴金额、缴费截止日期、逾期天数、待缴费/已缴费/已逾期/已退款状态及操作按钮（see-u-ui #256）
> > - <Badge type="warning" text="修复" /> Tabbar：使用 roving tabindex，仅选中的可用项（选中项不存在或被禁用时为第一个可用项）可聚焦，禁用项移出 Tab 顺序；H5 下支持 Enter / 空格键激活，并阻止空格键滚动页面；支持方向键、Home / End 在可用项之间移动并激活，跳过禁用项并循环，同时移动焦点；switchTab 忽略禁用项与当前项，对中央按钮只触发点击事件而不改变选中值，与点击行为一致；tabs 为 null 或非数组时渲染为空而不再报错（see-u-ui #255）

> > - <Badge type="tip" text="新增" /> 新增 WarrantyCard 保修卡，支持商品图片、名称、保修单号及复制、保修起止日期、剩余天数、保修进度、保障范围、保障中/即将到期/已过期/售后中状态及操作按钮（see-u-ui #254）
> > - <Badge type="warning" text="修复" /> Radio：独立使用时可聚焦，在 RadioGroup 中使用 roving tabindex（仅选中的可用项可聚焦，未选中时为第一个可用项）；H5 下支持 Enter / 空格键选中，并阻止空格键滚动页面；在 Group 中支持方向键、Home / End 在可用项之间移动并选中，跳过禁用 / 只读项并循环，同时移动焦点；父级 Form 的只读状态会传递给 RadioGroup 与独立 Radio；只读时标记 aria-readonly；通过键盘再次选择已选中项时不再重复触发 Group 的更新（see-u-ui #253）

> > - <Badge type="tip" text="新增" /> 新增 TrainCard 火车票卡片，支持车次号、车次类型、出发日期、出发/到达时间与车站、历时、跨天标记、检票口、车厢、座位、席别、乘车人、票价、待支付/已出票/已发车/已到达/已退票状态及操作按钮（see-u-ui #252）
> > - <Badge type="warning" text="修复" /> Checkbox：补充可聚焦状态（禁用 / 只读时移出 Tab 顺序，包括由父级 Group / Form 设置的禁用 / 只读），H5 下支持 Enter / 空格键切换并阻止空格键滚动页面，忽略长按产生的重复按键；只读时标记 aria-readonly；CheckboxGroup 的 modelValue 为 null / undefined 或单个非数组值时不再报错；checkAll 受 max 限制时保留已选项并补足到 max 个，uncheckAll 受 min 限制时保留 min 个已选项；全选 / 半选状态只统计已注册的子项；子项 label 变化时重新注册，重复 label 的某个实例卸载后仍保留该 label（see-u-ui #251）

> > - <Badge type="tip" text="新增" /> 新增 HotelCard 酒店卡片，支持酒店图片、名称、评分、房型、地址、入住/离店日期、晚数、房间数、入住人数、总价、待支付/已确认/已入住/已完成/已取消状态及操作按钮（see-u-ui #249）

> > - <Badge type="warning" text="修复" /> Collapse：标题栏补充 button 语义、aria-expanded、aria-disabled 与可聚焦状态（禁用项移出 Tab 顺序），H5 下支持 Enter / 空格键展开或折叠；手风琴模式收到多个展开项时只保留第一个，expandAll / toggleAll 在手风琴模式下只展开第一个可用项，并跳过禁用项；动态移除已展开的 item 时同步移除其 name 并更新 v-model，item 的 name 变化时重新注册；modelValue 为 null / undefined 时按空数组处理，传入单个 name 时按单元素数组处理，不再报错或拆分字符串（see-u-ui #250）

> > - <Badge type="warning" text="修复" /> Switch：补充可聚焦状态（禁用 / 只读时移出 Tab 顺序，包括由父级 Form 设置的禁用 / 只读），H5 下支持 Enter / 空格键切换并阻止空格键滚动页面，忽略长按产生的重复按键；父级 Form 只读时同步标记 aria-disabled 与 aria-readonly；卸载后忽略点击（see-u-ui #247）
> > - <Badge type="tip" text="新增" /> 新增 FlightCard 航班卡片，支持航司、航班号、出发/到达机场与时间、飞行时长、经停、跨天标记、舱位、登机口、座位、计划/登机中/已起飞/已到达/延误/已取消状态及操作按钮（see-u-ui #248）

> > - <Badge type="tip" text="新增" /> 新增 PointsCard 积分卡片，支持可用积分、会员等级、即将过期积分、到期提示、升级进度、正常/已冻结/已过期状态及明细与兑换按钮（see-u-ui #246）

> > - <Badge type="warning" text="修复" /> Waterfall：组件在延迟创建 footer IntersectionObserver 之前卸载、hasMore 变为 false，或已被更新的重建 / 清理取代时不再创建 observer，避免卸载后创建或泄漏 observer；同一渲染周期内重复重建只保留一个 observer；忽略已被替换 / 断开的 observer 及卸载后的回调；IntersectionObserver 创建失败时不再抛出异常；小数列数向下取整，NaN / Infinity 等非法列数回退为 2 列，list 非数组时按空列表渲染（see-u-ui #245）

> > - <Badge type="tip" text="新增" /> 新增 ReceiptCard 小票卡片，支持商户名称、小票编号、交易时间、明细列表、合计金额、待开票/已开票/已作废状态及操作按钮（see-u-ui #244）

> > - <Badge type="warning" text="修复" /> Lazyload：组件在延迟创建 IntersectionObserver 之前卸载，或已被更新的重建 / 清理取代时不再创建 observer，避免卸载后创建或泄漏 observer；延迟创建前被禁用时不再创建 observer；忽略已被替换 / 断开的 observer 及卸载后的回调；IntersectionObserver 创建失败时直接渲染内容，不再一直停留在占位状态（see-u-ui #243）

> > - <Badge type="tip" text="新增" /> 新增 ParkingCard 停车卡片，支持车牌号、停车场、入场时间、停车时长、费用、停车中/待缴费/已缴费/已离场状态及操作按钮（see-u-ui #242）

> > - <Badge type="warning" text="修复" /> Dropdown：expose open 对已展开的面板不再切换为关闭，并忽略禁用的菜单项；菜单栏层级提升到遮罩之上，展开后可直接点击其它菜单项切换；展开中的菜单项被移除或变为禁用时关闭面板与遮罩；H5 下按 Escape 关闭面板并在卸载时移除监听；菜单项补充 button 语义、aria-expanded、aria-disabled 与可聚焦状态，H5 下支持 Enter / 空格键展开或收起（see-u-ui #241）

> > - <Badge type="tip" text="新增" /> 新增 TaskCard 任务卡片，支持奖励文案、完成进度、待完成/进行中/可领取/已领取四种状态及操作按钮（see-u-ui #240）

> > - <Badge type="warning" text="修复" /> Rate：补充可聚焦状态（禁用 / 只读时移出 Tab 顺序），H5 下支持方向键按 1 星（allowHalf 时 0.5 星）增减、Home 清零、End 设为满分，并对越界值与非法值做限制，半星点击区域对辅助技术隐藏，不再作为嵌套按钮暴露（see-u-ui #239）
> > - <Badge type="tip" text="新增" /> 新增 Installment 分期付款，支持分期方案、每期金额与手续费计算、免息标记、v-model 选中与确认按钮（see-u-ui #238）

> > - <Badge type="warning" text="修复" /> ScratchCard：小程序 canvas 与 H5 包装元素补齐 touchcancel 以结束刮擦，忽略没有触点的触摸事件并在 touches 为空时使用 changedTouches，小程序端支持 canvas 相对坐标，autoReveal=false 时 onComplete 每轮只触发一次，非法 threshold 回退默认值，刮擦中禁用后结束触摸会复位按下状态，卸载后不再继续异步初始化（see-u-ui #237）

> > - <Badge type="tip" text="新增" /> 新增 InviteCard 邀请卡片，支持邀请码复制、已邀请人数、累计奖励、目标进度、三种状态及立即邀请按钮（see-u-ui #235）

> > - <Badge type="warning" text="修复" /> BackTop：补充 role=button、ariaLabel 无障碍标签与可聚焦状态，H5 下支持 Enter / 空格键触发回到顶部，visibilityHeight 变化后按最近一次滚动位置重新判断显示，忽略非法滚动值与卸载后的页面滚动回调（see-u-ui #236）

> > - <Badge type="warning" text="修复" /> Anchor：小程序 / App 端在 scrollTop 变化或页面滚动时测量各锚点元素位置并更新激活项（此前非 H5 端滚动不会改变高亮），忽略过期或卸载后返回的测量结果，锚点项可聚焦并支持 Enter / 空格键激活（see-u-ui #234）

> > - <Badge type="tip" text="新增" /> 新增 QueueCard 排队卡片，支持门店、号码、桌型、前方等待数、预计等待分钟、当前叫号、四种状态及取消排队与刷新按钮（see-u-ui #233）

> > - <Badge type="warning" text="修复" /> Signature：补齐画布的触摸与鼠标绘制事件（此前触摸无法绘制，小程序端完全无法书写），忽略没有触点的触摸事件避免笔迹跳到左上角，touchcancel、绘制中禁用或鼠标在画布外松开时结束当前笔画，画布绘制前解析 CSS 变量颜色，并在 uni-app H5 包装元素内查找真实 canvas（see-u-ui #232）

> > - <Badge type="tip" text="新增" /> 新增 BookingCard 预约卡片，支持日期、时段、地点、联系人、人数、预约编号、四种状态及取消预约与查看详情按钮（see-u-ui #231）

> > - <Badge type="warning" text="修复" /> Affix：卸载时取消待执行的滚动测量帧，H5 与小程序统一忽略卸载后的测量回调，测量期间到达的最新滚动位置会在结束后补测，offsetTop、offsetBottom 或 container 变化后重新测量，吸顶或吸底状态下关闭固钉时触发 onChange(false)（see-u-ui #230）

> > - <Badge type="tip" text="新增" /> 新增 GroupBuy 拼团，支持商品图片、拼团价、原价、成团人数、成员头像、还差人数、时间提示、参团按钮及四种状态（see-u-ui #229）

> > - <Badge type="warning" text="修复" /> Fab：拖拽结束后的尾随 tap 不再永久屏蔽后续点击，卸载或禁用时取消待执行的拖拽帧，并支持聚焦后用 Enter / 空格键触发点击（see-u-ui #227）

> > - <Badge type="tip" text="新增" /> 新增 FlashSale 秒杀，支持商品图片、秒杀价、原价、已抢进度、时间提示、抢购按钮及四种状态（see-u-ui #228）

> > - <Badge type="tip" text="新增" /> 新增 RedPacket 红包，支持发送者、祝福语、领取金额、开红包按钮、四种状态及两种主题（see-u-ui #226）

> > - <Badge type="warning" text="修复" /> Sticky：卸载时取消待执行的滚动测量帧，H5 与小程序统一忽略卸载后的测量回调，测量期间到达的最新滚动位置会在结束后补测，offsetTop 或 container 变化后重新测量以更新吸顶位置（see-u-ui #225）

> > - <Badge type="tip" text="新增" /> 新增 TicketCard 票券卡片，支持时间、地点、座位、分组票券码、四种状态、复制票券码、使用按钮及三种主题（see-u-ui #224）

> > - <Badge type="warning" text="修复" /> ColorPicker：卸载或拖拽中禁用时移除 window 鼠标监听并取消待执行的移动帧，忽略空触点避免颜色跳到左上角，兼容 pageX/pageY 触点，touchcancel 时结束拖拽，外部回写黑色/灰色时保留色相，面板、色相条、透明度条与预设色块支持聚焦及 H5 键盘调整（see-u-ui #223）

> > - <Badge type="tip" text="新增" /> 新增 Wallet 钱包，支持余额、冻结金额、积分、隐藏金额、充值与提现按钮及两种主题（see-u-ui #222）

> > - <Badge type="warning" text="修复" /> Tabs：动态修改 pane 属性时保持标签顺序，移除激活标签后跳过禁用项选择相邻可用标签，补充 role=tab 的 roving tabindex 与 H5 方向键/Home/End 键盘导航，并忽略卸载后的测量与滚动帧（see-u-ui #221）

> > - <Badge type="tip" text="新增" /> 新增 CheckIn 签到，支持连续签到天数、每日状态与奖励、签到按钮与已签到状态（see-u-ui #220）

> > - <Badge type="warning" text="修复" /> Slider：快速点击在轨道测量完成前抬手时补发结束事件，测量失败时不重置为最小值，兼容 pageX/pageY 触点，禁用时移除 document 鼠标监听，修正小数步长浮点误差，并支持 H5 键盘方向键/Home/End 调整（see-u-ui #219）

> > - <Badge type="tip" text="新增" /> 新增 GiftCard 礼品卡，支持卡号隐藏、余额、面值、状态、使用按钮与三种主题（see-u-ui #217）

> > - <Badge type="warning" text="修复" /> SwipeAction：未达阈值松手或 touchcancel 后回弹归位，已打开时继续拖拽基于当前偏移计算，忽略空触点，禁用时取消待执行 rAF 并屏蔽操作按钮，操作按钮支持 H5 键盘 Enter/Space 激活（see-u-ui #218）

> > - <Badge type="tip" text="新增" /> 新增 StoreCard 门店卡片，支持营业状态、距离、标签、电话与导航按钮（see-u-ui #215）

> > - <Badge type="warning" text="修复" /> Drag：消费拖拽尾随 tap 后重置 `moved` 避免后续点击被永久屏蔽，卸载或禁用时取消待执行 rAF，并补充 H5 键盘 Enter/Space 激活（see-u-ui #216）

> > - <Badge type="warning" text="修复" /> FloatingBubble：消费拖拽尾随 tap 后重置 `moved` 避免后续点击被永久屏蔽，卸载或禁用时取消待执行 rAF，并补充 H5 键盘 Enter/Space 激活（see-u-ui #214）

> > - <Badge type="tip" text="新增" /> 新增 MemberCard 会员卡，支持积分、成长值进度、操作按钮与三种主题（see-u-ui #213）

> > - <Badge type="warning" text="修复" /> FloatingPanel：卸载前与 `snapTo` 时取消待执行的拖拽 rAF，忽略缺少触点的空 touch 事件，并为手柄补全键盘上下/首尾锚点切换（see-u-ui #212）

> > - <Badge type="tip" text="新增" /> 新增 AddressCard 收货地址卡片，支持默认与自定义标签、箭头、编辑按钮与空状态（see-u-ui #209）

> > - <Badge type="warning" text="修复" /> PullRefresh：卸载前清理并守卫 `finish` 与 rAF 回调，拖拽中途外部切入 `refreshing=true` 时取消待执行的拖拽状态，并将 `touching` 改为响应式以正确切换轨道过渡动画（see-u-ui #211）

> > - <Badge type="warning" text="修复" /> Search：为 `doFocus` 的 `nextTick` 定时器增加卸载与序号守卫，禁用/只读态屏蔽输入、取消、搜索与聚焦，补充 H5 `target.value` 回退及无障碍角色（see-u-ui #210）

> > - <Badge type="warning" text="修复" /> Tour：为异步测量与滚动回调增加序号及卸载守卫，关闭/卸载或滚动完成时清理兜底定时器，并支持向上滚动至视口上方目标（see-u-ui #208）

> > - <Badge type="tip" text="新增" /> 新增 PickupCode 取货码卡片，支持分组展示、复制、状态与自提点信息（see-u-ui #207）

> > - <Badge type="tip" text="新增" /> 新增 PayMethod 支付方式选择，支持图标、说明、标签与禁用选项（see-u-ui #206）

> > - <Badge type="warning" text="修复" /> Agreement：复选框支持键盘聚焦，H5 下可用空格或回车切换勾选，禁用时移出 Tab 顺序；卸载后调用 shake 不再创建定时器（see-u-ui #205）

> > - <Badge type="warning" text="修复" /> AutoComplete：失焦后 150ms 内通过 expose open 重新打开时取消待执行的关闭，避免面板被回弹关闭；卸载后忽略异步联想结果（see-u-ui #204）

> > - <Badge type="tip" text="新增" /> 新增 Delivery 配送方式选择，支持说明、运费与禁用选项（see-u-ui #203）

> > - <Badge type="warning" text="修复" /> NoNetwork：卸载后忽略异步返回的网络检测结果与状态回调，避免卸载后仍启动重试定时器（see-u-ui #202）

> > - <Badge type="tip" text="新增" /> 新增 CartBar 购物车底部栏，支持全选、合计、结算与编辑模式删除（see-u-ui #201）

> > - <Badge type="warning" text="修复" /> Marquee：卸载后忽略测量与播放，并清除延迟定时器（see-u-ui #200）

> > - <Badge type="warning" text="修复" /> Picker：取消对立的打开/关闭定时器，避免快速关闭后重开时弹层回弹显示（see-u-ui #199）

> > - <Badge type="tip" text="新增" /> 新增 Refund 退款进度卡片，支持退款金额、原因、可复制单号与进度节点（see-u-ui #198）

> > - <Badge type="warning" text="修复" /> Select：关闭或卸载时取消打开动画定时器，避免关闭后下拉回弹显示（see-u-ui #197）


> > - <Badge type="tip" text="新增" /> 新增 Review 商品评价卡片，支持匿名、星级、图片、商家回复与点赞（see-u-ui #196）

> > - <Badge type="tip" text="新增" /> 新增 OrderCard 订单列表卡片，支持订单状态、商品行、合计与按状态的默认操作（see-u-ui #194）
> > - <Badge type="warning" text="修复" /> NoticeBar：重启纵向轮播前先清理 interval，卸载时清理 start/vertical 定时器，并补齐小程序测试（see-u-ui #195）

> > - <Badge type="warning" text="修复" /> IndexList：卸载时清除导航节流与气泡提示定时器（see-u-ui #193）


> > - <Badge type="tip" text="新增" /> 新增 LicensePlate 车牌号分格输入，支持新能源 8 位与当前格高亮（see-u-ui #190）

> > - <Badge type="warning" text="修复" /> ImgCropper：关闭/卸载时取消入场定时器与 move raf，异步 open 在 show 关闭后中止，并补齐小程序测试（see-u-ui #192）

> > - <Badge type="warning" text="修复" /> VirtualList：卸载时清理触顶/触底防抖定时器，并补齐小程序测试（see-u-ui #189）

> > - <Badge type="tip" text="新增" /> 新增 Agreement 协议勾选行，支持协议链接点击与未勾选抖动提示（see-u-ui #188）

> > - <Badge type="warning" text="修复" /> CountTo：同步运行中的 duration、endVal、startVal 变更，并忽略卸载后的动画帧与结束回调（see-u-ui #187）


> > - <Badge type="tip" text="新增" /> 新增 Logistics 订单物流状态卡片，支持状态、最新轨迹、承运商与复制运单号（see-u-ui #186）

> > - <Badge type="warning" text="修复" /> RollingText：卸载或重新开始时清除开始与结束定时器，并保护结束回调（see-u-ui #185）

> > - <Badge type="tip" text="新增" /> 新增 Invoice 订单发票信息卡片，支持个人/企业抬头、税号、默认标记与缺税号提示（see-u-ui #184）

> > - <Badge type="warning" text="修复" /> Transition：卸载前清除动画定时器，并忽略卸载后的动画结束回调（see-u-ui #183）

> > - <Badge type="tip" text="新增" /> 新增 PayButton 底部支付栏，支持金额展示、加载/禁用与安全区固定（see-u-ui #182)

> > - <Badge type="warning" text="修复" /> ImagePreview：关闭/卸载时取消入场与单击定时器，清理 move raf，避免 active 回弹（see-u-ui #181）

> > - <Badge type="tip" text="新增" /> 新增 BankCard 银行卡展示卡片，支持掩码卡号、卡类型与选中态（see-u-ui #180)

> > - <Badge type="warning" text="修复" /> Overlay：卸载时清理关闭定时器，关闭动画中再次打开取消待隐藏，并补齐小程序测试（see-u-ui #179）

> > - <Badge type="tip" text="新增" /> 新增 AmountInput 金额输入，默认联动 decimal 数字键盘，支持货币符号、小数位与最大/最小值（see-u-ui #177）

> > - <Badge type="warning" text="修复" /> Keyboard：允许 open/close 打断动画定时器、拆分长按删除 delay/interval 句柄，并补齐 dialog 无障碍与小程序测试（see-u-ui #178）

> > - <Badge type="warning" text="修复" /> Curtain：关闭/卸载时取消入场定时器，避免 panel show 回弹，并补齐小程序测试（see-u-ui #176）

> > - <Badge type="tip" text="新增" /> 新增 PasswordStrength 密码强度指示器，支持弱/中/强/很强等级（see-u-ui #175）

> > - <Badge type="warning" text="修复" /> Notify / Toast：关闭或卸载时取消入场 raf 与 setTimeout 回退，show=true 时在挂载后打开，并补齐无障碍与测试（see-u-ui #174）

> > - <Badge type="tip" text="新增" /> 新增 CheckButton 可选按钮组，支持单选/多选、max、block/round（see-u-ui #173）

> > - <Badge type="warning" text="修复" /> Button：小程序空 touches 安全读取水波纹坐标、禁用/loading 跳过水波纹查询，并补齐小程序测试（see-u-ui #172）

> > - <Badge type="tip" text="新增" /> 新增 SendCode 发送验证码按钮，支持倒计时、beforeSend 校验与手动 start/reset（see-u-ui #171）

> > - <Badge type="warning" text="修复" /> NumberBox：长按到达边界后停止重复定时器、钳制 NaN，并补齐无障碍与小程序测试（see-u-ui #170）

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

> > - <Badge type="tip" text="优化" /> 性能：Tabs 可滚动标签栏 scroll 按帧合并指示器校正（see-u-ui perf P21）

> > - <Badge type="tip" text="优化" /> 性能：ImgCropper 缩放/拖动 touchmove 按帧合并更新（see-u-ui perf P20）

> > - <Badge type="tip" text="优化" /> 性能：ImagePreview 缩放/拖动 touchmove 按帧合并更新（see-u-ui perf P19）

> > - <Badge type="tip" text="优化" /> 性能：ColorPicker 拖拽 touchmove 按帧合并更新（see-u-ui perf P18）

> > - <Badge type="tip" text="优化" /> 性能：Slider 拖拽 touchmove 按帧合并更新（see-u-ui perf P17）

> > - <Badge type="tip" text="优化" /> 性能：FloatingPanel 拖拽 touchmove 按帧合并高度更新（see-u-ui perf P16）

> > - <Badge type="tip" text="优化" /> 性能：FloatingBubble 拖拽 touchmove 按帧合并更新（see-u-ui perf P15）

> > - <Badge type="tip" text="优化" /> 性能：Tree `isVirtual` 可选虚拟窗口；大树全展开挂载约 12.9x 更快（see-u-ui perf P14）

> > - <Badge type="tip" text="优化" /> 性能：IndexList `isVirtual` 可选虚拟窗口；26×50 挂载约 9.5x 更快（see-u-ui perf P13）

> > - <Badge type="warning" text="修复" /> Select：去掉虚拟选项样式里的 boxSizing，恢复 typecheck（see-u-ui P12b）

> > - <Badge type="tip" text="优化" /> 性能：Select 扁平选项 >50 虚拟窗口；打开 200 项约 9.5x 更快（see-u-ui perf P12）

> > - <Badge type="tip" text="优化" /> 性能：Picker 大列选项按窗口渲染（>30 项）；打开 3×100 约 6.8x 更快（see-u-ui perf P11）

> > - <Badge type="tip" text="优化" /> 性能：zh-CN/en 聚合器不再引入空 locale 模块；相对 P1 约 6.7x/6.9x gzip 更小（see-u-ui perf P10）

> > - <Badge type="tip" text="优化" /> 性能：生产 locale 再去掉仅 pages 演示用文案（locale-demo）；相对 P1 约 5.3x/5.9x gzip 更小（see-u-ui perf P9）

> > - <Badge type="tip" text="优化" /> 性能：生产 locale 去掉 *.demo.* 文案（demo 走 locale-demo）；locale 体积约 3.2x/3.0x gzip 更小（see-u-ui perf P8）

> > - <Badge type="tip" text="优化" /> 性能：去掉 Calendar/Table 不必要的 deep watch（see-u-ui perf P7）

> > - <Badge type="tip" text="优化" /> 性能：Fab 拖拽 touchmove 按帧合并更新（see-u-ui perf P6）

> > - <Badge type="tip" text="优化" /> 性能：Drag / SwipeAction touchmove 按帧合并更新（see-u-ui perf P5）

> > - <Badge type="tip" text="优化" /> 性能：PullRefresh touchmove 按帧合并更新（see-u-ui perf P4）

> > - <Badge type="tip" text="优化" /> Table：大数据且设置 height/maxHeight 时自动开启行虚拟滚动（see-u-ui perf P2）

> > - <Badge type="warning" text="修复" /> Table：恢复「有高度才自动虚拟」；无 height 时保持全量自然高度（兼容修正 P3）（see-u-ui fix）

> > - <Badge type="tip" text="新增" /> 新增 Indicator 指示器：dots/line/number（see-u-ui round 129）

> > - <Badge type="tip" text="优化" /> 补充 Footer / TimeSelect 小程序用例（see-u-ui round 128）

> > - <Badge type="tip" text="新增" /> 新增 TimeSelect 时间段选择：step/minTime/maxTime/popup（see-u-ui round 127）

> > - <Badge type="tip" text="新增" /> 新增 Footer 页脚：links/copyright/extra/fixed（see-u-ui round 126）

> > - <Badge type="tip" text="优化" /> Pagination 每页条数可点选；CountDown 演示补 format/毫秒；MP：Drawer/Descriptions/Affix/CheckList（see-u-ui round 125）

> > - <Badge type="tip" text="新增" /> 新增 Drawer 抽屉：left/right、title/footer、size、beforeClose（see-u-ui round 124）

> > - <Badge type="tip" text="优化" /> Waterfall：shortest 分列 / 全局 click index / resetLoading（see-u-ui round 123）

> > - <Badge type="tip" text="优化" /> 文档：补齐 Popover/Tooltip/Alert/NoticeBar/Toast/Notify/Popup/Collapse/Copy 英文文档；CityLocate 演示模式工具栏（see-u-ui round 122）

> > - <Badge type="tip" text="优化" /> MP 套件：Popconfirm / Barcode（see-u-ui round 121）
> > - <Badge type="tip" text="新增" /> 新增 Barcode 条形码：Code128B / SVG / 可读文字（see-u-ui round 120）
> > - <Badge type="tip" text="新增" /> 新增 Popconfirm 气泡确认框：轻量二次确认 / beforeClose / confirmType（see-u-ui round 119）
> > - <Badge type="tip" text="新增" /> 新增 Descriptions 描述列表：多列 / 边框 / 水平垂直排版（see-u-ui round 118）
> > - <Badge type="tip" text="优化" /> 单元测试：Image / Config 专用套件（see-u-ui round 117）
> > - <Badge type="tip" text="新增" /> 新增 Affix 固钉：offsetTop / offsetBottom / 容器边界 / scroll-view 联动（see-u-ui round 116）
> > - <Badge type="tip" text="优化" /> Cell 演示页改用 CellGroup 分组（see-u-ui round 115）
> > - <Badge type="tip" text="新增" /> 新增 CheckList 可勾选列表：单选/多选/max/inset（see-u-ui round 114）
> > - <Badge type="tip" text="优化" /> MP 套件：Tabs / Navbar / CellGroup（see-u-ui round 113）
> > - <Badge type="tip" text="新增" /> 新增 CellGroup 单元格分组：标题 / inset 圆角卡片 / 外边框（see-u-ui round 112）
> > - <Badge type="tip" text="优化" /> MP 套件：Anchor / Empty（see-u-ui round 111）
> > - <Badge type="warning" text="修复" /> Empty 的 image 属性此前未渲染；补全 15 个仅 easycom 可用的组件入口导出（see-u-ui round 110）
> > - <Badge type="tip" text="优化" /> Empty / Link / Box 演示页补强（see-u-ui round 110）
> > - <Badge type="tip" text="优化" /> 按需引入 Tree-Shaking：拆分 install、导出 SeeYouUIResolver、npm sideEffects（see-u-ui round 109）
> > - <Badge type="tip" text="新增" /> 新增 Anchor 锚点导航：点击定位/滚动高亮（see-u-ui round 108）
> > - <Badge type="tip" text="优化" /> MP 套件：Statistic / Breadcrumb（see-u-ui round 107）
> > - <Badge type="tip" text="新增" /> 新增 Breadcrumb 面包屑：to/href/分隔符/中间折叠（see-u-ui round 106）
> > - <Badge type="tip" text="新增" /> 新增 Statistic 统计数值：标题/前缀后缀/精度/动画/趋势（see-u-ui round 105）
> > - <Badge type="tip" text="优化" /> MP 套件：Lazyload / Filter / Drag / FixedNav（see-u-ui round 104）
> > - <Badge type="tip" text="新增" /> 新增 Filter 筛选面板：多分组单选/多选、重置与确认（see-u-ui round 103）
> > - <Badge type="tip" text="新增" /> 新增 Lazyload 懒加载：进入视口再渲染插槽，支持 offset / 占位高度 / unload（see-u-ui round 102）
> > - <Badge type="tip" text="优化" /> 单元测试：Link / Text；清理 Avatar stub 与 LoadMore/Album lint（see-u-ui round 101）
> > - <Badge type="tip" text="优化" /> 单元测试：Input / Tag / Badge 套件（see-u-ui round 100）
> > - <Badge type="tip" text="新增" /> 新增 Drag 拖拽容器：轴向限制、边界与松手吸边（see-u-ui round 99）
> > - <Badge type="tip" text="新增" /> 新增 FixedNav 悬浮导航：贴边展开收起、遮罩与插槽（see-u-ui round 98）
> > - <Badge type="tip" text="新增" /> 新增 Price 价格（see-u-ui round 97）
> > - <Badge type="tip" text="优化" /> 测试：Picker / Upload / Form / DatetimePicker 单元套件（see-u-ui round 96）
> > - <Badge type="tip" text="修复" /> ImgCropper：小程序导出画布可视区域 / 缓冲尺寸 / 本地路径与旋转边界（see-u-ui round 95）
> > - <Badge type="tip" text="修复" /> Sticky：同步测量路径修复 MP onPageScroll 用例（see-u-ui round 94）
> > - <Badge type="tip" text="优化" /> Sticky：scroll-view 联动（scrollTop / check）与 container 边界（see-u-ui round 93）
> > - <Badge type="tip" text="优化" /> 测试：Checkbox / Radio / Code / Keyboard 单元套件（see-u-ui round 92）
> > - <Badge type="tip" text="新增" /> 新增 Marquee 跑马灯（see-u-ui round 91）
> > - <Badge type="tip" text="新增" /> 新增 ColorPicker 颜色选择器（see-u-ui round 90）
> > - <Badge type="tip" text="新增" /> 新增 SafeArea 安全区（see-u-ui round 89）
> > - <Badge type="tip" text="新增" /> 新增 Qrcode 二维码（see-u-ui round 88）
> > - <Badge type="tip" text="优化" /> 测试：NumberBox / Search / Textarea / Rate 单元套件（see-u-ui round 87）
> > - <Badge type="tip" text="新增" /> 新增 Timeline 时间轴（see-u-ui round 86）
> > - <Badge type="tip" text="新增" /> 新增 Result 结果页（see-u-ui round 85）
> > - <Badge type="tip" text="新增" /> 新增 ImgCropper 图片裁剪（see-u-ui round 84）
> > - <Badge type="tip" text="优化" /> Demo：首页布局列表补齐 Divider（see-u-ui round 83）
> > - <Badge type="tip" text="新增" /> 新增 SortButton 排序按钮（see-u-ui round 82）
> > - <Badge type="tip" text="优化" /> 测试：Select / Switch / Slider 单元套件（see-u-ui round 81）
> > - <Badge type="tip" text="新增" /> 新增 Curtain 幕帘 / 活动弹窗（see-u-ui round 80）
> > - <Badge type="tip" text="优化" /> CountDown：timer a11y（ariaLabel / ariaLive）（see-u-ui round 79）

> > - <Badge type="tip" text="优化" /> 主题：Select / Switch / Slider 阴影令牌化（see-u-ui round 78）

> > - <Badge type="tip" text="新增" /> 新增 Divider 分割线（see-u-ui round 77）

> > - <Badge type="tip" text="优化" /> 主题：Fab / 底栏阴影令牌 --see-fab-shadow / --see-bottom-bar-shadow；Coupon·ScratchCard 用 card-shadow（see-u-ui round 76）

> > - <Badge type="tip" text="优化" /> IndexList：a11y（region/navigation/aria-current）与 stickyOffsetTop；导航相对组件定位（see-u-ui round 75）

> > - <Badge type="tip" text="新增" /> 新增 Album 相册（see-u-ui round 74）

> > - <Badge type="tip" text="新增" /> 新增 Transition 过渡动画（see-u-ui round 73）

> > - <Badge type="tip" text="优化" /> 主题：暗色阴影加深；FloatingBubble / FloatingPanel / Tour / Highlight 阴影与高亮色改用令牌（see-u-ui round 72）

> > - <Badge type="tip" text="新增" /> 新增 LoadMore 加载更多（see-u-ui round 71）

> > - <Badge type="tip" text="新增" /> 新增 AvatarGroup 头像组（see-u-ui round 67）

> > - <Badge type="tip" text="新增" /> 新增 Avatar 头像（see-u-ui round 66）

> > - <Badge type="tip" text="优化" /> Demo：ProductCard 联动 Sku；Sku 限购/仅购买/隐藏售罄（see-u-ui round 65）

> > - <Badge type="tip" text="优化" /> Tour / FloatingPanel：dialog / slider a11y（see-u-ui round 64）

> > - <Badge type="tip" text="优化" /> Demo：Fab / FloatingPanel / ContactCard·List 联动 / AddressList 联动（see-u-ui round 63）

> > - <Badge type="tip" text="优化" /> 测试：MP 用例覆盖 FloatingPanel / Tour（see-u-ui round 62）

> > - <Badge type="tip" text="优化" /> Tour：滚动入视、缺失策略、highlight 插槽（see-u-ui round 61）

> > - <Badge type="tip" text="新增" /> 新增 Tour 漫游式引导（see-u-ui round 60）

> > - <Badge type="tip" text="新增" /> 新增 FloatingPanel 浮动面板（see-u-ui round 59）

> > - <Badge type="tip" text="新增" /> 新增 TextEllipsis 文本省略（see-u-ui round 58）

> > - <Badge type="tip" text="优化" /> 测试：MP 用例覆盖 PullRefresh / Fab / ScratchCard（see-u-ui round 57）

> > - <Badge type="tip" text="优化" /> 测试：MP 用例覆盖 Signature 导出与 ShareSheet uni.share（see-u-ui round 56）

> > - <Badge type="tip" text="优化" /> CouponList：行级 radio a11y 与 tab aria-controls（see-u-ui round 55）

> > - <Badge type="tip" text="优化" /> CouponCell demo：弹层联动 CouponList 选券（see-u-ui round 54）

> > - <Badge type="tip" text="优化" /> ai:gen：跨平台解析 see-u-ui-doc 根目录，不再依赖 Windows 盘符（see-u-ui round 53）

> > - <Badge type="tip" text="优化" /> Calendar：范围仅选起点时副标题自动提示「请选择结束日期」（see-u-ui round 52)

> > - <Badge type="warning" text="修复" /> Signature：小程序/App toDataURL 走 canvasToTempFilePath，新增 toTempFilePath（see-u-ui round 51）

> > - <Badge type="tip" text="优化" /> ShareSheet：选项 isNativeShare / share，支持 H5 Web Share 与 App uni.share（see-u-ui round 50）

> > - <Badge type="tip" text="优化" /> Calendar：范围起止底部文案 startText/endText，超限 toast（isShowRangePrompt / rangePrompt）（see-u-ui round 49）

> > - <Badge type="tip" text="新增" /> 新增 CouponCell 优惠券单元格（see-u-ui round 48)

> > - <Badge type="tip" text="新增" /> 新增 ContactEdit 联系人编辑（see-u-ui round 47）

> > - <Badge type="tip" text="新增" /> 新增 AddressEdit 地址编辑（see-u-ui round 46）

> > - <Badge type="tip" text="优化" /> Cascader：isClearable / separator / isCloseOnSelectLeaf / onClear（see-u-ui round 45）

> > - <Badge type="tip" text="新增" /> Fab：可拖拽吸边 isDraggable / isMagnet / onDragEnd（see-u-ui round 44）

> > - <Badge type="tip" text="新增" /> 新增 Sku 商品规格：规格树库存联动、数量步进、加购/购买（see-u-ui round 43）

> > - <Badge type="tip" text="新增" /> ImagePreview：双击/捏合缩放、maxZoom/doubleTapZoom、onScale（see-u-ui round 42）

> > - <Badge type="tip" text="优化" /> CircleProgress：新增 fillColor / textColor / textSize / startPosition（see-u-ui round 41）

> > - <Badge type="warning" text="修复" /> ScratchCard：H5 绘制时解析 coverColor/coverTextColor 的 CSS 变量（see-u-ui round 40）

> > - <Badge type="tip" text="新增" /> 新增 ProductCard 商品卡片：缩略图/标题/标签/价格（see-u-ui round 39）

> > - <Badge type="tip" text="新增" /> 新增 TreeSelect 分类选择：左侧导航 + 右侧选项，支持单选/多选（see-u-ui round 38）

> > - <Badge type="tip" text="新增" /> 新增 ImagePreview 图片预览：全屏滑动预览、页码与关闭按钮（see-u-ui round 37）

> > - <Badge type="tip" text="新增" /> 新增 PasswordInput 密码输入框：基于 SeeCode 薄封装（see-u-ui round 36）

> > - <Badge type="tip" text="新增" /> 新增 CouponList 优惠券列表：可用/不可用 Tab、选中、空状态（see-u-ui round 35）

> > - <Badge type="tip" text="新增" /> 新增 ContactList 联系人列表：选中、默认标签、编辑与新建（see-u-ui round 34）

> > - <Badge type="tip" text="新增" /> 新增 ContactCard 联系人卡片：添加态 / 编辑态、可点击编辑（see-u-ui round 33）

> > - <Badge type="tip" text="优化" /> 更多彩色表面文字色改为 --see-dark-text（Coupon/Table/Steps/Tabbar/Tabs/Toast/Tag/Calendar 等）（see-u-ui round 32）

> > - <Badge type="tip" text="新增" /> 新增 Barrage 弹幕：多通道、颜色/速度、list 与 add()（see-u-ui round 31）

> > - <Badge type="tip" text="新增" /> 新增 RollingText 翻滚文本：数字/字符翻滚动画，支持方向、停止顺序与手动 start()（see-u-ui round 30）

> > - <Badge type="tip" text="新增" /> 新增 Area 省市区选择：areaList / 树形 options、2/3 列、确认返回码路径与文案（see-u-ui round 29）

> > - <Badge type="tip" text="新增" /> 新增 AddressList 地址列表：选中、默认标签、不可配送分组、编辑与新增（see-u-ui round 28）

> > - <Badge type="tip" text="新增" /> 新增 GoodsAction 商品导航：图标按钮（徽标/红点）+ 主操作按钮，安全区与固定底部（see-u-ui round 27）

> > - <Badge type="tip" text="新增" /> 新增 SubmitBar 提交订单栏：合计金额、提示文案、提交按钮、安全区与固定底部（see-u-ui round 26）

> > - <Badge type="tip" text="优化" /> AI registry / web-types：props 独立 default 字段；@default 支持引号内空格（see-u-ui round 25）

> > - <Badge type="tip" text="优化" /> 主题语义别名补齐（text-color / fill-color / skeleton 等），暗色模式可随变量切换；Image/Badge/Fab 等硬编码色改 token（see-u-ui round 25）

> > - <Badge type="tip" text="优化" /> pages/tests vue-tsc 清零；SwipeAction 新增 primary 样式；CI 增加 typecheck:all（see-u-ui round 24）

> > - <Badge type="tip" text="新增" /> 新增 PullRefresh 下拉刷新：自定义文案/插槽、阻尼与触发距离、成功态，支持 v-model:refreshing / finish()（see-u-ui round 23）

> > - <Badge type="tip" text="新增" /> 新增 Signature 签名板：笔触颜色/宽度、清空与导出（see-u-ui round 22）

> > - <Badge type="tip" text="新增" /> 新增 ShareSheet 分享面板：宫格渠道、一维/多行选项、取消按钮（see-u-ui round 21）

> > - <Badge type="tip" text="新增" /> 新增 Sidebar 侧边导航：徽标/红点、禁用项、选中指示条与自定义宽度/颜色（see-u-ui round 20）

> > - <Badge type="tip" text="新增" /> 新增 Fab 悬浮按钮：贴边位置、主题色、尺寸/形状、图标文字与自定义插槽（see-u-ui round 19）

> > - <Badge type="tip" text="新增" /> 无障碍增强：Tabbar / Rate / Steps / SwipeAction 补齐 role 与常用 aria（see-u-ui round 18）

> > - <Badge type="tip" text="新增" /> 新增 CircleProgress 环形进度条：状态色、自定义直径/环宽、中心文案插槽（see-u-ui round 17）

> > - <Badge type="tip" text="新增" /> 新增 Space 间距组件：水平/垂直方向、small/middle/large 与自定义尺寸、对齐、换行、子项拉伸（see-u-ui round 16）

> > - <Badge type="tip" text="新增" /> 无障碍增强：Tabs / TabPane / Modal 按钮 / Checkbox(Group) / Radio(Group) / Slider / Navbar / Form / FormItem 补齐 role 与常用 aria（see-u-ui#18）

> > - <Badge type="tip" text="新增" /> 无障碍基础：Switch / Button / LoadingPage / NoNetwork / Empty / Overlay / Popup 补齐 role 与常用 aria（see-u-ui#17）

> > - <Badge type="tip" text="优化" /> test:mp 用例扩展：覆盖 NoNetwork（uni 网络 API / tap）、LoadingPage isShowMessage、SkeletonGlobal rows（see-u-ui#16）

> > - <Badge type="warning" text="修复" /> AI registry / llms-full / web-types：多行 JSDoc 的 `@default` 不再覆盖属性说明（see-u-ui#15）

> > - <Badge type="tip" text="优化" /> ESLint 警告清零（Icon `size` 默认空串表示继承、演示页/测试未使用变量清理）

> > - <Badge type="warning" text="修复" /> 安装/配置文档中 easycom 路径误写为 `index.vue`，更正为实际入口 `see-$1.vue`（与演示项目 pages.json 一致）
> > - <Badge type="tip" text="优化" /> 库 README 补充快速开始：安装、注册、主题、easycom 与最小示例（see-u-ui#13）

> > - <Badge type="warning" text="修复" /> SkeletonGlobal 的 `rows` 属性此前未生效；现在按 `rows` 生成默认卡片骨架（自定义默认插槽时不受影响）

> > - <Badge type="warning" text="修复" /> NoNetwork 重试按钮补齐 `@tap`（保留 `@click`），同一手势不会重复触发 `onRetry`
> > - <Badge type="tip" text="新增" /> LoadingPage 新增 `isShowMessage`（默认 `true`），可隐藏加载提示文字

> > - <Badge type="warning" text="修复" /> 跨端：统一 SelectorQuery 作用域，新增 createScopedSelectorQuery，Button / Tabs / IndexList / Sticky / Tooltip / Popover / Slider / ScratchCard 一律 .in(proxy)，避免小程序查不到节点、同页多实例串位

> > - <Badge type="tip" text="新增" /> 工程化：新增 `pnpm typecheck`（vue-tsc，仅检查 `uni_modules/see-u-ui`），并接入 GitHub Actions CI
> > - <Badge type="warning" text="修复" /> 类型：Select `DisplayOption.isGroup`、Tree `searchPlaceholder`、Upload ChooseVideo/tempFiles、useSkeletonGlobal 返回类型、Cascader/Picker 动态 children、Table 树形行类型等 vue-tsc 报错
> > - <Badge type="info" text="修改" /> 类型：全部 `See*Emits` 改为 Vue 3.3 元组写法（仅影响使用 emit 类型的 TypeScript 消费者，运行时行为不变）

> > - <Badge type="warning" text="修复" /> 跨端崩溃：Sticky 在小程序 / App 端调用不存在的 `uni.onPageScroll` / `uni.offPageScroll`，改用 `@dcloudio/uni-app` 的 `onPageScroll` 页面生命周期；SelectorQuery 增加 `.in(组件实例)`，修复小程序端查不到节点、同页多个 Sticky 互相串位
> > - <Badge type="warning" text="修复" /> 跨端崩溃：Sticky、Toast、Notify、useScrollSpy 在小程序 / App 逻辑层直接调用 `requestAnimationFrame`，新增跨端安全的 `raf` / `cancelRaf` 工具（无 rAF 时回退到 16ms setTimeout）
> > - <Badge type="warning" text="修复" /> Table 文本列排序改用中文拼音排序规则并开启数字感知（"第2项" < "第10项"）
> > - <Badge type="warning" text="修复" /> ScrollList 根节点缺少 `see-scroll-list` 类导致根样式不生效；实现文档已声明但未生效的 `isAnimated`（滚动动画）与 `loadMoreThreshold`（触底阈值）属性
> > - <Badge type="warning" text="修复" /> 文档默认值与实现不一致：LoadingIcon `size` 默认值为 `100rpx`，Overlay `background` 默认值为 `var(--see-overlay-bg)`
> > - <Badge type="warning" text="修复" /> 跨端崩溃：useLockScroll / resetLockScroll 在小程序 / App 端直接访问 document，改为仅在 H5 操作 DOM（其他端只维护锁定计数）；ScratchCard 的 pageX 兜底分支使用 `window?.` 访问未声明的 window 同样会抛错，改用 typeof 判断
> > - <Badge type="warning" text="修复" /> SkeletonGlobal 的 `bgColor` / `highlightColor` 属性此前完全未生效；现在传入即覆盖，未传入沿用主题变量（适配暗色模式），默认值文档同步更正
> > - <Badge type="tip" text="优化" /> 工程化：新增 GitHub Actions CI（lint / format / 单测），修复 `pnpm install --frozen-lockfile` 失败、ESLint 报错，单测由 44 个失败修复为全部通过

## 1.3.3 **_[`2026-07-18`](https://www.npmjs.com/package/see-u-ui/v/1.3.3)_**

> [`commit: 362cb04`](https://github.com/seeyouui/see-u-ui-doc/commit/362cb042c689dae0cabda2a0135670ed1cd6b317)
>
> > - <Badge type="warning" text="修复" /> 修复中英文侧边栏中 Badge 组件的错误跳转链接
> > - <Badge type="tip" text="新增" /> 补全 Icon 组件的中英文官方文档，替换原有 TODO 占位内容
> > - <Badge type="tip" text="新增" /> 新增 Badge 组件的完整中英文使用文档
> > - <Badge type="tip" text="新增" /> 新增组件库说明文档 llms.txt

## 1.3.2 **_[`2026-07-13`](https://www.npmjs.com/package/see-u-ui/v/1.3.2)_**

> > - <Badge type="warning" text="修复" /> **安全 · 三处 XSS 攻击面**
> >   - <Badge type="warning" text="修复" /> Parse H5 端 `v-html` 接入标签/属性白名单与 `isSafeUrl` 协议校验，`allowedTags` / `allowedAttrs` 在 H5 端正式生效，拦截 `javascript:` / `data:text/html` 等危险协议
> >   - <Badge type="warning" text="修复" /> useHtmlParser `on*` 事件属性过滤放宽分隔符匹配，堵住 `<img/onerror=...>` 这类以 `/` 分隔的绕过
> >   - <Badge type="warning" text="修复" /> Markdown `highlight` 回调输出经 sanitize 清洗后再嵌入，杜绝高亮回调注入
> > - <Badge type="warning" text="修复" /> **跨端崩溃 · 条件编译缺失**
> >   - <Badge type="warning" text="修复" /> Popup 滚动锁 `document` 访问加运行时守卫、`requestAnimationFrame` 在非 H5 端改用 nextTick 兜底，小程序 / App 端打开弹层不再 ReferenceError
> >   - <Badge type="warning" text="修复" /> IndexList 索引导航 `requestAnimationFrame` 改用 setTimeout 节流，非 H5 端触摸不再崩溃
> >   - <Badge type="warning" text="修复" /> Modal 命令式调用改为响应式驱动，关闭动画可正常播放
> >   - <Badge type="warning" text="修复" /> useGesture 补 H5 运行时守卫与 touches 空值保护
> > - <Badge type="warning" text="修复" /> **v-model / 受控失效**
> >   - <Badge type="warning" text="修复" /> Cascader 新增 modelValue 侦听与首屏回显，中间层点击不再直接改写外部值、取消可正确还原
> >   - <Badge type="warning" text="修复" /> Tree 接通 v-model（modelValue 初始化 + update 回写），搜索时自动展开命中项祖先，折叠子树内的匹配项可见
> >   - <Badge type="warning" text="修复" /> CityLocate 补齐 `update:modelValue` 闭环，支持受控设置与回显
> > - <Badge type="warning" text="修复" /> **表单校验体系**
> >   - <Badge type="warning" text="修复" /> useForm 全表单校验不再把无规则字段误置为 success 绿态
> >   - <Badge type="warning" text="修复" /> FormItem 接通 change / blur 自动校验，「输入即校验」正式生效
> >   - <Badge type="warning" text="修复" /> CheckboxGroup / RadioGroup 修正 `formContext.props` 读取路径，Form 级 disabled / readonly / size 可正确下发
> > - <Badge type="warning" text="修复" /> **其它组件缺陷**
> >   - <Badge type="warning" text="修复" /> Input `number` / `digit` 类型支持连续输入小数（不再吞掉小数点）
> >   - <Badge type="warning" text="修复" /> Navbar `isShowLeft` / `isShowRight` 显隐生效；Tabbar fixed 占位补齐底部安全区、安全区 `0` 值不再被强制成 20px
> >   - <Badge type="warning" text="修复" /> Sticky 引入占位元素修复吸顶后无法复原的「吸顶卡死」与布局跳动；Tabs 可滚动模式指示器扣除横向滚动偏移
> >   - <Badge type="warning" text="修复" /> NoticeBar 默认图标不再被当作明文 "volume" 渲染
> >   - <Badge type="warning" text="修复" /> Toast / Notify 单例状态多实例串味修复，命令式调用不再重复弹出
> >   - <Badge type="warning" text="修复" /> Button `onTap` 事件正式触发、清理 ripple 队列内存泄漏、H5 点击坐标兼容
> >   - <Badge type="warning" text="修复" /> Config 全局事件监听器改为配对注册 / 注销，消除 hide / show 往返叠加泄漏
> >   - <Badge type="warning" text="修复" /> Upload 引入内部状态副本并按文件 id 定位，修复依赖 prop 回流导致的状态 / 进度 / url 丢失
> >   - <Badge type="warning" text="修复" /> Image `src` 变更时重置加载状态并重新挂载，`reload()` 可真正触发重载
> >   - <Badge type="warning" text="修复" /> Waterfall 加载更多不再只触发一次，支持持续下拉加载

## 1.3.1 **_[`2026-06-11`](https://www.npmjs.com/package/see-u-ui/v/1.3.1)_**

> > - <Badge type="tip" text="新增" /> **内容解析组件体系** — 2 个内容解析组件完整实现
> >   - <Badge type="tip" text="新增" /> Parse 富文本解析器（跨平台 HTML 富文本解析与渲染，内置 XSS 安全过滤 / 图片预览 / 链接拦截 / tagStyle 注入；H5 使用 v-html 直接渲染，App / 小程序使用 rich-text + parsed nodes）
> >   - <Badge type="tip" text="新增" /> Markdown 文本解析组件（零依赖 GFM 子集纯字符串解析器：标题 / 强调 / 链接 / 图片 / 代码块 / 列表 / 任务列表 / 引用 / 水平线 / 表格 / 自动链接 / 反斜杠转义，内部委托 SeeParse 渲染并复用其 XSS 过滤、图片预览、链接拦截能力）
> > - <Badge type="tip" text="新增" /> **内容解析基础设施**
> >   - <Badge type="tip" text="新增" /> useHtmlParser Hook — HTML 解析工具（导出 parseHtml / stripHtml / sanitizeHtml / extractImgSrc 四个纯函数，支持 HTML 实体解码 / 标签白名单 / 危险标签及协议剥离 / tagStyle 注入）
> >   - <Badge type="tip" text="新增" /> useMarkdownParser Hook — Markdown 解析工具（导出 markdownToHtml / stripMarkdown / extractMarkdownImages 三个纯函数，支持 GFM 开关 / 高亮回调 / 自定义 options）
> > - <Badge type="info" text="修改" /> **useField** Hook 优化导入结构，提升模块化复用性
> > - <Badge type="tip" text="新增" /> **index.ts** 注册 SeeParse、SeeMarkdown 组件，新增类型导出：`SeeParseProps`、`SeeParseEmits`、`SeeParseNode`、`SeeMarkdownProps`、`SeeMarkdownEmits`、`MarkdownParserOptions` 等

## 1.3.0 **_[`2026-06-11`](https://www.npmjs.com/package/see-u-ui/v/1.3.0)_**

> > - <Badge type="tip" text="新增" /> **导航组件体系** — 13 个导航组件完整实现
> >   - <Badge type="tip" text="新增" /> Navbar 自定义导航栏（支持固定定位 / 搜索栏嵌入 / 毛玻璃效果 / 安全区适配）
> >   - <Badge type="tip" text="新增" /> NavbarMini 迷你导航栏（轻量子页面导航，默认高度 64rpx）
> >   - <Badge type="tip" text="新增" /> Tabbar 底部导航栏（支持 v-model / 中央凸起按钮 / Badge 徽标 / 路由模式）
> >   - <Badge type="tip" text="新增" /> BackTop 返回顶部（支持滚动监听 / 自定义容器 / 平滑回顶动画）
> >   - <Badge type="tip" text="新增" /> Tabs 标签页（支持三种样式 / 滑动切换 / 懒加载 / KeepAlive 缓存 / 动态增删）
> >   - <Badge type="tip" text="新增" /> Subsection 分段器（支持 default / button / pill 三种样式，轻量切换控件）
> >   - <Badge type="tip" text="新增" /> Dropdown 下拉菜单（支持单选 / 多选 / 级联 / 日期筛选 / 自定义面板）
> >   - <Badge type="tip" text="新增" /> Pagination 分页器（支持 button / simple / number 三种模式）
> >   - <Badge type="tip" text="新增" /> Steps 步骤条（支持水平 / 垂直方向 / 四种状态 / 圆点模式）
> >   - <Badge type="tip" text="新增" /> IndexList 索引列表（支持 A-Z 索引 / 拼音搜索 / 右侧索引导航条）
> >   - <Badge type="tip" text="新增" /> Tree 树形组件（支持级联选择 / 半选状态 / 搜索过滤 / 10000 节点虚拟滚动）
> >   - <Badge type="tip" text="新增" /> CityLocate 城市定位选择器（支持 GPS 定位 / 拼音搜索 / 150+ 城市数据 / 历史缓存）
> >   - <Badge type="tip" text="新增" /> Empty 空状态组件（支持 5 种内置类型 / 自定义图片和操作按钮）
> > - <Badge type="tip" text="新增" /> **导航基础设施**
> >   - <Badge type="tip" text="新增" /> useRoute Hook — 跨平台路由统一封装（navigateTo / redirectTo / switchTab / reLaunch / navigateBack）
> >   - <Badge type="tip" text="新增" /> useSafeArea Hook — 安全区适配（top / bottom / left / right 安全边距 + statusBarHeight）
> >   - <Badge type="tip" text="新增" /> useScrollSpy Hook — 滚动位置监听（RFA 节流 / 方向判断 / 指定容器）
> >   - <Badge type="tip" text="新增" /> useTree Hook — 树形数据管理（扁平化 / 级联算法 / 搜索过滤）
> > - <Badge type="tip" text="新增" /> **theme.scss** 新增 55+ 导航组件 CSS 变量，含 Light / Dark 双模式
> > - <Badge type="tip" text="新增" /> 所有导航组件支持 Light / Dark 主题切换
> > - <Badge type="tip" text="新增" /> 所有导航组件支持 H5 / 小程序 / App 多端兼容
> > - <Badge type="tip" text="新增" /> **index.ts** 注册 16 个导航组件 + 4 个导航 Hooks，完整类型导出

## 1.2.0 **_[`2026-06-10`](https://www.npmjs.com/package/see-u-ui/v/1.2.0)_**

> > - <Badge type="tip" text="新增" /> **数据组件体系** — 6 个数据组件完整实现
> >   - <Badge type="tip" text="新增" /> CountDown 倒计时（支持精确挂钟校准 / 毫秒精度 / 自定义格式 / 服务端时间同步）
> >   - <Badge type="tip" text="新增" /> CountTo 数字滚动（支持缓动函数 / 千分位分隔 / 前缀后缀 / 动态更新目标值）
> >   - <Badge type="tip" text="新增" /> LineProgress 线形进度条（支持状态颜色 / 渐变色 / 条纹动画 / 文字内置 / 自定义格式化）
> >   - <Badge type="tip" text="新增" /> List 列表（支持加载状态 / 空状态 / 错误状态 / 完成状态 / 分组 / 水平滚动 / 上拉加载更多）
> >   - <Badge type="tip" text="新增" /> Table 表格（支持列配置 / 排序 / 行选择 / 展开行 / 树形数据 / 分页 / 吸顶表头 / 固定列 / 虚拟滚动）
> >   - <Badge type="tip" text="新增" /> VirtualList 虚拟列表（支持固定高度 / 动态高度 / 水平滚动 / 缓冲区 / 滚动到指定位置）
> > - <Badge type="tip" text="新增" /> **数据组件基础设施**
> >   - <Badge type="tip" text="新增" /> useCountdown Hook — 倒计时管理（精确挂钟校准 / 暂停恢复 / 重置）
> >   - <Badge type="tip" text="新增" /> useCountTo Hook — 数字滚动管理（缓动动画 / 暂停恢复 / 动态更新）
> >   - <Badge type="tip" text="新增" /> useVirtualWindow Hook — 虚拟滚动窗口管理（可视区域计算 / 动态高度支持）
> > - <Badge type="tip" text="新增" /> 所有数据组件支持 Light / Dark 主题切换
> > - <Badge type="tip" text="新增" /> 所有数据组件支持 H5 / 小程序 / App 多端兼容
> > - <Badge type="tip" text="新增" /> **index.ts** 新增类型导出：`CountdownTimeData`、`SeeTableColumn`、`SeeTablePagination` 等

## 1.1.0 **_[`2026-06-05`](https://www.npmjs.com/package/see-u-ui/v/1.1.0)_**

> > - <Badge type="tip" text="新增" /> **表单组件体系** — 17 个表单组件完整实现
> >   - <Badge type="tip" text="新增" /> Form 表单（支持 validate / reset / clearValidate / scrollToField）
> >   - <Badge type="tip" text="新增" /> FormItem 表单项（支持 label / 校验状态 / 错误信息展示）
> >   - <Badge type="tip" text="新增" /> Input 输入框（支持 clearable / password / formatter / prefix / suffix / count）
> >   - <Badge type="tip" text="新增" /> Textarea 文本域（支持 autoHeight / wordLimit / clearable）
> >   - <Badge type="tip" text="新增" /> Checkbox 复选框（支持 Group / 全选半选 / min / max 限制）
> >   - <Badge type="tip" text="新增" /> Radio 单选框（支持 Group / 行内排列 / 边框模式）
> >   - <Badge type="tip" text="新增" /> Switch 开关选择器（支持自定义值 / 颜色 / 文字描述）
> >   - <Badge type="tip" text="新增" /> Rate 评分（支持半星 / 自定义图标 / 清除评分）
> >   - <Badge type="tip" text="新增" /> Slider 滑动选择器（支持范围选择 / 垂直模式 / 步长刻度）
> >   - <Badge type="tip" text="新增" /> NumberBox 步进器（支持步长 / 小数位数 / 长按连续增减）
> >   - <Badge type="tip" text="新增" /> Search 搜索（支持圆角方形 / 操作按钮 / 自定义插槽）
> >   - <Badge type="tip" text="新增" /> Select 选择器（支持单选多选 / 搜索过滤 / 远程搜索 / 分组）
> >   - <Badge type="tip" text="新增" /> Picker 选择器（支持单列 / 多列 / 联动模式）
> >   - <Badge type="tip" text="新增" /> Cascader 级联选择器（支持无限级 / 懒加载）
> >   - <Badge type="tip" text="新增" /> DatetimePicker 日期选择器（支持 date / time / datetime / year-month / month-day）
> >   - <Badge type="tip" text="新增" /> Upload 上传（支持图片 / 视频 / 文件 / 多选 / 压缩 / 自定义上传）
> >   - <Badge type="tip" text="新增" /> Code 验证码输入框（支持自动聚焦 / 粘贴 / 遮罩 / 光标动画）
> >   - <Badge type="tip" text="新增" /> Keyboard 键盘（支持数字 / 身份证 / 完整键盘 / 安全键盘）
> > - <Badge type="tip" text="新增" /> **表单基础设施**
> >   - <Badge type="tip" text="新增" /> useForm Hook — 表单管理（校验 / 重置 / 清除 / 数据读写）
> >   - <Badge type="tip" text="新增" /> useField Hook — 字段管理（校验状态 / 生命周期 / Form 联动）
> >   - <Badge type="tip" text="新增" /> 表单验证引擎（支持同步 / 异步校验、内置规则、自定义校验器）
> > - <Badge type="tip" text="新增" /> 所有表单组件支持 Light / Dark 主题切换
> > - <Badge type="tip" text="新增" /> 所有表单组件支持 H5 / 小程序 / App 多端兼容
> > - <Badge type="info" text="修改" /> **Button** `size` 属性默认值从 `'normal'` 改为 `'default'`
> > - <Badge type="info" text="修改" /> **Tag** `disabled` 属性重命名为 `isDisabled`，保持命名一致性
> > - <Badge type="tip" text="新增" /> **Radio** 支持独立使用 `v-model`，无需 RadioGroup 包裹
> > - <Badge type="tip" text="新增" /> **Textarea** 集成 `useField`，支持表单校验联动，暴露 `validateStatus` / `validateMessage`
> > - <Badge type="info" text="修改" /> **Form** 合并多个 watch 为单个，优化响应式性能
> > - <Badge type="info" text="修改" /> **Picker** 选中项改为居中对齐，优化滚轮交互体验
> > - <Badge type="info" text="修改" /> **Cascader** 面板增加安全区域适配，`options` 监听改为 `deep: false` 提升性能
> > - <Badge type="info" text="修改" /> **Slider** 垂直模式改用 CSS 变量定位，提升渲染稳定性
> > - <Badge type="info" text="修改" /> **NumberBox** 长按重复改用递归 `setTimeout` 实现加速，修复 H5 端鼠标事件泄漏
> > - <Badge type="info" text="修改" /> **Upload** 新增 `accept` 文件类型校验，修复 Object URL 内存泄漏，H5 端移除 `chooseMedia` 降级
> > - <Badge type="info" text="修改" /> **Keyboard** 数字随机键盘布局改为打开时缓存，避免输入过程中变化
> > - <Badge type="info" text="修改" /> **Link** 新增 URL 协议白名单校验，阻止非安全协议跳转
> > - <Badge type="info" text="修改" /> **Rate** 半星渲染改用 `background-clip: text`，提升跨平台兼容性
> > - <Badge type="info" text="修改" /> **DatetimePicker** 选项高度根据 `size` 动态计算，外层包裹 div 避免结构问题
> > - <Badge type="info" text="修改" /> **Code** 聚焦逻辑优化，小程序端通过 `needFocus` 切换实现重新聚焦
> > - <Badge type="info" text="修改" /> **theme.scss** 新增 `--see-bg-dark-color`、`--see-surface-color` 主题变量
> > - <Badge type="info" text="修改" /> 所有表单组件 `inject` 统一使用 `InjectionKey`，类型更安全
> > - <Badge type="tip" text="新增" /> **index.ts** 新增类型导出：`FormRule`、`FormInstance`、`SelectOption`、`CascaderOption` 等

## 1.0.014 **_[`2025-12-15`](https://www.npmjs.com/package/see-u-ui/v/1.0.14)_**

> [`commit: 6524585`](https://github.com/seeyouui/see-u-ui/commit/6524585c4e974472c4a2dd60d2f7b5fd529f9528)
>
> > - <Badge type="warning" text="修复" /> Text 组件打字机计数方法类型错误的 BUG
>
> [`commit: 3cc3700`](https://github.com/seeyouui/see-u-ui/commit/3cc370020f6ec4e6e7f9a3d241f121568e6a205a)
>
> > - <Badge type="tip" text="新增" /> Text 组件打字机效果
> > - <Badge type="tip" text="新增" /> 打字机效果 Hook
> > - <Badge type="tip" text="新增" /> 新增数字滚动 Hook
>
> [`commit: 4300ee3`](https://github.com/seeyouui/see-u-ui/commit/4300ee31539e926fbda4fbfd747237d908eff3c2)
>
> > - <Badge type="tip" text="新增" /> 新增 Text 组件数字滚动

## 1.0.013 **_[`2025-12-13`](https://www.npmjs.com/package/see-u-ui/v/1.0.13)_**

> [`commit: da12e81`](https://github.com/seeyouui/see-u-ui/commit/da12e81003f0cfa894562289e0583a5f466f22e1)
>
> > - <Badge type="tip" text="新增" /> Icon 图标组件示例
> > - <Badge type="tip" text="新增" /> Icon 图标组件

> [`commit: eaaf85a`](https://github.com/seeyouui/see-u-ui/commit/eaaf85a728521fbea2f6db18e9d7b43dd5d36867)
>
> > - <Badge type="tip" text="新增" /> Link 组件 Props 中的 size 属性
> > - <Badge type="tip" text="新增" /> Text 组件 Props 中的 size 属性

> [`commit: a5ec9bd`](https://github.com/seeyouui/see-u-ui/commit/a5ec9bd1448af0dcae809d997ae1a7004697dca1)
>
> > - <Badge type="info" text="修改" /> 部分组件中的 JsDoc
> > - <Badge type="info" text="修改" /> Dcloud 中 README.md

## 1.0.012

- 测试 GitHub Action 自动拉取最新 npm 包

## 1.0.011

- 测试 GitHub Action 自动拉取最新 npm 包

## 1.0.010 **_[`2025-12-07`](https://www.npmjs.com/package/see-u-ui/v/1.0.10)_**

> [`commit: 7320e8c`](https://github.com/seeyouui/see-u-ui/commit/7320e8cc6537097b976a71cd46db6722b8fee31d)
>
> > - <Badge type="info" text="修改" /> 组件位置以适配 Dcloud 插件市场

## 1.0.009 **_[`2025-12-06`](https://www.npmjs.com/package/see-u-ui/v/1.0.9)_**

> [`commit: 95acfdc`](https://github.com/seeyouui/see-u-ui/commit/95acfdc24af2e03e29fd29afa3ba3f93ce5dc25a)
>
> > - <Badge type="info" text="修改" /> 组件驼峰命名为短横线命名

## 1.0.009-alpha1 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.9-alpha1)_**

> [`commit: a3c8efd`](https://github.com/seeyouui/see-u-ui/commit/a3c8efd5b98aa853ccb2cc969e499900d2e17180)
>
> > - <Badge type="tip" text="新增" /> CurrencyOptions 和 DateFormatOptions 导出

## 1.0.008 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8)_**

> [`commit: d793988`](https://github.com/seeyouui/see-u-ui/commit/d793988af3d8b39fbb913e4b40f8edb1f9fee40b)
>
> > - <Badge type="info" text="修改" /> 组件注释位置

## 1.0.008-alpha7 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha7)_**

> [`commit: 84b01af`](https://github.com/seeyouui/see-u-ui/commit/84b01af7c5bbd5775bf3c9b448846156a9a4dc3f)
>
> > - <Badge type="tip" text="新增" /> 组件 name

## 1.0.008-alpha6 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha6)_**

> [`commit: 1db701d`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/1db701d5f90685a430454663c8a153d9afb4266f)
>
> > - <Badge type="tip" text="新增" /> 打包路径

## 1.0.008-alpha5 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha5)_**

> [`commit: f8fe7a7`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/f8fe7a7734f21d8cd90fbd54ae2a009582ac2f94)
>
> > - <Badge type="tip" text="新增" /> 使用 vite 构建

## 1.0.008-alpha4 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha4)_**

> [`commit: d0efd67`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/d0efd670ff18c1c93d5fa3a8f67c614466d63ffa)
>
> > - <Badge type="info" text="修改" /> 打包配置

## 1.0.008-alpha3 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha3)_**

> [`commit: 34c1a55`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/34c1a55d899b14efa5f67b928cf2e56fa120c5c9)
>
> > - <Badge type="info" text="修改" /> 打包配置

## 1.0.008-alpha2 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha2)_**

> [`commit: 45c35b4`](https://github.com/seeyouui/see-u-ui/commit/45c35b441b465828e74e98553f0b40d613943f36)
>
> > - <Badge type="info" text="修改" /> SeeLink 中 text 类型
> > - <Badge type="warning" text="修复" /> useCurrencyFormat 中 unref 类型报错的 BUG

## 1.0.008-alpha1 **_[`2025-12-04`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha1)_**

> [`commit: 58294e3`](https://github.com/seeyouui/see-u-ui/commit/58294e3ddbf411deb3903e251231c0416ee920cc)
>
> > - <Badge type="tip" text="新增" /> 日期格式化 Hook
> > - <Badge type="tip" text="新增" /> 时间距今 Hook
> > - <Badge type="tip" text="新增" /> 金额格式化 Hook

> [`commit: c24964f`](https://github.com/seeyouui/see-u-ui/commit/c24964fb36d7540a4b2402ae43ecef362d3e5496)
>
> > - <Badge type="tip" text="新增" /> 新增 SeeText 组件
> > - <Badge type="danger" text="删除" /> SeeButton 无用的文档示例

> [`commit: dd7e18f`](https://github.com/seeyouui/see-u-ui/commit/dd7e18f22ae23fa0cefd5d1014285d185154b0a5)
>
> > - <Badge type="tip" text="新增" /> .gitignore 文件

> [`commit: 8101299`](https://github.com/seeyouui/see-u-ui/commit/8101299dd35455fa3e91b112f8d8080def80dacf)
>
> > - <Badge type="tip" text="新增" /> SeeLink 组件预览页面
> > - <Badge type="tip" text="新增" /> SeeLink 组件

> [`commit: 854d920`](https://github.com/seeyouui/see-u-ui/commit/854d9209ad9504574ec9220b7173145641f0d624)
>
> > - <Badge type="warning" text="修复" /> SeeButton 预览页面在 APP 端间距过大的 BUG

## 1.0.007 **_[`2025-12-02`](https://www.npmjs.com/package/see-u-ui/v/1.0.7)_**

- <Badge type="info" text="修改" /> theme.scss 主题文件
- <Badge type="tip" text="优化" /> Avatar / AvatarGroup / Tour：前景色改用 --see-dark-text；AvatarGroup 新增 overflowTextColor
- <Badge type="tip" text="新增" /> 新增 Highlight 文本高亮：多关键词、大小写、自动转义与自定义高亮样式
- <Badge type="tip" text="新增" /> 新增 FloatingBubble 浮动气泡：可拖拽、轴向限制、松手吸边、受控 offset

## 1.0.006 **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.6)_**

- <Badge type="info" text="修改" /> SeeButton 导入结构
- <Badge type="tip" text="新增" /> 类型文件 declaration.d.ts

## 1.0.005-alpha **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.5)_**

- <Badge type="info" text="修改" /> 回滚至 **_[`1.0.3`](https://www.npmjs.com/package/see-u-ui/v/1.0.3)_**

## 1.0.004-alpha **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.4)_**

- <Badge type="warning" text="修复" /> Typescript 失效的 bug
- <Badge type="tip" text="新增" /> Vite 构建

## 1.0.003-alpha **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.3)_**

- <Badge type="tip" text="新增" /> Typescript 支持
- <Badge type="tip" text="新增" /> theme.scss

## 1.0.002 **_[`2025-11-30`](https://www.npmjs.com/package/see-u-ui/v/1.0.2)_**

- <Badge type="tip" text="新增" /> Button 组件

## 1.0.001 **_[`2025-11-27`](https://www.npmjs.com/package/see-u-ui/v/1.0.1)_**

- 开坑
