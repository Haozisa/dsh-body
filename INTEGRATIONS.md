# Alpha.35：外部线索喂入口与紧凑工具档位

为方便用户将 `dsh-body` 作为“食材”接入自定义环境、日程插件或 `dsh-world`，新增标准化只读外部线索入口与按需工具减负：

- **外部线索接口（只读上下文，不伪造主人私聊）**：
  - HTTP：`GET /body/external-signal` 查询当前有效线索；`POST /body/external-signal` 写入（`{ eventId, source, kind, summary, occurredAt, ttlMs }`）或按 `action: "clear"` 清理。均须宿主认证。
  - 服务 API：`bodyCompanion.feedExternalSignal(input)`、`bodyCompanion.listExternalSignals()`、`bodyCompanion.clearExternalSignals(filter)`。
  - 线索保留原发生时刻 `occurredAt`、按 `eventId` 幂等去重、到期自动清理，仅作为 `externalSignals` 投影到运行时快照，绝不冒充主人原话或写入客观历史。
- **工具按需减负（`toolProfile`）**：
  - 配置项 `toolProfile` 支持 `'auto'`（默认）、`'compact'`、`'full'`。
  - 在 `desktopPassive: true`（公开版默认）下自动启用 `compact`：直出 7 个高频核心工具，将 5 个低频维护操作折叠到 `body_more`（仍严格按动作校验功能开关），并省略已退役占位工具与非被动模式的评估工具，显著降低每回合系统提示词工具声明体积。

# QQ外置联动

qq.mode仅为off/external，首次默认off。qq.enabled与QQ联动开关联动；选择外置模式不会安装、启动或验证QQ插件。Body不提供内置QQ桥、OneBot连接器或QQ收发服务。升级遇到已移除的builtin模式时停用QQ联动，不自动接管为外置模式。旧连接凭据与历史账本保留原位，不读取、不导出、不重放。

GET /body/public/qq-help提供两项选择、外置教程和含当前角色资料的Agent提示词，须通过DSH认证。已移除qq-status、qq-connect、qq-disconnect接口。Body迁移仅含非凭据选项，恢复后qq.enabled=false。

外置模式继续使用明确适配的bodyChatAdapter或dsh-world协议，不开放任意远程Body控制，也不把支持OneBot当作模型层完整兼容。详细资料见docs/QQ_EXTERNAL_GUIDE.md及docs/QQ_AGENT_PROMPT.md。

# Alpha.11：dsh-world可选协作

独立包dsh-body-world-compat默认停用，Body的world.enabled也默认false。配对角色由当前bodyCompanion服务决定；worldId显式选择同DSH的世界。仅接受dshWorldProfile.rooms中登记的真实room路径及该世界authorize返回的有效作用域令牌，并进一步限制到life.json的家会话。

世界负责基础人设、我文件、生活、QQ及其他渠道。Body的基础身份与原有人设注入在世界会话中关闭；body-public-memory-world-rules和body-public-state提供身体工具规则及运行快照，world.growthContext另外控制可修订成长补充。工具和消息读取每次重新鉴权，世界暂停、换预设、移出工作区即停止。

私人消息只监听接入后的实时事件；不回填历史快照。世界记忆、时钟等内部提示不作为主人原话，也不能覆盖群聊的权限判断。QQ身份只读取结构化metadata，必须为明确绑定的主人私聊；无身份的DSH本机输入视为本机私人交互。

日记以内容版本编号引用，为模型主观表达。Body不写世界SQLite、人设、日记、配置或调度，也不把工具活动日志猜成身体结算。迁移保存选项，但恢复后world.enabled=false，目标机器须重新绑定。

联动包 0.1.0-alpha.2：兼容旧 path 与 Workspace v3 默认环境目录，对照 dsh-world-core 0.9.9 验证。旧版基线：dsh-world 0.8.10，4be0c3715fd6839ea2d55c3e602f1c3a1ae512e2；原址https://github.com/chenkezhen480/dsh-world 。详细限制见可选包README。

# Body 联动协议

## Alpha.7：QQ-bridge主人私聊完整接入

