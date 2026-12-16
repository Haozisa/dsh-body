# QQ-bridge完整接入

可选包默认不安装，安装后的配置默认停用。它增强已运行的QQ-bridge，不提供QQ登录，也不启动第二个机器人。

已隔离验收的目标：Derpyu520/qq-bridge `0.2.2-final`，提交 `12e66d2cdbea1158c085e68c13e80e004989a099`。其他分支需重新验证，不能仅凭同名判断兼容。

安装独立TGZ后，显式填写绑定配置：

```yaml
- id: dsh-body-qq-bridge-compat
  disabled: false
  config:
    bridgeRoot: /absolute/path/to/qq-bridge
    ownerQQ: '123456789'
    integration: full
```

Body设置中开启QQ联动；如需由Body统一管理人设，再明确开启人设接管。`integration: history` 保留只读模式，省略integration也使用只读模式。请不要把bridgeRoot指到其他角色的桥。

主人的当前私聊必须由原桥建立为qq-chat或qq-chat-v2预设，并保存在state/sessions.json中。兼容层不修改原桥配置、角色卡、白名单或群聊预设。已经运行的绑定会话可以附加工具，旧映射失效时立即停止采用。

普通聊天直接输出正文，原桥负责转发。二代模式使用已有QQ发送工具或新增的 `mcp__snowluma__body_reply`，一次字符串对应一个气泡，数组对应分段。每次带当前key、本轮token和稳定requestId，不传其他联系人的目标。工具返回accepted只表示原桥接受发送，不表示用户已读。

回复状态会保留：accepted、partial、rejected、uncertain。网络中断或重启后不会自动补发不确定请求；查看回执与聊天记录后再由用户判断是否另发。不能把无回执当成功，也不能反复更换requestId盲目重试。

在Body「体验与联动」中分别核对人设组装、Body工具和回复三项。人设只有开关启用且实际组装时才记录通过；工具需实际调用成功；二代回复需原桥返回实际接受数量。更换会话后按当前映射重新核验。

关闭QQ开关立即停止Body接入；关闭人设接管则保留原桥人设。停用或卸载兼容包不会删除Body经历，也不会停止、卸载或修改原QQ桥。

本轮用真实原桥、真实DSH宿主和本机模拟OneBot完成验收，没有连接真实QQ账号或调用付费模型。图片、语音、群聊、其他桥分支和主动发送没有借本次回复验收标为全面兼容。

原项目：https://github.com/Derpyu520/qq-bridge 。上游独立许可；本包为自行实现的适配层，不包含上游源码、SDK、账号或凭据。

0.2.0-alpha.2：权限跟随会话运行中的预设变更；可信绑定会话的设备工具不再被旧预设白名单误拦截。选择dsh-world原生QQ绑定后，Body关闭当前QQ-bridge接入的采集、工具和回复，不停用或改写原桥。
