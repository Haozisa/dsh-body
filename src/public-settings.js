    var PUBLIC_SETTINGS_CSS='.body-settings-launch{position:fixed;right:18px;top:12px;z-index:1200;padding:8px 14px;border-radius:9px;border:1px solid #719aa0;background:#19303b;color:#e9f1ef;font:600 13px system-ui;cursor:pointer}.body-settings-mask{position:fixed;inset:0;background:rgba(10,18,28,.72);backdrop-filter:blur(5px);z-index:100000;display:grid;place-items:center;padding:20px}.body-settings{width:min(820px,100%);max-height:92vh;overflow:auto;padding:26px;background:#182b37;color:#e8eeeb;border:1px solid #56777c;border-radius:16px;box-shadow:0 22px 70px #0005;font:14px/1.6 system-ui}.body-settings h2{margin:0;font-size:24px}.body-settings p{margin:5px 0 16px;color:#b4c7cb}.body-settings nav{display:flex;gap:8px;flex-wrap:wrap;border-bottom:1px solid #45616a;padding:12px 0;margin-bottom:16px}.body-settings button,.body-settings select,.body-settings input:not([type=checkbox]){font:inherit;padding:8px 12px;border:1px solid #53767d;border-radius:8px;background:#203b47;color:#edf3ee}.body-settings button{cursor:pointer}.body-settings button:hover{background:#2a4c57}.body-settings button[aria-pressed=true],.body-settings .primary{background:#81bcb0;color:#102a30;border-color:#81bcb0;font-weight:700}.body-settings label{display:block;margin:10px 0}.body-settings label>input:not([type=checkbox]){display:block;width:100%;margin-top:4px}.body-settings fieldset{border:1px solid #45616a;border-radius:10px;padding:12px 16px;margin:18px 0}.body-settings .feature-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 14px}.body-settings input[type=checkbox]{margin-right:9px;accent-color:#81bcb0;width:16px;height:16px}.body-settings .actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.body-settings .error{color:#ffc1ba}.body-settings .success{color:#a5e6c5}.body-settings .dependency{padding:12px 0;border-bottom:1px solid #45616a}.body-settings .dependency strong{display:block}.body-settings .file{display:block;width:100%;margin-top:8px}.body-settings small{color:#b4c7cb}@media(max-width:560px){.body-settings-mask{padding:8px}.body-settings{padding:18px;max-height:96vh}.body-settings .feature-grid{grid-template-columns:1fr}.body-settings-launch{right:10px;top:8px}}';
    PUBLIC_SETTINGS_CSS += '.body-experience{padding:6px 0}.body-experience h3{font-size:20px;margin:0 0 8px}.body-experience .body-lead{font-size:16px;color:#edf3ee;margin:0 0 8px}.body-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.body-count{font-variant-numeric:tabular-nums;color:#a6d7cc}.body-requirements{margin-top:20px;border-top:1px solid #45616a}.body-requirement{padding:18px 0;border-bottom:1px solid #45616a}.body-requirement h4{margin:0;font-size:16px}.body-status{font-size:12px;border:1px solid #759196;padding:3px 9px;border-radius:6px;color:#c8dedc}.body-status[data-state=ready]{color:#b7eed0;border-color:#5eaa84}.body-requirement p{margin:8px 0;color:#c3d3d3}.body-requirement .body-impact{color:#9fb7be;font-size:13px}.body-requirement details{margin:8px 0;color:#b4c7cb}.body-requirement ul{margin:8px 0;padding-left:22px}.body-requirement .body-row button{padding:6px 10px;font-size:13px}.body-optionals{margin-top:24px}.body-optionals h4{margin:0 0 10px}.body-optional{padding:12px 0;border-bottom:1px solid #45616a}.body-optional strong{display:block}.body-planned{font-size:13px;color:#b9c6ca;padding:12px 0}.body-setup-guide{padding:16px;background:#203b47;border-left:3px solid #81bcb0;margin:12px 0}.body-setup-guide h3{margin:0}.body-setup-guide ol{padding-left:22px;margin-bottom:0}.body-setup-guide li{margin-top:8px}.body-feature-status{display:block;padding-left:25px;font-size:12px}.body-requirement time{font-size:12px;color:#9fb7be}.body-warning{color:#f0cda2!important}.body-experience .body-hint{margin:16px 0 0;padding:12px;background:#203b47;border-radius:8px}@media(max-width:560px){.body-experience h3{font-size:18px}.body-row{align-items:flex-start}.body-requirement{padding:16px 0}.body-settings{overflow-wrap:anywhere}}';
    PUBLIC_SETTINGS_CSS += '.body-settings,.body-settings *{box-sizing:border-box}.body-settings .dependency small{overflow-wrap:anywhere}';
    function ExperienceOverview(props){
      var experience=props.experience;
      if(!experience)return el('p',null,'体验信息正在读取，请重新检测。');
      return el('div',{className:'body-experience'},
        el('div',{className:'body-row'},el('div',null,el('h3',null,'当前：'+experience.title),el('span',{className:'body-count'},'已满足 '+experience.readyCount+' / '+experience.total+' 组完整陪伴条件')),el('button',{disabled:props.busy,onClick:props.onCheck},'重新检测')),
        el('p',{className:'body-lead'},experience.summary),
        experience.missing.length?el('p',{className:'body-warning'},'还需补齐或验证：'+experience.missing.map(function(item){return item.title}).join('、')):el('p',null,'完整条件已齐全；仍由你决定启用哪些玩法。'),
        el('div',{className:'body-requirements'},experience.groups.map(function(group){return el('section',{key:group.id,className:'body-requirement','aria-label':group.title},
          el('div',{className:'body-row'},el('h4',null,group.title),el('span',{className:'body-status','data-state':group.status},group.statusLabel)),
          el('p',null,group.reason),el('p',{className:'body-impact'},group.impact),
          el('p',{className:'body-impact'},group.id==='memory'?(group.enabled?'完整记忆联动已请求启用。':'完整记忆联动未启用；轻量记录仍由本机开关控制。'):group.id==='life'?(group.enabled?'小窝日常联动已请求启用。':'小窝日常联动未启用；简化生活仍由本机开关控制。'):group.enabled?'你的选择：已请求启用，实际执行取决于条件与当前状态。':'你的选择：未启用；补齐条件后也不会替你自动打开。'),
          el('details',null,el('summary',null,'完整体验需要什么'),el('ul',null,group.requirements.map(function(item,index){return el('li',{key:index},item)}))),
          group.verification.lastAt?el('time',{dateTime:group.verification.lastAt},'最近验证：'+new Date(group.verification.lastAt).toLocaleString('zh-CN')):null,
          el('div',{className:'actions'},group.actions.map(function(action,index){return el('button',{key:index,onClick:function(){props.onGuide(action)}},action.label)}))
        )})),
        el('section',{className:'body-optionals'},el('h4',null,'可选增强 · 不影响本机完整陪伴条件'),experience.optional.map(function(item){return el('div',{key:item.id,className:'body-optional'},el('strong',null,item.title+' · '+item.statusLabel),el('span',null,item.reason),item.impact?el('p',{className:'body-impact'},item.impact):null,item.id==='qq'?el('div',null,el('small',null,(item.provider==='dsh-world-native'?'dsh-world原生QQ：':'外置QQ适配：')+(item.adapterInstalled?'已安装 · '+(item.integration==='world'?'世界原生QQ接入':item.integration==='full'?'主人私聊完整接入':'历史同步'):'未安装（可选）')),item.adapterInstalled?el('p',{className:'body-impact'},'人设组装：'+(item.verification.persona?'已验证':'待验证')+' · Body工具：'+(item.verification.tools?'已验证':'待验证')+' · 回复：'+(item.verification.reply?'有桥接接受回执':'待验证')):null):null,item.upstream?el('a',{href:item.upstream,target:'_blank',rel:'noopener noreferrer'},' 查看原项目'):null)})),
        el('p',{className:'body-hint'},'依赖检查不会调用模型或发送 QQ。模型试运行请在正常私人会话中进行，可能消耗你已配置模型的额度。'),
        el('div',{className:'body-planned'},experience.planned.map(function(item){return el('p',{key:item.id},item.title+'：'+item.message)}))
      );
    }
    function readLocalBodyUi(fallback){var ui=Object.assign({theme:'light',motion:'on',sfx:'on',emergency:false,customTheme:'auto'},fallback||{});try{var theme=localStorage.getItem('body-public-theme'),motion=localStorage.getItem('body-public-yandere-motion'),sfx=localStorage.getItem('body-public-sfx'),ct=localStorage.getItem('body-public-custom-theme');if(['light','dark','auto'].includes(theme))ui.theme=theme;if(['on','auto','off'].includes(motion))ui.motion=motion;if(['on','muted'].includes(sfx))ui.sfx=sfx;if(['auto','default','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'].includes(ct))ui.customTheme=ct;ui.emergency=localStorage.getItem('body-public-ui-emergency')==='1'}catch(e){}return ui}
    function applyBodyUi(ui){if(!ui)return;try{localStorage.setItem('body-public-theme',ui.theme);localStorage.setItem('body-public-yandere-motion',ui.motion);localStorage.setItem('body-public-sfx',ui.sfx);if(ui.customTheme)localStorage.setItem('body-public-custom-theme',ui.customTheme);localStorage.setItem('body-public-ui-emergency',ui.emergency?'1':'0')}catch(e){}window.dispatchEvent(new CustomEvent('body-public-ui-restored',{detail:ui}))}
    var BODY_FEATURE_INFO={"body":{"what":"维护身体状态、体力与疲劳，并记录已经确认的身体互动。","off":"暂停身体玩法及相关事件记录，隐藏身体手账标签，同时停用依赖身体状态的玩具和泌乳；已有记录保留。","needs":"本机可用；模型参与互动时仍需正确配置模型与提示词。"},"shop":{"what":"使用插件内游戏点数购买物品，管理背包和已拥有的道具。","off":"停止购买和使用商店物品并隐藏商店入口，已有背包与交易记录保留。","needs":"游戏点数不是现金，不会产生真实付款。"},"toys":{"what":"启用虚构玩具的佩戴、遥控操作与相关挑战，并把已确认结果交给身体系统处理。","off":"隐藏遥控玩具标签与随身装备区，运行中设备停机，挑战重置；已购买道具保留。","needs":"需要开启身体状态；只模拟插件中的虚构道具。"},"lactation":{"what":"模拟泌乳、乳量变化和已确认的护理事件，与身体状态及相关物品联动。","off":"暂停泌乳专属计算与操作并隐藏泌乳卡片，原有数据保留。","needs":"需要开启身体状态；是虚构玩法，不是健康建议。"},"growth":{"what":"动态性格演化玩法（默认关闭）：根据有来源的共同经历沉淀理解，逐渐形成主导性格并触发主题变化。","off":"隐藏右侧「性格」标签，死守你的初始人设不发生偏移；已有认识与初始人设保留。","needs":"与初始人设完全独立；开启后如需注入动态变化，需同时开启初始人设注入或允许世界成长补充。"},"persona":{"what":"静态初始人设底座：在已授权的本角色私人会话中注入你填写的初始人设（不受性格成长开关影响）。","off":"停止Body初始人设注入，保留原角色文本；小窝的日常交流场景仍然有效。","needs":"与性格成长相互隔离，可单独使用；与其他人设插件同时管理时，应明确唯一的人设负责人。"},"stickers":{"what":"收藏相处中的高光瞬间、偏好与心情回想贴纸。","off":"隐藏右侧「回想贴纸」标签，已有贴纸记录保留。","needs":"本机可用，不消耗模型额度。"},"diagnostics":{"what":"展示事件同步、依赖与运行统计诊断面板（默认关闭）。","off":"隐藏右侧「统计诊断」标签，让主面板保持简洁。","needs":"排障或开发者自检时按需开启。"},"memory":{"what":"接入已适配的外部记忆，补充本角色可核验的经历来源。","off":"停止外部读取与写回，本机轻量记忆不因此关闭。","needs":"在「记忆」分类单独设置；三个写回开关默认全关。"},"room":{"what":"把日常生活交给已经适配的外部房间插件。","off":"关闭外部联动不会自动重新开启内置小窝；请在小窝配置中选择生活负责人。","needs":"需要匹配角色的房间适配器；启用后停用内置自主生活，避免两套日程同时运行。"},"autoReview":{"what":"检查已兼容QQ私聊中可能漏记的身体事件，交给模型判断，再按审核模式处理；会使用模型额度。","off":"不启动这类自动审核，不删除原始事件。","needs":"需要已适配的QQ通道、可用的私聊记录与宿主模型；仅打开开关不会自动完成桥接适配。"},"outreach":{"what":"让角色在合适时主动通过QQ联系你；会使用模型额度，并受休眠和冷却限制。","off":"不通过这条能力主动发送。","needs":"需要已适配且支持主动发送的QQ通道；仅支持回复或只读的接入无法使用。"}};
    var BODY_OPTION_HELP={"identity.name":{"title":"角色名称","text":"用于身体面板、身份资料和专属会话显示。小窝名称留空时也会随角色名称变化；不会替换你在人设正文中手写的名字。"},"identity.owner":{"title":"对你的称呼","text":"告诉大肥鱼如何称呼你，例如昵称或名字。称呼本身不决定双方关系；恋人、朋友等关系请在日常预设中自行填写。"},"identity.preset":{"title":"功能方案","text":"这是玩法开关的组合：身体互动玩法开启身体、商店、玩具等；日常玩法关闭这些身体玩法，保留成长。切换会重设这组开关，保存后生效，不会删除已有数据，也不是切换模型或角色人设。"},"local.life":{"title":"简化生活","text":"提供画画、休息等本机虚构活动与计划。关闭后不能新增这类活动，旧记录保留；开启它不会自动调用模型或安排后台日程。后台自主活动要在小窝配置中另行开启。"},"local.solitudeEvolution":{"title":"失联发酵与独处性格演变","text":"默认开启（需同时启用「性格成长」）。持续超过 48 小时未收到主人消息时，允许角色基于客观失联等待与独处积累触发内省和跨日性格演进；关闭后长时间不联系不会推动核心人格偏移。"},"local.interests":{"title":"生活兴趣","text":"给模型提供可参考的日常兴趣，可多选。勾选不会立即执行活动，也不代表真实打开游戏、播放视频或控制电脑。"},"local.maxRecords":{"title":"经历容量","text":"限制本角色轻量经历的记录条数，包含保留的旧记录；不是模型上下文长度。达到上限后停止新增，不会为腾位置自动删除旧记录。调低上限也不会裁剪已有经历。"},"local.dailyLimit":{"title":"每日生活活动上限","text":"限制简化生活每天可确认的活动次数，按UTC+8日期统计。与小窝每日模型请求预算分开计算；提高次数不代表会自动执行更多活动。"},"settings.save":{"title":"保存设置","text":"表单中的开关和数值修改后需保存才会生效；其他页面有独立保存按钮。保存本身不会调用模型、发送QQ或补演过去的活动。"},"assets.theme":{"title":"立绘主题槽位","text":"选择这张图片要保存到哪套主题中；这里只选上传位置，不会强制改变当前主题、人格或主题形成进度。未配置的主题图片会尝试回退到默认主题。"},"assets.phase":{"title":"立绘阶段槽位","text":"选择平静、微澜等五个阶段中的一个上传位置，不会改变身体数值。想配齐一套主题，需要分别上传五个阶段的图片。"},"assets.upload":{"title":"选择立绘文件","text":"选择文件后立即上传并替换当前主题与阶段槽位，不需要再点保存。支持PNG、JPEG、WebP，单张不超过8MB；图片随完整迁移包导出。"},"room.name":{"title":"小窝名称","text":"留空使用“角色名的小窝”，填写后使用你的自定义名称。启用后创建专属工作区和会话，后续复用原来的身份与记录；改名不会再创建一套。"},"room.enabled":{"title":"启用小窝","text":"准备本角色专属工作区、会话和房间入口。仅启用小窝不会开启后台模型活动；关闭后保留会话与经历，停止房间运行。"},"room.auto":{"title":"后台自主生活","text":"默认关闭。开启并选择可用模型后，即使你不聊天，大肥鱼也会依兴趣安排虚构独处活动。DSH需保持运行；普通活动遵守休眠、安静时段、间隔和预算，不会在重新上线后补演旧计划。"},"room.provider":{"title":"模型服务标识","text":"填写DSH已经配置的模型服务ID，而不是API密钥。可点“读取可用模型”查询宿主列表；读取列表本身不生成聊天。此设置用于小窝自主生活，不替换专属聊天会话所选的模型。"},"room.model":{"title":"模型标识","text":"填写上面服务中的模型ID，须与DSH返回的标识一致。服务或模型未配置时，小窝不能调用模型安排日常；单纯填写名称不会安装模型或验证额度。"},"room.maxDailyCalls":{"title":"每日模型请求总上限","text":"包含活动、手动回顾和定时日记，失败请求也计数，不会因补写而额外超支。开启定时日记后预留一次：上限2时最多1次普通请求加1次定时日记；上限1时优先保留日记。如需白天多次活动，请自行提高总上限。"},"room.minGapMinutes":{"title":"后台活动最短间隔","text":"限制普通自主活动的请求频率，不拖延到点的只读日记。模型给出的下一次活动计划通常不超过六小时；若你设置的最短间隔更长，则尊重你的设置。安静时段结束后再安排活动。"},"room.maxOutputTokens":{"title":"单次输出上限","text":"传给模型的单次输出token上限，范围256–4096。较小可能导致日记或结构化结果不完整；不包含输入token，也不是整次调用的固定费用。"},"room.quietStart":{"title":"安静时段开始","text":"按香港时间UTC+8填写0–23时。在这段时间内暂停后台自动唤醒；不等于禁止你手动聊天或手动安排日常。"},"room.quietEnd":{"title":"安静时段结束","text":"支持跨午夜，例如1时到9时；起止相同时不设置安静时段。角色休眠与其他限制仍独立生效。"},"room.diaryHour":{"title":"定时日记时间","text":"使用香港时间，每天到点检查一次。白天手记不抵扣这个回顾；回顾期间不改变身体、心情或活动闹钟。如果这个时间落在安静时段，则只保存已有资料，不请求模型。请安排在安静时段之外以获得角色自写日记。"},"memory.local":{"title":"内置轻量记忆","text":"仅用Body本机保留的原话、身体回执和生活记录提供可追溯来源，不需要外部插件。它不等于完整的记忆循环，不会自动整理任意工作区里的全部聊天。"},"memory.external":{"title":"连接外部记忆","text":"在本机记录之外读取已适配的外部记忆；本地记录仍保留。需要匹配本角色的记忆适配器，光选择此项不会安装或自动接通其他插件。"},"memory.record":{"title":"记录私人聊天原话","text":"采集已授权给本角色的私人会话原话，保留来源并区分你的自述与角色表达。关闭后暂停新增及使用这些聊天记录，已有文件不删除；不采集群聊或其他角色。"},"memory.write.body":{"title":"身体互动写回","text":"把确认过的身体结算及其修订、撤销发送到外部记忆。仅开身体玩法不会自动写回；关闭此项停止发送，不会删除对方已接收的记录。"},"memory.write.room":{"title":"房间经历写回","text":"发送房间活动、心声及其来源变化；个人日记保持主观标记，不会冒充你说过的话或客观事实。需要外部记忆读取与对方写入能力同时可用。"},"memory.write.growth":{"title":"性格成长写回","text":"发送已保存的成长理解、采用状态与后续修订或撤销，不是每次聊天都写一份人格。这个开关控制外部保存，不会单独启动成长或强制人设注入。"},"memory.sync":{"title":"同步已排队记录","text":"向当前已配置且可写的接收方发送符合开关的待办，可能向外部插件提供相关经历；不发QQ、不调用模型反思，也不自动补灌开启写回前的全部旧记录。"},"memory.retry":{"title":"按原编号重试","text":"用于接收结果不确定或被拒绝的记录，沿用原事件编号供对方去重。只允许当前接收方和仍有效的最新修订；请先查看回执原因，不能用重试恢复已撤销的旧版本。"},"memory.receipts":{"title":"写回状态","text":"queued为等待发送，sending为发送中，accepted为对方已接受，uncertain为结果未确认，rejected为被拒绝，cancelled为已取消。已接受不代表对方完成全部整理；结果不确定时不会自动反复发送。"},"memory.guide":{"title":"接入教程与Agent提示词","text":"教程说明适配接口、角色隔离与写回要求。复制提示词只复制文字，不会安装插件、修改对方记忆库或替你运行Agent；先保存当前接入选择再复制。"},"memory.search":{"title":"记忆查询","text":"只查询本角色当前可用的来源，不会创建新记忆或调用模型。可用关键词或记录中出现的日期文本检索；查看依据会沿原始编号查询来源，暂不可核验或已撤销的内容不会继续作为有效依据。"},"qq.provider":{"title":"现有QQ插件","text":"标记你准备适配的桥接插件，以生成相应教程。选择QQ-bridge或dsh-world不会自动安装兼容包；其他插件需要按教程完成身份、会话、提示词、工具与回复接入。"},"qq.owner":{"title":"主人QQ","text":"填写需要与本角色互动的本人QQ，供适配资料使用。这里填好不会自动登录QQ或证明桥接身份；实际适配仍须核验发送者与接收者。"},"qq.bot":{"title":"机器人QQ","text":"填写现有QQ插件正在使用的机器人账号，帮助Agent定位；不了解时可留空。Body不提供账号登录、扫码或消息传输服务。"},"qq.enabled":{"title":"允许外置QQ适配","text":"授予已完成适配的通道使用本角色Body能力的意愿。默认关闭；启用后仍需通道能力与身份校验通过，不能靠此开关直接兼容任意插件。"},"qq.guide":{"title":"QQ教程与Agent提示词","text":"先保存QQ方式和账号资料再复制提示词。复制只提供适配任务文本；由你的Agent按教程检查对方插件、隔离测试并验收实际回执，不会自动发送QQ。"},"world.enabled":{"title":"启用dsh-world兼容","text":"需要先安装并启用可选兼容包，再指定已存在的世界。启用会停用Body内置小窝自主生活，复用世界的生活负责人；以后关闭兼容也不会擅自重新开启Body后台活动。"},"world.id":{"title":"世界标识","text":"填写dsh-world实际使用的世界ID，例如default；可参考宿主返回的列表。这里填的是标识，不是角色昵称，改它不会创建新世界。"},"world.diaries":{"title":"引用世界日记","text":"把最近7篇世界日记作为可追溯的主观来源；成长仍引用的较早日记会继续核验。日记不是主人反馈，关闭或来源撤销后不能继续作为有效成长依据。"},"world.growth":{"title":"补充Body成长理解","text":"允许把有依据的Body成长认识附加到已授权的世界私聊，需同时开启性格成长。默认关闭，不替换世界基础人设或“我”文件。"},"world.owner":{"title":"世界原生QQ的主人账号","text":"仅用于从该世界的QQ通道接入指定主人的私聊，留空则不接入。群聊与其他联系人仍排除；世界自己的QQ账号和收发配置不在此修改。"},"world.qq":{"title":"允许世界QQ中的Body联动","text":"需已启用对应世界兼容、填写主人QQ并具备世界通道。它控制Body接入，不会替世界连接QQ，也不会接管世界的消息发送。"},"data.export":{"title":"导出完整迁移包","text":"下载本角色可迁移的数据文件，包含已保存设置、人设、立绘、经历和预算。未保存的表单草稿不在其中，请先到对应页面保存；模型服务密钥与其他插件数据库不随此包提供。"},"data.backup":{"title":"创建本机备份","text":"把当前已保存资料保存在本角色的本机备份目录，便于回退；不会自动下载到其他设备，也不会备份私人汐或任意外部插件的全部环境。"},"data.list":{"title":"查看备份","text":"列出此角色已有的本机备份，点击列表本身不会恢复；选择“恢复”并确认后才会覆盖当前角色资料。"},"data.import":{"title":"导入迁移包或旧版存档","text":"读取JSON文件，先检查角色标识、完整性和容量，再请求恢复确认。只能恢复相同角色标识；完整包最多256MB，立绘合计最多128MB，旧版包缺少的设置与素材按兼容规则保留。"},"data.restore":{"title":"恢复资料","text":"恢复会先备份当前资料，再替换对应记录；设备停机、角色休眠，自主活动及外部联动暂停，不重发历史消息或补演旧活动。模型预算会合并已消耗次数，不能靠恢复存档重置当日额度。"},"diagnostics.read":{"title":"诊断状态","text":"这里展示宿主是否能识别依赖服务及其原因，不会调用模型或发送QQ。“已就绪”不保证模型额度、通道在线或消息送达；实际调用与发送以对应运行回执为准。"},"daily.templates":{"title":"填入示例与恢复默认","text":"只替换当前编辑框的草稿，不会立即修改已保存人设或相处方式；确认内容后再点保存。重新读取则会用已保存内容替换当前草稿。"},"daily.preview":{"title":"已保存的注入预览","text":"分别展示日常模式、基础人设与成长补充当前会提供的内容。关闭某项会显示未注入；预览不会调用模型，未保存的编辑内容不会被提前使用。"},"room.diaryEnabled":{"title":"每日定时日记","text":"随后台自主生活运行，默认保留开启。在现有每日总预算中预留一次请求，白天的生活手记不会抵掉晚间日记。日记只回顾已有资料，不执行身体活动，日记本身不作为主人反馈；附带成长仍须满足原有证据与反思门槛；身体休眠不会阻止只读回顾。若安静时段、网络故障或预算已用完，会明确保存系统资料留存，不能冒充角色自写日记。"},"room.catchUpOffline":{"title":"多日关机后离线补齐","text":"默认关闭。显式开启且允许后台自主生活时，若电脑关机或服务停机超过 48 小时，重新启动后会在当日剩余模型预算内（每次最多补齐 3 步，不抢占定时日记预留额度）执行只读独处回顾，不补演旧活动也不编造主人消息。"},"bindings.sessions":{"title":"按指定会话绑定","text":"勾选任意你现有的聊天会话，无需开启小窝，该会话也会立刻获得 Body 工具权限和实时体感注入；未勾选的工作会话不受任何影响，随时可取消绑定。"},"bindings.presets":{"title":"按自定义预设绑定（进阶）","text":"如果你自己创建了专用角色预设（不含全局 standard），可填写预设 ID，用该预设创建的会话都会自动拥有 Body 权限。"}};
    function bodyOptionHelp(key){var item=BODY_OPTION_HELP[key];return item?el('small',{className:'body-option-help','data-body-help':key},item.text):null}
    function bodyOptionGuides(keys,title){return el('details',{className:'body-option-guide'},el('summary',null,title||'这些操作分别做什么'),keys.map(function(key){var item=BODY_OPTION_HELP[key];return el('p',{key:key},el('strong',null,item.title+'：'),bodyOptionHelp(key))}))}
    var BODY_SETTINGS_GROUPS=[
      {id:'basics',label:'基础设置',pages:[{id:'profile',label:'角色与玩法'},{id:'bindings',label:'绑定会话'},{id:'daily-preset',label:'日常预设'},{id:'assets',label:'立绘'},{id:'room',label:'小窝配置'}]},
      {id:'memory',label:'记忆',pages:[{id:'brain',label:'接入与写回'},{id:'memories',label:'记忆查询'}]},
      {id:'integrations',label:'插件联动',pages:[{id:'experience',label:'联动状态'},{id:'qq',label:'QQ联动'},{id:'world',label:'dsh-world兼容'}]},
      {id:'saves',label:'存档与读档',pages:[{id:'data',label:'存档与读档'}]},
      {id:'diagnostics',label:'诊断',pages:[{id:'links',label:'诊断'}]}
    ];
    function bodySettingsKey(event,items,current,onSelect){
      var index=items.findIndex(function(item){return item.id===current}),next;
      if(event.key==='ArrowRight')next=(index+1)%items.length;
      else if(event.key==='ArrowLeft')next=(index-1+items.length)%items.length;
      else if(event.key==='Home')next=0;else if(event.key==='End')next=items.length-1;else return;
      event.preventDefault();var buttons=event.currentTarget.parentElement.querySelectorAll('[role="tab"]');onSelect(items[next]);if(buttons[next])buttons[next].focus();
    }
    function DailyPresetPanel(props){
      var model=React.useState(null),draft=React.useState(null),busy=React.useState(false),error=React.useState(''),notice=React.useState('');
      function adopt(j){model[1](j);draft[1]({enabled:j.dailyPreset.enabled,interaction:j.dailyPreset.interaction,personaEnabled:j.personaEnabled,personaText:j.personaText})}
      async function load(){if(busy[0])return;busy[1](true);error[1]('');notice[1]('');try{var r=await fetch('/body/public/daily-preset'),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'读取预设失败');adopt(j)}catch(e){error[1](String(e.message||e));if(props.refresh)props.refresh()}finally{busy[1](false)}}
      React.useEffect(function(){load()},[]);
      function change(p){draft[1](function(old){return Object.assign({},old,p)})}
      async function save(event){event.preventDefault();if(busy[0]||!model[0]||!draft[0])return;busy[1](true);error[1]('');notice[1]('');try{var d=draft[0],m=model[0],r=await fetch('/body/public/daily-preset-save',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({expectedRevision:m.revision,expectedPersonaRevision:m.personaRevision,personaEnabled:d.personaEnabled,personaText:d.personaText,dailyPreset:{enabled:d.enabled,interaction:d.interaction}})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'保存预设失败');adopt(j);if(j.state)props.applyState(j.state);props.onSaved(j.profile);notice[1]('已保存；新的人设与相处方式会在下轮模型请求生效，不会立即调用模型。')}catch(e){error[1](String(e.message||e));if(props.refresh)props.refresh()}finally{busy[1](false)}}
      var m=model[0],d=draft[0];
      return el('section',{className:'body-daily-preset','aria-label':'日常预设'},el('h3',null,'日常预设'),el('p',null,'在这里设定大肥鱼是谁，以及你们如何相处。人设复用Body现有角色文件；相处方式仅用于本角色的小窝专属预设，不修改全局默认或外部世界的人设。'),!d&&error[0]?el('p',{className:'error',role:'alert'},error[0]):null,
        !d?el('p',{role:'status'},busy[0]?'正在读取…':'暂未读取到预设。'):el('form',{onSubmit:save},
          el('fieldset',{disabled:busy[0]},el('legend',null,'初始人设（独立于性格成长）'),el('label',null,el('input',{type:'checkbox',checked:d.personaEnabled,onChange:function(e){change({personaEnabled:e.target.checked})}}),'启用初始人设注入'),el('p',null,'填写 TA 的静态底座：背景、性格、双方关系和表达习惯。此项与「性格成长」完全隔开，关闭性格成长时仍可独立生效，绝不会擅自偏移。'),el('label',null,'初始人设内容',el('textarea',{'aria-label':'人设内容',rows:10,maxLength:65536,value:d.personaText,placeholder:'例如：喜欢画画，平时说话简短直接；双方的关系由你自行设定。',onChange:function(e){change({personaText:e.target.value})}})),el('small',null,d.personaText.length+' / 65536字；实际注入受上下文预算限制，请以保存后的预览为准。'),el('button',{type:'button',onClick:function(){change({personaText:m.defaults.persona});notice[1]('已填入默认人设示例草稿，点击下方「保存日常预设」后生效。')}},'填入基础人设示例'),bodyOptionHelp('daily.templates')),
          el('fieldset',{disabled:busy[0]},el('legend',null,'小窝相处方式'),el('label',null,el('input',{type:'checkbox',checked:d.enabled,onChange:function(e){change({enabled:e.target.checked})}}),'启用小窝日常模式'),el('p',null,'说明聊天节奏、称呼习惯、日常互动和处理工作请求的方式。关闭后不再注入这段日常模式，基础人设仍按上面的开关独立处理。'),el('label',null,'相处方式',el('textarea',{'aria-label':'相处方式',rows:6,maxLength:8000,value:d.interaction,onChange:function(e){change({interaction:e.target.value})}})),el('small',null,d.interaction.length+' / 8000字'),el('button',{type:'button',onClick:function(){change({interaction:m.defaults.interaction});notice[1]('已恢复默认相处方式草稿，点击下方「保存日常预设」后生效。')}},'恢复默认相处方式')),
          el('div',{className:'actions'},el('button',{type:'submit',className:'primary',disabled:busy[0]},busy[0]?'保存中…':'保存日常预设')),
          error[0]?el('p',{className:'error',role:'alert'},error[0],/CONFLICT/.test(error[0])?'。未保存的草稿仍在；请先复制需要保留的内容，再重新读取已保存预设并合并修改。':''):null,
          notice[0]?el('p',{className:'success',role:'status'},notice[0]):null,
          el('details',null,el('summary',null,'当前已保存的注入预览'),bodyOptionHelp('daily.preview'),el('p',null,'预览对应本角色小窝专属预设；编辑后保存才会更新。日常模式、基础人设和成长内容按各自开关组合。'),[['日常模式',m.preview.scene],['基础人设',m.preview.identity],['性格成长补充',m.preview.growth]].map(function(pair){return el('section',{key:pair[0]},el('h4',null,pair[0]),el('pre',null,pair[1]||'当前未注入'))}))),
        el('div',{className:'actions'},el('button',{type:'button',disabled:busy[0],onClick:load},'重新读取已保存预设')),el('small',null,'重新读取会替换本页未保存内容；保存前会检查修订冲突，修改人设会保留本机快照。'));
    }

    function useBodySettingsDraft(profile,readValue){
      var snapshot=React.useState(function(){return {revision:Number(profile.revision)||0,value:readValue(profile)}});
      function accept(next){snapshot[1]({revision:Number(next.revision)||0,value:readValue(next)})}
      var pair=[snapshot[0].value,function(value){snapshot[1](function(old){return {revision:old.revision,value:typeof value==='function'?value(old.value):value}})}];
      pair.revision=snapshot[0].revision;
      pair.accept=accept;
      pair.notice=function(busy){return pair.revision!==(Number(profile.revision)||0)?el('div',{className:'body-settings-conflict',role:'status'},el('p',null,'其他页面或Agent已修改设置。此页保留了旧草稿，请先重新读取并核对，避免覆盖新配置。'),el('button',{type:'button',disabled:busy,onClick:function(){accept(profile)}},'重新读取当前设置（替换本页草稿）')):null};
      return pair;
    }

    function PublicSettings(props){
      var profile=props.profile||{},tab=React.useState('profile'),draft=useBodySettingsDraft(profile,function(p){return {displayName:p.displayName,ownerName:p.ownerName,preset:p.preset,features:Object.assign({},p.features),local:Object.assign({},p.local),roomEnabled:Boolean(p.room&&p.room.enabled)}}),busy=React.useState(false),error=React.useState(''),notice=React.useState(''),backups=React.useState([]),phase=React.useState('calm'),theme=React.useState('default'),fresh=React.useState(null),guide=React.useState(null);
      var activeGroup=BODY_SETTINGS_GROUPS.find(function(group){return group.pages.some(function(page){return page.id===tab[0]})})||BODY_SETTINGS_GROUPS[0];
      var activePage=activeGroup.pages.find(function(page){return page.id===tab[0]})||activeGroup.pages[0],navId='body-settings-'+profile.character;
      var headingPages=['profile','assets','links'];
      function groupSelect(group){tab[1](group.pages[0].id);guide[1](null)}
      function pageSelect(page){tab[1](page.id);guide[1](null)}
      function featureToggle(key){return el('label',{key:key,className:'body-feature-toggle'},el('input',{type:'checkbox',checked:Boolean(draft[0].features[key]),onChange:function(e){change({features:Object.assign({},draft[0].features,(function(){var o={};o[key]=e.target.checked;return o})())})}}),el('span',null,el('strong',null,profile.featureLabels[key]),BODY_FEATURE_INFO[key]?el('span',{className:'body-feature-explanation'},el('small',null,BODY_FEATURE_INFO[key].what),el('small',null,'关闭后：'+BODY_FEATURE_INFO[key].off),el('small',null,'使用条件：'+BODY_FEATURE_INFO[key].needs)):null,['memory','room','autoReview','outreach'].includes(key)?el('small',{className:'body-feature-status'},profile.effectiveFeatures&&profile.effectiveFeatures[key]?'当前可执行':draft[0].features[key]?'已请求启用；条件不足或当前不可执行':'你已关闭'):null))}
      async function checkExperience(){await run(async function(){var r=await fetch('/body/public/experience'),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'检查失败');fresh[1](j.experience);notice[1]('已重新检测本地能力；没有发起模型调用或发送消息。')})}

      function change(patch){draft[1](Object.assign({},draft[0],patch))}
      async function request(route,data){var r=await fetch('/body/public/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data||{})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'保存失败');if(j.state)props.applyState(j.state);if(route==='restore'&&j.state&&j.state.publicProfile){var p=j.state.publicProfile;applyBodyUi(p.ui);draft.accept(p)}return j}
      async function run(fn){if(busy[0])return;busy[1](true);error[1]('');notice[1]('');try{await fn()}catch(e){error[1](String(e.message||e));if(props.refresh)props.refresh()}finally{busy[1](false)}}
      async function save(event){event&&event.preventDefault();await run(async function(){var payload={displayName:draft[0].displayName,ownerName:draft[0].ownerName,preset:draft[0].preset,features:Object.assign({},draft[0].features,{qq:profile.features.qq,memory:profile.features.memory}),local:Object.assign({},draft[0].local,{experiences:profile.local.experiences}),configured:true,expectedRevision:draft.revision};if(!(profile.world&&profile.world.enabled)&&!draft[0].features.room)payload.room={enabled:Boolean(draft[0].roomEnabled)};var j=await request('settings',payload);fresh[1](null);notice[1]('已保存，设置立即生效。');draft.accept(j.profile);props.refresh()})}
      async function resetAllSettings(){if(!window.confirm('确认重置所有设置与调参为默认值？\n重置前会自动创建完整本机备份；已有身体数据、日记、回忆和立绘素材均会保留。'))return;await run(async function(){var j=await request('settings-reset',{expectedRevision:draft.revision});fresh[1](null);if(j.profile){applyBodyUi(j.profile.ui);draft.accept(j.profile)}notice[1]('已重置所有设置与调参为默认值（重置前已自动备份）。');props.refresh()})}
      function field(label,value,onChange){return el('label',null,label,bodyOptionHelp(({'角色名称':'identity.name','对你的称呼':'identity.owner'})[label]),el('input',{value:value||'',maxLength:40,onChange:function(e){onChange(e.target.value)}}))}
      function exportSave(){run(async function(){await request('settings',{ui:readLocalBodyUi(profile.ui)});var r=await fetch('/body/public/export'),j=await r.json();if(!r.ok||j.format!=='dsh-body-save')throw Error('导出失败');var url=URL.createObjectURL(new Blob([JSON.stringify(j,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='body-migration-'+profile.character+'-'+Date.now()+'.json';a.click();URL.revokeObjectURL(url);notice[1]('完整迁移包已导出，含设置、立绘、人设与经历。')})}
      function importSave(file){if(!file)return;run(async function(){if(file.size>256*1024*1024)throw Error('迁移包最大256MB');var save=JSON.parse(await file.text()),checked=await request('migration-check',{save:save}),m=checked.migration;var message='将恢复 '+m.displayName+'（'+m.character+'）\n'+(m.settingsIncluded?'包含完整设置、'+m.portraitSlots+' 个立绘槽位和人设文件。':'旧版存档不含设置与立绘，将保留现有资料。')+'\n轻量经历 '+m.experienceRecords+' 条。\n当前资料会先自动备份。恢复后设备停止、进入休眠，自动活动和外部联动暂停。继续吗？';if(!window.confirm(message))return;await request('restore',{save:save});notice[1]('已恢复。设备停机并休眠，自动活动和外部联动已暂停；请核对目标宿主的模型配置。');props.refresh()})}
      function upload(file){if(!file)return;run(async function(){if(file.size>8*1024*1024)throw Error('图片最大8MB');var base64=await new Promise(function(resolve,reject){var reader=new FileReader();reader.onload=function(){resolve(String(reader.result).split(',')[1])};reader.onerror=reject;reader.readAsDataURL(file)});await request('portrait',{key:theme[0]+'/'+phase[0],base64:base64});notice[1]('立绘已保存到本机素材目录。');props.refresh()})}
      return el(React.Fragment,null,el('style',null,PUBLIC_SETTINGS_CSS),el('div',{className:'body-settings-embedded'},el('section',{className:'body-settings body-settings-organized','aria-label':'Body设置',style:{minWidth:0,width:'100%',maxWidth:1040,fontSize:14,lineHeight:1.65}},
        el('header',{className:'body-settings-heading'},el('h2',{style:{fontSize:24,lineHeight:1.3,margin:'0 0 20px',fontWeight:700}},'Body设置'),el('p',{className:'body-settings-scope-note',style:{fontSize:12,lineHeight:1.6,margin:'-8px 0 18px',color:'var(--dsw-alias-label-secondary,#b4c7cb)'}},'本插件不提供 QQ 桥接与完整记忆循环，仅内置轻量记忆；完整体验需自行安装并接入相应插件。'),el('p',{className:'body-settings-model-notice',style:{fontSize:12,lineHeight:1.6,margin:'-8px 0 18px',color:'var(--dsw-alias-state-error-primary,#ff8a80)',fontWeight:600}},'模型侧成人互动请按所用模型自行准备破甲插件或破甲提示词。本插件不提供；缺少适配配置时，模型可能拒绝相关互动。')),
        el('div',{className:'body-settings-groups',role:'tablist','aria-label':'Body设置分类',style:{display:'grid',gridTemplateColumns:'repeat('+BODY_SETTINGS_GROUPS.length+',minmax(0,1fr))',gap:4,width:'100%',minWidth:0}},BODY_SETTINGS_GROUPS.map(function(group){var selected=activeGroup.id===group.id;return el('button',{key:group.id,id:navId+'-group-'+group.id,className:'body-settings-group',type:'button',role:'tab','aria-selected':selected,'aria-controls':navId+'-pages',tabIndex:selected?0:-1,style:{display:'flex',alignItems:'center',justifyContent:'center',width:'auto',minWidth:0,padding:'10px 4px',fontSize:14,lineHeight:1.5,whiteSpace:'normal',border:0,borderRadius:7,background:selected?'var(--dsw-alias-interactive-bg-hover,#29444d)':'transparent',color:'inherit',fontWeight:selected?650:400},onClick:function(){groupSelect(group)},onKeyDown:function(event){bodySettingsKey(event,BODY_SETTINGS_GROUPS,activeGroup.id,groupSelect)}},group.label)})),
        el('div',{className:'body-settings-subsection',id:navId+'-pages',role:'tabpanel','aria-labelledby':navId+'-group-'+activeGroup.id},
        activeGroup.pages.length>1?el('div',{className:'body-settings-pages',role:'tablist','aria-label':activeGroup.label+'页面',style:{display:'flex',flexDirection:'row',flexWrap:'wrap',alignItems:'center',gap:6,padding:'12px 0',marginBottom:20,borderBottom:'1px solid var(--dsw-alias-border-l2,#45616a)'}},activeGroup.pages.map(function(page){var selected=tab[0]===page.id;return el('button',{key:page.id,id:navId+'-tab-'+page.id,className:'body-settings-page',type:'button',role:'tab','aria-selected':selected,'aria-controls':navId+'-content',tabIndex:selected?0:-1,style:{width:'auto',flex:'0 1 auto',padding:'6px 12px',fontSize:13,lineHeight:1.5,borderRadius:6,border:'1px solid '+(selected?'#6caeaa':'transparent'),background:selected?'#6caeaa18':'transparent',color:'inherit',fontWeight:selected?650:400},onClick:function(){pageSelect(page)},onKeyDown:function(event){bodySettingsKey(event,activeGroup.pages,tab[0],pageSelect)}},page.label)})):el('div',{style:{height:14}}),
        el('div',{className:'body-settings-content',id:navId+'-content',role:'tabpanel','aria-labelledby':navId+'-tab-'+activePage.id,tabIndex:0},
        headingPages.includes(tab[0])?el('h3',{className:'body-page-title'},activePage.label):null,
        tab[0]==='experience'?el(ExperienceOverview,{experience:fresh[0]||profile.experience,busy:busy[0],onCheck:checkExperience,onGuide:function(action){guide[1](action);if(action.target)tab[1](action.target==='local'?'profile':action.target)}}):null,
        guide[0]?el('section',{className:'body-setup-guide','aria-label':guide[0].label},el('div',{className:'body-row'},el('h3',null,guide[0].label),el('button',{onClick:function(){guide[1](null)},'aria-label':'关闭配置说明'},'关闭')),el('ol',null,guide[0].steps.map(function(step,index){return el('li',{key:index},step)}))):null,
        tab[0]==='qq'?el(QQSetupPanel,{profile:profile,refresh:props.refresh,applyState:props.applyState}):null,
        tab[0]==='profile'?el('form',{onSubmit:save,className:'body-profile-form'},draft.notice(busy[0]),el('fieldset',{className:'body-identity-fields'},el('legend',null,'角色身份'),field('角色名称',draft[0].displayName,function(v){change({displayName:v})}),field('对你的称呼',draft[0].ownerName,function(v){change({ownerName:v})}),el('label',null,'功能方案 ',bodyOptionHelp('identity.preset'),el('select',{'aria-label':'功能方案',value:draft[0].preset,onChange:function(e){var p=e.target.value;change({preset:p,features:Object.assign({},profile.presets[p])})}},el('option',{value:'full'},'身体互动玩法'),el('option',{value:'daily'},'日常玩法'))),),el('fieldset',null,el('legend',null,'玩法开关'),el('p',null,'按需选择玩法。未勾选的功能会自动在 Body 面板右侧标签栏隐藏入口，已有数据均会保留。'),el('div',{className:'feature-grid'},
          ['body','shop','toys','lactation','growth','persona','stickers','diagnostics'].filter(function(key){return profile.featureLabels[key]}).map(featureToggle),
          el('label',{key:'room-home-toggle',className:'body-feature-toggle'},el('input',{type:'checkbox',disabled:Boolean(profile.world&&profile.world.enabled)||Boolean(draft[0].features.room),checked:Boolean(draft[0].roomEnabled),onChange:function(e){change({roomEnabled:e.target.checked})}}),el('span',null,el('strong',null,'小窝与自主生活'),el('span',{className:'body-feature-explanation'},el('small',null,'启用专属小窝工作区、桌角纸条、心声日记与按需自主生活。'),el('small',null,'关闭后：隐藏右侧小窝标签并停止后台唤醒，已有会话与日记保留。'),el('small',null,'使用条件：开启外部房间或 dsh-world 兼容时由外部接管。')))),
          el('label',{key:'local-life-toggle',className:'body-feature-toggle'},el('input',{type:'checkbox',checked:Boolean(draft[0].local&&draft[0].local.life),onChange:function(e){change({local:Object.assign({},draft[0].local,{life:e.target.checked})})}}),el('span',null,el('strong',null,'本机日常与记忆手账'),el('span',{className:'body-feature-explanation'},el('small',null,'不消耗模型额度，在右侧「日常生活」中照看作息、兴趣与记忆手账。'),el('small',null,'关闭后：停用本机日常活动，与轻量经历同关时隐藏右侧「日常生活」标签。'),el('small',null,'使用条件：本机可用，不调用模型。')))))),el('details',{className:'body-settings-advanced'},el('summary',null,'记录与简化生活设置'),el('fieldset',null,el('legend',null,'本机简化功能'),['life','solitudeEvolution'].map(function(key){return el('label',{key:key},el('input',{type:'checkbox',checked:key==='solitudeEvolution'?(draft[0].local&&draft[0].local.solitudeEvolution!==false):Boolean(draft[0].local&&draft[0].local[key]),onChange:function(e){var local=Object.assign({},draft[0].local);local[key]=e.target.checked;change({local:local})}}),key==='solitudeEvolution'?'允许持续失联发酵推动独处性格演进':'启用简化生活',bodyOptionHelp('local.'+key))}),el('div',null,'生活兴趣',bodyOptionHelp('local.interests'),Object.keys({draw:'画画',game:'游戏',eat:'吃东西',rest:'休息',watch_video:'视频'}).map(function(key){var names={draw:'画画',game:'游戏',eat:'吃东西',rest:'休息',watch_video:'视频'};return el('label',{key:key},el('input',{type:'checkbox',checked:(draft[0].local.interests||[]).includes(key),onChange:function(e){var values=(draft[0].local.interests||[]).filter(function(x){return x!==key});if(e.target.checked)values.push(key);change({local:Object.assign({},draft[0].local,{interests:values})})}}),names[key])})),el('label',null,'经历容量（1–5000条）',bodyOptionHelp('local.maxRecords'),el('input',{type:'number',min:1,max:5000,value:draft[0].local&&draft[0].local.maxRecords||2000,onChange:function(e){change({local:Object.assign({},draft[0].local,{maxRecords:Number(e.target.value)})})}})),el('label',null,'每日生活活动上限（1–48次）',bodyOptionHelp('local.dailyLimit'),el('input',{type:'number',min:1,max:48,value:draft[0].local&&draft[0].local.dailyLimit||12,onChange:function(e){change({local:Object.assign({},draft[0].local,{dailyLimit:Number(e.target.value)})})}}))),),el('details',{className:'body-settings-advanced'},el('summary',null,'高级联动开关'),el('p',null,'按需接入外部记忆或生活插件。QQ接入方式在插件联动中单独设置。'),['room','autoReview','outreach'].filter(function(key){return profile.featureLabels[key]}).map(featureToggle)),bodyOptionHelp('settings.save'),el('small',null,'人设接管默认关闭。启用后只注入本插件配置的人设；缺少联动时，对应后台工作保持停止。'),el('div',{className:'actions body-settings-save'},el('button',{type:'submit',className:'primary',disabled:busy[0]},busy[0]?'保存中…':'保存设置'),el('button',{type:'button',disabled:busy[0],onClick:resetAllSettings},'重置所有设置'))):null,
        tab[0]==='bindings'?el(SessionBindingsPanel,{profile:profile,refresh:props.refresh,applyState:props.applyState}):null,
        tab[0]==='daily-preset'?el(DailyPresetPanel,{profile:profile,applyState:props.applyState,onSaved:function(p){draft[1](function(old){return Object.assign({},old,{features:Object.assign({},old.features,{persona:p.features.persona})})});props.refresh()}}):null,
        tab[0]==='brain'?el(MemoryConnectionPanel,{profile:profile,refresh:props.refresh,applyState:props.applyState}):null,
        tab[0]==='room'?el(BuiltinRoomPanel,{profile:profile,refresh:props.refresh,applyState:props.applyState,configOnly:true}):null,
        tab[0]==='memories'?el(PublicBrainPanel,{profile:profile}):null,
        tab[0]==='world'?el(WorldCompatibilityPanel,{profile:profile,refresh:props.refresh,applyState:props.applyState}):null,
        tab[0]==='assets'?el('div',null,el('p',null,'公开包使用基础头像，并附带雌小鬼主题五阶段立绘。你添加的同主题素材优先，未设置时沿用自定义默认立绘；单张最大8MB。'),el('label',null,'主题 ',bodyOptionHelp('assets.theme'),el('select',{'aria-label':'立绘主题',value:theme[0],onChange:function(e){theme[1](e.target.value)}},[{id:'default',label:'默认'},{id:'yandere',label:'病娇'},{id:'siren',label:'魅惑'},{id:'tsundere',label:'傲娇'},{id:'scheming',label:'腹黑'},{id:'soft_sister',label:'娇软'},{id:'melancholy',label:'忧郁'},{id:'maternal_mother',label:'温柔照顾'},{id:'mesugaki',label:'雌小鬼大肥鱼'}].map(function(k){return el('option',{key:k.id,value:k.id},k.label)}))),el('label',null,'阶段 ',bodyOptionHelp('assets.phase'),el('select',{'aria-label':'立绘阶段',value:phase[0],onChange:function(e){phase[1](e.target.value)}},[{id:'calm',label:'平静'},{id:'stirring',label:'微澜'},{id:'yearning',label:'渴求'},{id:'heat',label:'发情'},{id:'overflow',label:'失控'}].map(function(p){return el('option',{key:p.id,value:p.id},p.label)}))),el('label',null,'选择立绘文件',bodyOptionHelp('assets.upload'),el('input',{className:'file',type:'file',accept:'image/png,image/jpeg,image/webp',disabled:busy[0],onChange:function(e){upload(e.target.files[0])}})),el('p',null,'已添加 '+(profile.images||[]).length+' 个阶段素材。')):null,
        tab[0]==='data'?el(SaveLoadPanel,{profile:profile,refresh:props.refresh,applyState:props.applyState,resetAllSettings:resetAllSettings,exportSave:exportSave,importSave:importSave,onRestoredProfile:function(p){if(p){applyBodyUi(p.ui);draft.accept(p)}}}):null,
        tab[0]==='links'?el('div',null,bodyOptionHelp('diagnostics.read'),el('p',null,'基础玩法不依赖 QQ、小窝或记忆插件。需要联动时，在 DSH 插件配置中指定适配目录和私人会话预设。'),Object.keys(profile.dependencies||{}).filter(function(k){return k!=='asOf'}).map(function(key){var d=profile.dependencies[key];return el('div',{key:key,className:'dependency'},el('strong',null,({qq:'QQ',room:'小窝',memory:'记忆',model:'模型'})[key]+' · '+(d.available?'已就绪':'未连接')),el('span',null,d.reason))})):null,
        error[0]?el('p',{className:'error',role:'alert'},error[0]):null,notice[0]?el('p',{className:'success',role:'status'},notice[0]):null
      )))));
    }

    PUBLIC_SETTINGS_CSS += [
      '.body-settings-embedded{min-width:0;width:100%;}',
      '.body-settings-embedded .body-settings{width:100%;max-height:none;box-sizing:border-box;box-shadow:none;border:0;border-radius:0;padding:12px 4px;background:transparent;overflow:visible;color:inherit}',
      '.body-local,.body-public-room{font:13.5px/1.65 system-ui,-apple-system,sans-serif;min-width:0;color:var(--ink,#312333);display:flex;flex-direction:column;gap:14px}',
      '.bpr-card{background:var(--card,rgba(255,255,255,.92));border:1px solid var(--card-edge,rgba(244,114,182,.26));border-radius:18px;padding:16px 18px;box-shadow:var(--card-shadow,0 8px 24px rgba(15,23,42,.06));backdrop-filter:blur(12px)}',
      '.bpr-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}',
      '.bpr-title{margin:0;font-size:16.5px;font-weight:800;color:var(--ink,#312333);display:flex;align-items:center;gap:8px}',
      '.bpr-sub{margin:0;font-size:12.5px;color:var(--mute,#7b6c7e)}',
      '.bpr-badges{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
      '.bpr-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:700;background:var(--slot-bg,rgba(244,114,182,.1));border:1px solid var(--card-edge,rgba(244,114,182,.28));color:var(--ink,#312333)}',
      '.bpr-pill.accent{background:color-mix(in srgb,var(--pink,#f472b6) 16%,transparent);border-color:color-mix(in srgb,var(--pink,#f472b6) 45%,transparent);color:var(--ink,#312333)}',
      '.bpr-pill.sky{background:color-mix(in srgb,var(--sky,#38bdf8) 15%,transparent);border-color:color-mix(in srgb,var(--sky,#38bdf8) 42%,transparent);color:var(--ink,#312333)}',
      '.bpr-mood{padding:12px 15px;border-radius:14px;background:var(--slot-bg,rgba(255,255,255,.55));border:1px dashed var(--card-edge,rgba(244,114,182,.35));margin:10px 0 12px}',
      '.bpr-mood-text{margin:4px 0 4px;font-size:14px;color:var(--ink,#312333);line-height:1.65}',
      '.bpr-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 0}',
      '.body-local button,.body-public-room button{font:inherit;font-size:12.5px;font-weight:700;color:var(--ink,#312333);background:var(--slot-bg,rgba(255,255,255,.65));border:1px solid var(--card-edge,rgba(244,114,182,.32));border-radius:999px;padding:6px 14px;cursor:pointer;transition:transform .14s ease,border-color .14s ease,background .14s ease}',
      '.body-local button:hover:not(:disabled),.body-public-room button:hover:not(:disabled){transform:translateY(-1px);border-color:var(--pink,#f472b6)}',
      '.body-local button.bpr-primary,.body-public-room button.bpr-primary{background:linear-gradient(135deg,var(--pink,#f472b6),var(--sky,#38bdf8));color:#fff;border-color:transparent;box-shadow:0 4px 12px color-mix(in srgb,var(--pink,#f472b6) 28%,transparent)}',
      '.body-local button:disabled,.body-public-room button:disabled{opacity:.48;cursor:not-allowed;transform:none}',
      '.body-local button:focus-visible,.body-public-room button:focus-visible,.body-settings button:focus-visible{outline:2px solid var(--pink,#f472b6);outline-offset:2px}',
      '.body-local input:not([type=checkbox]),.body-local select,.body-local textarea,.body-public-room input:not([type=checkbox]),.body-public-room select,.body-public-room textarea{font:inherit;font-size:13px;color:var(--ink,#312333);background:var(--slot-bg,rgba(255,255,255,.72));border:1px solid var(--card-edge,rgba(244,114,182,.3));border-radius:12px;padding:8px 11px;max-width:100%;box-sizing:border-box}',
      '.body-local textarea,.body-public-room textarea{width:100%;min-height:70px;resize:vertical;margin-top:6px}',
      '.bpr-quick-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:8px 0 12px}',
      '.bpr-quick-btn{border-radius:14px!important;padding:10px 12px!important;text-align:center;justify-content:center;display:flex;align-items:center;gap:6px}',
      '.bpr-chip-list{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 10px}',
      '.bpr-chip{border-radius:999px!important;padding:5px 12px!important;font-size:12px!important}',
      '.bpr-chip.interest{border-color:color-mix(in srgb,var(--pink,#f472b6) 55%,transparent);background:color-mix(in srgb,var(--pink,#f472b6) 12%,var(--slot-bg,transparent))}',
      '.bpr-note-item{padding:11px 13px;border-radius:13px;background:var(--slot-bg,rgba(255,255,255,.45));border:1px solid var(--card-edge,rgba(244,114,182,.2));margin-top:8px}',
      '.bpr-note-item.revoked{opacity:.55}',
      '.bpr-note-item pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0;color:var(--ink,#312333)}',
      '.bpr-meta{font-size:11.5px;color:var(--mute,#7b6c7e)}',
      '.bpr-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:8px 12px;margin-top:8px}',
      '.bpr-fields label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--ink2,#5b4a5e)}',
      '.bpr-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.bpr-details{margin-top:10px;font-size:12.5px;color:var(--ink2,#5b4a5e)}',
      '.bpr-details>summary{cursor:pointer;font-weight:700;color:var(--mute,#7b6c7e);user-select:none;padding:2px 0}',
      '.bpr-toast{padding:9px 13px;border-radius:12px;font-size:12.5px;font-weight:600}',
      '.bpr-toast.error{background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.35);color:#ef4444}',
      '.bpr-toast.success{background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.35);color:#10b981}',
      '.bpr-guide{padding:13px 15px;border-radius:14px;background:color-mix(in srgb,var(--sky,#38bdf8) 10%,var(--slot-bg,transparent));border:1px solid color-mix(in srgb,var(--sky,#38bdf8) 36%,transparent);margin:8px 0}'
    ].join('');
    function BodySettingsPage(){var data=useBody();return data.data&&data.data.publicProfile?el(PublicSettings,{profile:data.data.publicProfile,refresh:data.refresh,applyState:data.applyState}):el('p',{role:data.error?'alert':'status'},data.error||'正在读取 Body 设置…')}
    function LocalCompanionPanel(props){
      var records=React.useState([]),life=React.useState(null),status=React.useState(null),query=React.useState(''),note=React.useState(''),activity=React.useState('draw'),due=React.useState(''),busy=React.useState(false),error=React.useState(''),notice=React.useState('');
      var ACT_ICONS={draw:'🎨',read:'📖',music:'🎵',cook:'🍳',tea:'🍵',walk:'🚶',write:'✍️',rest:'🛋️',game:'🎮',photo:'📷',clean:'🧹',nap:'💤',eat:'🍱',study:'📚',craft:'🧶',chat:'💬'};
      async function read(route){var r=await fetch('/body/public/'+route),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'读取失败');return j}
      async function load(){var values=await Promise.all([read('local?q='+encodeURIComponent(query[0])),read('life')]);records[1](values[0].records);status[1](values[0].status);life[1](values[1].life)}
      React.useEffect(function(){var alive=true;load().catch(function(e){if(alive)error[1](e.message)});return function(){alive=false}},[]);
      async function run(fn){if(busy[0])return;busy[1](true);error[1]('');notice[1]('');try{await fn();await load()}catch(e){error[1](String(e.message||e));if(props.refresh)props.refresh()}finally{busy[1](false)}}
      async function post(route,data){var r=await fetch('/body/public/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({requestId:crypto.randomUUID()},data))}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'操作失败');if(j.state)props.applyState(j.state);props.refresh();notice[1](j.duplicate?'已经处理过，未重复结算。':'已保存。');return j}
      function act(action,more){run(function(){return post('life-action',Object.assign({action:action},more||{}))})}
      var interestSet=new Set((life[0]&&life[0].interests)||props.profile.local.interests||[]);
      var actKeys=life[0]&&life[0].activities?Object.keys(life[0].activities):[];
      var activePlans=life[0]?life[0].plans.slice(-16).reverse():[];
      return el('div',{className:'body-local'},el('style',null,PUBLIC_SETTINGS_CSS),
        error[0]?el('div',{className:'bpr-toast error',role:'alert'},error[0]):null,
        notice[0]?el('div',{className:'bpr-toast success',role:'status'},notice[0]):null,
        el('section',{className:'bpr-card'},
          el('div',{className:'bpr-head'},
            el('div',null,
              el('h3',{className:'bpr-title'},'🌿 今日作息与日常互动'),
              el('p',{className:'bpr-sub'},'不消耗模型额度，直接照看 __BODY_NAME__ 的作息、生活兴趣与小计划。')),
            life[0]?el('div',{className:'bpr-badges'},
              el('span',{className:'bpr-pill '+(life[0].sleeping?'sky':'accent')},life[0].sleeping?'🌙 休息中':'☀️ 清醒中'),
              el('span',{className:'bpr-pill'},'今日活动 '+life[0].todayCount+' / '+props.profile.local.dailyLimit)):null),
          life[0]?el(React.Fragment,null,
            el('div',{className:'bpr-actions'},
              el('button',{className:'bpr-primary',disabled:busy[0]||!props.profile.local.life,onClick:function(){act(life[0].sleeping?'wake':'sleep')}},life[0].sleeping?'☀️ 唤醒 __BODY_NAME__':'🌙 让 __BODY_NAME__ 休息'),
              el('button',{disabled:busy[0]||!props.profile.local.life,onClick:function(){act('review')}},'📝 整理今日回顾')),
            el('div',{style:{marginTop:12}},
              el('div',{className:'bpr-meta'},'点一下即可陪 __BODY_NAME__ 完成一项日常（高亮为 TA 的偏好兴趣）：'),
              el('div',{className:'bpr-chip-list'},
                actKeys.map(function(k){
                  var isFav=interestSet.has(k);
                  return el('button',{key:k,type:'button',className:'bpr-chip'+(isFav?' interest':''),disabled:busy[0]||life[0].sleeping||!props.profile.local.life,title:life[0].sleeping?'休息中无法安排活动':'点击确认进行：'+life[0].activities[k],onClick:function(){activity[1](k);act('activity',{activity:k})}},(ACT_ICONS[k]||'✨')+' '+life[0].activities[k]);
                }))),
            el('details',{className:'bpr-details'},
              el('summary',null,'🗓 安排小计划'+(activePlans.some(function(p){return p.status==='planned'})?'（'+activePlans.filter(function(p){return p.status==='planned'}).length+' 项待确认）':'')),
              el('div',{className:'bpr-row',style:{marginTop:8}},
                el('select',{value:activity[0],onChange:function(e){activity[1](e.target.value)}},actKeys.map(function(k){return el('option',{key:k,value:k},life[0].activities[k])})),
                el('input',{type:'datetime-local',value:due[0],onChange:function(e){due[1](e.target.value)}}),
                el('button',{disabled:busy[0]||!due[0]||!props.profile.local.life,onClick:function(){act('plan',{activity:activity[0],dueAt:new Date(due[0]).toISOString()})}},'加入计划')),
              activePlans.map(function(p){
                var labels={planned:'待确认',expired:'已过期',completed:'已完成',cancelled:'已取消'};
                return el('div',{key:p.id,className:'bpr-note-item'},
                  el('div',{className:'bpr-head',style:{marginBottom:0}},
                    el('strong',null,(ACT_ICONS[p.activity]||'✨')+' '+(life[0].activities[p.activity]||p.activity)+' · '+labels[p.status]),
                    el('span',{className:'bpr-meta'},new Date(p.dueAt).toLocaleString('zh-CN'))),
                  p.status==='planned'?el('div',{className:'bpr-actions'},
                    el('button',{className:'bpr-primary',disabled:busy[0],onClick:function(){act('complete',{id:p.id})}},'确认完成'),
                    el('button',{disabled:busy[0],onClick:function(){act('cancel',{id:p.id})}},'取消计划')):null);
              })),
            el('details',{className:'bpr-details'},
              el('summary',null,'📒 最近生活记录（'+life[0].records.length+'）'),
              !life[0].records.length?el('p',{className:'bpr-sub',style:{marginTop:6}},'今天还没有生活记录，点上面的兴趣胶囊就能留下一条。'):
              life[0].records.slice(-16).reverse().map(function(r){
                return el('div',{key:r.id,className:'bpr-note-item'},
                  el('div',{className:'bpr-head',style:{marginBottom:4}},
                    el('span',{className:'bpr-pill'},r.kind==='review'?'📝 今日回顾':r.kind==='rest'?'🌙 作息':r.source==='model-choice'?'💬 对话日常':'✨ 面板日常'),
                    el('span',{className:'bpr-meta'},new Date(r.at).toLocaleString('zh-CN'))),
                  el('p',{style:{margin:0}},r.text));
              }))):el('p',{className:'bpr-sub'},'正在读取生活状态…')),
        el('section',{className:'bpr-card'},
          el('div',{className:'bpr-head'},
            el('div',null,
              el('h3',{className:'bpr-title'},'📖 记忆手账（轻量经历）'),
              el('p',{className:'bpr-sub'},'收录私聊原话与你的手写备忘，不读取群聊；撤销后会停止被成长引用。')),
            status[0]?el('span',{className:'bpr-pill'},(status[0].enabled?'记录中':'已暂停')+' · '+status[0].count+' / '+status[0].capacity):null),
          el('div',{className:'bpr-row',style:{marginBottom:10}},
            el('input',{style:{flex:'1 1 200px'},value:query[0],placeholder:'搜索原话、日期或关键词…',onChange:function(e){query[1](e.target.value)},onKeyDown:function(e){if(e.key==='Enter')run(load)}}),
            el('button',{disabled:busy[0],onClick:function(){run(load)}},'🔍 搜索 / 刷新')),
          el('div',{className:'bpr-note-item',style:{marginTop:0,marginBottom:10}},
            el('div',{className:'bpr-meta'},'✍️ 写一条共同经历或手写备忘'),
            el('textarea',{value:note[0],maxLength:4000,placeholder:'记下今天想让 __BODY_NAME__ 记住的小事…',onChange:function(e){note[1](e.target.value)}}),
            el('div',{className:'bpr-actions'},
              el('button',{className:'bpr-primary',disabled:busy[0]||!note[0].trim()||!props.profile.local.experiences,onClick:function(){run(async function(){await post('local-note',{text:note[0]});note[1]('')})}},'保存这条备忘'))),
          !records[0].length?el('p',{className:'bpr-sub'},'暂无匹配的经历。可以手写一条备忘，或在私人会话里和 __BODY_NAME__ 聊天。'):
          records[0].map(function(r){
            var badge=r.revoked?'已撤销':r.source==='owner-note'?'✍️ 主人备忘':r.role==='owner'?'💬 主人原话':'🫧 __BODY_NAME__ 的表达';
            return el('article',{key:r.id,className:'bpr-note-item'+(r.revoked?' revoked':'')},
              el('div',{className:'bpr-head',style:{marginBottom:4}},
                el('span',{className:'bpr-pill'+(r.role==='owner'||r.source==='owner-note'?' accent':' sky')},badge),
                el('span',{className:'bpr-meta'},new Date(r.at).toLocaleString('zh-CN'))),
              el('p',{style:{margin:'2px 0 0'}},r.text.length>140?r.text.slice(0,140)+'…':r.text),
              el('details',{className:'bpr-details'},
                el('summary',null,'原文、来源与管理'),
                el('pre',null,r.text),
                el('div',{className:'bpr-meta',style:{marginTop:6}},'编号：'+r.id+(r.sourceSessionId?' · 会话：'+r.sourceSessionId:'')),
                r.excerptOnly?el('div',{className:'bpr-meta'},'超过 12000 字，仅保留节选。'):null,
                r.history.map(function(h,i){return el('div',{key:i,className:'bpr-meta'},'撤销原因：'+h.reason)}),
                !r.revoked?el('div',{className:'bpr-actions'},
                  el('button',{disabled:busy[0],onClick:function(){var reason=window.prompt('为什么撤销这条经历？原文会保留，相关成长认识将停止采用。');if(reason&&reason.trim())run(function(){return post('local-retract',{id:r.id,reason:reason})})}},'撤销这条经历')):null));
          })));
    }

    PUBLIC_SETTINGS_CSS += '.body-settings-embedded .body-settings{color:var(--dsw-alias-label-primary,#e8eeeb)}.body-settings-embedded p,.body-settings-embedded small,.body-settings-embedded details,.body-settings-embedded time,.body-settings-embedded .body-impact{color:var(--dsw-alias-label-secondary,#b4c7cb)}.body-settings-embedded button,.body-settings-embedded select,.body-settings-embedded input:not([type=checkbox]){color:var(--dsw-alias-label-primary,#edf3ee);background:var(--dsw-alias-interactive-bg-hover,#203b47);border-color:var(--dsw-alias-border-l2,#53767d)}.body-settings-embedded .body-public-room,.body-settings-embedded .body-local{color:var(--dsw-alias-label-primary,#e8eeeb)}.body-settings-embedded .bpr-card{background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-card-fill,var(--dsw-alias-bg-layer-2,transparent)));color:var(--dsw-alias-label-primary,inherit);border:1px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2,#45616a));box-shadow:none}.body-settings-embedded .bpr-title{color:var(--dsw-alias-label-primary,inherit)}.body-settings-embedded .bpr-sub,.body-settings-embedded .bpr-meta{color:var(--dsw-alias-label-secondary,inherit)}.body-settings-embedded .body-public-room input:not([type=checkbox]),.body-settings-embedded .body-public-room select,.body-settings-embedded .body-public-room textarea{color:var(--dsw-alias-label-primary,inherit);background:var(--dsw-alias-bg-layer-1,var(--dsw-alias-bg-base,transparent));border-color:var(--dsw-alias-border-l2,#53767d)}.body-settings-embedded .body-public-room button:not(.bpr-primary){color:var(--dsw-alias-label-primary,inherit);background:var(--dsw-alias-interactive-bg-hover,transparent);border-color:var(--dsw-alias-border-l2,#53767d)}.body-settings-embedded .bpr-room-toggles{display:flex;flex-direction:column;gap:10px;margin-top:12px}.body-settings-embedded .bpr-room-toggle{display:block;margin:0;padding:8px 10px;border:1px solid var(--dsw-alias-border-l2,#45616a);border-radius:8px;background:var(--dsw-alias-bg-layer-1,transparent)}.body-settings-embedded .bpr-room-toggle-head{display:flex;align-items:center;gap:8px;font-weight:650}.body-settings-embedded .bpr-room-toggle-head input{margin:0}.body-settings-embedded .bpr-room-toggle .body-option-help{margin:4px 0 0 24px}.body-settings-embedded button[aria-pressed=true],.body-settings-embedded .primary{background:#81bcb0;color:#102a30;border-color:#81bcb0}.body-settings-embedded .body-lead{color:var(--dsw-alias-label-primary,#edf3ee)}.body-settings-embedded .body-hint,.body-settings-embedded .body-setup-guide{background:var(--dsw-alias-interactive-bg-hover,#203b47)}.body-settings-embedded .error{color:var(--dsw-alias-state-error-primary,#da7368)}.body-settings-embedded .success{color:#54a787}.body-settings-embedded .body-warning{color:var(--dsw-alias-label-primary,#f0cda2)!important}.body-settings-embedded .body-count{color:#598f83}.body-settings-embedded .body-local input,.body-settings-embedded .body-local textarea{color:var(--dsw-alias-label-primary,#edf3ee)}';

    PUBLIC_SETTINGS_CSS += '.body-settings-embedded .body-status,.body-settings-embedded .body-status[data-state=ready]{color:var(--dsw-alias-label-primary,#3c5962);border-color:var(--dsw-alias-border-l2,#759196)}';

    PUBLIC_SETTINGS_CSS += '.body-public-room .room-meta{font-size:12px;color:var(--mute,#7b6c7e)}';
    function PublicBrainPanel(props){
      var data=React.useState(props.profile.brainStatus||null),rows=React.useState([]),query=React.useState(''),error=React.useState(''),busy=React.useState(false);
      async function load(sourceId){busy[1](true);error[1]('');try{var results=await Promise.all([fetch('/body/public/brain'),fetch('/body/public/memories?'+(sourceId?'sourceId='+encodeURIComponent(sourceId):'q='+encodeURIComponent(query[0])))]),a=await results[0].json(),b=await results[1].json();if(!results[0].ok||!a.ok||!results[1].ok||!b.ok)throw Error(a.error||b.error||'记忆读取失败');data[1](a.brain);rows[1](b.records)}catch(e){error[1](String(e.message||e));if(props.refresh)props.refresh()}finally{busy[1](false)}}
      React.useEffect(function(){load()},[props.profile.revision]);
      return el('section',{'aria-label':'记忆、生活与性格成长'},el('h3',null,'记忆 → 生活 → 成长'),el('p',null,'原话、身体事实与主观手记保留各自的来源。成长会引用这些记录；撤销依据后停止采用相关认识。'),
        data[0]?el('div',null,el('p',null,'可追溯来源 '+data[0].sourceCount+' 条 · 当前采用 '+data[0].adoptedEntries.length+' 条认识 · 核心阶段 '+data[0].coreVersion+(data[0].coreApplied?'（正在采用）':'（保持基础人设）')),
          el('form',{onSubmit:function(e){e.preventDefault();load()}},el('label',null,'查找过去的原话或生活记录',bodyOptionHelp('memory.search'),el('input',{value:query[0],onChange:function(e){query[1](e.target.value)},placeholder:'输入关键词或日期'})),el('button',{disabled:busy[0],type:'submit'},'查找记忆')),
          !rows[0].length&&!busy[0]?el('p',null,'没有找到可用来源。已撤销或暂不可核实的依据不会继续采用。'):null,rows[0].map(function(r){return el('article',{key:r.id,className:'dependency'},el('strong',null,r.sourceLabel),el('small',null,new Date(r.at).toLocaleString('zh-CN')+' · '+(r.role==='owner'?'主人原话或自述':r.subjective?'角色主观表达':'已确认的角色活动')),el('p',null,r.text),el('details',null,el('summary',null,'查看原始编号与引用'),el('small',null,r.id),(r.sourceIds||[]).map(function(id){return el('button',{key:id,disabled:busy[0],onClick:function(){load(id)}},'读取来源 '+id)})))}),
          el('h4',null,'已形成的认识与采用状态'),data[0].links.length?data[0].links.map(function(entry){return el('article',{key:entry.id,className:'dependency'},el('strong',null,entry.title+' · '+(entry.adopted?'当前采用':'观察或暂停中')),entry.sources.map(function(source){return el('div',{key:source.id},el('button',{disabled:busy[0],onClick:function(){load(source.id)}},'查看依据'),el('small',null,' '+source.id+(source.valid?' · 来源有效':' · '+({'source-retracted':'原话已撤销','ancestor-retracted':'引用的原话已撤销','source-unavailable':'来源暂不可核实','source-cycle':'引用链异常'})[source.reason])))}))}):el('p',null,'还没有新的成长认识。模型有实际依据时才会提出，不按次数自动生成。')):el('p',null,'正在读取本角色的记忆链…'),error[0]?el('p',{className:'error',role:'alert'},error[0]):null);
    }
    function QQSetupPanel(props){
      var profile=props.profile||{},draft=useBodySettingsDraft(profile,function(p){return Object.assign({mode:'off',enabled:false,externalProvider:'custom',ownerQQ:'',botQQ:''},p.qq)}),help=React.useState(null),busy=React.useState(false),error=React.useState(''),notice=React.useState(''),promptRef=React.useRef(null);
      async function load(){var r=await fetch('/body/public/qq-help'),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'教程读取失败');help[1](j)}
      React.useEffect(function(){load().catch(function(e){error[1](e.message)})},[]);
      function change(key,value){var next=Object.assign({},draft[0]);next[key]=value;if(key==='mode'){next.enabled=false}draft[1](next)}
      async function run(fn){if(busy[0])return;busy[1](true);error[1]('');notice[1]('');try{await fn()}catch(e){error[1](e.message);if(props.refresh)props.refresh()}finally{busy[1](false)}}
      async function post(route,data){var r=await fetch('/body/public/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data||{})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'QQ操作未完成');if(j.state)props.applyState(j.state);return j}
      function save(e){e.preventDefault();run(async function(){var j=await post('settings',{qq:draft[0],expectedRevision:draft.revision});draft.accept(j.profile);props.refresh();await load();notice[1]('QQ方式已保存。原QQ插件继续负责收发。')})}
      function copyPrompt(){run(async function(){var text=help[0]&&help[0].agentPrompt;if(!text)throw Error('提示词尚未读取');try{if(!navigator.clipboard||!navigator.clipboard.writeText)throw Error('clipboard');await navigator.clipboard.writeText(text);notice[1]('Agent提示词已复制，包含当前角色资料，不含连接口令。')}catch(e){if(promptRef.current){promptRef.current.focus();promptRef.current.select()}notice[1]('浏览器未允许自动复制，已选中提示词，请按Ctrl+C。')}})}
      var choices=help[0]&&help[0].choices||[{id:'off',title:'不使用QQ',detail:'默认关闭'},{id:'external',title:'接入已有QQ插件',detail:'保留原有插件'}];
      return el('section',{className:'body-qq-setup','aria-label':'QQ联动'},el('style',null,PUBLIC_SETTINGS_CSS),el('h3',null,'QQ联动'),el('p',null,'Body不提供QQ桥。已有QQ插件可以按需适配，默认不启用联动。'),
        el('form',{onSubmit:save},draft.notice(busy[0]),el('fieldset',null,el('legend',null,'接入方式'),choices.map(function(choice){return el('label',{key:choice.id,className:'dependency'},el('input',{type:'radio',name:'body-qq-mode',value:choice.id,checked:draft[0].mode===choice.id,onChange:function(){change('mode',choice.id)}}),el('strong',null,choice.title),el('small',null,choice.detail))})),
          draft[0].mode==='external'?el('div',null,el('label',null,'现有插件',bodyOptionHelp('qq.provider'),el('select',{value:draft[0].externalProvider,onChange:function(e){change('externalProvider',e.target.value)}},el('option',{value:'custom'},'其他插件 / Surfcore：按教程适配'),el('option',{value:'qq-bridge'},'QQ-bridge：已有可选适配包'),el('option',{value:'dsh-world'},'dsh-world：已有可选适配包'))),el('p',null,'选择插件不会替你安装或验证兼容。完整接入需核对身份、会话、提示词、工具和发送回执。'),el('label',null,'主人QQ（供Agent适配资料使用）',bodyOptionHelp('qq.owner'),el('input',{value:draft[0].ownerQQ,inputMode:'numeric',maxLength:12,onChange:function(e){change('ownerQQ',e.target.value)}})),el('label',null,'机器人QQ（可留空）',bodyOptionHelp('qq.bot'),el('input',{value:draft[0].botQQ,inputMode:'numeric',maxLength:12,onChange:function(e){change('botQQ',e.target.value)}}))):null,
          draft[0].mode!=='off'?el('label',null,el('input',{type:'checkbox',checked:Boolean(draft[0].enabled),onChange:function(e){change('enabled',e.target.checked)}}),' 允许已完成配置的外置QQ适配',bodyOptionHelp('qq.enabled')):null,
          el('button',{type:'submit',disabled:busy[0]},busy[0]?'处理中…':'保存QQ方式')),
        draft[0].mode==='external'?el('section',null,el('h4',null,'外置桥接教程'),el('p',{role:'status'},profile.dependencies&&profile.dependencies.qq&&profile.dependencies.qq.reason||'尚未验证外置适配'),el('details',null,el('summary',null,'展开完整教程'),el('pre',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere',font:'inherit',maxHeight:480,overflow:'auto'}},help[0]?help[0].guide:'正在读取教程…')),el('h4',null,'交给Agent适配'),bodyOptionHelp('qq.guide'),el('p',null,'先保存上面的角色与桥接信息，再复制。提示词会要求隔离测试，不会要求改动其他角色。'),el('button',{disabled:busy[0]||!help[0],onClick:copyPrompt},'复制给Agent的提示词'),el('textarea',{ref:promptRef,readOnly:true,value:help[0]?help[0].agentPrompt:'',rows:12,'aria-label':'外置QQ桥接Agent提示词',style:{width:'100%',resize:'vertical'}})):null,
        error[0]?el('p',{className:'error',role:'alert'},error[0]):null,notice[0]?el('p',{role:'status'},notice[0]):null);
    }

    function PublicRoomPanel(props){return el(props.profile&&props.profile.world&&props.profile.world.enabled?WorldCompatibilityPanel:BuiltinRoomPanel,props)}
    function WorldCompatibilityPanel(props){
      var profile=props.profile||{},data=React.useState(profile.worldStatus||{}),draft=useBodySettingsDraft(profile,function(p){return Object.assign({},p.world,{bodyQQEnabled:Boolean(p.features&&p.features.qq)})}),qq=[draft[0].bodyQQEnabled,function(v){change('bodyQQEnabled',v)}],busy=React.useState(false),error=React.useState(''),notice=React.useState('');
      async function load(){var r=await fetch('/body/public/world'),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'读取兼容状态失败');data[1](j.world)}
      React.useEffect(function(){load().catch(function(e){error[1](e.message)});var timer=setInterval(function(){if(document.visibilityState!=='hidden')load().catch(function(){})},15000);return function(){clearInterval(timer)}},[]);
      function change(key,value){var next=Object.assign({},draft[0]);next[key]=value;draft[1](next)}
      async function save(e){e.preventDefault();if(busy[0])return;busy[1](true);error[1]('');try{var r=await fetch('/body/public/settings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({world:(function(){var w=Object.assign({},draft[0]);delete w.bodyQQEnabled;return w})(),features:{qq:qq[0]},expectedRevision:draft.revision})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'保存失败');draft.accept(j.profile);if(j.state)props.applyState(j.state);props.refresh();await load();notice[1]('兼容设置已保存。停用后不会自动恢复Body自主生活，请按需重新开启。')}catch(e){error[1](e.message);if(props.refresh)props.refresh()}finally{busy[1](false)}}
      return el('section',{className:'body-world-compat','aria-label':'dsh-world兼容'},el('style',null,PUBLIC_SETTINGS_CSS),el('h3',null,'dsh-world兼容'),el('p',null,'继续使用世界原来的家、会话、记忆和作息。Body提供身体玩法与工具，不修改世界的人设、我文件、QQ配置或数据库。'),
        el('p',{role:'status'},data[0].reason||'尚未连接可选兼容包'),!data[0].installed?el('p',null,'先安装可选包 dsh-body-world-compat，并在DSH插件中启用；本页的兼容开关仍默认关闭。'):null,
        el('form',{onSubmit:save},draft.notice(busy[0]),el('label',null,el('input',{type:'checkbox',checked:Boolean(draft[0].enabled),onChange:function(e){change('enabled',e.target.checked)}}),' 启用dsh-world兼容（停止Body内置自主生活）',bodyOptionHelp('world.enabled')),
          el('label',null,'世界标识',bodyOptionHelp('world.id'),el('input',{value:draft[0].worldId||'default',maxLength:64,list:'body-world-options',onChange:function(e){change('worldId',e.target.value)}})),el('datalist',{id:'body-world-options'},(data[0].worlds||[]).map(function(id){return el('option',{key:id,value:id})})),
          el('label',null,el('input',{type:'checkbox',checked:Boolean(draft[0].readDiaries),onChange:function(e){change('readDiaries',e.target.checked)}}),' 引用最近7篇世界日记作为主观经历',bodyOptionHelp('world.diaries')),
          el('label',null,el('input',{type:'checkbox',checked:Boolean(draft[0].growthContext),onChange:function(e){change('growthContext',e.target.checked)}}),' 将Body成长理解作为补充上下文（不替换世界基础人设）',bodyOptionHelp('world.growth')),
          el('h4',null,'世界原生QQ · 可选'),el('p',null,'消息由dsh-world自己的QQ通道收发。只有绑定主人的私聊进入Body；群聊和其他联系人不接入。'),el('label',null,'主人QQ',bodyOptionHelp('world.owner'),el('input',{value:draft[0].ownerQQ||'',inputMode:'numeric',maxLength:12,placeholder:'留空不接入QQ',onChange:function(e){change('ownerQQ',e.target.value)}})),el('label',null,el('input',{type:'checkbox',checked:qq[0],onChange:function(e){qq[1](e.target.checked)}}),' 允许QQ中的Body联动',bodyOptionHelp('world.qq')),
          el('button',{type:'submit',disabled:busy[0]},busy[0]?'保存中…':'保存兼容设置')),
        data[0].home?el('p',null,'原工作区：'+(data[0].home.workspaceTitle||'等待世界准备')+' · '+(data[0].running?'世界运行中':'世界未启动')):null,
        data[0].consoleUrl?el('a',{href:data[0].consoleUrl,target:'_blank',rel:'noopener noreferrer'},'打开原世界控制台'):null,
        data[0].nextAlarm?el('p',null,'世界下次提醒：'+data[0].nextAlarm.at+' '+data[0].nextAlarm.note):null,
        data[0].diaries&&data[0].diaries.length?el('div',null,el('h4',null,'世界日记引用'),data[0].diaries.map(function(d){return el('article',{key:d.id,className:'dependency'},el('time',null,new Date(d.at).toLocaleString('zh-CN')),el('p',null,d.text),el('small',null,d.id))})):null,
        error[0]?el('p',{className:'error',role:'alert'},error[0]):null,notice[0]?el('p',{role:'status'},notice[0]):null);
    }
    function BuiltinRoomPanel(props){
      var profile=props.profile||{},data=React.useState(profile.roomStatus||null),draft=useBodySettingsDraft(profile,function(p){return Object.assign({},p.room)}),busy=React.useState(false),error=React.useState(''),notice=React.useState(''),message=React.useState(''),date=React.useState(new Date(Date.now()+28800000).toISOString().slice(0,10)),providers=React.useState([]),models=React.useState([]),showSettings=React.useState(false);
      var reasons={room_disabled:'小窝已关闭',sleeping:'__BODY_NAME__ 正在休息，可到「日常生活」中唤醒',model_unconfigured:'尚未为小窝选择模型',daily_budget:'今日小窝额度已用完',failure_backoff:'上次未成功，正在短暂退避等待',busy:'小窝正在思考中…',clock_reversed:'系统时间早于已有记录',automatic_disabled:'后台自主生活未开启',quiet_hours:'安静时段，后台暂停唤醒',minimum_gap:'距离上次唤醒尚未达到设定间隔',diary_reserved:'剩余 1 次额度已为定时日记预留',life_disabled:'简化生活已关闭'};
      async function load(){var r=await fetch('/body/public/room'),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'小窝读取失败');data[1](j.room)}
      React.useEffect(function(){var alive=true;load().catch(function(e){if(alive)error[1](e.message)});var timer=setInterval(function(){if(document.visibilityState!=='hidden')load().catch(function(){})},15000);return function(){alive=false;clearInterval(timer)}},[]);
      async function post(route,value){var r=await fetch('/body/public/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(value||{})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'小窝操作未完成');if(j.state)props.applyState(j.state);if(j.room)data[1](j.room);props.refresh();return j}
      async function run(fn){if(busy[0])return;busy[1](true);error[1]('');notice[1]('');try{await fn();await load()}catch(e){error[1](String(e.message||e));await load().catch(function(){})}finally{busy[1](false)}}
      function change(key,value){var next=Object.assign({},draft[0]);next[key]=value;draft[1](next)}
      function wake(kind){run(async function(){var j=await post('room-wake',{requestId:crypto.randomUUID(),kind:kind,date:kind==='diary'?date[0]:undefined});notice[1](j.duplicate?'这轮已经完成，没有重复结算。':'这一轮生活已完成，心声已保存。')})}
      function loadHostModels(){return run(async function(){var j=await post('room-models',{provider:draft[0].provider||undefined});providers[1](j.providers);models[1](j.models);if(!draft[0].provider&&j.providers&&j.providers[0])change('provider',j.providers[0].id);if(!draft[0].model&&j.models&&j.models[0])change('model',j.models[0].id);notice[1]('已读取宿主提供的模型列表。')})}
      function saveRoomSettings(e){e.preventDefault();run(async function(){var j=await post('settings',{room:draft[0],expectedRevision:draft.revision});draft.accept(j.profile);showSettings[1](false);notice[1]('小窝设置已保存。')})}
      function renderSettingsForm(){
        return el('form',{onSubmit:saveRoomSettings},draft.notice(busy[0]),
          el('div',{className:'bpr-fields'},
            el('label',null,'小窝名称',bodyOptionHelp('room.name'),el('input',{value:draft[0].name||'',maxLength:60,placeholder:(profile.displayName||'大肥鱼')+'的小窝',onChange:function(e){change('name',e.target.value)}})),
            el('label',null,'模型服务标识',bodyOptionHelp('room.provider'),el('input',{value:draft[0].provider||'',onChange:function(e){change('provider',e.target.value)},list:'body-room-providers'})),
            el('label',null,'模型标识',bodyOptionHelp('room.model'),el('input',{value:draft[0].model||'',onChange:function(e){change('model',e.target.value)},list:'body-room-models'})),
            [{key:'maxDailyCalls',label:'每日模型请求总上限（含日记）',min:1,max:12},{key:'minGapMinutes',label:'后台最短间隔（分钟）',min:30,max:1440},{key:'maxOutputTokens',label:'单次输出 token 上限',min:256,max:4096},{key:'quietStart',label:'安静时段开始（时）',min:0,max:23},{key:'quietEnd',label:'安静时段结束（时）',min:0,max:23},{key:'diaryHour',label:'定时日记时间（时）',min:0,max:23}].map(function(item){return el('label',{key:item.key},item.label,bodyOptionHelp('room.'+item.key),el('input',{type:'number',min:item.min,max:item.max,value:draft[0][item.key],onChange:function(e){change(item.key,Number(e.target.value))}}))})),
          el('datalist',{id:'body-room-providers'},providers[0].map(function(p){return el('option',{key:p.id,value:p.id},p.name)})),
          el('datalist',{id:'body-room-models'},models[0].map(function(m){return el('option',{key:m.id,value:m.id},m.name)})),
          el('div',{className:'bpr-room-toggles'},
            [
              {key:'enabled',checked:Boolean(draft[0].enabled),label:'启用小窝',help:'room.enabled'},
              {key:'autoEnabled',checked:Boolean(draft[0].autoEnabled),label:'允许后台自主生活',help:'room.auto'},
              {key:'diaryEnabled',checked:draft[0].diaryEnabled!==false,label:'每日定时写日记（预留1次额度）',help:'room.diaryEnabled'},
              {key:'catchUpOffline',checked:Boolean(draft[0].catchUpOffline),label:'多日关机后离线补齐（默认关闭）',help:'room.catchUpOffline'}
            ].map(function(item){
              return el('label',{key:item.key,className:'bpr-room-toggle'},
                el('span',{className:'bpr-room-toggle-head'},
                  el('input',{type:'checkbox',checked:item.checked,onChange:function(e){change(item.key,e.target.checked)}}),
                  el('span',null,item.label)),
                bodyOptionHelp(item.help));
            })),
          el('div',{className:'bpr-actions'},
            el('button',{type:'button',disabled:busy[0],onClick:loadHostModels},'🔍 读取可用模型'),
            el('button',{type:'submit',className:'bpr-primary',disabled:busy[0]},'💾 保存小窝设置')));
      }
      if(props.configOnly)return el('section',{className:'body-public-room'},el('style',null,PUBLIC_SETTINGS_CSS),
        el('div',{className:'bpr-card'},
          el('h3',{className:'bpr-title'},'🏡 小窝配置'),
          el('p',{className:'bpr-sub',style:{marginTop:4}},'管理小窝名称、模型、作息与预算；日常陪伴与日记请在 Body 面板查看。小窝专属会话默认使用日常聊天预设。'),
          error[0]?el('div',{className:'bpr-toast error',role:'alert',style:{marginTop:8}},error[0]):null,
          notice[0]?el('div',{className:'bpr-toast success',role:'status',style:{marginTop:8}},notice[0]):null,
          renderSettingsForm()));
      var roomTitle=profile.roomName||((profile.displayName||'大肥鱼')+'的小窝');
      var needsModel=Boolean(data[0]&&data[0].gate==='model_unconfigured');
      var diaryStatusMap={saved:'角色日记已保存','evidence-fallback':'系统资料留存',retracted:'已收回',due:'等待回顾',attempted:'已尝试',scheduled:'今日待写'};
      return el('section',{className:'body-public-room','aria-label':roomTitle},el('style',null,PUBLIC_SETTINGS_CSS),
        error[0]?el('div',{className:'bpr-toast error',role:'alert'},error[0]):null,
        notice[0]?el('div',{className:'bpr-toast success',role:'status'},notice[0]):null,
        el('div',{className:'bpr-card'},
          el('div',{className:'bpr-head'},
            el('div',null,
              el('h3',{className:'bpr-title'},'🏡 '+roomTitle),
              el('p',{className:'bpr-sub',role:'status'},data[0]&&data[0].home&&data[0].home.status==='ready'?'专属会话已就绪 · 工作区「'+data[0].home.workspaceTitle+'」':data[0]&&data[0].home&&['error','unavailable'].includes(data[0].home.status)?'专属会话尚未就绪：'+data[0].home.error:'陪 __BODY_NAME__ 安排日常、听听心声、留张小纸条。')),
            el('div',{className:'bpr-badges'},
              data[0]?el('span',{className:'bpr-pill '+(data[0].sleeping?'sky':'accent')},data[0].busy?'🫧 思考中…':data[0].sleeping?'🌙 休息中':data[0].gate?(reasons[data[0].gate]||data[0].gate):'✨ 可唤醒'):null,
              data[0]?el('span',{className:'bpr-pill'},'今日额度 '+data[0].usedToday+' / '+data[0].config.maxDailyCalls+(data[0].dailyDiary&&data[0].dailyDiary.reserved?'（含1次日记）':'')):null,
              el('button',{type:'button',disabled:busy[0],onClick:function(){showSettings[1](!showSettings[0])}},showSettings[0]?'收起设置':'⚙ 设置'))),
          needsModel&&!showSettings[0]?el('div',{className:'bpr-guide'},
            el('strong',null,'🚀 10 秒启用小窝'),
            el('p',{className:'bpr-sub',style:{margin:'4px 0 8px'}},'小窝还没有绑定模型。点一下读取宿主可用模型，选中保存后就能立刻安排日常和写日记啦。'),
            el('div',{className:'bpr-actions',style:{marginTop:0}},
              el('button',{type:'button',className:'bpr-primary',disabled:busy[0],onClick:function(){showSettings[1](true);loadHostModels()}},'一键读取模型并配置'))):null,
          showSettings[0]?el('div',{className:'bpr-note-item',style:{marginBottom:10}},
            el('div',{className:'bpr-meta'},'⚙ 小窝设置与模型预算（与 Body 设置同步）'),
            renderSettingsForm()):null,
          data[0]?el(React.Fragment,null,
            el('div',{className:'bpr-mood'},
              el('div',{className:'bpr-meta'},'💬 __BODY_NAME__ 此刻的心声'),
              data[0].mood?el(React.Fragment,null,
                el('p',{className:'bpr-mood-text'},'「'+data[0].mood.text+'」'),
                el('span',{className:'bpr-meta'},new Date(data[0].mood.at).toLocaleString('zh-CN'))):
                el('p',{className:'bpr-sub',style:{margin:'4px 0 0'}},'__BODY_NAME__ 还没写下此刻的感受，点下面安排一段日常听听 TA 的想法吧。')),
            el('div',{className:'bpr-actions'},
              el('button',{className:'bpr-primary',disabled:busy[0]||Boolean(data[0].gate),onClick:function(){wake('activity')}},busy[0]?'处理中…':'✨ 安排一段日常'),
              el('button',{disabled:busy[0],onClick:function(){run(async function(){var j=await post('room-chat');notice[1]('专属会话「'+j.sessionTitle+'」已就绪，可从左侧「'+j.workspaceTitle+'」工作区进入。'+(j.archived?'（该会话已归档，可从已归档会话找回）':''))})}},'💬 检查专属会话'),
              el('button',{disabled:busy[0],onClick:function(){run(load)}},'🔄 刷新'),
              el('span',{className:'bpr-meta'},'后台自主：'+(data[0].automaticEnabled?'已开启':'已关闭')+(data[0].dailyDiary?' · 定时日记：'+(!data[0].dailyDiary.enabled?'未开启':(diaryStatusMap[data[0].dailyDiary.status]||data[0].dailyDiary.status)):'')))):el('p',{className:'bpr-sub',role:'status'},'正在看看 __BODY_NAME__ 最近过得怎样…')),
        data[0]?el(React.Fragment,null,
          el('div',{className:'bpr-card'},
            el('div',{className:'bpr-head'},
              el('div',null,
                el('h3',{className:'bpr-title'},'🫶 陪 __BODY_NAME__ 待一会儿'),
                el('p',{className:'bpr-sub'},'不消耗模型额度；你的每一次陪伴与纸条，TA 下次活动或聊天时都会看到。'))),
            el('div',{className:'bpr-quick-grid'},
              [{action:'knock',icon:'👋',label:'打个招呼'},{action:'water',icon:'🍵',label:'递杯温水'},{action:'snack',icon:'🍪',label:'带点零食'},{action:'blanket',icon:'🧣',label:'披上毯子'}].map(function(item){
                return el('button',{key:item.action,type:'button',className:'bpr-quick-btn',disabled:busy[0]||!profile.room.enabled,onClick:function(){run(async function(){await post('room-interact',{action:item.action,requestId:crypto.randomUUID()});notice[1]('已'+item.label+'，__BODY_NAME__ 下次醒来或聊天时会感受到哦。')})}},item.icon,' ',item.label);
              })),
            el('div',{className:'bpr-note-item'},
              el('div',{className:'bpr-meta'},'💌 留一张小纸条给 __BODY_NAME__'),
              el('textarea',{value:message[0],maxLength:2000,placeholder:'写点想对 TA 说的话，留在桌角…',onChange:function(e){message[1](e.target.value)}}),
              el('div',{className:'bpr-actions'},
                el('button',{className:'bpr-primary',disabled:busy[0]||!message[0].trim()||!profile.room.enabled,onClick:function(){run(async function(){await post('room-interact',{action:'note',message:message[0],requestId:crypto.randomUUID()});message[1]('');notice[1]('小纸条已经留在桌角啦。')})}},'留下纸条'))),
            data[0].interactions.length?el('details',{className:'bpr-details'},
              el('summary',null,'📌 最近的陪伴与纸条（'+data[0].interactions.length+'）'),
              data[0].interactions.map(function(item){return el('div',{key:item.id,className:'bpr-note-item'},el('p',{style:{margin:0}},item.text),el('span',{className:'bpr-meta'},new Date(item.at).toLocaleString('zh-CN')))})):null),
          el('div',{className:'bpr-card'},
            el('div',{className:'bpr-head'},
              el('div',null,
                el('h3',{className:'bpr-title'},'📓 今日心声 · 日记本'),
                el('p',{className:'bpr-sub'},'收着 __BODY_NAME__ 对每一天的个人理解；补写旧日只回顾当天记录。')),
              el('div',{className:'bpr-row'},
                el('input',{type:'date',value:date[0],max:new Date(Date.now()+28800000).toISOString().slice(0,10),onChange:function(e){date[1](e.target.value)}}),
                el('button',{className:'bpr-primary',disabled:busy[0]||Boolean(data[0].gate),onClick:function(){wake('diary')}},'✍️ 写下这一天'))),
            !data[0].diaries.length?el('p',{className:'bpr-sub'},'日记本还是空的。点上方「安排一段日常」或选一天「写下这一天」吧。'):
            data[0].diaries.map(function(d){
              return el('article',{key:d.id,className:'bpr-note-item'+(d.retracted?' revoked':'')},
                el('div',{className:'bpr-head',style:{marginBottom:4}},
                  el('span',{className:'bpr-pill accent'},'📅 '+d.date+(d.entryKind==='daily'?' · 定时日记':d.entryKind==='activity'?' · 日常手记':'')+(d.mode==='evidence-fallback'?' · 资料留存':'')+(d.historical?' · 补记':'')+(d.retracted?' · 已收回':'')),
                  el('span',{className:'bpr-meta'},new Date(d.at).toLocaleString('zh-CN'))),
                el('pre',null,d.text),
                el('details',{className:'bpr-details'},
                  el('summary',null,'来源片段（'+d.sourceIds.length+'）与管理'),
                  d.sourceIds.length?d.sourceIds.map(function(id){return el('div',{key:id,className:'bpr-meta'},id)}):el('div',{className:'bpr-meta'},'本篇未引用额外片段。'),
                  !d.retracted?el('div',{className:'bpr-actions'},
                    el('button',{disabled:busy[0],onClick:function(){var reason=window.prompt('收回这段心声的原因：');if(reason&&reason.trim())run(function(){return post('room-retract',{id:d.id,reason:reason})})}},'收回这段心声')):null));
            }),
            el('details',{className:'bpr-details'},
              el('summary',null,'🛠 运行与调用记录（'+data[0].runs.length+'）'),
              data[0].runs.length?data[0].runs.map(function(r){
                return el('div',{key:r.id,className:'bpr-note-item'},
                  el('div',{className:'bpr-head',style:{marginBottom:2}},
                    el('strong',null,({completed:'已完成',failed:'未完成',interrupted:'已中止',running:'思考中',staged:'核对中'})[r.status]||r.status),
                    el('span',{className:'bpr-meta'},new Date(r.at).toLocaleString('zh-CN')+' · '+(r.automatic?'后台':'手动')+' · '+r.provider+'/'+r.model)),
                  r.error?el('div',{className:'bpr-toast error',style:{marginTop:4}},r.error):null,
                  el('div',{className:'bpr-meta'},(r.usage?r.usage.inputTokens+' 输入 / '+r.usage.outputTokens+' 输出 token':'无用量回执')+(r.activityReceipt?' · 回执 '+r.activityReceipt:'')),
                  r.growth?el('div',{className:'bpr-meta'},'成长理解：'+({applied:'已保存理解',deferred:'暂缓',failed:'未采用',disabled:'已关闭',none:'先好好生活'})[r.growth.status]+(r.growth.reason?' · '+r.growth.reason:'')):null);
              }):el('p',{className:'bpr-sub',style:{marginTop:6}},'暂无调用记录。')))):null);
    }

    PUBLIC_SETTINGS_CSS += '.body-settings-embedded{container:body-public-settings/inline-size}.body-settings-organized{--body-s-accent:#6caeaa;--body-s-border:var(--dsw-alias-border-l2,#45616a);--body-s-surface:var(--dsw-alias-interactive-bg-hover,#203b47);--body-s-fg:var(--dsw-alias-label-primary,#e8eeeb);--body-s-muted:var(--dsw-alias-label-secondary,#b4c7cb);color:var(--body-s-fg);padding:12px 4px}.body-settings-organized .body-settings-groups{background:var(--body-s-surface);padding:4px;border-radius:10px}.body-settings-organized .body-settings-group,.body-settings-organized .body-settings-page{cursor:pointer;box-shadow:none;transition:background .16s,color .16s}.body-settings-organized .body-settings-group:hover,.body-settings-organized .body-settings-page:hover{background:var(--body-s-surface)}.body-settings-organized button:focus-visible,.body-settings-organized input:focus-visible,.body-settings-organized select:focus-visible,.body-settings-organized textarea:focus-visible,.body-settings-organized summary:focus-visible{outline:2px solid var(--body-s-accent);outline-offset:3px}.body-settings-organized .body-settings-content{min-width:0;max-width:840px;outline:none;overflow-wrap:anywhere}.body-settings-organized .body-page-title{font-size:18px;line-height:1.4;margin:0 0 16px}.body-settings-organized .body-identity-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 20px}.body-settings-organized .body-identity-fields>label:last-child{grid-column:1/-1}.body-settings-organized fieldset{margin:0 0 24px;padding:16px;border:1px solid var(--body-s-border);border-radius:10px}.body-settings-organized legend{font-weight:650;padding:0 6px}.body-settings-organized label{margin:8px 0}.body-settings-organized label>input:not([type=checkbox]):not([type=radio]){width:100%}.body-settings-organized label>input[type=radio]{display:inline-block;width:16px;height:16px;margin:0 10px 0 0;accent-color:var(--body-s-accent);vertical-align:middle}.body-settings-organized .feature-grid{gap:10px 20px}.body-settings-organized .body-feature-toggle{display:flex;align-items:flex-start;gap:8px;min-width:0}.body-settings-organized .body-feature-toggle input{flex:0 0 16px;margin:5px 0 0}.body-settings-organized .body-feature-status{padding-left:0;font-size:12px;color:var(--body-s-muted)}.body-settings-organized .body-settings-advanced{border-top:1px solid var(--body-s-border);padding:14px 0;margin:0}.body-settings-organized .body-settings-advanced>summary{font-weight:600;cursor:pointer;line-height:24px}.body-settings-organized .body-settings-advanced[open]>summary{margin-bottom:14px}.body-settings-organized .body-settings-save{margin:18px 0 8px}.body-settings-organized .body-settings-save .primary{min-width:112px}.body-settings-organized input,.body-settings-organized textarea{caret-color:var(--body-s-accent)}.body-settings-organized ::selection{background:#6caeaa55;color:inherit}.body-settings-organized .body-settings-content>section>h3:first-child{margin-top:0}.body-settings-organized pre{max-width:100%;overflow-wrap:anywhere}@container body-public-settings (max-width:540px){.body-settings-organized .body-identity-fields{grid-template-columns:1fr;gap:0}.body-settings-organized .feature-grid{grid-template-columns:1fr}.body-settings-organized fieldset{padding:12px}.body-settings-organized .body-settings-content{width:100%}}@media(prefers-reduced-motion:reduce){.body-settings-organized .body-settings-group,.body-settings-organized .body-settings-page{transition:none}}';

    PUBLIC_SETTINGS_CSS += '.body-settings-organized .body-settings-content:focus-visible{outline:2px solid var(--body-s-accent);outline-offset:4px}.body-settings-organized .body-settings-group:not([aria-selected=true]):hover,.body-settings-organized .body-settings-page:not([aria-selected=true]):hover{box-shadow:inset 0 0 0 1px var(--body-s-border)}';

    function SessionBindingsPanel(props){
      var profile=props.profile||{},data=React.useState(null),busy=React.useState(false),error=React.useState(''),notice=React.useState(''),filter=React.useState(''),manualId=React.useState(''),manualPreset=React.useState('');
      var selected=React.useState(function(){return Array.isArray(profile.bindings&&profile.bindings.sessions)?profile.bindings.sessions.slice():[]});
      var presets=React.useState(function(){return Array.isArray(profile.bindings&&profile.bindings.presets)?profile.bindings.presets.slice():[]});
      var baseRev=React.useRef(Number(profile.revision)||0);
      async function load(){
        if(busy[0])return;busy[1](true);error[1]('');
        try{
          var r=await fetch('/body/public/sessions',{cache:'no-store'}),j=await r.json();
          if(!r.ok||!j.ok)throw Error(j.error||'读取会话列表失败');
          data[1](j);
          selected[1](Array.isArray(j.boundSessions)?j.boundSessions.slice():[]);
          presets[1](Array.isArray(j.extraPresets)?j.extraPresets.slice():[]);
          baseRev.current=Number(props.profile&&props.profile.revision)||baseRev.current;
        }catch(e){error[1](String(e.message||e))}finally{busy[1](false)}
      }
      React.useEffect(function(){load()},[]);
      async function saveBindings(nextSessions,nextPresets,msg){
        if(busy[0])return;busy[1](true);error[1]('');notice[1]('');
        try{
          var r=await fetch('/body/public/settings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({bindings:{sessions:nextSessions,presets:nextPresets}})}),j=await r.json();
          if(!r.ok||!j.ok)throw Error(j.error||'保存绑定失败');
          if(j.state)props.applyState(j.state);
          selected[1](Array.isArray(j.profile&&j.profile.bindings&&j.profile.bindings.sessions)?j.profile.bindings.sessions.slice():nextSessions);
          presets[1](Array.isArray(j.profile&&j.profile.bindings&&j.profile.bindings.presets)?j.profile.bindings.presets.slice():nextPresets);
          if(props.refresh)props.refresh();
          notice[1](msg||'绑定已保存，目标会话下一轮对话立即生效（无需重启）。');
          var r2=await fetch('/body/public/sessions',{cache:'no-store'}),j2=await r2.json();
          if(r2.ok&&j2.ok)data[1](j2);
        }catch(e){error[1](String(e.message||e))}finally{busy[1](false)}
      }
      function toggleSession(sid){
        var cur=selected[0],has=cur.includes(sid),next=has?cur.filter(function(x){return x!==sid}):cur.concat([sid]);
        saveBindings(next,presets[0],has?'已解除该会话的 Body 绑定。':'已绑定该会话：现在可以在该会话中直接使用 Body 工具与体感（无需开启小窝）。');
      }
      function addManualSession(e){
        e.preventDefault();var v=manualId[0].trim();if(!v)return;
        if(selected[0].includes(v)){notice[1]('该会话 ID 已经在绑定列表中。');manualId[1]('');return}
        manualId[1]('');saveBindings(selected[0].concat([v]),presets[0],'已手动添加会话绑定：'+v);
      }
      function addPreset(e){
        e.preventDefault();var v=manualPreset[0].trim();if(!v)return;
        if(v==='standard'){error[1]('为避免影响普通工作会话，不支持直接绑定全局 standard 预设；请在上方直接勾选你想要的那几个会话。');return}
        if(presets[0].includes(v)){notice[1]('该预设已经绑定过了。');manualPreset[1]('');return}
        manualPreset[1]('');saveBindings(selected[0],presets[0].concat([v]),'已添加自定义预设绑定：'+v);
      }
      function removePreset(p){
        saveBindings(selected[0],presets[0].filter(function(x){return x!==p}),'已移除预设绑定：'+p);
      }
      var list=(data[0]&&Array.isArray(data[0].sessions)?data[0].sessions:[]).filter(function(item){
        var q=filter[0].trim().toLowerCase();if(!q)return true;
        return [item.title,item.workspaceTitle,item.sessionId,item.agentPreset].join(' ').toLowerCase().includes(q);
      });
      return el('section',{className:'body-public-room body-session-bindings','aria-label':'绑定其他会话'},el('style',null,PUBLIC_SETTINGS_CSS),
        el('div',{className:'bpr-card'},
          el('div',{className:'bpr-head'},
            el('div',null,
              el('h3',{className:'bpr-title'},'🔗 把 Body 绑定给其他会话使用'),
              el('p',{className:'bpr-sub',style:{marginTop:4}},'不想用内置小窝？直接勾选下面你常用的聊天会话，它就能立刻获得 Body 的工具权限与实时体感，且不会影响其他工作窗口。')),
            el('div',{className:'bpr-badges'},
              el('span',{className:'bpr-pill accent'},'已绑定 '+selected[0].length+' 个会话'),
              el('button',{type:'button',disabled:busy[0],onClick:load},busy[0]?'读取中…':'🔄 刷新会话列表'))),
          bodyOptionHelp('bindings.sessions'),
          error[0]?el('div',{className:'bpr-toast error',role:'alert',style:{marginTop:8}},error[0]):null,
          notice[0]?el('div',{className:'bpr-toast success',role:'status',style:{marginTop:8}},notice[0]):null,
          data[0]&&data[0].reason?el('p',{className:'bpr-sub',style:{marginTop:8}},data[0].reason):null,
          el('div',{className:'bpr-row',style:{marginTop:10,marginBottom:10}},
            el('input',{style:{flex:'1 1 200px'},value:filter[0],placeholder:'按会话标题、工作区名或 ID 筛选…',onChange:function(e){filter[1](e.target.value)}})),
          !data[0]?el('p',{className:'bpr-sub'},'正在读取当前 DSH 中的会话列表…'):
          !list.length?el('p',{className:'bpr-sub'},'没有找到匹配的会话。你可以先在 DSH 左侧建一个聊天会话，点右上角「刷新会话列表」，或在下方手动输入会话 ID。'):
          el('div',{className:'bpr-room-toggles'},
            list.map(function(item){
              var isBound=selected[0].includes(item.sessionId);
              var lockedByRoom=item.isRoomHome||item.viaPreset;
              return el('label',{key:item.sessionId,className:'bpr-room-toggle'},
                el('span',{className:'bpr-room-toggle-head'},
                  el('input',{type:'checkbox',disabled:busy[0]||lockedByRoom,checked:lockedByRoom||isBound,onChange:function(){toggleSession(item.sessionId)}}),
                  el('span',null,item.title),
                  item.isRoomHome?el('span',{className:'bpr-pill sky'},'小窝专属会话（自动生效）'):
                  item.viaPreset?el('span',{className:'bpr-pill sky'},'经由预设 '+item.agentPreset+' 生效'):
                  isBound?el('span',{className:'bpr-pill accent'},'已绑定'):null,
                  item.archived?el('span',{className:'bpr-pill'},'已归档'):null,
                  item.missing?el('span',{className:'bpr-pill'},'列表未返回，取消勾选可移除'):null),
                el('small',{className:'body-option-help'},'工作区：'+item.workspaceTitle+' · 预设：'+(item.agentPreset||'未知')+' · 会话 ID：'+item.sessionId));
            })),
          el('form',{onSubmit:addManualSession,className:'bpr-row',style:{marginTop:12}},
            el('input',{style:{flex:'1 1 220px'},value:manualId[0],placeholder:'手动输入会话 ID（例如 session-xxxx）…',onChange:function(e){manualId[1](e.target.value)}}),
            el('button',{type:'submit',disabled:busy[0]||!manualId[0].trim()},'手动绑定该会话')),
          el('details',{className:'bpr-details',style:{marginTop:12}},
            el('summary',null,'进阶：按自定义预设 ID 批量绑定（当前 '+presets[0].length+' 个）'),
            bodyOptionHelp('bindings.presets'),
            el('form',{onSubmit:addPreset,className:'bpr-row',style:{marginTop:8}},
              el('input',{style:{flex:'1 1 200px'},value:manualPreset[0],placeholder:'输入自定义预设 ID（不能填 standard）…',onChange:function(e){manualPreset[1](e.target.value)}}),
              el('button',{type:'submit',disabled:busy[0]||!manualPreset[0].trim()},'添加预设')),
            presets[0].length?el('div',{className:'bpr-chip-list',style:{marginTop:8}},
              presets[0].map(function(p){
                return el('span',{key:p,className:'bpr-pill'},p,' ',el('button',{type:'button',disabled:busy[0],onClick:function(){removePreset(p)},style:{padding:'1px 6px',fontSize:11,marginLeft:4}},'移除'));
              })):el('p',{className:'bpr-sub',style:{marginTop:6}},'暂无额外的自定义预设绑定。'))));
    }

    function MemoryConnectionPanel(props){
      var p=props.profile,draft=useBodySettingsDraft(p,function(v){return {external:Boolean(v.features.memory),record:Boolean(v.local.experiences),writes:Object.assign({body:false,room:false,growth:false},v.memoryWrite)}}),external=[draft[0].external,function(v){draft[1](function(old){return Object.assign({},old,{external:v})})}],record=[draft[0].record,function(v){draft[1](function(old){return Object.assign({},old,{record:v})})}],help=React.useState(null),busy=React.useState(false),error=React.useState(''),notice=React.useState(''),ref=React.useRef(null),writes=[draft[0].writes,function(v){draft[1](function(old){return Object.assign({},old,{writes:v})})}];
      async function load(){var r=await fetch('/body/public/memory-help'),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'接入资料读取失败');help[1](j)}
      React.useEffect(function(){load().catch(function(e){error[1](e.message)})},[]);
      async function run(fn){if(busy[0])return;busy[1](true);error[1]('');notice[1]('');try{await fn()}catch(e){error[1](e.message);if(props.refresh)props.refresh()}finally{busy[1](false)}}
      function save(e){e.preventDefault();run(async function(){var r=await fetch('/body/public/settings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({features:{memory:external[0]},memoryWrite:writes[0],local:{experiences:record[0]},expectedRevision:draft.revision})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'保存失败');draft.accept(j.profile);if(j.state)props.applyState(j.state);props.refresh();await load();notice[1]('记忆设置已保存；没有发起模型调用或回填历史。')})}
      function copy(){run(async function(){if(!help[0])throw Error('提示词尚未读取');try{await navigator.clipboard.writeText(help[0].agentPrompt);notice[1]('Agent提示词已复制。')}catch(e){if(ref.current){ref.current.focus();ref.current.select()}notice[1]('已选中提示词，请按Ctrl+C复制。')}})}
      return el('section',{'aria-label':'记忆接入',className:'body-memory-connection'},el('h3',null,'记忆接入'),el('p',null,'默认使用本机轻量记忆。外部记忆按需增强，本地身体事实与成长依据继续保留。'),el('form',{onSubmit:save},draft.notice(busy[0]),el('fieldset',null,el('legend',null,'记忆方式'),[{value:false,label:'内置轻量记忆（默认）'},{value:true,label:'连接外部记忆（高级）'}].map(function(o){return el('label',{key:String(o.value)},el('input',{type:'radio',name:'body-memory-mode',checked:external[0]===o.value,onChange:function(){external[1](o.value)}}),o.label,bodyOptionHelp(o.value?'memory.external':'memory.local'))})),el('label',null,el('input',{type:'checkbox',checked:record[0],onChange:function(e){record[1](e.target.checked)}}),'记录本角色私人聊天原话',bodyOptionHelp('memory.record')),el('small',null,'关闭后停止新增并暂停使用聊天原话，旧记录保留。身体与生活事实由对应玩法管理。'),el('fieldset',null,el('legend',null,'写回外部记忆（默认全部关闭）'),el('p',null,'仅写回启用后产生或修订的记录，不自动补灌旧经历。'),Object.keys(writes[0]).map(function(key){return el('label',{key:key},el('input',{type:'checkbox',checked:writes[0][key],onChange:function(e){var next=Object.assign({},writes[0]);next[key]=e.target.checked;writes[1](next)}}),({body:'身体互动',room:'房间经历',growth:'性格成长'})[key],bodyOptionHelp('memory.write.'+key))})),el('button',{type:'submit',disabled:busy[0]},'保存记忆设置')),el('p',{role:'status'},help[0]?help[0].status.reason:'正在检测记忆接入…'),el('button',{disabled:busy[0],onClick:function(){run(load)}},'重新检测接入'),help[0]&&help[0].writeback?el('section',null,el('h4',null,'写回状态与回执'),bodyOptionGuides(['memory.sync','memory.retry','memory.receipts'],'同步与回执说明'),el('p',null,help[0].writeback.available?'已发现支持幂等写入的接收方':'接收方未提供v2写入能力；不会发送'),el('button',{disabled:busy[0],onClick:function(){run(async function(){var r=await fetch('/body/public/memory-sync',{method:'POST',headers:{'content-type':'application/json'},body:'{}'}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'同步失败');await load()})}},'同步已排队记录'),help[0].writeback.receipts.map(function(r){return el('p',{key:r.eventId},r.category+' · '+r.operation+' · '+r.status,r.status==='uncertain'||r.status==='rejected'?el('button',{onClick:function(){run(async function(){var response=await fetch('/body/public/memory-sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({retry:r.eventId})}),j=await response.json();if(!response.ok||!j.ok)throw Error(j.error||'重试失败');await load()})}},'按原编号重试'):null)})):null,el('details',null,el('summary',null,'外部记忆接入教程'),el('pre',{style:{whiteSpace:'pre-wrap',font:'inherit'}},help[0]?help[0].guide:'正在读取…')),el('details',null,el('summary',null,'交给Agent适配'),bodyOptionHelp('memory.guide'),el('button',{disabled:busy[0]||!help[0],onClick:copy},'复制记忆接入提示词'),el('textarea',{ref:ref,readOnly:true,rows:10,value:help[0]?help[0].agentPrompt:'','aria-label':'记忆接入Agent提示词',style:{width:'100%'}})),error[0]?el('p',{role:'alert'},error[0]):null,notice[0]?el('p',{role:'status'},notice[0]):null);
    }

    PUBLIC_SETTINGS_CSS += '.body-settings-organized .body-feature-explanation{display:block;margin-top:6px}.body-settings-organized .body-feature-explanation small{display:block;line-height:1.65;margin:4px 0;color:var(--body-s-muted)}.body-settings-organized .feature-grid{gap:18px 24px}.body-settings-organized .body-feature-toggle>span{min-width:0}.body-settings-organized .body-feature-toggle strong{font-weight:650}';

    PUBLIC_SETTINGS_CSS += '.body-daily-preset textarea{display:block;box-sizing:border-box;width:100%;margin:8px 0;font:inherit;line-height:1.65;color:inherit;background:transparent;border:1px solid var(--body-s-border);border-radius:8px;padding:10px;resize:vertical}.body-daily-preset pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:360px;overflow:auto;font:inherit;font-size:13px;line-height:1.6;padding:12px;background:var(--body-s-surface);border-radius:8px}.body-daily-preset fieldset small{display:block;margin:6px 0 12px}';

    PUBLIC_SETTINGS_CSS += '.body-option-help{display:block;font-size:12px;line-height:1.65;margin:6px 0 10px;color:var(--body-s-muted,var(--dsw-alias-label-secondary,#b4c7cb));font-weight:400;white-space:normal;overflow-wrap:anywhere}.body-option-guide{margin:12px 0 18px}.body-option-guide summary{cursor:pointer;font-size:13px}.body-option-guide p{margin:10px 0}.body-option-guide .body-option-help{margin-top:3px}.body-settings label>.body-option-help{max-width:68ch}';

    PUBLIC_SETTINGS_CSS += '.body-settings-conflict{margin:12px 0 18px;padding:10px 0;border-top:1px solid var(--body-s-border,#45616a);border-bottom:1px solid var(--body-s-border,#45616a)}.body-settings-conflict p{font-size:13px;line-height:1.65}';

    PUBLIC_SETTINGS_CSS += [
      '.bsl-wrap{display:flex;flex-direction:column;gap:14px;color:var(--dsw-alias-label-primary,var(--xc4,#e8eeeb))}',
      '.bsl-wrap input:not([type=checkbox]){font:inherit;padding:8px 11px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2,var(--xc6,#53767d));background:var(--dsw-alias-bg-layer-1,var(--xc7,#203b47));color:var(--dsw-alias-label-primary,var(--xc4,#eef6f5));font-size:13px}',
      '.bsl-wrap button{font:inherit;padding:7px 11px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2,var(--xc6,#53767d));background:var(--dsw-alias-bg-layer-1,var(--xc7,#203b47));color:var(--dsw-alias-label-primary,var(--xc4,#eef6f5));cursor:pointer;font-size:13px}',
      '.bsl-wrap button:hover{filter:brightness(1.1)}',
      '.bsl-wrap button.primary{background:#81bcb0;color:#102a30;border-color:#81bcb0;font-weight:700}',
      '.bsl-modebar{display:flex;flex-wrap:wrap;gap:6px;padding:4px;border-radius:10px;background:var(--dsw-alias-bg-layer-1,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.22))}',
      '.bsl-modebtn{flex:1 1 110px;padding:8px 12px;border-radius:8px;border:1px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary,inherit);font-weight:600;font-size:13px;cursor:pointer;transition:background .15s,border-color .15s,color .15s}',
      '.bsl-modebtn.active-save{background:rgba(129,188,176,.22);border-color:rgba(129,188,176,.65);color:var(--dsw-alias-label-primary,inherit)}',
      '.bsl-modebtn.active-load{background:rgba(110,175,235,.22);border-color:rgba(110,175,235,.65);color:var(--dsw-alias-label-primary,inherit)}',
      '.bsl-modebtn.active-auto{background:rgba(218,176,108,.22);border-color:rgba(218,176,108,.65);color:var(--dsw-alias-label-primary,inherit)}',
      '.bsl-dirbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-radius:9px;background:var(--dsw-alias-bg-layer-1,rgba(127,127,127,.08));border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.2));font-size:12px}',
      '.bsl-dirbar code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px;word-break:break-all;color:var(--dsw-alias-label-primary,inherit)}',
      '.bsl-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
      '.bsl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}',
      '@media(max-width:700px){.bsl-grid{grid-template-columns:1fr}}',
      '.bsl-slot{position:relative;display:flex;gap:12px;padding:11px;border-radius:12px;border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.25));background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1,rgba(127,127,127,.07)));transition:border-color .15s,transform .15s,box-shadow .15s;min-height:112px}',
      '.bsl-slot.filled:hover{border-color:rgba(129,188,176,.75);box-shadow:0 4px 16px rgba(0,0,0,.14)}',
      '.bsl-slot.mode-load.filled:hover{border-color:rgba(110,175,235,.8)}',
      '.bsl-slot.empty{border-style:dashed;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;opacity:.92}',
      '.bsl-slot.empty.clickable{cursor:pointer}',
      '.bsl-slot.empty.clickable:hover{border-color:rgba(129,188,176,.8);background:rgba(129,188,176,.08)}',
      '.bsl-slot.empty.dim{opacity:.52}',
      '.bsl-thumb{position:relative;flex:0 0 68px;width:68px;height:90px;border-radius:8px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.25));background:rgba(15,28,36,.38)}',
      '.bsl-thumb img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}',
      '.bsl-phase-tag{position:absolute;left:0;right:0;bottom:0;padding:2px 4px;font-size:10px;line-height:1.3;text-align:center;background:rgba(10,18,26,.78);color:#eef6f5;font-weight:600}',
      '.bsl-info{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:5px}',
      '.bsl-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
      '.bsl-num{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;font-weight:700;padding:2px 6px;border-radius:5px;background:rgba(129,188,176,.22);border:1px solid rgba(129,188,176,.45);color:var(--dsw-alias-label-primary,inherit);letter-spacing:.04em}',
      '.bsl-num.auto{background:rgba(218,176,108,.22);border-color:rgba(218,176,108,.5)}',
      '.bsl-title{font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;color:var(--dsw-alias-label-primary,inherit)}',
      '.bsl-meta{font-size:11.5px;line-height:1.45;color:var(--dsw-alias-label-secondary,#9fb7be);display:flex;flex-wrap:wrap;gap:4px 8px}',
      '.bsl-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:99px;font-size:11.5px;font-weight:650;border:1px solid rgba(129,188,176,.55);background:rgba(129,188,176,.18);color:var(--dsw-alias-label-primary,var(--xc4,#eef6f5))}',
      '.bsl-badge.theme{padding:1px 7px;font-size:11px;border-color:rgba(167,145,202,.55);background:rgba(167,145,202,.2);color:var(--dsw-alias-label-primary,var(--xc4,#eef6f5))}',
      '.bsl-actions{display:flex;flex-direction:column;gap:4px;margin-top:3px}',
      '.bsl-act-row{display:flex;flex-wrap:wrap;gap:5px;align-items:center}',
      '.bsl-actions button{padding:4px 8px;font-size:11.5px;border-radius:6px;line-height:1.35;border:1px solid var(--dsw-alias-border-l2,var(--xc6,#53767d));background:var(--dsw-alias-bg-layer-1,var(--xc7,#203b47));color:var(--dsw-alias-label-primary,var(--xc4,#eef6f5));cursor:pointer}',
      '.bsl-actions button.bsl-btn-load{background:rgba(110,175,235,.22);border-color:rgba(110,175,235,.65);font-weight:650}',
      '.bsl-actions button.bsl-btn-save{background:rgba(129,188,176,.22);border-color:rgba(129,188,176,.65);font-weight:650}',
      '.bsl-actions button.bsl-btn-danger{color:#ff9b92;border-color:rgba(255,138,128,.45)}',
      '.bsl-file-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border:1px solid var(--dsw-alias-border-l2,var(--xc6,#53767d));border-radius:8px;background:var(--dsw-alias-bg-layer-1,var(--xc7,#203b47));color:var(--dsw-alias-label-primary,var(--xc4,#eef6f5));cursor:pointer;font-size:13px;font-weight:600;margin:0}',
      '.bsl-file-btn input{display:none}'
    ].join('');

    function SaveLoadPanel(props){
      var profile=props.profile||{};
      var mode=React.useState('save');
      var list=React.useState([]);
      var saveDir=React.useState('');
      var slotCount=React.useState(12);
      var note=React.useState('');
      var keepBindings=React.useState(true);
      var busy=React.useState(false);
      var loaded=React.useState(false);
      var error=React.useState('');
      var notice=React.useState('');
      var fileRef=React.useRef(null);

      function fmtBytes(n){
        var b=Number(n)||0;
        if(b<1024)return b+' B';
        if(b<1024*1024)return (b/1024).toFixed(1)+' KB';
        return (b/(1024*1024)).toFixed(2)+' MB';
      }
      function fmtTime(iso){
        var d=new Date(iso);
        if(!Number.isFinite(d.getTime()))return String(iso||'');
        var pad=function(x){return String(x).padStart(2,'0')};
        return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes());
      }
      function portraitUrl(item){
        var t=item&&item.theme&&item.theme!=='default'?item.theme:'';
        var p=item&&item.phase||'calm';
        return t?'/body/portrait/'+encodeURIComponent(t)+'/'+encodeURIComponent(p)+'.png':'/body/portrait/'+encodeURIComponent(p)+'.png';
      }
      async function loadList(silent){
        if(!silent){error[1]('');}
        try{
          var r=await fetch('/body/public/backups',{cache:'no-store'}),j=await r.json();
          if(!r.ok||!j.ok)throw Error(j.error||'读取存档列表失败');
          list[1](Array.isArray(j.backups)?j.backups:[]);
          if(j.saveDir)saveDir[1](j.saveDir);
          if(j.slotCount)slotCount[1](Number(j.slotCount)||12);
          loaded[1](true);
        }catch(e){error[1](String(e.message||e));loaded[1](true)}
      }
      React.useEffect(function(){loadList(true)},[]);

      async function runOp(fn){
        if(busy[0])return;
        busy[1](true);error[1]('');notice[1]('');
        try{await fn()}catch(e){error[1](String(e.message||e))}finally{busy[1](false)}
      }
      async function postJson(route,body){
        var r=await fetch('/body/public/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})}),j=await r.json();
        if(!r.ok||!j.ok)throw Error(j.error||'操作失败');
        if(Array.isArray(j.backups))list[1](j.backups);
        if(j.saveDir)saveDir[1](j.saveDir);
        if(j.state&&props.applyState)props.applyState(j.state);
        return j;
      }
      async function saveToSlot(slotNum,existing){
        if(existing&&!window.confirm('覆盖「存档 NO.'+String(slotNum).padStart(2,'0')+'」？\n原存档：'+(existing.label||existing.displayName||'未命名')+'（'+fmtTime(existing.createdAt)+'）'))return;
        await runOp(async function(){
          await postJson('settings',{ui:readLocalBodyUi(profile.ui)});
          var labelText=note[0].trim()||(existing&&existing.label?existing.label:'');
          var j=await postJson('backup',{slot:slotNum,label:labelText,kind:'slot'});
          note[1]('');
          notice[1]('已存入「存档 NO.'+String(slotNum).padStart(2,'0')+'」'+(j.backup&&j.backup.label?'（'+j.backup.label+'）':'')+'，保存在 save 文件夹。');
        });
      }
      async function quickSave(){
        var bySlot={};
        list[0].forEach(function(item){if(item.slot)bySlot[item.slot]=item});
        var emptySlot=null;
        for(var i=1;i<=slotCount[0];i++){if(!bySlot[i]){emptySlot=i;break}}
        await runOp(async function(){
          await postJson('settings',{ui:readLocalBodyUi(profile.ui)});
          var labelText=note[0].trim();
          if(emptySlot){
            await postJson('backup',{slot:emptySlot,label:labelText||'快速存档',kind:'slot'});
            note[1]('');
            notice[1]('已快速存入空槽位「NO.'+String(emptySlot).padStart(2,'0')+'」。');
          }else{
            await postJson('backup',{label:labelText||'快速备份',kind:'quick'});
            note[1]('');
            notice[1]('12 个槽位已满，已另存一份快速备份到「自动保护与历史」中。');
          }
        });
      }
      async function loadSave(item){
        var title=item.slot?'存档 NO.'+String(item.slot).padStart(2,'0'):(item.label||'本机备份');
        var msg='确认读取「'+title+'」？\n角色：'+(item.displayName||profile.displayName)+' · 阶段：'+(item.phaseLabel||'')+' · 主题：'+(item.themeLabel||'')+'\n时间：'+fmtTime(item.createdAt)+'\n\n读档前会自动把当前进度另存一份「读档前自动保护」；读档后设备停止、角色休眠、自动活动暂停'+(keepBindings[0]?'，当前已绑定的会话将为你保留。':'。');
        if(!window.confirm(msg))return;
        await runOp(async function(){
          var j=await postJson('restore',{id:item.id,keepBindings:keepBindings[0]});
          if(j.state&&j.state.publicProfile&&props.onRestoredProfile)props.onRestoredProfile(j.state.publicProfile);
          notice[1]('读档成功！「'+title+'」已载入（读档前进度已自动保护留存）。');
          if(props.refresh)props.refresh();
        });
      }
      async function renameSave(item){
        var next=window.prompt('修改这条存档的备注（最多 60 字，留空可清除）：',item.label||'');
        if(next===null)return;
        await runOp(async function(){
          await postJson('backup/rename',{id:item.id,label:next});
          notice[1]('存档备注已更新。');
        });
      }
      async function removeSave(item){
        var title=item.slot?'存档 NO.'+String(item.slot).padStart(2,'0'):item.id;
        if(!window.confirm('确认永久删除「'+title+'」吗？删除后无法恢复。'))return;
        await runOp(async function(){
          await postJson('backup/delete',{id:item.id});
          notice[1]('已删除存档：'+title);
        });
      }
      function downloadSave(item){
        var a=document.createElement('a');
        a.href='/body/public/backup/download?id='+encodeURIComponent(item.id);
        a.download=item.id;
        a.click();
      }
      async function copyDir(){
        if(!saveDir[0])return;
        try{await navigator.clipboard.writeText(saveDir[0]);notice[1]('已复制默认 save 文件夹路径。')}catch(e){notice[1]('路径：'+saveDir[0])}
      }
      function doExport(){
        if(props.exportSave)return props.exportSave();
        runOp(async function(){
          await postJson('settings',{ui:readLocalBodyUi(profile.ui)});
          var r=await fetch('/body/public/export'),j=await r.json();
          if(!r.ok||j.format!=='dsh-body-save')throw Error('导出失败');
          var url=URL.createObjectURL(new Blob([JSON.stringify(j,null,2)],{type:'application/json'})),a=document.createElement('a');
          a.href=url;a.download='body-migration-'+(profile.character||'companion')+'-'+Date.now()+'.json';a.click();URL.revokeObjectURL(url);
          notice[1]('完整迁移包已导出，含设置、立绘、人设与经历。');
        });
      }
      function doImport(file){
        if(!file)return;
        if(props.importSave)return props.importSave(file);
        runOp(async function(){
          if(file.size>256*1024*1024)throw Error('迁移包最大256MB');
          var save=JSON.parse(await file.text()),checked=await postJson('migration-check',{save:save}),m=checked.migration;
          var message='将恢复 '+m.displayName+'（'+m.character+'）\n'+(m.settingsIncluded?'包含完整设置、'+m.portraitSlots+' 个立绘槽位和人设文件。':'旧版存档不含设置与立绘，将保留现有资料。')+'\n轻量经历 '+m.experienceRecords+' 条。\n当前资料会先自动备份。恢复后设备停止、进入休眠，自动活动和外部联动暂停。继续吗？';
          if(!window.confirm(message))return;
          var j=await postJson('restore',{save:save});
          if(j.state&&j.state.publicProfile){applyBodyUi(j.state.publicProfile.ui);if(props.onRestoredProfile)props.onRestoredProfile(j.state.publicProfile)}
          notice[1]('已恢复。设备停机并休眠，自动活动和外部联动已暂停；请核对目标宿主的模型配置。');
          if(props.refresh)props.refresh();
        });
      }
      function doResetAll(){
        if(props.resetAllSettings)return props.resetAllSettings();
        if(!window.confirm('确认重置所有设置与调参为默认值？\n重置前会自动创建完整本机备份；已有身体数据、日记、回忆和立绘素材均会保留。'))return;
        runOp(async function(){
          var j=await postJson('settings-reset',{});
          if(j.profile){applyBodyUi(j.profile.ui);if(props.onRestoredProfile)props.onRestoredProfile(j.profile)}
          notice[1]('已重置所有设置与调参为默认值（重置前已自动保护备份）。');
          await loadList(true);
          if(props.refresh)props.refresh();
        });
      }

      var slotMap={};
      var autoItems=[];
      list[0].forEach(function(item){
        if(item.slot&&item.slot>=1&&item.slot<=slotCount[0])slotMap[item.slot]=item;
        else autoItems.push(item);
      });
      var filledCount=Object.keys(slotMap).length;
      var slots=[];
      for(var idx=1;idx<=slotCount[0];idx++)slots.push({num:idx,item:slotMap[idx]||null});

      return el('section',{className:'body-public-room bsl-wrap','aria-label':'游戏风存档与读档'},el('style',null,PUBLIC_SETTINGS_CSS),
        el('div',{className:'bpr-card'},
          el('div',{className:'bpr-head'},
            el('div',null,
              el('h3',{className:'bpr-title'},'💾 存档与读档'),
              el('p',{className:'bpr-sub',style:{marginTop:4}},'像游戏存档一样随时留档、回档；所有本机存档统一存放在角色专属的 save 文件夹，读档前会自动保护当前进度。')),
            el('div',{className:'bpr-badges'},
              el('span',{className:'bsl-badge'},'已用槽位 '+filledCount+' / '+slotCount[0]),
              el('button',{type:'button',disabled:busy[0],onClick:function(){loadList(false)}},'🔄 刷新'))),
          el('div',{className:'bsl-dirbar',style:{marginTop:10}},
            el('span',null,'📁 默认 save 文件夹：',el('code',null,saveDir[0]||'body-public/'+(profile.character||'companion')+'/save')),
            saveDir[0]?el('button',{type:'button',onClick:copyDir,style:{padding:'3px 9px',fontSize:12}},'复制路径'):null),
          el('div',{className:'bsl-modebar',role:'tablist','aria-label':'存档模式切换',style:{marginTop:12}},
            el('button',{type:'button',role:'tab','aria-selected':mode[0]==='save',className:'bsl-modebtn'+(mode[0]==='save'?' active-save':''),onClick:function(){mode[1]('save')}},'💾 存档模式 (SAVE)'),
            el('button',{type:'button',role:'tab','aria-selected':mode[0]==='load',className:'bsl-modebtn'+(mode[0]==='load'?' active-load':''),onClick:function(){mode[1]('load')}},'📂 读档模式 (LOAD)'),
            el('button',{type:'button',role:'tab','aria-selected':mode[0]==='auto',className:'bsl-modebtn'+(mode[0]==='auto'?' active-auto':''),onClick:function(){mode[1]('auto')}},'🛡️ 自动保护与历史 ('+autoItems.length+')')),
          el('div',{className:'bsl-toolbar',style:{marginTop:12}},
            el('input',{style:{flex:'1 1 200px'},maxLength:60,value:note[0],placeholder:'存档备注（可选，如：告白前）…',onChange:function(e){note[1](e.target.value)}}),
            el('button',{type:'button',className:'primary',disabled:busy[0],onClick:quickSave},busy[0]?'处理中…':'⚡ 快速存档'),
            el('label',{style:{display:'inline-flex',alignItems:'center',margin:0,fontSize:12.5,cursor:'pointer'}},
              el('input',{type:'checkbox',checked:keepBindings[0],onChange:function(e){keepBindings[1](e.target.checked)}}),
              '本机读档保留已绑定会话')),
          error[0]?el('div',{className:'bpr-toast error',role:'alert',style:{marginTop:10}},error[0]):null,
          notice[0]?el('div',{className:'bpr-toast success',role:'status',style:{marginTop:10}},notice[0]):null,
          !loaded[0]?el('p',{className:'bpr-sub',style:{marginTop:12}},'正在读取 save 文件夹中的存档…'):
          mode[0]==='auto'?el('div',{style:{marginTop:12}},
            el('p',{className:'bpr-sub',style:{marginBottom:10}},'每次读档、导入或重置设置前，系统都会在这里自动留存一份保护存档（自动保护最多保留最新 12 份，不会影响你手动存入的 1–12 号槽位）。'),
            !autoItems.length?el('p',{className:'bpr-sub'},'暂无自动保护或历史备份记录。'):
            el('div',{className:'bsl-grid'},
              autoItems.map(function(item){
                return el('div',{key:item.id,className:'bsl-slot filled mode-load'},
                  el('div',{className:'bsl-thumb'},
                    el('img',{src:portraitUrl(item),alt:item.displayName||'立绘',loading:'lazy'}),
                    el('span',{className:'bsl-phase-tag'},item.phaseLabel||'平静')),
                  el('div',{className:'bsl-info'},
                    el('div',null,
                      el('div',{className:'bsl-top'},
                        el('span',{className:'bsl-num auto'},item.kind==='auto'?'自动保护':item.legacy?'旧版备份':'快速备份'),
                        el('span',{className:'bsl-title',title:item.label||item.id},item.label||item.displayName||'本机快照')),
                      el('div',{className:'bsl-meta',style:{marginTop:4}},
                        el('span',null,fmtTime(item.createdAt)),
                        el('span',null,(item.displayName||'')+' · '+(item.themeLabel||'默认')),
                        el('span',null,'经历 '+(item.experienceRecords||0)+' 条'),
                        el('span',null,fmtBytes(item.bytes)))),
                    el('div',{className:'bsl-actions'},
                      el('button',{type:'button',className:'bsl-btn-load',disabled:busy[0],onClick:function(){loadSave(item)}},'📂 读取'),
                      el('button',{type:'button',disabled:busy[0],onClick:function(){renameSave(item)}},'✏️ 备注'),
                      el('button',{type:'button',disabled:busy[0],onClick:function(){downloadSave(item)}},'⬇️ 导出'),
                      el('button',{type:'button',className:'bsl-btn-danger',disabled:busy[0],onClick:function(){removeSave(item)}},'🗑️'))));
              }))):
          el('div',{className:'bsl-grid',style:{marginTop:12}},
            slots.map(function(entry){
              var numStr=String(entry.num).padStart(2,'0');
              var item=entry.item;
              if(!item){
                var canSave=mode[0]==='save';
                return el('div',{key:'slot-'+numStr,className:'bsl-slot empty'+(canSave?' clickable':' dim'),onClick:canSave&&!busy[0]?function(){saveToSlot(entry.num,null)}:undefined},
                  el('span',{className:'bsl-num'},'NO.'+numStr),
                  el('strong',{style:{fontSize:13}},canSave?'＋ 空存档槽（点击存入当前进度）':'空存档槽'),
                  el('small',{className:'body-option-help',style:{margin:0}},canSave?'将保存到 save/slot-'+numStr+'.json':'切回「存档模式」即可存入进度'));
              }
              return el('div',{key:'slot-'+numStr,className:'bsl-slot filled mode-'+mode[0]},
                el('div',{className:'bsl-thumb'},
                  el('img',{src:portraitUrl(item),alt:item.displayName||'立绘',loading:'lazy'}),
                  el('span',{className:'bsl-phase-tag'},item.phaseLabel||'平静')),
                el('div',{className:'bsl-info'},
                  el('div',null,
                    el('div',{className:'bsl-top'},
                      el('span',{className:'bsl-num'},'NO.'+numStr),
                      el('span',{className:'bsl-title',title:item.label||item.displayName},item.label||(item.displayName+' 的存档')),
                      el('span',{className:'bsl-badge theme'},item.themeLabel||'默认')),
                    el('div',{className:'bsl-meta',style:{marginTop:4}},
                      el('span',null,fmtTime(item.createdAt)),
                      el('span',null,'欲 '+item.desire+' / 寂 '+item.loneliness),
                      el('span',null,'经历 '+(item.experienceRecords||0)+' 条'),
                      el('span',null,fmtBytes(item.bytes)))),
                  el('div',{className:'bsl-actions'},
                    el('div',{className:'bsl-act-row'},
                      mode[0]==='load'?el('button',{type:'button',className:'bsl-btn-load',disabled:busy[0],onClick:function(){loadSave(item)}},'📂 读取此档'):null,
                      mode[0]==='save'?el('button',{type:'button',className:'bsl-btn-save',disabled:busy[0],onClick:function(){saveToSlot(entry.num,item)}},'💾 覆盖存入'):null,
                      mode[0]==='save'?el('button',{type:'button',className:'bsl-btn-load',disabled:busy[0],onClick:function(){loadSave(item)}},'📂 读取'):null,
                      mode[0]==='load'?el('button',{type:'button',disabled:busy[0],onClick:function(){saveToSlot(entry.num,item)}},'💾 覆盖'):null),
                    el('div',{className:'bsl-act-row'},
                      el('button',{type:'button',disabled:busy[0],onClick:function(){renameSave(item)}},'✏️ 备注'),
                      el('button',{type:'button',disabled:busy[0],onClick:function(){downloadSave(item)}},'⬇️ 导出'),
                      el('button',{type:'button',className:'bsl-btn-danger',disabled:busy[0],onClick:function(){removeSave(item)}},'🗑️ 删除')))));
            }))),
        el('div',{className:'bpr-card'},
          el('h4',{className:'bpr-title',style:{fontSize:14,marginBottom:6}},'📦 跨设备迁移与维护'),
          el('p',{className:'bpr-sub',style:{marginBottom:10}},'换电脑或升级大版本前，可导出完整迁移包（含设置、立绘、基础人设、成长经历与预算，最大 256MB）；支持导入新版迁移包与旧版存档。'),
          el('div',{className:'actions',style:{marginTop:8,alignItems:'center'}},
            el('button',{type:'button',disabled:busy[0],onClick:doExport},'📤 导出完整迁移包 (.json)'),
            el('label',{className:'bsl-file-btn'},'📥 导入存档 / 迁移包',el('input',{ref:fileRef,type:'file',accept:'.json,application/json',disabled:busy[0],onChange:function(e){var f=e.target.files&&e.target.files[0];if(e.target)e.target.value='';if(f)doImport(f)}})),
            el('button',{type:'button',disabled:busy[0],onClick:doResetAll},'🔄 重置所有设置')),
          bodyOptionGuides(['data.export','data.backup','data.list','data.import','data.restore'],'存档、读档与跨设备迁移说明')));
    }