可选包dsh-body-qq-bridge-compat默认不安装，安装后也默认停用。integration=history保持只读；integration=full显式启用完整模式。兼容目标为Derpyu520/qq-bridge 0.2.2-final、提交12e66d2cdbea1158c085e68c13e80e004989a099。

完整模式核对ownerQQ、qqb-p会话身份、qq-chat/qq-chat-v2预设，以及state/sessions.json中的当前私聊映射。仅绑定主人的会话才获得Body提示词和mcp__snowluma__body_*代理工具；每次调用重新校验key、映射与开关。别名适配原桥的会话守卫，没有取消其安全规则。其他联系人和群聊不获得Body私人数据。原桥无修改。

普通chat/reserved模式的最终正文继续由桥自动转发。二代reserved2可使用mcp__snowluma__body_reply，需当前key、本轮会话token、messages和requestId；通过原桥/api/socialV2/send-message发送。服务端另读取控制台凭据，不将其传给模型；请求只去回环控制台且禁止重定向。

回复先保存请求指纹，再发出。accepted/partial表示桥接返回的实际接受数量，不表示QQ用户已读；rejected表示明确拒绝；uncertain表示请求中断或重启后结果未知，同一编号不会自动重发。错误token、伪造目标与会话重置均关闭。回执不保存消息正文或token。

QQ经历只从原桥主人私聊历史同步，不归档包含桥接提示和控制令牌的宿主唤醒文本。主动发送和自动审核依然要求purpose-send能力，完整回复不自动授予该能力。

大肥鱼日常为Body自己的生活实现，本轮不扩展dsh-world整体适配。既有外部协议仅作为明示可选接口保留。

## Alpha.6：内置闭环与可选适配

默认的经历、生活和成长使用同一角色的内置可追溯来源视图。`body_experiences` 按关键词或sourceId读取原话、Body回执与主观手记；`/body/public/brain` 提供采用状态和引用检查，`/body/public/memories` 提供已认证的来源查询。

房间的单次模型返回可带一项growth操作，由原有Body成长校验、来源规则和反思预算决定是否采用。请求编号由服务端生成，不能引用本轮未提供的来源；失败的成长不回滚已经结算的生活。日记是角色主观表达，不能充当主人支持反馈。实际采用的人设通过原生提示词及下一次房间调用核验。

内置/外部房间互斥。启用外部联动会关闭内置房间；外部消费者仍需按下述旧版Body协议显式登记角色、runtime与能力。当前未提供任意版本dsh-world的直接目录兼容承诺。推荐新用户使用内置实现，外部世界适配独立发布、保留原址并逐项测试。

`optional/qq-bridge-compat` 为独立可选包，默认不加载。显式绑定bridgeRoot和ownerQQ后提供 `bodyChatAdapter` v1：character、id、capabilities、snapshot和status。当前capabilities仅为private-history，snapshot只返回主人私聊的稳定id、时间、owner/assistant角色和文本。Body的QQ开关控制是否采集，原始来源保存在本角色目录；原桥仍负责回复。不声明发送能力的适配器不能开启主动发送或自动事件审核。

