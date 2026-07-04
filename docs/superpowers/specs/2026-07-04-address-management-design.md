# Address Management Redesign Design

**Goal**

将地址管理相关的 4 个页面重做为更贴近参考图的统一移动端视觉风格，同时保留现有接口、页面跳转、地址选择回传逻辑，以及后端控制字段显隐/必填的能力。

## Scope

- 重做收件地址列表页
- 重做寄件地址列表页
- 重做收件地址新增/编辑页
- 重做寄件地址新增/编辑页
- 保留现有接口、方法、跳转和数据提交流程
- 保留后端 `address_setting` 对字段显隐和必填的控制

## Non-Goals

- 不修改后端接口协议
- 不新增字段
- 不实现项目现有能力之外的新功能
- 不引入“剪贴板识别地址”等伪入口
- 不改变调用这些页面的其他业务页逻辑

## Existing Constraints

- 列表页目前分为两套实现：
  - `subPackage/pages/address/reciveaddress/reciveaddress.vue`
  - `subPackage/pages/address/sendaddress/sendaddress.vue`
- 表单页目前分为两套实现：
  - `subPackage/pages/address/add_reciveaddress/add_reciveaddress.vue`
  - `subPackage/pages/address/add_sendaddress/add_sendaddress.vue`
- 收件列表使用 `index.php?s=/api/address/getRecivelists`
- 寄件列表使用 `index.php?s=/api/address/getSendAddresslist`
- 删除使用 `index.php?s=/api/address/delete`
- 设默认使用 `index.php?s=/api/address/setDefault`
- 新增使用 `index.php?s=/api/address/add`
- 编辑使用 `index.php?s=/api/address/edit`
- 编辑详情使用 `index.php?s=/api/address/detail`
- 表单字段受 `index.php?s=/api/page/service` 返回的：
  - `userclient.address.reciveaddress_setting`
  - `userclient.address.sendaddress_setting`
  控制

## UX Direction

页面风格应接近参考图：浅色背景、圆角卡片、蓝色主操作、清晰的信息层级、更强的安全感和可读性。整体视觉不是单纯换皮，而是在不改变数据契约的前提下，重排结构和操作区，让地址信息更容易扫描。

## Page Design

### 1. Address List Pages

列表页采用统一结构：

- 顶部导航区：返回按钮、标题“地址管理”、副标题说明
- 顶部切换区：收件地址 / 寄件地址双 tab
- 提示区：显示地址仅用于物流运输等安全提示
- 地址卡片区：
  - 第一行显示姓名、默认标签
  - 第二行显示区号和电话
  - 第三、四行显示国家、省市区、街道/门牌/详细地址
  - 扩展字段以轻量标签形式展示，例如唛头、身份证号、通关代码
  - 底部操作区保留编辑、删除、设默认
- 空状态区：
  - 显示说明文案
  - 提供“新增地址”引导
- 底部固定主按钮：新增地址

在“选择地址”模式下，点击卡片仍然沿用当前回传逻辑。

### 2. Add/Edit Pages

表单页采用统一的卡片化分组布局：

- 顶部导航区：返回、标题（添加地址 / 修改地址）
- 表单主体分组：
  - 联系人信息：姓名、联系电话、电话区号
  - 清关/身份信息：身份证号、通关代码
  - 地区信息：国家/地区、州省、市、区、街道、门牌号、详细地址
  - 补充信息：唛头、邮编、邮箱、备注说明
- 每个字段继续由后端开关决定是否显示
- 原有必填逻辑继续保留
- 保存按钮固定在底部安全区域上方
- 视觉来源以 Stitch 屏幕 `添加地址 - 1:1 复刻版` 为准，并结合当前项目现有能力做无伪功能适配

## Data Handling

- 保持原有 `data` 字段命名，尽量避免影响现有方法
- 保持原有 `onLoad`、`onShow` 生命周期取数逻辑
- 保持国家选择页跳转方式不变
- 保持编辑模式详情回填逻辑不变

## Technical Approach

- 不抽象大范围公共组件，避免在老页面中引入额外联动风险
- 以“同结构重组”为主：
  - 主要重写模板结构
  - 重写对应 CSS
  - 对脚本逻辑只做轻量整理和必要补强
- 允许在每个页面中增加小型计算或格式化辅助方法，提升模板可读性

## Acceptance Criteria

- 4 个地址页面视觉风格统一，明显接近参考图
- 收件/寄件地址列表仍可正常加载
- 新增、编辑、删除、设默认功能可继续使用
- 选择地址模式回传行为不变
- 表单字段显隐继续受后端 `address_setting` 控制
- 表单必填校验继续生效
- 页面不出现无能力支撑的假按钮或假入口

## Risks

- 旧页面逻辑较为重复，收件/寄件两套实现改动时容易遗漏同步
- 表单页字段较多，若模板重排不谨慎，可能破坏某些后端开关场景
- 旧 CSS 若耦合较深，可能需要较大范围重写样式

## Verification

- 逐页检查模板绑定是否仍使用原有字段
- 逐页检查接口地址未变
- 至少运行一次项目级搜索，确认地址相关跳转路径未被误改
- 若项目存在可运行校验命令，则执行一次相关检查
