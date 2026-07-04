## Goal

将地址管理页面改造成参考图的移动端视觉风格，同时保留现有地址相关接口、选择地址返回逻辑，以及后端控制地址字段显隐/必填的能力。

## Current Repo Facts

- 收件地址列表页：`/subPackage/pages/address/reciveaddress/reciveaddress`
- 寄件地址列表页：`/subPackage/pages/address/sendaddress/sendaddress`
- 收件地址新增/编辑页：`/subPackage/pages/address/add_reciveaddress/add_reciveaddress`
- 寄件地址新增/编辑页：`/subPackage/pages/address/add_sendaddress/add_sendaddress`
- 列表页接口当前分别使用：
  - `GET/POST index.php?s=/api/address/getRecivelists`
  - `GET/POST index.php?s=/api/address/getSendAddresslist`
  - `index.php?s=/api/address/delete`
  - `index.php?s=/api/address/setDefault`
- 新增/编辑页当前分别通过 `index.php?s=/api/page/service` 读取：
  - `userclient.address.reciveaddress_setting`
  - `userclient.address.sendaddress_setting`
  用于控制字段显隐和必填。

## Current Hypothesis

- 列表页与新增/编辑页都需要同步改成统一新风格。
- 需要保留收件地址/寄件地址双 tab，并尽量统一成一套视觉结构。
- 新增/编辑页继续保留后端控制字段和校验逻辑，仅重排 UI，不改数据契约。

## In Scope

- 地址管理列表页样式和交互重构
- 地址新增/编辑页样式和结构重构
- 保留原有接口和页面跳转逻辑
- 保留地址选择回传逻辑
- 保留后端受控字段能力
- 地址解析/定位回填按国家动态处理：中国尽量完整回填，海外国家保守回填明确命中字段

## Out Of Scope

- 不改后端接口协议
- 不新增后端字段
- 不实现当前项目暂无能力支撑的新功能入口
- 不为了贴图效果加入空功能按钮

## Open Question

无