原项目：[QQ-bridge](https://github.com/Derpyu520/qq-bridge)、[dsh-world](https://github.com/chenkezhen480/dsh-world)。可选包兼容的是已列出的私聊历史文件协议，其他分支、消息渠道、工具注入和真实账号送达需另外验收。

## 旧版外部协议 v1（保留兼容）

当前一个 DSH 实例挂一个 Body 角色。不同角色用独立 `character` 数据标识；多个机器人同时运行时使用独立 DSH 环境。插件不会自动连接其他环境的角色数据。

## 宿主服务

Body 依赖 DSH 的 `tools`、`webServer`、`systemPrompt` 和 `connection`。HTTP 接口要求宿主认证；认证服务缺失时返回 503，不放开私人存档。工具仅接受配置过的私人会话预设。

Body 发布 `bodyCompanion` 服务，供其他插件显式注入：

```js
export const inject = ['bodyCompanion']
export function apply(ctx) {
  const body = ctx.bodyCompanion
  // body.version === 1
  // body.character: 稳定角色标识
  // body.home: 独立 runtime 的绝对路径
  // body.bodyDir: 身体状态、流水和持久队列目录
  // body.roomDir: 已配置的房间目录
  // body.identity(): 当前展示名称和对用户的称呼
}
```

这些路径属于当前 Body 角色。读取事实以事件流水为准；消费者不能另建会冲突的身体结算账本。

## 房间

使用同一 `body.home` 和 `body.character` 解析状态及队列，房间工作目录使用 `body.roomDir`。消费者加载成功后通过 `ctx.provide('bodyRoomAdapter', {version:1, character:body.character, home:body.home, roomDir:body.roomDir})` 登记，Body 才启用房间链路。只有一个空目录不算插件已经连通。

已完成兼容房间实现的隔离验收；其历史代码固定使用角色 `xi`，其他角色需要消费者先适配角色标识，不能只改展示名称。

| 方向 | 位置 | 行为 |
| --- | --- | --- |
| 房间 → Body | `body.bodyDir/room-activity-inbox/*.json` | `id, activity, evidence, at`；由 Body 校验并按 ID 去重 |
| 用户 → 房间 | `body.roomDir/owner-inbox/*.json` | `id, action, text, at`；房间和 Body 分别保存消费回执 |
| Body → 房间 | `shop-room-inbox/*.json` | 一起购物、赠送或单件展示；保密库存不整体披露 |
| Body → 房间 | `toy-room-inbox/*.json` | 已完成运行的摘要；消费者不重新刺激或结算身体 |
| Body → 房间 | `lactation-room-inbox/*.json` | 已确认互动或待选择机会，不能把机会当执行结果 |

队列文件使用原子重命名发布。消费者应先保存已处理 ID，再确认文件；重复消费不得重复记录或结算。Body 被动模式也处理已经提交的队列，不会因此自动唤醒模型。

即时反馈的兼容唤醒接口为同一宿主的 `POST /dsh-xi/room/wake`。房间关闭时不会请求该接口；QQ 关闭不影响房间自身的反馈路径。

## 记忆核心

目前支持同进程 `dsh-xi-core` 网关，要求 `mode=full`、角色匹配，并提供 `growthMemory`、`import`、`find` 等方法。

- 成长读取仅认可原始主人/角色对话证据；Body 生成的认识不会再次作为自己的外部反馈。
- 成长认识写回为可修订的主观投影，保留所引用的稳定记忆编号。
- 身体事件投递到连接核心的 `client.options.source` 下对应角色的收件箱，再调用核心导入；入库检索确认事件 ID 与引用后，才从 Body 待办中移除。
- 核心没有配置 source、读取失败或角色不匹配时保留待办并报告错误，不改用默认的私人目录。
- `memoryDeliveryReceipts` 保存最近的已核对引用，诊断同步状态也提供最近一次回执。

Body 的独立 runtime 可作为新角色核心的 source。若使用已有核心，source 必须由该核心的配置显式指定，且不能与核心数据库目录重叠。

## QQ

显式配置 `adapters.qqRoot`。目录中需有兼容的 `config.json`、`state/social-v2.json` 和控制令牌。

Body 状态信号通过 `POST /api/purpose/body-signal` 进入统一调度；`queued=true,sent=false` 只表示已排队。面板反馈通过 `POST /api/purpose/panel-interaction`，未启用执行、暂停、冷却和离线均保留区别，不计为已送达。

控制令牌按桥接规则选择：合法的手工配置优先，否则读取自动生成文件。角色、端口和令牌不完整时联动关闭，不能因 config 文件存在就显示可用。

本轮验收启动了真实桥接程序，使用独立配置和本机虚拟 OneBot，验证了连接、状态信号回执、阻断原因及错误令牌拒绝。没有连接真实 QQ 账号；最终送达与真实模型聊天需要单独验收。

## 内置简化模块

轻量经历仅监听宿主 session/event 中已授权角色预设的 user/message（source.kind=user）和 assistant/message（source.kind=model）。默认仅授权本角色专属预设，standard需显式配置。原始会话号、消息号和时间保留；成长使用相同稳定编号，避免原生快照重复计算。按引用可读取超过近期窗口的旧来源。群聊、闹钟、工具文本均不作为主人原话。

body_experiences 提供文字查询或 sourceId 原文读取；body_simple_life 只读活动、作息与待确认计划。均使用 Body 私人预设与宿主登录权限。简化生活只有面板确认后才经原有 recordActivity 结算，独处不会增加共同关系习惯；本地今日回顾不参与主人反馈。没有模型调用、QQ 发送或后台补演。

完整设置通过原生 settings.section 注册，id=body-companion、order=25、group=integration。宿主较旧且没有分组标题时，显示在统一设置列表中。

## 通用自主生活与房间

打开DSH「设置 → Body设置 → 基础设置 → 小窝配置」配置房间，日常操作位于左侧Body面板的小窝中。

房间是当前角色独立的虚构生活：根据本角色人设、兴趣和可核验来源选择小事，取得身体回执后保存心情和主观生活手记。手记可追溯引用与撤销；历史补记只读取目标日期资料，不修改今天状态。购物、设备事实通过 Body 知情投影读取，不再结算，也不暴露私藏库存。

1. 读取可用模型，填入宿主已配置的服务标识和模型标识，保存设置。
2. 点击“唤醒一次”验证活动、心情和手记。每轮计入每日模型请求额度，失败也计数；缺少用量回执显示未知。
3. 要让大肥鱼在后台生活，显式打开后台自主开关。默认每天最多2次，最短间隔240分钟，香港时间01:00–09:00安静；可自定义。
4. 需要聊天时创建专属会话，或新会话选择“大肥鱼日常 · 角色名”预设。公开版的工具和提示词仅在该预设生效；安装配置可指定额外私人预设。

休眠时不唤醒模型。模型失败会指数退避；长时间离线只安排未来一次，不补演旧活动。服务重启中断未完成回合，已落身体账的回合只恢复回执，不重复执行。每日调用账独立于可导入角色存档，恢复旧存档不会重置当天已消耗的额度。

公开版可以与 dsh-xi-body 共存：接口分别为 /body 与 /xi-body，角色目录、会话预设、提示词名称、工具与前端入口均独立。安装在现有 DSH 时应使用只含 body-public-<character> 的 contextPresets，避免旁听其他私人会话。后台默认关闭；模型连接沿用宿主，不带账号或密钥。

## 外部记忆来源

Body默认使用内置轻量记忆。通用只读bodyMemoryAdapter v1的字段、来源隔离、撤销约定及限制见docs/MEMORY_EXTERNAL_GUIDE.md；Body设置内提供教程与Agent任务。features.memory控制外接意愿，local.experiences控制原话记录与采用，两者独立；迁移后外接关闭。本地Body事实保持唯一结算权威。

记忆现独立为设置分类。v2写回按身体互动、房间经历、性格成长分别开启，默认全关。日常操作在Body面板，小窝配置保留在基础设置。

## 0.2.0-alpha.32 状态查询

省略参数时只返回当前摘要。改造旧脚本时按下表显式请求原返回值：

| 工具 | 旧默认值 | 分类 |
| --- | --- | --- |
| body_scene_status | detail=full | pending、intents、contacts、activities、attempts、tasks |
| body_room_status | detail=full | diaries、interactions、receipts、runs（范围与原快照相同） |
| body_status | detail=brief | summary 为简报，full 另含统计与最近记录 |

例如调用 body_scene_status 时传入 `{"detail":"intents","limit":4,"offset":0}`。items 从新到旧，nextOffset 为 null 时结束；否则将它作为下一次的 offset。每页最多 10 条，较长时提前分页；单条保留完整。场景状态在翻页期间可能更新，revision 变化时可从头重新读取。摘要 totals 包含各分类总量，当前任务可能同时计入 pending 总数。

只在已授权会话和已启用的功能范围内读取。外部小窝适配器未启用时 body_scene_status 仍不可用。使用 ACP 时优先分页获取详情，不依赖服务端临时文件。大型单条或 full 仍可能超出宿主或模型的限制。
