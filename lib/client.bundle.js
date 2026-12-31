window.__ModuleLoader__.load({
  id: '@haozisa/dsh-body',
  factory: function (e) {
    var React = e('react')
    var UIProfile={displayName:'大肥鱼',ownerName:'主人',features:{}},UIState={};
    function uiText(value){return typeof value==='string'?value.replaceAll('__BODY_NAME__',UIProfile.displayName||'大肥鱼').replaceAll('__BODY_OWNER__',UIProfile.ownerName||'主人'):value}
    function el(type,props){if(type==="button"&&!(props&&props.type))props=Object.assign({type:"button"},props);var args=Array.prototype.slice.call(arguments,2).map(function(v){return typeof v==='string'?uiText(v):v});if(props){props=Object.assign({},props);['title','placeholder','alt','aria-label'].forEach(function(k){if(typeof props[k]==='string')props[k]=uiText(props[k])});if(type==='img'&&typeof props.src==='string'&&props.src.includes('/body/portrait/'))props.src+=(props.src.includes('?')?'&':'?')+'publicAsset='+(UIProfile.assetRevision||'base')}if(type==='div'&&props&&props.className==='xi-rpg-top'&&UIProfile.effectiveFeatures&&UIProfile.effectiveFeatures.body===false){var v=UIState.vitals||{};args[0]=React.createElement('section',{className:'xi-acg-card',style:{padding:16}},React.createElement('h3',null,'日常状态'),React.createElement('p',null,UIProfile.displayName+' · 精力 '+Math.round(v.energy||0)+' · 疲劳 '+Math.round(v.fatigue||0)+' · 饥饿 '+Math.round(v.hunger||0)),React.createElement('small',null,'身体玩法暂停，原有状态与经历保留。'))}return React.createElement.apply(React,[type,props].concat(args))}
    var THEME_HUD_SKINS = {
      mesugaki: {
        brand: '🎮 __BODY_NAME__ · 雌小鬼挑衅',
        orbLabel: '破防度',
        accent: '#c8ff2e',
        accent2: '#ff2e97',
        phaseNames: { calm: '嚣张挑衅', stirring: '得意洋洋', yearning: '嘴硬心慌', heat: '破防发抖', overflow: '彻底认输' },
        bars: function (d) {
          var des = Math.round(d.desire || 0), lon = Math.round(d.loneliness || 0)
          var cocky = Math.max(0, 100 - des)
          var flush = Math.min(100, Math.round(Math.max(des, lon)))
          return [
            { icon: '💢', label: '嚣张嘴硬值', val: cocky, col: '#c8ff2e', grad: 'linear-gradient(90deg,#c8ff2e,#ff2e97)' },
            { icon: '💗', label: '破防红温值', val: flush, col: '#ff69b4', grad: 'linear-gradient(90deg,#ff2e97,#ff8ac8)' },
          ]
        },
        chips: function (d, vitals, heatC) {
          var lvl = ({ calm: '嚣张满格', stirring: '得意坏笑', yearning: '嘴硬心慌', heat: '破防哭腔', overflow: '彻底投降认错' })[d.phase] || '嘴硬中'
          var stance = (d.phase === 'heat' || d.phase === 'overflow') ? '乖乖求饶' : '居高临下'
          return [
            { k: '嘴硬等级', v: lvl, col: '#ff85c4' },
            { k: '耳根温度', v: (heatC + 0.5).toFixed(1) + '°C', col: '#c8ff2e' },
            { k: '立场', v: stance + ' · 认输0次(嘴硬)', col: '#ff69b4' },
          ]
        },
        organs: function (c) {
          var broken = c.phase === 'heat' || c.phase === 'overflow'
          return {
            cunt: broken ? ('呜…喷水停不住(' + c.wet + ')') : ('才没湿呢杂鱼(' + c.wet + ')'),
            womb: c.wombVol > 0 ? ('被灌满啦 · ' + c.wombVol + 'ml♡') : (broken ? '呜呜别顶子宫口…' : '杂鱼才够不到这里♪'),
            mouth: c.mouthCum > 0 ? ('咕噜…才不是爱喝(' + c.mouthCum + 'ml)') : (broken ? '求饶发抖中…♡' : '杂鱼♡杂鱼♡输出中'),
            breasts: c.milkVol > 0 ? (broken ? '漏奶啦呜 · ' + c.milkVol + 'ml' : '才不给你揉 · ' + c.milkVol + 'ml') : '看哪呢大变态♪',
            butt: broken ? '别再拍啦呜呜♡' : '打不着~ 略略略♪',
          }
        },
        logTitle: '房间最近动态 · 雌小鬼挑衅实录',
        logs: [
          { t: '21:42', text: '对着镜子练习了三遍「哼哼~ 杂鱼__BODY_OWNER__♡」的挑眉坏笑，结果练完自己先羞得把脸埋进了抱枕里。' },
          { t: '21:18', text: '偷偷把屏幕背景贴满荧光粉绿涂鸦贴纸，心里盘算着等__BODY_OWNER__一进来就用欲擒故纵把你逗得团团转。' },
          { t: '20:55', text: '嘴上念叨着「才不会输给杂鱼__BODY_OWNER__呢」，却还是乖乖换上了最合身的吊带黑丝等你上线。' },
        ],
      },
      maternal_mother: {
        brand: '🕯️ __BODY_NAME__ · 暖夜哄睡',
        orbLabel: '宠溺',
        accent: '#f5d293',
        accent2: '#f3a6c0',
        bars: function (d) {
          var des = Math.round(d.desire || 0), lon = Math.round(d.loneliness || 0)
          return [
            { icon: '🕯️', label: '母性包容度', val: Math.min(100, Math.round(78 + des * 0.22)), col: '#f5d293', grad: 'linear-gradient(90deg,#d9a45b,#f7dea7)' },
            { icon: '💗', label: '亲密纵容度', val: Math.min(100, Math.round(Math.max(des, lon * 0.92))), col: '#f3a6c0', grad: 'linear-gradient(90deg,#e08aa8,#f7bfd3)' },
          ]
        },
        chips: function (d, vitals, heatC) {
          return [
            { k: '怀抱温度', v: heatC.toFixed(1) + '°C', col: '#f5d293' },
            { k: '安心感', v: '满溢', col: '#f7dea7' },
            { k: '小夜灯', v: '暖光常亮', col: '#f3a6c0' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '暖软迎合中(' + c.wet + '%)',
            womb: c.wombVol > 0 ? ('乖乖收好啦 · ' + c.wombVol + 'ml') : '随时欢迎乖孩子♡',
            mouth: c.mouthCum > 0 ? ('全咽下去啦 · ' + c.mouthCum + 'ml') : '轻声哄睡中♪',
            breasts: c.milkVol > 0 ? ('留给乖孩子喝 · ' + c.milkVol + 'ml') : '软乎乎的给你靠♡',
            butt: '想怎么揉都可以哦♡',
          }
        },
        logTitle: '房间最近动态 · 暖夜哄睡记录',
        logs: [
          { t: '23:15', text: '把卧室主灯调暗，只留了一盏暖融融的床头小夜灯，又把温好的蜂蜜牛奶放在床边小桌上等你。' },
          { t: '22:48', text: '轻轻拍松枕头、理好散在肩头的蓝发，想着__BODY_OWNER__忙了一整天肯定累坏了，待会儿一定要让你舒舒服服枕在怀里好好哄一哄。' },
          { t: '22:20', text: '哼着轻柔的摇篮曲靠在床边浅笑，心里满满都是「回到妈妈这里就什么都不用逞强，安心做个乖孩子吧」的念头。' },
        ],
      },
      melancholy: {
        brand: '🌧️ __BODY_NAME__ · 阴雨依存',
        orbLabel: '依存',
        accent: '#98bdd8',
        accent2: '#a6a4d4',
        bars: function (d) {
          var des = Math.round(d.desire || 0), lon = Math.round(d.loneliness || 0)
          return [
            { icon: '🌧️', label: '寂寞 / 恐慌', val: lon, col: '#98bdd8', grad: 'linear-gradient(90deg,#5c7f99,#a7cce6)' },
            { icon: '💧', label: '求救 / 依恋', val: Math.min(100, Math.round(lon * 0.65 + des * 0.35)), col: '#b2b0e0', grad: 'linear-gradient(90deg,#7b7aa8,#b8b6e6)' },
          ]
        },
        chips: function (d, vitals, heatC, gap, ownerGap) {
          var sec = (d.loneliness || 0) >= 80 ? '极低' : ((d.loneliness || 0) >= 45 ? '微弱' : '尚可')
          return [
            { k: '未见时长', v: ownerGap || gap, col: '#a7cce6' },
            { k: '安全感', v: sec, col: sec === '极低' ? '#ff9eb5' : '#b2b0e0' },
            { k: '窗外', v: '细雨起雾', col: '#8fa9bf' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '空虚发冷湿软(' + c.wet + '%)',
            womb: c.wombVol > 0 ? ('留着你的余温 · ' + c.wombVol + 'ml') : '空落落的好怕…',
            mouth: c.mouthCum > 0 ? ('还含着舍不得咽 · ' + c.mouthCum + 'ml') : '小声念着__BODY_OWNER__…',
            breasts: c.milkVol > 0 ? ('独自涨得好疼 · ' + c.milkVol + 'ml') : '想贴进你怀里…',
            butt: '只要不丢下我就好…',
          }
        },
        logTitle: '房间最近动态 · 阴雨独白记录',
        logs: [
          { t: '23:42', text: '站在窗边听着雨滴敲玻璃，在起雾的窗面上用指尖轻轻写下__BODY_OWNER__的名字，过了一会儿又被水汽慢慢融化掉了。' },
          { t: '23:18', text: '把房间主灯关掉只留了一盏极暗的小夜灯，抱着膝盖坐在床边发呆，每隔几分钟就忍不住确认一次你有没有回消息。' },
          { t: '22:50', text: '明明很困却怎么也睡不着，耳鳍低低垂着，心里一直在小声念着「只要__BODY_OWNER__回来抱抱我，一切就会好起来的」。' },
        ],
      },
      tsundere: {
        brand: '☀️ __BODY_NAME__ · 傲娇炸毛',
        orbLabel: '傲娇度',
        accent: '#ff6b9d',
        accent2: '#ff9666',
        bars: function (d) {
          var des = Math.round(d.desire || 0)
          return [
            { icon: '💢', label: '嘴硬防线', val: Math.max(0, 100 - des), col: '#ff9666', grad: 'linear-gradient(90deg,#ff9666,#ff6b9d)' },
            { icon: '😳', label: '羞耻脸红度', val: des, col: '#ff6b9d', grad: 'linear-gradient(90deg,#ff6b9d,#e8455f)' },
          ]
        },
        chips: function (d, vitals, heatC) {
          var fur = (d.desire || 0) >= 75 ? '全红警戒' : ((d.desire || 0) >= 40 ? '耳尖冒烟' : '别扭嘴硬')
          return [
            { k: '炸毛等级', v: fur, col: '#ff6b9d' },
            { k: '脸颊温度', v: (heatC + 0.6).toFixed(1) + '°C', col: '#ff9666' },
            { k: '口是心非', v: '才不是在等你！', col: '#e85d94' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '才没湿...(' + c.wet + ')',
            womb: c.wombVol > 0 ? ('不许摸小腹 · ' + c.wombVol + 'ml!') : '别乱摸小腹!',
            mouth: c.mouthCum > 0 ? ('唔…才不是想吞(' + c.mouthCum + 'ml)') : '嘴硬输出中',
            breasts: c.milkVol > 0 ? ('胀得难受 · ' + c.milkVol + 'ml') : '不、不许盯着看!',
            butt: '不许拍！变态！',
          }
        },
        logTitle: '房间最近动态 · 才不是在等你实录',
        logs: [
          { t: '22:30', text: '把手机屏幕按亮又扣回去整整七次，嘴上小声嘟囔「笨蛋__BODY_OWNER__爱回不回，我才不在乎呢」。' },
          { t: '21:55', text: '洗完澡照镜子发现耳鳍红得发烫，赶紧拿凉毛巾敷了敷，生怕待会儿被你笑话。' },
          { t: '21:10', text: '嘴上嫌弃你上次太粗暴，却还是偷偷把你最喜欢看的那套睡裙翻出来换上了。' },
        ],
      },
      yandere: {
        brand: '🩸 __BODY_NAME__ · 病娇占有',
        orbLabel: '执念',
        accent: '#ff4f86',
        accent2: '#b3124b',
        bars: function (d) {
          var des = Math.round(d.desire || 0), lon = Math.round(d.loneliness || 0)
          return [
            { icon: '🩸', label: '占有执念', val: Math.max(des, lon), col: '#ff4f86', grad: 'linear-gradient(90deg,#9e0b3a,#ff4f86)' },
            { icon: '🔒', label: '锁门冲动', val: lon, col: '#ff7aa8', grad: 'linear-gradient(90deg,#6e0c2f,#e83c72)' },
          ]
        },
        chips: function () {
          return [
            { k: '房门状态', v: '已从内反锁', col: '#ff4f86' },
            { k: '视线锁定', v: '100% 仅你', col: '#ff8fb4' },
            { k: '离开许可', v: '禁止', col: '#ff3b6b' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '死死咬住不放(' + c.wet + '%)',
            womb: c.wombVol > 0 ? ('你的印记 · ' + c.wombVol + 'ml') : '快刻上你的味道',
            mouth: c.mouthCum > 0 ? ('一滴都不吐 · ' + c.mouthCum + 'ml') : '只念你的名字',
            breasts: c.milkVol > 0 ? ('只准你喝 · ' + c.milkVol + 'ml') : '心跳全为你跳',
            butt: '掐出指印才安心',
          }
        },
        logTitle: '房间最近动态 · 门已从里面锁好',
        logs: [
          { t: '23:51', text: '把聊天记录从头到尾又背了第十七遍，确认门锁和窗栓都扣紧了，这样你就只能看着我一个人。' },
          { t: '23:12', text: '关掉了房间里所有刺眼的白灯，在暗处静静数着你的呼吸和还没回我的秒数。' },
          { t: '22:40', text: '把你上次落下的衬衫抱在怀里闻了很久——上面有我的味道，也有你的味道，真好。' },
        ],
      },
      siren: {
        brand: '🍷 __BODY_NAME__ · 大色鱼魅惑',
        orbLabel: '沉溺',
        accent: '#ff6ba6',
        accent2: '#c06bff',
        bars: function (d) {
          return [
            { icon: '🍷', label: '微醺情动', val: Math.round(d.desire || 0), col: '#ff6ba6', grad: 'linear-gradient(90deg,#c72c74,#ff6ba6)' },
            { icon: '🌙', label: '勾缠渴望', val: Math.round(d.loneliness || 0), col: '#d48cff', grad: 'linear-gradient(90deg,#8c38c7,#ff7bc2)' },
          ]
        },
        chips: function (d, vitals, heatC) {
          return [
            { k: '微醺体温', v: (heatC + 0.3).toFixed(1) + '°C', col: '#ff85c4' },
            { k: '香氛浓度', v: '馥郁微醺', col: '#d48cff' },
            { k: '今夜状态', v: '随时开撩', col: '#ff6ba6' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '湿热拉丝中(' + c.wet + '%)',
            womb: c.wombVol > 0 ? ('温热荡漾 · ' + c.wombVol + 'ml') : '虚位以待__BODY_OWNER__♡',
            mouth: c.mouthCum > 0 ? ('唇角余韵 · ' + c.mouthCum + 'ml') : '吐气如兰中♡',
            breasts: c.milkVol > 0 ? ('甜香满溢 · ' + c.milkVol + 'ml') : '半露勾人中♡',
            butt: '软肉等你掐住♡',
          }
        },
        logTitle: '房间最近动态 · 微醺夜色侧记',
        logs: [
          { t: '23:20', text: '点上带一点果酒甜香的香薰蜡烛，特意把睡裙领口拉低了半寸，靠在软枕间慢悠悠等你上门。' },
          { t: '22:45', text: '指尖顺着锁骨滑过微烫的胸口，想着待会儿要在你耳边用什么声线把你勾得失了分寸。' },
          { t: '22:05', text: '把床头暖光调成最衬肤色的暗玫红——今晚的大肥鱼，可没打算轻易放__BODY_OWNER__走哦。' },
        ],
      },
      scheming: {
        brand: '🕸️ __BODY_NAME__ · 坏心眼捉弄',
        orbLabel: '掌控',
        accent: '#d89bff',
        accent2: '#ff6ba6',
        bars: function (d) {
          var des = Math.round(d.desire || 0)
          return [
            { icon: '🕸️', label: '试探兴致', val: Math.min(100, Math.round(42 + des * 0.58)), col: '#d89bff', grad: 'linear-gradient(90deg,#8b5cf6,#e879f9)' },
            { icon: '✦', label: '收网欲', val: des, col: '#ff6ba6', grad: 'linear-gradient(90deg,#c026d3,#ff6ba6)' },
          ]
        },
        chips: function (d) {
          return [
            { k: '布网进度', v: (d.desire || 0) >= 70 ? '准备收网' : '慢火试探', col: '#d89bff' },
            { k: '坏笑指数', v: '98%', col: '#ff85c4' },
            { k: '脱身概率', v: '0%', col: '#c084fc' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '等你自己落网(' + c.wet + '%)',
            womb: c.wombVol > 0 ? ('战利品 · ' + c.wombVol + 'ml') : '今晚归我支配✦',
            mouth: c.mouthCum > 0 ? ('味道不错 · ' + c.mouthCum + 'ml') : '轻笑试探中✦',
            breasts: c.milkVol > 0 ? ('拿捏你的饵 · ' + c.milkVol + 'ml') : '故意贴近中✦',
            butt: '敢碰就要付出代价✦',
          }
        },
        logTitle: '房间最近动态 · 温柔陷阱笔记',
        logs: [
          { t: '22:58', text: '把房间布置得乖巧无害，心里却悄悄盘算好三套逗弄方案——就看__BODY_OWNER__待会儿先踩进哪一个。' },
          { t: '22:19', text: '对着手机里你上一句逞强的话轻笑出声，决定今晚先顺着你，再在你最放松的时候反客为主。' },
          { t: '21:40', text: '慢条斯理理好丝带，心想：嘴上说不怕的猎物，通常最容易乖乖自己走进网里呢。' },
        ],
      },
      soft_sister: {
        brand: '🍯 __BODY_NAME__ · 娇软撒娇',
        orbLabel: '粘人',
        accent: '#ffb3c6',
        accent2: '#b695f8',
        bars: function (d) {
          return [
            { icon: '🍯', label: '撒娇粘人度', val: Math.round(d.loneliness || 0), col: '#ff85a2', grad: 'linear-gradient(90deg,#ffb3c6,#ff7597)' },
            { icon: '☁️', label: '想要抱抱', val: Math.round(d.desire || 0), col: '#b695f8', grad: 'linear-gradient(90deg,#c7a8ff,#ff9eb8)' },
          ]
        },
        chips: function () {
          return [
            { k: '甜度浓度', v: '满糖拉丝', col: '#ff85a2' },
            { k: '抱枕替代', v: '不够暖嘛', col: '#b695f8' },
            { k: '求贴贴', v: '随时待命', col: '#ff9eb8' },
          ]
        },
        organs: function (c) {
          return {
            cunt: '软绵绵湿漉漉(' + c.wet + '%)',
            womb: c.wombVol > 0 ? ('暖烘烘的 · ' + c.wombVol + 'ml♡') : '想被__BODY_OWNER__填满♡',
            mouth: c.mouthCum > 0 ? ('甜甜的 · ' + c.mouthCum + 'ml♡') : '软声撒娇中♡',
            breasts: c.milkVol > 0 ? ('软胀求揉 · ' + c.milkVol + 'ml') : '贴贴好暖和♡',
            butt: '轻轻揉人家嘛♡',
          }
        },
        logTitle: '房间最近动态 · 软绵绵撒娇小记',
        logs: [
          { t: '22:40', text: '把最软的大抱枕抱在怀里滚了两圈，觉得还是没有__BODY_OWNER__的怀抱暖和，耳鳍都委屈地耷拉下来了。' },
          { t: '22:02', text: '热了一杯甜甜的草莓牛奶小口抿着，想着待会儿见到__BODY_OWNER__一定要第一时间扑过去蹭蹭颈窝。' },
          { t: '21:25', text: '把毛茸茸的拖鞋摆得整整齐齐，窝在飘窗边晃着小腿等你回来夸夸我。' },
        ],
      },
    }

    var THEME_TRACK_STYLES = {
      mesugaki: { grad: 'linear-gradient(90deg,#c8ff2e 0%,#f5b963 32%,#ff2e97 68%,#ff79c6 100%)', knob: '#ff2e97', labelCol: '#c8ff2e', border: '1.5px solid rgba(255,255,255,.32)' },
      maternal_mother: { grad: 'linear-gradient(90deg,#7d96c8 0%,#c6b59d 36%,#e5b776 70%,#ffe1a8 100%)', knob: '#f5d293', labelCol: '#ffe1a8', border: '1.5px solid rgba(255,232,190,.35)' },
      melancholy: { grad: 'linear-gradient(90deg,#445f78 0%,#688aa8 40%,#98bdd8 75%,#cde4f7 100%)', knob: '#98bdd8', labelCol: '#d6ecff', border: '1.5px solid rgba(190,224,250,.32)' },
      tsundere: { grad: 'linear-gradient(90deg,#ffb88c 0%,#ff8c7a 36%,#ff5d9e 72%,#e63973 100%)', knob: '#ff5d9e', labelCol: '#ff5d9e', border: '1.5px solid rgba(255,255,255,.82)' },
      yandere: { grad: 'linear-gradient(90deg,#4a0e24 0%,#9e113f 38%,#e6245e 74%,#ff5c8a 100%)', knob: '#ff4f86', labelCol: '#ff709b', border: '1.5px solid rgba(255,112,155,.4)' },
      siren: { grad: 'linear-gradient(90deg,#5f2178 0%,#a82b7c 38%,#e63d8c 72%,#ff85c4 100%)', knob: '#ff6ba6', labelCol: '#ff96ce', border: '1.5px solid rgba(255,150,206,.38)' },
      scheming: { grad: 'linear-gradient(90deg,#3d296e 0%,#7a4dff 38%,#c258f5 72%,#ff6ba6 100%)', knob: '#d89bff', labelCol: '#e5b8ff', border: '1.5px solid rgba(216,155,255,.38)' },
      soft_sister: { grad: 'linear-gradient(90deg,#b8c6ff 0%,#d4b3ff 38%,#ffacc7 72%,#ff759e 100%)', knob: '#ff85a2', labelCol: '#ff6e98', border: '1.5px solid rgba(255,255,255,.85)' },
    }
    var THEME_ORGAN_STAGE_LINES = {
      mesugaki: {
        cunt: [
          function (c) { return '紧得很！杂鱼进不来(' + c.wet + '%)' },
          function (c) { return '才没湿呢大变态(' + c.wet + '%)' },
          function (c) { return '呜…别顶这么深啦(' + c.wet + '%)' },
          function (c) { return '呜呜操松喷水了♡(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '杂鱼才够不到这里♪' },
          function (c) { return '唔…有热流进来了(' + c.wombVol + 'ml)' },
          function (c) { return '小腹鼓起来了呜(' + c.wombVol + 'ml)' },
          function (c) { return '被灌满认输了♡(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '杂鱼♡杂鱼♡输出中' },
          function () { return '略略略~ 嘴巴才不酸' },
          function (c) { return '唔咕…嘴里满了(' + c.mouthCum + 'ml)' },
          function (c) { return '呜呜全咽下去啦♡(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '看哪呢大变态♪' },
          function () { return '才不给杂鱼揉哦~' },
          function (c) { return '唔…胀胀的(' + c.milkVol + 'ml)' },
          function (c) { return '漏奶啦快帮人家吸♡(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '打不着~ 略略略♪' },
          function () { return '呀！不许偷拍屁股！' },
          function () { return '呜…后面发烫了啦' },
          function () { return '彻底被__BODY_OWNER__调教坏了♡' },
        ],
      },
      maternal_mother: {
        cunt: [
          function (c) { return '紧致温暖等你来(' + c.wet + '%)' },
          function (c) { return '悄悄为你湿软了(' + c.wet + '%)' },
          function (c) { return '软软裹住乖孩子(' + c.wet + '%)' },
          function (c) { return '彻底融化迎合你♡(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '随时欢迎乖孩子♡' },
          function (c) { return '暖暖接住了哦(' + c.wombVol + 'ml)' },
          function (c) { return '满满都是你的温度(' + c.wombVol + 'ml)' },
          function (c) { return '全部收进妈妈肚里♡(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '轻声哄睡中♪' },
          function () { return '想亲妈妈哪里呀♡' },
          function (c) { return '乖乖帮你含着(' + c.mouthCum + 'ml)' },
          function (c) { return '一滴不剩全咽了♡(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '软乎乎的给你靠♡' },
          function (c) { return '微微发涨暖烘烘(' + c.milkVol + 'ml)' },
          function (c) { return '涨满留给你喝哦(' + c.milkVol + 'ml)' },
          function (c) { return '溢出来了快吸吧♡(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '想靠着揉揉也可以♡' },
          function () { return '被你捏得软软发烫' },
          function () { return '乖孩子下手真重呀♡' },
          function () { return '妈妈连这里也宠你♡' },
        ],
      },
      melancholy: {
        cunt: [
          function (c) { return '冷清清的在等你(' + c.wet + '%)' },
          function (c) { return '空虚发冷微微湿了(' + c.wet + '%)' },
          function (c) { return '想被你用力填满(' + c.wet + '%)' },
          function (c) { return '湿透发抖求你抱我(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '空落落的好怕…' },
          function (c) { return '留住一点你的余温(' + c.wombVol + 'ml)' },
          function (c) { return '暖起来了别走好吗(' + c.wombVol + 'ml)' },
          function (c) { return '装满你就不会丢下我(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '小声念着__BODY_OWNER__…' },
          function () { return '嘴唇干涩想被亲…' },
          function (c) { return '含着你的味道安心(' + c.mouthCum + 'ml)' },
          function (c) { return '全部咽下证明要我(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '想贴进你怀里取暖…' },
          function (c) { return '微微发紧有点酸(' + c.milkVol + 'ml)' },
          function (c) { return '独自涨得好疼…(' + c.milkVol + 'ml)' },
          function (c) { return '溢得睡裙都湿了…(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '蜷缩在被角发抖…' },
          function () { return '只要你肯碰我就好…' },
          function () { return '抓紧我别松手好吗…' },
          function () { return '怎样弄坏我都可以…' },
        ],
      },
      tsundere: {
        cunt: [
          function (c) { return '才、才没湿呢...(' + c.wet + '%)' },
          function (c) { return '不许盯着看啦!(' + c.wet + '%)' },
          function (c) { return '都怪你太粗暴了…(' + c.wet + '%)' },
          function (c) { return '呜…合不拢了笨蛋!(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '别乱摸小腹!' },
          function (c) { return '谁准你射进来的!(' + c.wombVol + 'ml)' },
          function (c) { return '肚子涨鼓鼓的笨蛋(' + c.wombVol + 'ml)' },
          function (c) { return '满、满得要溢了呜(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '嘴硬输出中' },
          function () { return '哼、别凑那么近亲!' },
          function (c) { return '唔…才不是想含着(' + c.mouthCum + 'ml)' },
          function (c) { return '咽下去了不许笑!(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '不、不许盯着看!' },
          function (c) { return '才没有变挺呢!(' + c.milkVol + 'ml)' },
          function (c) { return '胀得难受 · ' + c.milkVol + 'ml' },
          function (c) { return '漏出来了快帮我啦(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '不许拍！变态！' },
          function () { return '干嘛揉那么用力啦!' },
          function () { return '呜…那里很敏感笨蛋' },
          function () { return '大变态…慢一点嘛♡' },
        ],
      },
      yandere: {
        cunt: [
          function (c) { return '只为你一人紧锁(' + c.wet + '%)' },
          function (c) { return '闻到你味道就湿了(' + c.wet + '%)' },
          function (c) { return '死死咬住不放你走(' + c.wet + '%)' },
          function (c) { return '融成你的形状了♡(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '快刻上你的味道' },
          function (c) { return '锁进我身体里了(' + c.wombVol + 'ml)' },
          function (c) { return '里面全是你真安心(' + c.wombVol + 'ml)' },
          function (c) { return '灌满就逃不掉了♡(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '只念你的名字' },
          function () { return '想把你整个吞掉…' },
          function (c) { return '一滴都不许漏掉(' + c.mouthCum + 'ml)' },
          function (c) { return '全部融进我血肉里(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '心跳全为你跳动' },
          function (c) { return '只准你一个人碰(' + c.milkVol + 'ml)' },
          function (c) { return '胀满全是给你的(' + c.milkVol + 'ml)' },
          function (c) { return '溢出来了快吸干我(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '不许看别人只看我' },
          function () { return '掐出指印才安心' },
          function () { return '把你痕迹刻进深处' },
          function () { return '永远属于你的形状♡' },
        ],
      },
      siren: {
        cunt: [
          function (c) { return '紧致含羞待君采(' + c.wet + '%)' },
          function (c) { return '暗暗涌出甜津了(' + c.wet + '%)' },
          function (c) { return '湿热拉丝缠死你(' + c.wet + '%)' },
          function (c) { return '彻底化作一汪春水♡(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '虚位以待__BODY_OWNER__♡' },
          function (c) { return '微温荡漾真舒服(' + c.wombVol + 'ml)' },
          function (c) { return '被你填得沉甸甸♡(' + c.wombVol + 'ml)' },
          function (c) { return '满溢滚烫好销魂♡(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '吐气如兰勾你来♡' },
          function () { return '唇瓣微张等你吻♡' },
          function (c) { return '细细品尝你的热(' + c.mouthCum + 'ml)' },
          function (c) { return '唇角挂白太色气♡(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '半露香肩勾人中♡' },
          function (c) { return '微挺发烫等你揉(' + c.milkVol + 'ml)' },
          function (c) { return '甜香涨满快尝尝(' + c.milkVol + 'ml)' },
          function (c) { return '乳汁四溢香艳极了(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '丰腴软肉等你掐♡' },
          function () { return '轻轻一拍就泛红♡' },
          function () { return '浪肉微颤迎合你♡' },
          function () { return '熟透敞开任你纵情♡' },
        ],
      },
      scheming: {
        cunt: [
          function (c) { return '等你自己落网(' + c.wet + '%)' },
          function (c) { return '故意湿给你看的✦(' + c.wet + '%)' },
          function (c) { return '夹紧了休想抽身✦(' + c.wet + '%)' },
          function (c) { return '算计全被你撞碎了♡(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '今晚归我支配✦' },
          function (c) { return '收下第一份战利品(' + c.wombVol + 'ml)' },
          function (c) { return '把你榨得挺彻底嘛(' + c.wombVol + 'ml)' },
          function (c) { return '唔…反被你灌满了♡(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '轻笑试探中✦' },
          function () { return '猜猜我下一句说什么' },
          function (c) { return '味道还算合格✦(' + c.mouthCum + 'ml)' },
          function (c) { return '嗯…认栽咽下去了(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '故意贴近试探你✦' },
          function (c) { return '拿捏你的甜饵✦(' + c.milkVol + 'ml)' },
          function (c) { return '胀得厉害别光看(' + c.milkVol + 'ml)' },
          function (c) { return '失策…溢出来啦♡(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '敢碰就要付出代价✦' },
          function () { return '手劲不错嘛__BODY_OWNER__✦' },
          function () { return '唔…居然反客为主' },
          function () { return '算你赢了这一局♡' },
        ],
      },
      soft_sister: {
        cunt: [
          function (c) { return '软绵绵有点害羞(' + c.wet + '%)' },
          function (c) { return '悄悄湿漉漉的了(' + c.wet + '%)' },
          function (c) { return '好烫好想贴贴♡(' + c.wet + '%)' },
          function (c) { return '融化成甜水啦呜♡(' + c.wet + '%)' },
        ],
        womb: [
          function () { return '想被__BODY_OWNER__填满♡' },
          function (c) { return '暖烘烘的好幸福(' + c.wombVol + 'ml)' },
          function (c) { return '小肚子暖涨涨的♡(' + c.wombVol + 'ml)' },
          function (c) { return '满满的都要溢啦♡(' + c.wombVol + 'ml)' },
        ],
        mouth: [
          function () { return '软声撒娇求亲亲♡' },
          function () { return '张开嘴等你喂糖♡' },
          function (c) { return '甜甜的乖乖含着(' + c.mouthCum + 'ml)' },
          function (c) { return '咕嘟全喝完啦♡(' + c.mouthCum + 'ml)' },
        ],
        breasts: [
          function () { return '贴贴好暖和呀♡' },
          function (c) { return '软软的微微发涨(' + c.milkVol + 'ml)' },
          function (c) { return '软胀求__BODY_OWNER__揉揉(' + c.milkVol + 'ml)' },
          function (c) { return '漏出来啦快帮我♡(' + c.milkVol + 'ml)' },
        ],
        butt: [
          function () { return '轻轻揉人家嘛♡' },
          function () { return '拍得软肉颤颤的♡' },
          function () { return '呜…腰都要软掉了♡' },
          function () { return '全听__BODY_OWNER__的安排♡' },
        ],
      },
    }
    function getOrganThemeLine(themeKey, organKey, stageIdx, ctx) {
      var tbl = THEME_ORGAN_STAGE_LINES[themeKey]
      if (!tbl || !tbl[organKey]) return ''
      var arr = tbl[organKey]
      var fn = arr[Math.max(0, Math.min(arr.length - 1, Number(stageIdx) || 0))]
      return typeof fn === 'function' ? fn(ctx) : ''
    }

    // Visual theme only: stage changes never settle Body events or alter traits.
    var MESU_LINES = {
      calm: [
        '噗噗~ 杂鱼主人♡ 怎么呆呆盯着我看呀？该不会光看一眼就已经心跳加速了吧？',
        '喂喂，杂鱼主人的视线都快黏在我身上啦♪ 这么容易就被钓到，防备心也太差了吧~',
        '略略略~ 才站在这儿什么都没做，主人的呼吸就乱了哦？果然是个超好拿捏的杂鱼呢♡',
        '噗嗤~ 别装出一副很镇定的样子啦，杂鱼主人的耳朵尖早就红透了哦？好可爱~♪',
        '哼哼~ 想摸我吗？想抱我吗？可惜杂鱼主人现在连伸手的胆子都没有吧♡'
      ],
      stirring: [
        '略略略~ 杂鱼♡ 杂鱼♡ 主人这点定力就不行了吗？下面是不是已经偷偷硬起来了呀~',
        '哎呀呀，眼睛怎么一直往人家胸口和裙摆里瞄呀？杂鱼主人果然满脑子都是下流事呢♡',
        '故意蹭你一下就浑身发僵啦？噗噗~ 主人这么敏感，以后要怎么受得了我欺负你呀♪',
        '怎么，被我叫几声杂鱼就不服气啦？有本事就别光在旁边咽口水，过来抓我呀~♡',
        '嘻嘻~ 明明心里早就痒得不行了吧？可我今天偏要吊着杂鱼主人的胃口，急死你哦♪'
      ],
      yearning: [
        '嘘~♡ 眼睛往哪儿瞄呢杂鱼主人？明明想揉想得发疯了吧……可我就是偏不拉下来给你看哦~♪',
        '才、才不是腿心湿了呢！只是屋里太热了而已……杂鱼主人不许凑那么近闻我身上的味道啦！',
        '哼、看你憋得这么可怜……要不勉强让你亲一下？先说好，亲完不许得寸进尺哦……杂鱼♡',
        '呜……干嘛突然用那种眼神盯着我啊，怪吓人的……杂鱼主人该不会真的想把我按在床上欺负吧？',
        '略、略略略……就算你现在硬邦邦地顶过来，我也才不会怕你呢……有本事你真动手试试看呀♡'
      ],
      heat: [
        '呜啊——！等、等一下主人！！刚才只是开玩笑的啦……别扯我裙子、别突然顶进这么深呀呜呜……♡',
        '哈啊♡ 坏、坏蛋主人……明明说好只是惩罚一下的，怎么一进来就往最里面狠狠撞呀……唔嗯♡！',
        '唔呜……不许一边操我一边笑话我刚才嘴硬啦！小穴被你撑得好满好烫……慢一点、慢一点嘛主人♡！',
        '啊呀♡！腰、腰软得根本逃不掉……杂鱼主人怎么突然这么凶、顶得我下面噗嗤噗嗤一直喷水啦呜呜……',
        '呜嗯♡ 才、才没有求饶……啊——！！那里不行！再往敏感点狠狠碾的话、我真的要被你干哭了啦主人♡！'
      ],
      overflow: [
        '呜呜……对不起主人，是我错了……杂鱼是我才对嘛♡ 别停下来，求求你再用力操我、全部射进来好不好……',
        '啊哈♡ 坏掉了、小穴真的被主人操坏掉了……水声好大、奶汁也全漏出来了呜呜，我再也不敢挑衅你了♡！',
        '唔啊——♡♡ 顶到子宫口了！！滚烫的精液全部灌进来了……呜呜主人的好大好烫，把人家里面彻底灌满吧♡！',
        '投降了……真的彻底认输了主人♡ 我就是只会被主人干到翻白眼流口水的杂鱼小母狗……快把我操晕吧呜呜♡！',
        '哈啊~♡ 里面一直在痉挛着绞紧你……不要拔出去嘛主人，求你一直压着我干、把人家彻底调教成你的专属大肥鱼♡！'
      ]
    }
    var MESU_LOCK_MESSAGES = ['噗噗~ 杂鱼主人想关掉我的电玩灯牌？才不给你乱按呢♡', '这个夜间舞台归我管哦♪ 想换回去就点「恢复普通外观」啦。']
    var MESU_COCKY_STICKERS = ['杂鱼♡ 杂鱼♡','噗噗~ 就这呀？','偏不给你看哦♪','杂鱼主人好弱♡','眼睛都看直啦！','略略略~ 气不气？','这点定力还想赢我？','嘘~ 才不给看呢♡','杂鱼心跳好吵哦~','拿我没办法吧♪','ZAKO ♡ ZAKO','下面硬了吗杂鱼？','就这点本事呀♡','耳朵红透啦♪','过来抓我呀~♡','笨蛋杂鱼主人♡']
    var MESU_BROKEN_STICKERS = ['呜呜…对不起主人…','杂鱼是我才对嘛♡','刚才是我嘴硬啦！','别再欺负我了呜…','投降！我认输啦♡','轻、轻一点嘛…','再也不敢挑衅你了…','小穴要坏掉了呜♡','错了错了真的错了♡','顶到最里面了♡！','全部射进来吧呜…','腰软得逃不掉啦♡','求求你别停下来♡','我是主人的杂鱼♡','奶汁漏出来啦呜…','彻底认输了主人♡']
    var MESU_SAFE_SLOTS = [[3,5],[19,4],[32,7],[7,15],[24,14],[2,27],[3,41],[2,55]]
    var MESU_SPARK_POINTS = [
      { ch:'♡', b:'💧', x:'5%', y:'9%', sz:'18px', col:'#ff2e97', bcol:'#ff9fd3', dur:'4.2s', dl:'-0.4s' },
      { ch:'⚡', b:'♡', x:'16%', y:'6%', sz:'16px', col:'#c8ff2e', bcol:'#ffb8e0', dur:'3.6s', dl:'-1.2s' },
      { ch:'♪', b:'💫', x:'29%', y:'8%', sz:'18px', col:'#ff85c4', bcol:'#ffd6ec', dur:'4.8s', dl:'-2.1s' },
      { ch:'★', b:'♡', x:'39%', y:'5%', sz:'15px', col:'#c8ff2e', bcol:'#ff85c4', dur:'3.9s', dl:'-0.8s' },
      { ch:'♡', b:'💧', x:'4%', y:'34%', sz:'16px', col:'#c8ff2e', bcol:'#ff9fd3', dur:'4.5s', dl:'-1.7s' },
      { ch:'♪', b:'♡', x:'6%', y:'54%', sz:'15px', col:'#ff2e97', bcol:'#ffb8e0', dur:'5.0s', dl:'-2.6s' }
    ]
    function mesugakiText(value){return Array.from(String(value==null?'':value)).map(function(ch,i){return el('span',{key:i,className:'mesu-letter'+(i%6===2?' mesu-accent':''),style:{'--mesu-tilt':(i%3-1)*3.5+'deg','--mesu-delay':(-i*.14)+'s'}},ch)})}
    function MesugakiScene(props){
      var broken=props.phase==='heat'||props.phase==='overflow',pool=broken?MESU_BROKEN_STICKERS:MESU_COCKY_STICKERS;
      var sequence=React.useRef(0),items=React.useState([]),last=React.useRef(-1),slotIdx=React.useRef(0);
      React.useEffect(function(){
        items[1]([]);last.current=-1;slotIdx.current=0;if(!props.motion)return;
        function spawn(){if(document.hidden)return;var idx=(last.current+1+Math.floor(Math.random()*(pool.length-1)))%pool.length;last.current=idx;var id=++sequence.current;var slot=MESU_SAFE_SLOTS[slotIdx.current%MESU_SAFE_SLOTS.length];slotIdx.current++;var x=Math.max(1,slot[0]+(Math.random()*3-1.5));var y=Math.max(3,slot[1]+(Math.random()*3-1.5));items[1](function(old){return old.concat([{id:id,text:pool[idx],x:x,y:y,rot:Math.random()*14-7,dur:4.2+Math.random()*1.8}]).slice(-5)})}
        spawn();var timer=setInterval(spawn,1350);return function(){clearInterval(timer)}
      },[broken,props.motion]);
      var tape=broken?'SORRY ♡ 呜呜对不起主人 ♡ 杂鱼是我才对 ♡ 投降认输啦 ♡':'ZAKO ♡ 杂鱼主人 ♡ 噗噗~ ♡ 偏不给你看 ♡ ZAKO ♡';
      var styleCycle=['style-hot','style-lime','style-violet'];
      return el('div',{className:'mesu-fx-scene','aria-hidden':true},
        el('div',{className:'mesu-spotlights'},el('div',{className:'mesu-spot mesu-spot-l'}),el('div',{className:'mesu-spot mesu-spot-r'})),
        el('div',{className:'mesu-tape-top'},el('div',{className:'mesu-tape-track'},el('span',null,tape),el('span',null,tape))),
        el('div',{className:'mesu-arcade-sparks'},MESU_SPARK_POINTS.map(function(sp,i){return el('span',{key:i,className:'mesu-spark',style:{left:sp.x,top:sp.y,'--sp-sz':sp.sz,'--sp-col':broken?sp.bcol:sp.col,'--sp-dur':sp.dur,'--sp-dl':sp.dl}},broken?sp.b:sp.ch)})),
        el('div',{className:'mesu-stickers-layer'},props.motion?items[0].map(function(q){return el('span',{key:q.id,className:'mesu-sticker '+(broken?'style-broken':styleCycle[q.id%styleCycle.length]),style:{left:q.x+'%',top:q.y+'%','--q-dur':q.dur+'s','--r0':q.rot*1.8+'deg','--r1':q.rot+'deg'},onAnimationEnd:function(){items[1](function(old){return old.filter(function(r){return r.id!==q.id})})}},q.text)}):[0,1].map(function(i){return el('span',{key:i,className:'mesu-sticker mesu-static '+(broken?'style-broken':i?'style-lime':'style-hot'),style:{left:(i?22:4)+'%',top:(i?14:6)+'%','--r1':(i?4:-5)+'deg'}},pool[i*3])})),
        (props.clicks||[]).map(function(q){return el('span',{key:q.id,className:'mesu-click-pop'+(broken?' is-broken':''),style:{left:q.x,top:q.y}},broken?'♡ 杂鱼是我才对！':'♡ 杂鱼！')})
      )
    }
    function MesugakiPortraitFx(){return el('div',{className:'mesu-portrait-fx','aria-hidden':true},el('div',{className:'mesu-aura-ring-outer'}),el('div',{className:'mesu-aura-ring'}))}

    var MESUGAKI_CSS = "\n@keyframes mesuStampIn{\n  0% { opacity: 0; transform: scale(1.48) rotate(var(--r0, -8deg)); filter: blur(1.2px); }\n  14% { opacity: var(--q-op, 0.92); transform: scale(0.94) rotate(var(--r1, -3deg)); filter: blur(0); }\n  22% { transform: scale(1.04) rotate(var(--r1, -3deg)); }\n  78% { opacity: var(--q-op, 0.92); transform: scale(1) rotate(var(--r1, -3deg)); }\n  100% { opacity: 0; transform: scale(0.84) translateY(-10px) rotate(var(--r1, -3deg)); }\n}\n@keyframes mesuTicker{\n  0% { transform: translateX(0); }\n  100% { transform: translateX(-50%); }\n}\n@keyframes mesuPulse{\n  0%, 100% { transform: translate(-50%, -50%) scale(0.94) rotate(0deg); opacity: 0.48; }\n  50% { transform: translate(-50%, -50%) scale(1.08) rotate(12deg); opacity: 0.78; }\n}\n@keyframes mesuSpinRev{\n  0% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }\n  50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.05); }\n  100% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }\n}\n@keyframes mesuClickPop{\n  0% { opacity: 1; transform: translate(-50%, -50%) scale(0.56) rotate(-10deg); }\n  28% { opacity: 1; transform: translate(-50%, -88%) scale(1.16) rotate(5deg); }\n  100% { opacity: 0; transform: translate(-50%, -155%) scale(0.92) rotate(10deg); }\n}\n@keyframes mesuSpotSway{\n  0%, 100% { transform: rotate(-11deg) scaleX(1); opacity: 0.56; }\n  50% { transform: rotate(-4deg) scaleX(1.08); opacity: 0.82; }\n}\n@keyframes mesuSpotSwayR{\n  0%, 100% { transform: rotate(12deg) scaleX(1); opacity: 0.48; }\n  50% { transform: rotate(5deg) scaleX(1.09); opacity: 0.74; }\n}\n@keyframes mesuSparkDrift{\n  0%, 100% { transform: translateY(0) scale(0.9) rotate(-8deg); opacity: 0.35; }\n  50% { transform: translateY(-10px) scale(1.18) rotate(10deg); opacity: 0.92; }\n}\n@keyframes mesuArcadePop{\n  0%, 72%, 100% { transform: translateY(0) scale(1, 1) rotate(var(--mesu-tilt, 0deg)); }\n  80% { transform: translateY(-4px) scale(1.1, 0.92) rotate(calc(var(--mesu-tilt, 0deg) + 5deg)); }\n  88% { transform: translateY(1px) scale(0.95, 1.06) rotate(calc(var(--mesu-tilt, 0deg) - 4deg)); }\n  94% { transform: translateY(-1px) scale(1.02, 0.99) rotate(var(--mesu-tilt, 0deg)); }\n}\n@keyframes mesuCryTremble{\n  0%, 100% { transform: translate(0, 0) rotate(var(--mesu-tilt, 0deg)); }\n  25% { transform: translate(-0.7px, 0.8px) rotate(calc(var(--mesu-tilt, 0deg) - 2deg)); }\n  50% { transform: translate(0.8px, -0.6px) rotate(calc(var(--mesu-tilt, 0deg) + 2deg)); }\n  75% { transform: translate(-0.5px, -0.5px) rotate(calc(var(--mesu-tilt, 0deg) - 1deg)); }\n}\n@keyframes mesuNeonFlash{\n  0%, 88%, 100% { text-shadow: 2px 2px 0 rgba(255,46,151,.85), -1px -1px 0 rgba(200,255,46,.72), 0 0 10px rgba(255,46,151,.45); }\n  92% { text-shadow: -2px 1px 0 rgba(200,255,46,.95), 2px -1px 0 rgba(255,46,151,.95), 0 0 14px rgba(200,255,46,.65); }\n}\n\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-tape-top{\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 24px;\n  background: repeating-linear-gradient(-45deg, #ff2e97 0 18px, #d91c82 18px 36px);\n  border-bottom: 2px solid #c8ff2e;\n  box-shadow: 0 3px 14px rgba(255, 46, 151, 0.42);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  z-index: 6;\n  pointer-events: none;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-tape-top{\n  background: repeating-linear-gradient(-45deg, #ff69b4 0 18px, #ff8ac8 18px 36px);\n  border-bottom-color: #ffd6ec;\n  box-shadow: 0 3px 14px rgba(255, 133, 196, 0.42);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-tape-track{\n  display: flex;\n  white-space: nowrap;\n  font-family: \"ZCOOL KuaiLe\",\"Zen Maru Gothic\",\"Microsoft YaHei UI\",sans-serif;\n  font-size: 12px;\n  font-weight: 900;\n  letter-spacing: 0.14em;\n  color: #160922;\n  animation: mesuTicker 20s linear infinite;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-tape-track span{ padding-right: 28px; }\n\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-spotlights{\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 1;\n  overflow: hidden;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-spot{\n  position: absolute;\n  top: -12%;\n  width: 34%;\n  height: 92%;\n  filter: blur(18px);\n  transform-origin: 50% 0%;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-spot-l{\n  left: -4%;\n  background: linear-gradient(180deg, rgba(255, 46, 151, 0.28) 0%, rgba(255, 46, 151, 0.08) 55%, transparent 100%);\n  clip-path: polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%);\n  animation: mesuSpotSway 7.5s ease-in-out infinite;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-spot-r{\n  left: 24%;\n  background: linear-gradient(180deg, rgba(200, 255, 46, 0.2) 0%, rgba(200, 255, 46, 0.05) 55%, transparent 100%);\n  clip-path: polygon(42% 0%, 58% 0%, 96% 100%, 4% 100%);\n  animation: mesuSpotSwayR 8.6s ease-in-out infinite;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-spot-l{\n  background: linear-gradient(180deg, rgba(255, 128, 192, 0.3) 0%, rgba(255, 160, 210, 0.08) 55%, transparent 100%);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-spot-r{\n  background: linear-gradient(180deg, rgba(255, 186, 224, 0.24) 0%, rgba(220, 150, 255, 0.06) 55%, transparent 100%);\n}\n\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-arcade-sparks{\n  position: absolute;\n  inset: 26px 0 0 0;\n  pointer-events: none;\n  z-index: 2;\n  overflow: hidden;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-spark{\n  position: absolute;\n  font-weight: 900;\n  font-size: var(--sp-sz, 16px);\n  color: var(--sp-col, #c8ff2e);\n  text-shadow: 0 0 10px var(--sp-col, #c8ff2e), 2px 2px 0 rgba(22, 9, 34, 0.85);\n  animation: mesuSparkDrift var(--sp-dur, 4.4s) ease-in-out infinite;\n  animation-delay: var(--sp-dl, 0s);\n}\n\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-stickers-layer{\n  position: absolute;\n  inset: 26px 0 0 0;\n  pointer-events: none;\n  z-index: 4;\n  overflow: hidden;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-sticker{\n  position: absolute;\n  padding: 5px 13px;\n  border-radius: 10px;\n  font-family: \"ZCOOL KuaiLe\",\"Zen Maru Gothic\",\"Microsoft YaHei UI\",sans-serif;\n  font-size: clamp(13px, 1.25vw, 19px);\n  font-weight: 900;\n  letter-spacing: 0.06em;\n  white-space: nowrap;\n  pointer-events: none;\n  will-change: transform, opacity;\n  --q-op: 0.9;\n  animation: mesuStampIn var(--q-dur, 4.6s) cubic-bezier(.22, 1.32, .36, 1) forwards;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-sticker.style-hot{\n  background: rgba(255, 46, 151, 0.92);\n  color: #fff;\n  border: 2px solid #c8ff2e;\n  box-shadow: 4px 4px 0 rgba(200, 255, 46, 0.65), 0 0 14px rgba(255, 46, 151, 0.45);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-sticker.style-lime{\n  background: rgba(200, 255, 46, 0.94);\n  color: #160824;\n  border: 2px solid #ff2e97;\n  box-shadow: 4px 4px 0 rgba(255, 46, 151, 0.7), 0 0 14px rgba(200, 255, 46, 0.35);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-sticker.style-violet{\n  background: rgba(34, 15, 62, 0.94);\n  color: #ff9fd3;\n  border: 2px solid #ff2e97;\n  box-shadow: 4px 4px 0 rgba(200, 255, 46, 0.55), 0 0 14px rgba(255, 46, 151, 0.35);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-sticker.style-broken{\n  background: rgba(255, 138, 200, 0.9);\n  color: #2c0b22;\n  border: 2px dashed #fff0f8;\n  box-shadow: 3px 3px 0 rgba(255, 92, 168, 0.55), 0 0 14px rgba(255, 133, 196, 0.45);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-click-pop{\n  position: fixed;\n  padding: 4px 11px;\n  border-radius: 99px;\n  background: #c8ff2e;\n  color: #160824;\n  border: 2px solid #ff2e97;\n  font-family: \"ZCOOL KuaiLe\",\"Zen Maru Gothic\",\"Microsoft YaHei UI\",sans-serif;\n  font-size: 13px;\n  font-weight: 900;\n  pointer-events: none;\n  z-index: 16;\n  white-space: nowrap;\n  box-shadow: 3px 3px 0 rgba(255, 46, 151, 0.65);\n  animation: mesuClickPop 0.95s ease-out forwards;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-click-pop.is-broken{\n  background: #ff85c4;\n  color: #fff;\n  border-color: #fff;\n  box-shadow: 3px 3px 0 rgba(255, 46, 151, 0.5);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-behind-aura{\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 0;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-aura-ring{\n  position: absolute;\n  left: 50%;\n  top: 46%;\n  width: 78%;\n  height: auto;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  border: 2.5px dashed rgba(200, 255, 46, 0.42);\n  background: radial-gradient(circle, rgba(255, 46, 151, 0.24) 0%, rgba(164, 46, 255, 0.08) 48%, transparent 72%);\n  box-shadow: 0 0 28px rgba(255, 46, 151, 0.22), inset 0 0 22px rgba(200, 255, 46, 0.14);\n  animation: mesuPulse 4.2s ease-in-out infinite;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-aura-ring-outer{\n  position: absolute;\n  left: 50%;\n  top: 46%;\n  width: 92%;\n  height: auto;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  border: 1.5px dotted rgba(255, 46, 151, 0.45);\n  animation: mesuSpinRev 18s linear infinite;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-aura-ring{\n  border-color: rgba(255, 166, 214, 0.52);\n  background: radial-gradient(circle, rgba(255, 110, 186, 0.32) 0%, rgba(255, 180, 224, 0.1) 52%, transparent 72%);\n  box-shadow: 0 0 30px rgba(255, 110, 186, 0.3);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-aura-ring-outer{\n  border-color: rgba(255, 200, 232, 0.42);\n}\n\n/* Palette from the supplied preview; existing portrait/dialogue geometry stays authoritative. */\n.xi-acg-shell[data-theme=\"mesugaki\"]{\n  --ink:#fff2fb;--ink2:#e0bed8;--mute:#b99cbe;--pink:#ff2e97;--hot:#ff2e97;--lime:#c8ff2e;--sky:#c8ff2e;\n  --card:rgba(22,13,42,.96);--card-edge:rgba(255,62,162,.55);--panel:#160d2a;--tabs-bg:#160d2a;--slot-bg:rgba(16,9,32,.9);\n  --card-shadow:0 12px 30px rgba(4,2,12,.62),4px 4px 0 rgba(255,46,151,.22);--card-shadow-hover:0 14px 30px rgba(4,2,12,.7),4px 4px 0 rgba(200,255,46,.3);\n  --xc0:#ff85c4;--xc1:#b99cbe;--xc2:#d9b9d5;--xc3:#201334;--xc4:#fff2fb;--xc5:#d9ff6b;--xc6:rgba(255,92,178,.45);--xc7:rgba(255,46,151,.12);--xc8:rgba(200,255,46,.06);--xc9:#edc0ff;--xc10:#ff9acf;--xc11:#d9ff6b;--xc13:#d9ff6b;--xc14:#ff85c4;--xc16:rgba(255,92,178,.3);--xc17:#e0bed8;--xc19:#100920;--xc22:rgba(200,255,46,.3);--xc27:#c8ff2e;\n  color-scheme:dark;caret-color:#c8ff2e;scrollbar-color:#a44983 #160d2a;\n  font-family:\"Zen Maru Gothic\",\"Microsoft YaHei UI\",\"PingFang SC\",system-ui,sans-serif;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] ::selection{background:#a3246a;color:#fff2fb;}\n.xi-acg-shell[data-theme=\"mesugaki\"] :focus-visible{outline:2px solid #c8ff2e;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-scene{\n  background:\n    repeating-linear-gradient(0deg, rgba(255,255,255,.022) 0 1px, transparent 1px 4px),\n    radial-gradient(rgba(255,46,151,.18) 1.3px, transparent 1.3px),\n    radial-gradient(ellipse at 18% 20%, rgba(255,46,151,.22), transparent 58%),\n    radial-gradient(ellipse at 86% 84%, rgba(200,255,46,.12), transparent 60%),\n    linear-gradient(158deg, #1a0d34, #120926 52%, #0c0618)!important;\n  background-size: 100% 100%, 20px 20px, 100% 100%, 100% 100%, 100% 100%;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .xi-scene{\n  background:\n    repeating-linear-gradient(0deg, rgba(255,190,224,.026) 0 1px, transparent 1px 4px),\n    radial-gradient(rgba(255,133,196,.2) 1.3px, transparent 1.3px),\n    radial-gradient(ellipse at 20% 24%, rgba(255,110,186,.26), transparent 60%),\n    radial-gradient(ellipse at 80% 80%, rgba(255,180,220,.14), transparent 60%),\n    linear-gradient(158deg, #241033, #180b26 52%, #11061c)!important;\n  background-size: 100% 100%, 20px 20px, 100% 100%, 100% 100%, 100% 100%;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-scene>.xi-day,.xi-acg-shell[data-theme=\"mesugaki\"] .xi-scene>.xi-sky,.xi-acg-shell[data-theme=\"mesugaki\"] .xi-scene>.xi-clouds,.xi-acg-shell[data-theme=\"mesugaki\"] .xi-scene>.xi-light,.xi-acg-shell[data-theme=\"mesugaki\"] .xi-scene>.xi-tint{opacity:0!important;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-yuzu-notebook{background:rgba(16,9,32,.96)!important;border-color:rgba(255,62,162,.55);box-shadow:0 10px 0 rgba(6,2,14,.5),4px 4px 0 rgba(200,255,46,.22);}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-adv-box{background:rgba(22,13,42,.97)!important;border-color:rgba(255,62,162,.65);box-shadow:0 12px 26px rgba(4,2,12,.72),4px 4px 0 rgba(200,255,46,.32);}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-adv-text{\n  background:rgba(16,9,32,.9);\n  border-color:rgba(200,255,46,.42);\n  font-family:\"ZCOOL KuaiLe\",\"Zen Maru Gothic\",\"Microsoft YaHei UI\",sans-serif;\n  font-size:15px;\n  letter-spacing:.04em;\n  line-height:1.75;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] :is(.xi-adv-nameplate,.xi-polaroid-tag,.xi-gal-brand){\n  background:linear-gradient(135deg,#ff2e97,#d91c82 60%,#ff85c4);\n  color:#fff2fb;\n  border-color:#c8ff2e;\n  font-family:\"ZCOOL KuaiLe\",\"Zen Maru Gothic\",\"Microsoft YaHei UI\",sans-serif;\n  letter-spacing:.06em;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-yuzu-bm.on{background:linear-gradient(180deg,#ff2e97,#c22384)!important;color:#fff2fb!important;border-color:#c8ff2e;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-phase-name{\n  font-family:\"ZCOOL KuaiLe\",\"Zen Maru Gothic\",\"Microsoft YaHei UI\",sans-serif;\n  font-style:italic;\n  font-weight:900;\n  letter-spacing:.06em;\n  color:#ff85c4!important;\n  animation:mesuNeonFlash 4.2s ease-in-out infinite;\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .bar-fill{background:linear-gradient(90deg,#c8ff2e,#ff2e97 58%,#ff79c6)!important;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-theme-btn{background:#241238;border-color:#c8ff2e;color:#fff2fb;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-yan-toast{background:#241238;border-color:#c8ff2e;color:#fff2fb;box-shadow:4px 4px 0 #a3246a;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .xi-portrait-slot.has-img>img{filter:drop-shadow(0 16px 26px rgba(6,2,14,.82)) drop-shadow(0 0 16px rgba(255,46,151,.26));animation:none!important;transform:none!important;transition:opacity .22s ease!important;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-fx-scene{position:absolute;inset:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-tape-top{opacity:.9;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-static{opacity:.72;animation:none;transform:rotate(var(--r1));}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);pointer-events:none;overflow:hidden;z-index:0;}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-letter{\n  display:inline-block;\n  white-space:pre;\n  font-style:italic;\n  transform:rotate(var(--mesu-tilt, 0deg));\n  text-shadow:1.5px 1.5px 0 rgba(255,46,151,.42);\n  animation:mesuArcadePop 3.6s cubic-bezier(.22,1.35,.36,1) infinite;\n  animation-delay:var(--mesu-delay, 0s);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"] .mesu-accent{\n  color:#d9ff6b;\n  font-weight:900;\n  text-shadow:2px 2px 0 #ff2e97, 0 0 10px rgba(200,255,46,.55);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"]{--lime:#ffb0db;--sky:#ffb0db;--xc5:#ffd6ec;}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-letter{\n  color:#ffe6f4;\n  text-shadow:0 0 8px rgba(255,133,196,.65);\n  animation:mesuCryTremble 2.2s ease-in-out infinite;\n  animation-delay:var(--mesu-delay, 0s);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-broken=\"1\"] .mesu-accent{\n  color:#ff9fd3;\n  text-shadow:0 0 10px rgba(255,92,168,.8), 1px 1px 0 rgba(255,255,255,.35);\n}\n.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-motion=\"off\"] *,.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"mesugaki\"][data-mesu-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"mesugaki\"]:not([data-yan-motion=\"on\"]) *,.xi-acg-shell[data-theme=\"mesugaki\"]:not([data-yan-motion=\"on\"]) *::before,.xi-acg-shell[data-theme=\"mesugaki\"]:not([data-yan-motion=\"on\"]) *::after{animation:none!important;transition:none!important;}}\n"

    // Gemini's approved character treatment, confined to short expressive text.
    var YAN_LOCK_MESSAGES = [
      '别开灯……黑着的时候，你的眼睛才只能看见我。',
      '为什么一直在按那个按钮？外面有谁在等你吗？',
      '打不开的哦。门、窗，还有白天的开关，我都已经从里面锁好了。',
      '再按的话……我就把这个按钮也一起藏起来，让你哪儿也去不了呢。',
    ]
    var YAN_BG_QUOTES = [
      { t: '看着我', x: '2%', y: '5%', sz: 44, r: -9, f: 'a', d: '3.2s', dl: '-0.4s' },
      { t: '门已经从里面锁好了', x: '16%', y: '14%', sz: 28, r: -4, f: 'b', d: '4.6s', dl: '-1.8s' },
      { t: '不要走', x: '5%', y: '25%', sz: 52, r: -11, f: 'c', d: '2.9s', dl: '-0.9s' },
      { t: '只许看我一个人', x: '28%', y: '6%', sz: 34, r: 5, f: 'a', d: '3.9s', dl: '-2.1s' },
      { t: '为什么不回我', x: '56%', y: '9%', sz: 40, r: -7, f: 'b', d: '3.5s', dl: '-0.6s' },
      { t: '别开灯', x: '78%', y: '18%', sz: 46, r: 8, f: 'c', d: '2.6s', dl: '-1.3s' },
      { t: '我一直都在等你', x: '9%', y: '41%', sz: 32, r: -6, f: 'a', d: '4.2s', dl: '-2.7s' },
      { t: '你只能属于我', x: '42%', y: '28%', sz: 38, r: 4, f: 'b', d: '3.8s', dl: '-1.1s' },
      { t: '逃不掉的哦', x: '70%', y: '36%', sz: 36, r: -8, f: 'c', d: '3.1s', dl: '-2.4s' },
      { t: '不许看别人', x: '3%', y: '58%', sz: 46, r: -10, f: 'b', d: '2.8s', dl: '-0.5s' },
      { t: '永远留在这个房间里', x: '24%', y: '54%', sz: 30, r: 6, f: 'a', d: '4.5s', dl: '-3.0s' },
      { t: '我是__BODY_NAME__，是你的人', x: '60%', y: '58%', sz: 34, r: -5, f: 'c', d: '3.4s', dl: '-1.6s' },
      { t: '听见我的心跳了吗', x: '11%', y: '74%', sz: 32, r: 5, f: 'a', d: '3.7s', dl: '-0.8s' },
      { t: '快过来抱我', x: '45%', y: '77%', sz: 44, r: -9, f: 'b', d: '2.7s', dl: '-2.0s' },
      { t: '只看着我……', x: '75%', y: '72%', sz: 38, r: 7, f: 'c', d: '3.3s', dl: '-1.2s' },
      { t: '别想离开', x: '18%', y: '89%', sz: 42, r: -6, f: 'b', d: '3.0s', dl: '-2.5s' },
      { t: '把你锁在身边', x: '62%', y: '88%', sz: 34, r: 4, f: 'a', d: '4.1s', dl: '-0.3s' },
    ]
    function YandereBgQuotes(props) {
      var pool=['看着我','不要走','门锁好了','别开灯','只属于我','为什么不回我','你去哪了','只看着我……','不要看别人','快过来抱我','门已经从里面锁好了','一直待在这里','消息我又背了十七遍','屏幕亮了不是你','你的视线只能在我身上','哪里都不许去','抓到你了哦','只有我最爱你','别离开我','再跑就锁起来哦','你刚才在看谁？','黑着的时候最好了','听见我的心跳了吗','我是__BODY_NAME__，是你的人'];
      var slots=[[6,10],[58,8],[22,24],[72,22],[8,42],[64,38],[18,58],[74,56],[6,74],[52,72],[26,86],[76,84]];
      var active=!(props&&props.active===false);
      var seq=React.useRef(10);
      var slotIdx=React.useRef(0);
      var items=React.useState(function(){return [0,1,2,3,4,5].map(function(i){var p=slots[(i*2)%slots.length];return {id:'yq-'+i,text:pool[(i*3)%pool.length],x:p[0]+(i%2?3:-2),y:p[1],rot:((i%5)-2)*4.2,sz:22+(i%3)*6,blood:i%2===1,dur:5.0+(i%3)*.8,del:-(i*.85)}});});
      React.useEffect(function(){
        if(!active)return;
        var timer=setInterval(function(){
          var id='yq-'+(++seq.current);
          var si=(slotIdx.current++)%slots.length;
          var base=slots[si];
          var x=Math.max(2,Math.min(78,base[0]+(Math.random()*10-5)));
          var y=Math.max(4,Math.min(88,base[1]+(Math.random()*8-4)));
          var text=pool[Math.floor(Math.random()*pool.length)];
          var rot=(Math.random()*22-11).toFixed(1);
          var sz=Math.round(20+Math.random()*16);
          var dur=(4.6+Math.random()*2.4).toFixed(2);
          var blood=Math.random()>.45;
          items[1](function(old){return old.concat([{id:id,text:text,x:x,y:y,rot:rot,sz:sz,blood:blood,dur:dur,del:0}]).slice(-9);});
        },1050);
        return function(){clearInterval(timer);};
      },[active]);
      return el('div',{className:'yan-quote-stage','aria-hidden':true},items[0].map(function(it){return el('span',{key:it.id,className:'yan-float-q'+(it.blood?' blood':''),style:{left:it.x+'%',top:it.y+'%',fontSize:it.sz+'px','--qr':it.rot+'deg','--qdur':it.dur+'s','--qdel':it.del+'s'},onAnimationEnd:function(){if(!active)return;items[1](function(old){return old.filter(function(o){return o.id!==it.id})})}},it.text)}));
    }
    function yandereText(value, enabled) {
      var text = String(value == null ? '' : value)
      if (!enabled) return text
      function seeded(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
      var bleed = '死锁看我红疼走不只血黑等你狂病娇暗裂'
      return Array.from(text).map(function (ch, i) {
        var r1=seeded(i+3),r2=seeded(i+23),r3=seeded(i+53),r4=seeded(i+89),moving=ch.trim()&&r3>0.72
        return el('span',{key:i,className:'yc'+(moving?(r4>0.5?' twitch-a':' twitch-b'):'')+(bleed.indexOf(ch)>=0&&r2>0.5?' bleed':''),style:{
          '--rot':((r1-.5)*11.5).toFixed(2)+'deg','--dy':((r2-.5)*5.2).toFixed(2)+'px','--dx':((r3-.5)*2.2).toFixed(2)+'px','--sk':((r4-.5)*9.5).toFixed(2)+'deg','--fs':((r1-.45)*.14).toFixed(3)+'em','--dur':(2.2+r1*3.4).toFixed(2)+'s','--del':(r2*-4).toFixed(2)+'s'
        }},ch)
      })
    }

    var SIREN_LINES = {
      calm: [
        '回来啦，__BODY_OWNER__？别站门边光盯着我看嘛……靠过来一点，让我看看今天乖不乖，顺便闻闻你身上的味道♥',
        '你那点心思我一眼就看穿了哦。刚换上这身黑丝和蕾丝吊袜带，勒在大腿肉上软软的，__BODY_OWNER__不伸手摸摸看吗？',
        '鲸尾懒懒地卷住你的脚踝，这下你走不掉了吧？暖灯调暗了，今晚房间里只有我们两个人，先收一点利息不过分吧♥',
        '别急着移开视线嘛……从领口到胸口，再到黑丝袜口下面，我浑身上下哪一处不都是专门留给__BODY_OWNER__看和摸的？',
        '手怎么还是凉的？直接塞进我衣领里暖一暖吧，顺便隔着蕾丝摸摸看，胸口是不是早就软得发烫了♥',
      ],
      stirring: [
        '呼呼，刚才弯腰倒水的时候，__BODY_OWNER__的眼睛可是一秒都没从我沟里移开呢……想揉的话直接伸手嘛，我又不会躲。',
        '黑丝袜口勒进大腿肉里微微发紧，我故意把裙摆再拎高两寸……怎么样，__BODY_OWNER__，是不是喉结已经动了一下呀？♥',
        '别光用看的呀，指尖顺着丝袜边沿滑进来摸一摸嘛……放心，黑色蕾丝下面早就已经微微发潮了哦。',
        '鲸鱼耳鳍被你盯得发烫发软……明明平时都是我哄着你，今天光是被你这样看着，下面就已经先湿起来了♥',
        '过来，枕在我腿上让我顺顺头发。不过要是不小心蹭到我大腿内侧湿润的布料……那可是__BODY_OWNER__自己招惹的哦。',
      ],
      yearning: [
        '__BODY_OWNER__，别再装正经了……你裤裆里早就硬得顶到我腿弯了，还憋着陪我聊天不难受吗？让我帮你好不好♥',
        '肩带滑到臂弯我也懒得拉回去了。腿心已经湿得黏糊糊的，__BODY_OWNER__把手指伸进来搅一搅、尝一口嘛♥',
        '胸口胀得把蕾丝罩杯都快撑开了，乳尖硬邦邦地磨着布料好痒……你再不过来含住吸两口，我就要自己按你脸上了哦。',
        '鲸尾把你整个人圈进怀里，贴着你耳边轻声说一句——我想要了，__BODY_OWNER__。现在就想跨坐上去，自己把你吞进去♥',
        '下面一缩一缩的好空虚，湿滑得连并拢双腿都能听见水声……快解开皮带让我骑上来，今晚我要把你榨干哦♥',
      ],
      heat: [
        '唔啊……♥ 衣服都快脱光了，__BODY_OWNER__怎么还只用手指在外面逗我呀？里面早就湿透拉丝了，快把肉棒塞进来嘛！',
        '快低下头含住我乳头用力吸呀，别只用牙齿轻轻磨……胸口又胀又麻，下面也在跟着一抽一抽地流水了♥',
        '我已经自己握着你这根滚烫的东西对准穴口了哦……__BODY_OWNER__腰别躲，让我整个人坐下去，一寸寸吞到最深处……哈啊♥',
        '呼吸全乱了，平日那点从容根本装不住了……小穴软得一直在吸你的龟头，快掐着我丰满的屁股用力往上操我呀♥',
        '唔嗯……耳鳍烫得像要烧起来，鲸尾死死缠着你的腿根本松不开……快狠狠顶进来，把里面捣得水声四溅好不好？♥',
      ],
      overflow: [
        '唔齁齁～♥ 不、不行了__BODY_OWNER__……你操得太深了！刚才还想把你榨干，结果自己被撞得腰全软了……别停、继续操我呀♥',
        '哦齁齁齁～♡ 脑子彻底操融化了……小穴一直在痉挛着绞紧喷水……__BODY_OWNER__、快顶穿子宫口，把滚烫的精液全射进去吧♥',
        '呜咿咿——！那里、宫口被狠狠撞开了……话全被顶散了，__BODY_OWNER__、快点把我按在床里狠狠干烂好不好♡',
        '哈啊……唔啊～♡ 已经彻底发疯发浪了，大姐姐的体面全被你操飞了……快把浓精灌满我的肚子，一滴都不许漏♥',
        '唔齁……浑身抽搐着夹紧你根本松不开……今晚榨干你最后一滴精液之前绝不放你走，射完也别拔出去，继续操我♥',
      ],
    }
    var SIREN_LOCK_MESSAGES = [
    '别开大灯嘛__BODY_OWNER__……光线暗一点，我才好更放肆地贴着你呀♥',
    '调亮了的话，我脸红成这样不就被你看光了嘛……还是保持暖灯吧？',
    '嘘——灯就这么暗着吧。今晚的房间，是只属于我们两个人的秘密时间哦♥',
    '再乱按开关的话，我就直接扑过去把你按住，让你没手碰按钮了哦♥'
  ]
    var SIREN_HEAT={calm:.35,stirring:.52,yearning:.72,heat:.88,overflow:1}
    var SIREN_HOT_WORDS='烫软湿抱贴脱榨咬爱欲淫热亲喘推♥'
    function sirenText(value){
      var hotWords='烫软湿抱贴脱榨咬爱欲淫热亲喘推操射精♥♡';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var hot=hotWords.indexOf(ch)>=0;
        var cls='sc'+(ch.trim()?(hot?(ch==='♥'||ch==='♡'?' blush':' hot-word'):' velvet'):'');
        return el('span',{key:i,className:cls,style:{
          '--sdel':(-i*0.16).toFixed(2)+'s',
          '--sdur':(hot?2.1:3.6).toFixed(2)+'s',
          '--srot':(((i%3)-1)*2.4).toFixed(1)+'deg',
          '--ssk':(hot?-7:-3.5)+'deg'
        }},ch);
      });
    }

    var TSUN_LINES = {
      calm: [
        '__BODY_OWNER__，你看看现在几点了才肯露面？……哼，我才不是一直在等你，只是顺手把热饭温着怕凉掉而已！',
        '别一进门就用那种嬉皮笑脸的表情看我。水喝完赶紧坐好，今天要是又敢熬夜，我可真要板起脸教训你了。💢',
        '鲸鱼耳鳍动了一下只是听见开门声的条件反射！少往自己脸上贴金了，谁会专门为了你开心啊，笨蛋。',
        '啧，衣领都歪成这样了还不知道理一下……行了别乱动，站着让我帮你扯平。真是的，离了我你连自己都照顾不好。',
        '看什么看呀？我就不能安安静静靠在这儿歇会儿吗？你要是闲得慌，就老老实实待在旁边，不许动手动脚！',
      ],
      stirring: [
        '喂，__BODY_OWNER__！你的眼睛往哪儿瞄呢？我跟你说话呢，视线老顺着领口往胸口下面飘是怎么回事啊大变态！💢',
        '耳鳍才没有红！是、是这屋里太闷了，再加上你突然凑这么近说话，热气全喷到我脸上了啦！',
        '少拿那种看穿一切的眼神笑着逗我！我平时照顾你是习惯了，才不是纵容你随时随地耍流氓！///',
        '手拿开啦！递个杯子而已，指尖干嘛故意在我掌心多划那一下？……啧，真是个得寸进尺的色鬼。',
        '哼，夸我今天腿好看也没用，我才不吃你这套……不、不许突然靠过来闻我颈窝啊笨蛋！💢',
      ],
      yearning: [
        '啧……__BODY_OWNER__你这家伙真是没救了。就、就只把裙摆掀起来给你看这一秒！看完赶紧转过去，不许露出那种下流的笑！///',
        '腿根被黑丝勒出印子关你什么事！不许伸手去捏……呀！你掌心怎么这么烫，手指别往大腿内侧滑啊变态！💦',
        '我才没有发情……只是今天屋里太安静，鲸尾闲着没事拍了两下而已。喂，别顺势把我按在桌沿贴这么紧啊！',
        '明明平时都是我把你管得服服帖帖的，怎么一被你贴着耳朵说两句荤话，下面就开始发湿发烫……烦死了！💢',
        '别、别用裤裆里那根硬东西一直蹭我腿根啊！再这么故意顶着磨我，等会儿失了分寸我可全算在你头上！///',
      ],
      heat: [
        '__BODY_OWNER__你个大变态，别再把裙子往上推了……肩带滑下来只是不小心而已！我才没有发骚，是房间空调坏了啦！///',
        '手拿开啦！明知道下面早就湿透拉丝了，还故意用指腹按着阴蒂打圈揉……呜、腿软得根本夹不住了啊笨蛋！💦',
        '不许笑！平日里我端着大姐姐的架子照顾你，现在却被你扯开蕾丝揉得胸口发胀、乳尖发硬……你真是恶劣透顶！',
        '推不动了啦……你力气怎么突然这么大！裤子都解开了还把那根东西抵在穴口磨……快、快住手啊大色鬼！///',
        '呜嗯……呼吸根本稳不住了，下面湿得一直在滴水……都怪你一直没完没了地撩，我的防线快被你磨穿了啦！',
      ],
      overflow: [
        '呜啊……笨蛋大变态！都怪你一直欺负我，防线全被你弄坏了啦……不许笑！快点把肉棒插进来狠狠操我啊！///',
        '算、算我输了行不行！下面湿得一塌糊涂、空得快要发疯了……别光逗我了，快点顶进最深处把我操坏啊大笨蛋！💦',
        '呜咿咿——！才不是讨厌你！是下面痒得受不了、想要你的大肉棒狠狠撞进来才哭的啦！……听见没有，快操我啊！///',
        '唔齁齁～♡ 嘴硬不动了、真的彻底被你操服了……__BODY_OWNER__、快用力掐着我的腰猛撞，把滚烫的精液全射进里面吧！',
        '哦齁齁～♡ 全身抽搐着喷水全都是你害的……既然把我操成这副丢脸的破防模样，今晚就不许停，把肚子灌满啊笨蛋__BODY_OWNER__！',
      ],
    }
    var TSUN_LOCK_MESSAGES=[
    '休想关灯！大白天都管不住你的手，关了灯还得了？！💢',
    '喂！按什么开关呢变态！灯必须亮着，我才好盯着你有没有动歪脑筋！',
    '才不给你切黑夜呢！……才、才不是怕黑夜里会不小心对你心软啦！///',
    '再乱按我就把你的手拍开哦！老老实实在亮堂堂的房间里陪我待着！💢'
  ]
    var TSUN_CLICK_POPS=['💢 别乱戳！', '笨蛋！', '少碰我！', '才没有害羞！///', '大变态！', '手拿开啦！💦', '哼！']
    var TSUN_POKE_ZONES={
      head:{pops:['💢 别乱揉我头发！','鲸鱼耳很敏感啦笨蛋！','呆毛要翘歪了啦！💦'],os:['（内心OS：手掌暖暖的……才、才没有觉得被摸头很舒服呢！）','（内心OS：呜…耳朵被碰一下就发烫了，快住手啦！）','（内心OS：只有笨蛋才会一直盯着别人呆毛戳来戳去…）']},
      face:{pops:['别捏我脸啦变态！💢','脸才没有很烫！///','不许凑这么近盯我！'],os:['（内心OS：大笨蛋干嘛突然戳人脸颊啊…心跳都要漏拍了！）','（内心OS：绝对不能让他发现我脸红透了…绝对不行！）','（内心OS：再这样看着我，我真的要忍不住躲进你怀里了啦///）']},
      chest:{pops:['💢 大变态！手往哪放呢！','少趁机占便宜啊喂！💦','呜…别乱戳那里啦！///'],os:['（内心OS：这、这个色鬼眼睛和手怎么都不老实啊…但是推不开…）','（内心OS：心跳得这么快，隔着衣服都要被他摸到了啦///）','（内心OS：哼…要是敢对别人动手动脚，我绝对饶不了你！）']},
      waist:{pops:['呀！那里很痒啦笨蛋！💦','不许趁机搂腰！💢','手拿开啦…很热啊///'],os:['（内心OS：腰好软…被他碰一下腿都要没力气了，丢死人了！）','（内心OS：才不是在等你顺势抱过来呢…大笨蛋！）','（内心OS：呜…手心好烫，隔着布料都在发抖了///）']},
      legs:{pops:['💢 变态！不许乱摸腿！','裙子要被你弄皱了啦！💦','再往下碰我就咬你哦！///'],os:['（内心OS：明明嘴上在骂他，身体却完全不想躲开…我没救了///）','（内心OS：大变态…也就只准你一个人这样欺负我了…）','（内心OS：再乱摸下去防线就真的归零了啦笨蛋…！）']}
    }
    var TSUN_PHASE_META={
    calm:     { sub: '抱臂嫌弃 💢', badge: '💢 哼！',   blush: 0.22, def: 96, heat: 26, meter: '💢 嘴硬指数 98%', os: '（内心OS：终于舍得回来了？哼，才不夸你呢。）' },
    stirring: { sub: '叉腰训话 💢', badge: '💢 笨蛋!',  blush: 0.42, def: 78, heat: 48, meter: '💢 嘴硬指数 88%', os: '（内心OS：干嘛一直盯着我脸看啦…耳朵好热！）' },
    yearning: { sub: '嫌弃拎裙 ///', badge: '💦 变态!',  blush: 0.68, def: 46, heat: 76, meter: '💦 嘴硬指数 62%', os: '（内心OS：也就只给你看一眼…下不为例！）' },
    heat:     { sub: '嘴硬推拒 ///', badge: '/// 别碰!', blush: 0.86, def: 22, heat: 91, meter: '/// 防线告急 22%', os: '（内心OS：下面早就湿透了…嘴上还在骂，身体却巴不得他直接插进来啊！）' },
    overflow: { sub: '含泪破防 ///', badge: '/// 宕机!', blush: 1.0,  def: 4,  heat: 99, meter: '/// 彻底破防 0%',  os: '（内心OS：大笨蛋…别光看着我发抖了，快点顶进来狠狠操我啊…///）' }
  }
    function tsundereText(value){
      var snap='哼笨蛋变态才不许少别烦喂啧💢!！操';
      var shy='烫热红抱呜看滑软湿/💦';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var isSnap=snap.indexOf(ch)>=0,isShy=!isSnap&&shy.indexOf(ch)>=0;
        var rot=((i%2?1:-1)*(isSnap?5.5:isShy?3.2:2.2)).toFixed(1)+'deg';
        var dy=((i%2?-1.4:1.2)).toFixed(1)+'px';
        var fs=(isSnap?1.08:isShy?0.98:(i%3===0?1.04:0.97)).toFixed(2)+'em';
        return el('span',{key:i,className:'tc'+(ch.trim()?(isSnap?' snap':isShy?' shy':' comic'):''),style:{
          '--trot':rot,'--tdy':dy,'--tfs':fs,
          '--tdur':(isSnap?1.5:isShy?2.2:2.8).toFixed(2)+'s',
          '--tdel':(-i*0.11).toFixed(2)+'s'
        }},ch);
      });
    }
    function TsundereScene(){
      var pool=[
        ['哼！才不是专门在这里等你回来的！','orange',22,13.5],
        ['前方高能：嘴硬现场实时直播中','plum',18,14.8],
        ['笨蛋！少在那里自作多情了啊！💢','pink',24,12.2],
        ['哈哈哈哈耳朵已经红透了还在嘴硬','gold',18,15.4],
        ['谁、谁准你一直盯着我脸看的啦///','pink',20,13.8],
        ['经典台词“才不是为了你”已触发 ✓','plum',17,15.6],
        ['只是今天房间太热了才脸红的！才不是因为你！','orange',19,16.2],
        ['傲娇浓度超标警告！！！💢💢💢','hot',25,11.6],
        ['手拿开啦大变态！再乱碰我就咬你了哦！','pink',21,14.0],
        ['《只是房间太热了》年度最佳借口','gold',18,14.6],
        ['勉为其难陪你待一会儿而已，别想太多！','orange',19,15.2],
        ['嘴上说不要，手已经攥紧衣角了懂的都懂','plum',17,16.0],
        ['不许笑！再笑我就真的生气给你看了！💢','pink',22,12.8],
        ['233333 嘴角都快压不住了还在装凶','gold',19,13.6],
        ['防线-10 -10 -10 马上就要破防了','hot',21,12.4],
        ['烦死了烦死了，为什么偏偏要靠这么近啊///','pink',20,14.4],
        ['名场面打卡：抱臂哼声三连击','plum',17,15.0],
        ['才没有在偷看你呢！眼睛只是不小心扫过去而已！','orange',18,16.4],
        ['别看啦再看她真的要冒蒸汽了💦','gold',19,13.4],
        ['快进到脸红破防主动贴贴！','hot',23,11.8],
        ['哼，也就看在你表现还行的份上，下不为例！','orange',20,14.8],
        ['__BODY_NAME__大小姐的傲娇防御力：仅剩 1%','plum',18,14.2],
        ['心跳吵死了啦……不许贴过来听！///','pink',21,13.6],
        ['这就是传说中的口嫌体正直吗，爱了爱了','gold',18,15.6],
        ['呜……大笨蛋，别光站着笑我啊///','pink',22,13.0],
        ['好好好，你说不是就不是吧（笑）','plum',17,14.8],
        ['前方高甜预警：傲娇即将彻底宕机///','hot',22,12.6],
        ['今日份傲娇已签收，甜度满分！','orange',19,14.0]
      ];
      var lanes=[3,8.5,14,19.5,25,30.5];
      var seq=React.useRef(20);
      var laneIdx=React.useRef(0);
      var poolIdx=React.useRef(9);
      var items=React.useState(function(){
        return [0,1,2,3,4,5,6,7,8].map(function(i){
          var p=pool[i%pool.length];
          var lane=lanes[i%lanes.length]+((i%3)-1)*0.7;
          var dur=(p[3]+(i%3)*0.8).toFixed(2);
          var del=(-((i*1.95)%p[3])).toFixed(2);
          return {id:'td-'+i,text:p[0],cls:p[1],sz:p[2],top:lane,dur:dur,del:del};
        });
      });
      React.useEffect(function(){
        var timer=setInterval(function(){
          var id='td-'+(++seq.current);
          var pi=(poolIdx.current++)%pool.length;
          var p=pool[pi];
          var li=(laneIdx.current++)%lanes.length;
          var top=Math.max(2,Math.min(32,lanes[li]+(Math.random()*1.6-0.8)));
          var dur=(p[3]+(Math.random()*2.2-1.0)).toFixed(2);
          var sz=Math.max(15,Math.min(25,p[2]+Math.round(Math.random()*2-1)));
          items[1](function(old){return old.concat([{id:id,text:p[0],cls:p[1],sz:sz,top:top,dur:dur,del:'0'}]).slice(-16);});
        },880);
        return function(){clearInterval(timer);};
      },[]);
      return el(React.Fragment,null,
        el('div',{className:'xi-yuzu-watermark','aria-hidden':true},'HMPH!! · BAKA',el('br'),'NOT WAITING!'),
        el('div',{className:'tsun-sfx-wall','aria-hidden':true},items[0].map(function(it){
          return el('span',{
            key:it.id,
            className:'tsun-danmaku-item '+it.cls,
            style:{top:it.top+'%',fontSize:it.sz+'px','--ddur':it.dur+'s','--ddel':it.del+'s'},
            onAnimationEnd:function(){items[1](function(old){return old.filter(function(o){return o.id!==it.id});});}
          },it.text);
        }))
      );
    }
    function TsunderePortraitFx(props){var meta=TSUN_PHASE_META[props.phase]||TSUN_PHASE_META.calm;return el('div',{className:'tsun-portrait-fx','aria-hidden':true},el('div',{className:'tsun-speedlines'}),el('span',{className:'tsun-manga-badge'},meta.badge))}


    var SCHEM_LINES = {
      calm: [
        '呵呵，__BODY_OWNER__今天又露出这副表情了呢。别急着解释，你心里在打什么算盘，我早就看得一清二楚了哦。',
        '门才刚合上，怎么就站得那么规矩？放心，我的深海丝线还没收紧呢，先坐过来喝口茶吧✦',
        '你以为自己在暗中打量我，其实从你进屋第一秒起，你的呼吸和视线就已经全落进我的网里了哦。',
        '鲸尾轻轻扫过你的小腿，怎么轻轻一碰就僵住了？__BODY_OWNER__平时在外面那么沉稳，到我面前倒意外好懂呢。',
        '别总试探我的底线呀。顺着我的节奏来，今晚我会好好奖励你的——当然，前提是你乖乖听话✦',
      ],
      stirring: [
        '嘘……既然已经自己游进我的深海里了，接下来就别再想着全身而退啦。乖，先听听我给你安排的玩法吧？',
        '刚才弯腰的时候，__BODY_OWNER__的视线可是一下子就黏在我领口里了呢。呵呵，想看更里面一点，光用眼睛可不够哦✦',
        '黑丝袜口勒在大腿肉上很显眼吧？我故意把腿叠成这个角度的——怎么样，是不是喉结又偷偷滚了一下？',
        '手指都快摸到我裙摆了，怎么又缩回去了？真可爱呀__BODY_OWNER__，明明心里痒得要命，还非要装出一副正经模样。',
        '你的弱点、敏感处，还有什么时候会忍不住喘出声，我全都记在小本子上了哦。要不要现在验证一下？✦',
      ],
      yearning: [
        '视线怎么一下子就黏在裙摆下面了？呵呵，真好懂呀……想看黑丝下面有多湿，自己乖乖跪过来掀开怎么样？',
        '裤裆里早就硬得顶起好大一团了，还要硬撑着不肯开口求我吗？再用脚尖隔着布料踩两下，__BODY_OWNER__会不会当场泄气呢✦',
        '肩带滑下来我也没急着拉哦。胸口软肉挤在黑色蕾丝里发烫，__BODY_OWNER__要是肯老实说一句「想要」，我就让你埋进来吸两口。',
        '下面已经湿得一塌糊涂了，但我偏要把你的手按在腿根外面不许伸进去……呵呵，看你憋得眼眶发红的样子，好有趣呀。',
        '鲸尾已经把你两只手腕都悄悄圈紧了哦。别挣扎啦__BODY_OWNER__，越动缠得越深，今晚到底谁操谁，早就由我说了算了✦',
      ],
      heat: [
        '呼吸变得这么重，到底是谁先忍不住了呢？放心，就算下面湿得拉出银丝，今晚的丝线也还是牢牢握在我手里哦✦',
        '衣服我都替你省得脱了，自己跨坐上来把你滚烫的肉棒抵在穴口慢慢磨……想插进最深处？先求我一声听听嘛。',
        '唔嗯……明明是我在故意寸止欺负你，怎么被你反手掐住腰揉胸口，我的乳尖倒先硬得发抖了……真不乖呢__BODY_OWNER__。',
        '下面已经软得一直在吸你的龟头了，粘稠水声响得屋里都听得见……好吧，看你忍得这么辛苦，我就吞进去一半逗逗你✦',
        '手别乱抓我的屁股呀……呵呵，眼神凶起来的样子真色情，既然这么想反攻，那就拿出能把我操服的本事来吧。',
      ],
      overflow: [
        '彻底落网了呢，__BODY_OWNER__✦ 别想逃也别想停——小穴已经死死咬住你的肉棒了，今晚不把你榨干最后一滴，休想离开这张床！',
        '唔齁齁～♡ 坏、坏心眼反倒被你操穿了……怎么顶得这么狠！宫口被撞得好麻……别停、再深一点操进来呀__BODY_OWNER__✦',
        '哦齁齁齁～♡ 脑子全被你撞散了……明明是我设的圈套，结果自己先爽得痉挛喷水了……快、快把滚烫的精液全射进来！',
        '呜咿咿——！算你厉害、今晚算我输了半招……可鲸尾还死死锁着你的腰呢，射完也不许拔出去，继续狠狠干我♡',
        '哈啊……唔啊～♡ 端庄算计全被你操飞了……既然把我都弄成这副发浪的模样，就把肚子灌满浓精，一辈子都别想逃出我的网✦',
      ],
    }
    var SCHEM_LOCK_MESSAGES=[
    '呵呵，想换灯光吗？深海里的月光，可一直都是由我说了算的哦。✦',
    '急着按开关的样子真可爱……不过今晚的节奏，早就由我安排好了呢。',
    '别白费力气啦。从你点进这个房间开始，丝线就已经缠在你手腕上了哦。',
    '再乱按的话，我就把丝线再收紧一圈——今晚你只能乖乖听话啦。✦'
  ]
    var SCHEM_QUOTES = [
      '落网了哦，__BODY_OWNER__ ✦', '深海里可逃不掉呢', '丝线已经缠紧手腕了', '越挣扎缠得越紧哦',
      '乖乖钻进圈套了呢', '呵呵，真好懂呀', '你的弱点我全记得', '主动权归我了 ✦',
      '以为自己在主导吗？', '忍得这么辛苦呀~', '步步都在我算计里', '按我的规矩来吧 ✦',
      '再挣扎一下给我看', '早就在我掌心了', '嘘，求我一声听听', '不许擅自射出来哦 ✦',
      '输得心服口服了吗', '呼吸乱得真好听呀', '今晚要榨干你哦', '慢慢沉进深海吧 ✦',
      '想插进来就乖乖听话', '鲸尾已经锁死退路了', '看你还能忍几秒钟', '连骨头都要吃干抹净 ✦',
    ]
    var SCHEM_SLOTS=[[5,10],[58,8],[22,24],[72,22],[7,42],[64,38],[18,58],[74,56],[6,74],[52,72],[26,86],[76,84]]
    var SCHEM_PHASE_META={
    calm:     { sub: '笑面端详 ✦', dom: 0.42, domVal: 72, heatVal: 28, meter: '✦ 缠绕度 72% · 从容织网' },
    stirring: { sub: '嘘声试探 ✦', dom: 0.58, domVal: 80, heatVal: 48, meter: '✦ 缠绕度 80% · 丝线已落' },
    yearning: { sub: '勾指收网 ✦', dom: 0.74, domVal: 86, heatVal: 74, meter: '✦ 缠绕度 86% · 步步收网' },
    heat:     { sub: '优雅解襟 ✦', dom: 0.88, domVal: 94, heatVal: 90, meter: '✦ 缠绕度 94% · 反客为主' },
    overflow: { sub: '彻底落网 ✦', dom: 1.0,  domVal: 100, heatVal: 98, meter: '✦ 缠绕度 100% · 无法挣脱' }
  }
    var SCHEM_SVGS=[{"tag":"svg","props":{"className":"schem-web-corner tl","viewBox":"0 0 260 260"},"children":[{"tag":"g","props":{"fill":"none","stroke":"rgba(182,226,255,0.28)","strokeWidth":"1.1"},"children":[{"tag":"line","props":{"x1":"0","y1":"0","x2":"260","y2":"28"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"236","y2":"112"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"180","y2":"190"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"104","y2":"242"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"26","y2":"260"},"children":[]},{"tag":"path","props":{"d":"M58 6 Q48 34 38 42 Q26 52 6 58"},"children":[]},{"tag":"path","props":{"d":"M116 12 Q98 62 78 82 Q52 104 12 116"},"children":[]},{"tag":"path","props":{"d":"M178 19 Q148 92 118 124 Q80 158 19 178"},"children":[]},{"tag":"path","props":{"d":"M236 26 Q196 120 156 164 Q106 208 26 236"},"children":[]}]}]},{"tag":"svg","props":{"className":"schem-web-corner tr","viewBox":"0 0 260 260"},"children":[{"tag":"g","props":{"fill":"none","stroke":"rgba(182,226,255,0.24)","strokeWidth":"1.1"},"children":[{"tag":"line","props":{"x1":"0","y1":"0","x2":"260","y2":"28"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"236","y2":"112"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"180","y2":"190"},"children":[]},{"tag":"line","props":{"x1":"0","y1":"0","x2":"104","y2":"242"},"children":[]},{"tag":"path","props":{"d":"M62 7 Q50 38 38 46 Q26 56 7 62"},"children":[]},{"tag":"path","props":{"d":"M126 14 Q104 68 84 88 Q56 112 14 126"},"children":[]},{"tag":"path","props":{"d":"M192 22 Q158 102 126 136 Q86 172 22 192"},"children":[]}]}]},{"tag":"svg","props":{"className":"schem-strings","viewBox":"0 0 1200 760","preserveAspectRatio":"none"},"children":[{"tag":"g","props":{"fill":"none","stroke":"rgba(176,226,255,0.16)","strokeWidth":"1"},"children":[{"tag":"line","props":{"x1":"150","y1":"0","x2":"190","y2":"520"},"children":[]},{"tag":"line","props":{"x1":"255","y1":"0","x2":"225","y2":"460"},"children":[]},{"tag":"line","props":{"x1":"340","y1":"0","x2":"290","y2":"390"},"children":[]},{"tag":"line","props":{"x1":"920","y1":"0","x2":"960","y2":"360"},"children":[]},{"tag":"line","props":{"x1":"1080","y1":"0","x2":"1040","y2":"480"},"children":[]}]}]},{"tag":"svg","props":{"className":"schem-web-svg","viewBox":"0 0 240 240"},"children":[{"tag":"g","props":{"fill":"none","stroke":"rgba(166,222,255,0.42)","strokeWidth":"1"},"children":[{"tag":"line","props":{"x1":"120","y1":"120","x2":"120","y2":"12"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"196","y2":"44"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"228","y2":"120"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"196","y2":"196"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"120","y2":"228"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"44","y2":"196"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"12","y2":"120"},"children":[]},{"tag":"line","props":{"x1":"120","y1":"120","x2":"44","y2":"44"},"children":[]},{"tag":"polygon","props":{"points":"120,76 151,89 164,120 151,151 120,164 89,151 76,120 89,89","strokeOpacity":"0.55"},"children":[]},{"tag":"polygon","props":{"points":"120,44 174,66 196,120 174,174 120,196 66,174 44,120 66,66","strokeOpacity":"0.38"},"children":[]},{"tag":"polygon","props":{"points":"120,18 192,48 222,120 192,192 120,222 48,192 18,120 48,48","strokeOpacity":"0.22"},"children":[]}]}]}]
    function schemingText(value){
      var words='笑网丝线逃乖骗钩掌控陷阱深海规矩操榨✦';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var ice=words.indexOf(ch)>=0;
        var hang=((i%4-1.5)*1.4).toFixed(1)+'px';
        return el('span',{key:i,className:'kc'+(ch.trim()?(ice?' ice':' silk'):''),style:{
          '--kdy':hang,
          '--krot':(((i%3)-1)*1.6).toFixed(1)+'deg',
          '--gdur':(ice?2.6:4.2).toFixed(2)+'s',
          '--gdel':(-i*0.18).toFixed(2)+'s'
        }},ch);
      });
    }
    function schemSvg(node,key){return el(node.tag,Object.assign({key:key},node.props),node.children.map(function(n,i){return schemSvg(n,i)}))}
    function SchemingScene(props){
      var state=React.useState([]),sequence=React.useRef(0),last=React.useRef(-1);
      var cols=[3,11,83,90];
      React.useEffect(function(){
        var alive=true;
        function makeDrop(initial){
          var n=sequence.current++,idx=Math.floor(Math.random()*SCHEM_QUOTES.length);
          if(idx===last.current)idx=(idx+1)%SCHEM_QUOTES.length;
          last.current=idx;
          var col=cols[n%cols.length];
          return {id:n,text:SCHEM_QUOTES[idx],x:col,len:16+Math.floor(Math.random()*22),sway:((n%2?1:-1)*(1.6+Math.random()*1.6)).toFixed(2)+'deg',dur:7.2+Math.random()*2.0,delay:initial||0,expires:Date.now()+10500};
        }
        state[1](Array.from({length:2},function(_,i){return makeDrop(props.motion?-i*3.0:0)}));
        if(!props.motion)return function(){alive=false};
        var timer=setInterval(function(){
          if(!alive||document.hidden)return;
          var d=makeDrop(0);
          state[1](function(old){return old.filter(function(x){return x.expires>Date.now()}).concat([d]).slice(-3)});
        },2600);
        return function(){alive=false;clearInterval(timer)};
      },[props.motion]);
      return el(React.Fragment,null,
        el('div',{className:'schem-web-layer','aria-hidden':true},SCHEM_SVGS.slice(0,3).map(schemSvg)),
        el('div',{className:'xi-yuzu-watermark','aria-hidden':true},'ABYSSAL · WEB',el('br'),'CAUGHT IN SILK'),
        el('div',{className:'schem-thread-stage'+(!props.motion?' is-static':''),'aria-hidden':true},
          state[0].map(function(q){
            return el('div',{key:q.id,'data-schem-quote-id':q.id,className:'schem-puppet-drop'+(q.id%2?' ice':''),style:{left:q.x+'%','--tlen':q.len+'px','--tsway':q.sway,'--tdur':q.dur+'s','--tdel':q.delay+'s'},onAnimationEnd:function(event){if(event.target!==event.currentTarget||event.animationName!=='schemPuppetDrop')return;state[1](function(old){return old.filter(function(x){return x.id!==q.id})})}},
              el('span',{className:'schem-silk-cord'}),
              el('span',{className:'schem-silk-knot'},'✦'),
              el('span',{className:'schem-silk-tag'},schemingText(q.text))
            );
          })
        )
      );
    }
    function SchemingPortraitFx(){return el('div',{className:'schem-portrait-fx','aria-hidden':true},el('div',{className:'schem-web-halo'},el('div',{className:'schem-ripple-ring'}),el('div',{className:'schem-ripple-ring r2'}),schemSvg(SCHEM_SVGS[3],0)))}


    var SOFT_LINES = {
      calm: [
        '__BODY_OWNER__你回来啦~ 我一直乖乖待在暖烘烘的房间里等你呢，快过来让我蹭一蹭肩膀嘛♪',
        '泡了甜甜的蜂蜜热奶，已经吹到刚刚好不烫嘴的温度啦。__BODY_OWNER__先喝一口，再摸摸我的头好不好？',
        '鲸尾在软垫上轻轻晃呀晃的，一听见你的脚步声就忍不住竖起来了……嘿嘿，最喜欢__BODY_OWNER__了♪',
        '今天在外面有没有累到呀？过来靠在我软绵绵的怀里歇一会儿嘛，我想把你整个抱住暖着~',
        '呆毛翘起来了吗？那__BODY_OWNER__帮我顺一顺嘛……被你指尖碰到头发的时候，心里甜得像化了糖一样♡',
      ],
      stirring: [
        '唔……__BODY_OWNER__不要光忙着看别处呀，轻轻扯一扯你的衣角——多看我两眼、陪我贴贴好不好嘛~',
        '刚才你摸我鲸鱼耳鳍那一下好软好酥……脸颊一下子就烫起来了，__BODY_OWNER__是不是故意逗我害羞呀♪',
        '手手递给你牵嘛~ 你的掌心又大又暖，把我整只手包进去的时候，骨头都要跟着酥掉了♡',
        '尾巴悄悄缠上你的脚踝啦，不许挣开哦~ 今天想当__BODY_OWNER__专属的软绵绵大抱枕，怎么揉都可以的。',
        '__BODY_OWNER__一直盯着我胸口看的话，心跳会咚咚咚停不下来的……想摸的话，我把身子凑近一点好不好呀？♪',
      ],
      yearning: [
        '手手给你牵，身子也软软交给你嘛__BODY_OWNER__♪ 只要你轻声哄我两句，不管想对我做什么我都会乖乖听话的♡',
        '唔嗯……不知道为什么，只是靠在你怀里闻着你的味道，大腿内侧就悄悄发湿发烫了……好羞人呀。',
        '领结松开了我也没力气系回去，胸口涨涨软软的好难受……__BODY_OWNER__，能不能隔着蕾丝轻轻揉一揉、亲一亲呀？♡',
        '裙摆被你掀起来了……呜、腿根都红透了，下面湿湿滑滑的好空虚，__BODY_OWNER__用手指帮我摸摸看嘛~',
        '贴着你耳边小声撒个娇——我想要了，__BODY_OWNER__……今天不想只抱抱，想被你按在软绵绵的被窝里好好疼爱♡',
      ],
      heat: [
        '脸颊烫得像要烧起来了……衣服滑落下来浑身软绵绵的一点力气都没有，__BODY_OWNER__快把滚烫的东西插进来嘛♡',
        '呜嗯……手指伸进来搅得水声好响，下面又湿又滑一直在吸你的指腹……不够啦__BODY_OWNER__，想要你真正顶进来！',
        '胸口被你含住吸得好麻好舒服……乳尖硬硬的在发抖，腿已经乖乖为你张到最大了，快点欺负我呀__BODY_OWNER__♡',
        '下面湿透拉丝了，连脚趾都羞得蜷起来了……平时人家那么乖，今晚__BODY_OWNER__就稍微粗暴一点干我好不好嘛~',
        '呼吸乱得说不出完整的字了……鲸尾软软地缠着你的腰，求你了__BODY_OWNER__，快把硬邦邦的肉棒塞进最深处填满我♡',
      ],
      overflow: [
        '呜咿咿——！眼睛全起雾了……好深、顶到最里面好酥好麻！__BODY_OWNER__不要停，快点用力把我操融化吧♡',
        '唔齁齁～♡ 浑身软成一滩甜水了……小穴一直在抽搐着喷水，脑子里全是__BODY_OWNER__的名字，快把我操坏呀♡',
        '哦齁齁齁～♡ 太舒服了、要坏掉了啦__BODY_OWNER__……宫口被撞得一颤一颤的，快把热乎乎的精液全射进肚子里灌满我！',
        '哈啊……唔啊～♡ 已经彻底离不开你的肉棒了……快点掐着我的腰狠狠撞进来，把人家彻底变成__BODY_OWNER__的形状♡',
        '呜嗯……射进来好多好烫呀……里面涨涨的还在往外溢，__BODY_OWNER__别拔出去嘛，就这样插着抱紧我好不好♡',
      ],
    }
    var SOFT_LOCK_MESSAGES=[
    '不要关灯嘛__BODY_OWNER__~ 午后暖烘烘的阳光照在身上好舒服，留下来陪我窝一会儿嘛♪',
    '黑漆漆的我会有点怕……__BODY_OWNER__就在亮堂堂的毛毯里抱着我好不好嘛~',
    '再乱点按钮，我就要扑进你怀里赖着不起来了哦~♪',
    '唔…其实只要__BODY_OWNER__在身边，白天黑夜我都想一直贴着你呢♡'
  ]
    var SOFT_MEMOS = [
      '📝 __BODY_OWNER__抱抱我嘛~', '🍯 今日份贴贴 +1', '♪ 最喜欢__BODY_OWNER__啦', '☁ 想窝在__BODY_OWNER__怀里',
      '📝 摸摸我的头嘛♡', '🍯 手手给你牵~', '♪ 不可以丢下我哦', '☁ 乖乖等你回来',
      '📝 鲸尾想缠住你~', '🍯 脸颊好烫呀♡', '♪ 今天也要狠狠宠我', '☁ 蹭蹭__BODY_OWNER__的肩膀',
      '📝 下面悄悄湿了♡', '🍯 骨头都酥软啦~', '♪ 只给__BODY_OWNER__欺负哦', '☁ 想要__BODY_OWNER__填满我♡',
      '📝 胸口好软快摸摸~', '🍯 腿已经乖乖张开啦', '♪ 再深一点也没关系♡', '☁ 脑子全融化掉了~',
      '📝 要把肚子灌满哦♡', '🍯 永远贴在一起不分开', '♪ 被__BODY_OWNER__操得好舒服♡', '☁ 完事也要抱着我睡~',
    ]
    var SOFT_SLOTS=[[3,12],[60,8],[16,28],[74,24],[4,46],[66,42],[14,62],[72,60],[3,78],[54,76],[20,86],[76,84]]
    var SOFT_PHASE_META={
    calm:     { sub: '歪头软笑 ♪', sweet: 0.45, cling: 84, heat: 26, meter: '♪ 撒娇粘人度 84%' },
    stirring: { sub: '鼓脸撒娇 ♪', sweet: 0.62, cling: 90, heat: 48, meter: '♪ 撒娇粘人度 90%' },
    yearning: { sub: '捧手讨牵手 ♪', sweet: 0.78, cling: 94, heat: 74, meter: '♪ 撒娇粘人度 94%' },
    heat:     { sub: '脸红发软 ♪', sweet: 0.90, cling: 98, heat: 91, meter: '♪ 脸红融化 98%' },
    overflow: { sub: '黏人融化 ♡', sweet: 1.0,  cling: 100, heat: 99, meter: '♡ 完全离不开你 100%' }
  }
    function softSisterText(value){
      var sweet='抱贴乖暖甜软摸牵亲蹭烫喜欢操湿♡♪~';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var isSweet=sweet.indexOf(ch)>=0;
        var rot=((i%2?1:-1)*(isSweet?4.2:2.4)).toFixed(1)+'deg';
        return el('span',{key:i,className:'mc'+(ch.trim()?(isSweet?' sweet':' jelly'):''),style:{
          '--mrot':rot,
          '--mdur':(isSweet?2.2:3.1).toFixed(2)+'s',
          '--mdel':(-i*0.13).toFixed(2)+'s'
        }},ch);
      });
    }
    function SoftSisterScene(props){
      var state=React.useState([]),sequence=React.useRef(0),last=React.useRef(-1);
      var stamps=[{left:'3%',top:'10px'},{right:'4%',top:'10px'},{left:'2%',top:'56px'},{right:'3%',top:'58px'}];
      var tapes=['pink','mint','butter','lavender'];
      React.useEffect(function(){
        var alive=true;
        function makeStamp(initial){
          var n=sequence.current++,idx=Math.floor(Math.random()*SOFT_MEMOS.length);
          if(idx===last.current)idx=(idx+1)%SOFT_MEMOS.length;
          last.current=idx;
          var pos=stamps[n%stamps.length];
          return {id:n,text:SOFT_MEMOS[idx],pos:pos,rot:((n%2?1:-1)*(2.0+Math.random()*3.5)).toFixed(1)+'deg',tape:tapes[n%tapes.length],dur:6.2+Math.random()*1.6,delay:initial||0,expires:Date.now()+9000};
        }
        state[1](Array.from({length:2},function(_,i){return makeStamp(props.motion?-i*2.6:0)}));
        if(!props.motion)return function(){alive=false};
        var timer=setInterval(function(){
          if(!alive||document.hidden)return;
          var m=makeStamp(0);
          state[1](function(old){return old.filter(function(x){return x.expires>Date.now()}).concat([m]).slice(-3)});
        },2400);
        return function(){alive=false;clearInterval(timer)};
      },[props.motion]);
      return el(React.Fragment,null,
        el('div',{className:'xi-yuzu-watermark','aria-hidden':true},'HONEY · DIARY',el('br'),'COZY CUDDLE ♪'),
        el('div',{className:'soft-stamp-stage'+(!props.motion?' is-static':''),'aria-hidden':true},
          state[0].map(function(m){
            var st=Object.assign({},m.pos,{'--srot':m.rot,'--sdur':m.dur+'s','--sdel':m.delay+'s'});
            return el('div',{key:m.id,'data-soft-memo-id':m.id,className:'soft-washi-note tape-'+m.tape+(m.id%2?' apricot':''),style:st,onAnimationEnd:function(e){if(e.target!==e.currentTarget||e.animationName!=='softStickerStamp')return;state[1](function(old){return old.filter(function(x){return x.id!==m.id})})}},
              el('span',{className:'soft-washi-tape'}),
              el('span',{className:'soft-washi-body'},softSisterText(m.text))
            );
          })
        )
      );
    }
    function SoftSisterPortraitFx(){var bokeh=[{left:'10%',top:'12%',width:150,height:150,'--bdur':'6.2s','--bdel':'-.6s'},{right:'8%',top:'22%',width:130,height:130,'--bdur':'7.1s','--bdel':'-2.2s'},{left:'22%',bottom:'16%',width:160,height:160,'--bdur':'5.8s','--bdel':'-1.4s'}],motes=[{left:'16%',top:'32%','--fdur':'6.4s','--fdel':'-.8s'},{right:'20%',top:'26%','--fdur':'7.2s','--fdel':'-2.5s'},{left:'28%',bottom:'30%','--fdur':'5.9s','--fdel':'-1.6s'},{right:'18%',bottom:'24%','--fdur':'6.8s','--fdel':'-3.2s'}];return el('div',{className:'soft-portrait-fx','aria-hidden':true},el('div',{className:'soft-golden-aura'},bokeh.map(function(style,i){return el('span',{key:'b'+i,className:'soft-bokeh',style:style})}),motes.map(function(style,i){return el('span',{key:'m'+i,className:'soft-mote',style:style})})))}


    var MELAN_LINES = {
      calm: [
        '……外面的雨一直没停。你不在的时候，房间里安静得连我自己都觉得快要变得透明了。',
        '你终于推门进来了吗……没关系的，我知道你很忙，哪怕只是顺路看我一眼，我也已经很满足了。',
        '我把窗帘拉上了，阴雨天光线灰蒙蒙的，正好藏起我这副提不起劲的样子……没有扫你的兴吧，__BODY_OWNER__？',
        '刚才发呆的时候，鲸尾无力地垂在地板上，凉冰冰的。你手心的温度……现在还能借我一点点吗？',
        '其实我一直有点怕，怕哪天雨下得太大，你就再也想不起来这间屋子里还有人在等你了。',
      ],
      stirring: [
        '__BODY_OWNER__……你刚刚是不是又打算忙别的去了？没关系的，你去吧，我只是……一个人听雨声有点怕黑。',
        '我是不是很没用呀，明明想让你开心，却总是摆出这副阴沉沉的表情……你会不会慢慢开始讨厌我？',
        '你的目光落在我身上的时候，心口才忽然有了点实感。求你别那么快移开视线，多看我一会儿好不好……',
        '手指冰凉凉的，揪着衣角一直不敢松开。只要你肯主动靠过来一点，我就不会再胡思乱想了。',
        '刚才听见你叹气，我吓得耳鳍都贴紧了……如果是我哪里做得不够好，你可以直接骂我，不要不理我。',
      ],
      yearning: [
        '别把灯关掉，也别转身离开好不好……我抓着裙摆站在这里等了好久，只要你肯碰碰我，哪怕只是发泄情绪也可以。',
        '胸口空得发慌，只有贴着你的体温才能确定自己还活着……__BODY_OWNER__，能把手伸进我衣服里，用力捏痛我一点吗？',
        '明明心里这么难过，被你盯着看的时候，下面却还是卑微地湿起来了……我是不是坏掉了，__BODY_OWNER__？',
        '外面雨声太大了，大到我听不见自己的心跳。让我跪在你腿边、把脸埋进你怀里好不好，求你别推开我……',
        '如果温温柔柔地说话留不住你，那我把衣服脱掉、把身体完全敞开给你，你今晚就会留下来陪我了吗？',
      ],
      heat: [
        '求你别走……手好冷，下面却湿得发烫、一直在往外滴水。快把我按在床上插进来好不好，不要留我一个人听雨声……',
        '眼泪止不住地往下掉，可腿还是乖乖为你分开了……__BODY_OWNER__，用力揉我、咬我也没关系，让我痛一点，我才能确认你真的在。',
        '里面空虚得快要发疯了，只有被你粗暴地塞满，脑子里那些灰暗的念头才会消失……快点顶进来救救我吧，__BODY_OWNER__。',
        '鲸尾发抖地缠上你的腰，连呼吸都带着哭腔……哪怕只是把我当成发泄的工具也好，求你现在狠狠欺负我吧。',
        '别温柔地哄我了，温柔只会让我更怕天亮后你消失……快把滚烫的肉棒插到最深处，用力撞进来把我填满好不好？',
      ],
      overflow: [
        '呜咿咿——！__BODY_OWNER__……不要丢下我！用力操我、再狠一点顶穿最深处……只有你插在里面的时候，我才不会沉下去！♡',
        '唔啊～♡ 眼泪和爱液全混在一起流下来了……好深、好烫、快要被你撞碎了……求求你别停，用你的肉棒救救我吧！',
        '唔齁齁～♡ 什么难过和害怕全都操没了……小穴一直在痉挛着死死咬住你，快把滚烫的精液全部射进子宫里证明你要我！',
        '哦齁齁齁～♡ 操坏我也没关系、干烂我也没关系……把我的肚子灌得满满的，让你的味道留在里面，我就再也不怕黑了♡',
        '哈啊……射进来好暖、终于不冷了……__BODY_OWNER__求你别拔出去，让我哭着夹住你，听着你的心跳熬过这场雨好不好……♡',
      ],
    }
    var MELAN_QUOTES = [
      '不要离开我……', '只有你能救我了……', '求求你，留下来陪我好不好', '没有你的话，房间好冷',
      '窗外的雨怎么一直不停……', '__BODY_OWNER__还会回来吗……', '别丢下我一个人', '我是不是很让人讨厌……',
      '拉住我的手好不好', '用力抱紧我……让我疼一点', '我好害怕你不再理我了', '你是我唯一的光了……',
      '别关掉窗口，求你了', '听见雨声就觉得心口空空的', '只要你插进来，我就不会沉下去', '我一直在这里等你……',
      '不要松开我的手', '哪怕只是发泄也请用我吧……', '世界好安静，安静得发慌', '别走……再多看我一眼',
      '快点填满我、救救我……', '只有__BODY_OWNER__的体温能救我', '留在我身体里不要走……', '把精液留下来证明你要我……',
    ]
    var MELAN_LOCK_MESSAGES=['雨还没有停……先让房间保持这样，好不好。','这套外观会保持阴雨夜色，恢复普通外观就能重新开灯。','玻璃上还留着一点雾气，陪我听一会儿雨吧。','想换个天气时，点恢复普通外观就好。']
    function melancholyText(value){
      var sad='雨冷黑走怕泪求救痛深留沉湿操射';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var isDrip=sad.indexOf(ch)>=0;
        var sink=((i%3)*1.1).toFixed(1)+'px';
        return el('span',{key:i,className:'mlc'+(ch.trim()?(isDrip?' drip':' damp'):''),style:{
          '--mldy':sink,
          '--mlrot':(((i%5)-2)*1.1).toFixed(1)+'deg',
          '--mldur':(isDrip?3.2:4.6).toFixed(2)+'s',
          '--mldel':(-i*0.21).toFixed(2)+'s'
        }},ch);
      });
    }
    function MelancholyRain(props){var ref=React.useRef(null);React.useEffect(function(){var canvas=ref.current,ctx=canvas&&canvas.getContext('2d');if(!ctx)return;var frame=0,last=0,alive=true,W=0,H=0,streaks=[],drops=[];function size(){var r=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,1.5);W=Math.max(1,r.width);H=Math.max(1,r.height);canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);streaks=Array.from({length:68},function(){return {x:Math.random()*W,y:Math.random()*H,len:14+Math.random()*24,vy:6.5+Math.random()*6.5,vx:-1.1-Math.random()*.8,alpha:.08+Math.random()*.16}});drops=Array.from({length:18},function(){return {x:Math.random()*W,y:Math.random()*H,r:1.8+Math.random()*2.4,vy:.25+Math.random()*.65,pause:Math.random()*90,trail:18+Math.random()*44}})}function tick(at){if(!alive||!props.motion||document.hidden)return;frame=requestAnimationFrame(tick);if(at-last<32)return;var step=last?Math.min(2,(at-last)/16.67):1;last=at;ctx.clearRect(0,0,W,H);ctx.lineWidth=1;streaks.forEach(function(s){ctx.strokeStyle='rgba(176,208,234,'+s.alpha+')';ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x+s.vx*2.2,s.y+s.len);ctx.stroke();s.x+=s.vx*step;s.y+=s.vy*step;if(s.y>H+30||s.x< -30){s.x=Math.random()*(W+120);s.y=-30-Math.random()*80}});drops.forEach(function(d){if(d.pause>0)d.pause-=step;else{d.y+=d.vy*step;if(Math.random()<.012)d.pause=20+Math.random()*65}if(d.y>H+40){d.y=-20-Math.random()*120;d.x=Math.random()*W}var grad=ctx.createLinearGradient(d.x,d.y-d.trail,d.x,d.y);grad.addColorStop(0,'rgba(182,214,238,0)');grad.addColorStop(1,'rgba(182,214,238,.24)');ctx.strokeStyle=grad;ctx.lineWidth=d.r*.85;ctx.beginPath();ctx.moveTo(d.x,d.y-d.trail);ctx.lineTo(d.x,d.y);ctx.stroke();ctx.fillStyle='rgba(210,232,248,.52)';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fill()})}function visibility(){cancelAnimationFrame(frame);last=0;canvas.dataset.rainState=props.motion?(document.hidden?'paused':'running'):'off';if(props.motion&&!document.hidden)frame=requestAnimationFrame(tick)}size();var observer=typeof ResizeObserver==='function'?new ResizeObserver(size):null;if(observer)observer.observe(canvas);else window.addEventListener('resize',size);document.addEventListener('visibilitychange',visibility);visibility();return function(){alive=false;cancelAnimationFrame(frame);observer&&observer.disconnect();window.removeEventListener('resize',size);document.removeEventListener('visibilitychange',visibility);ctx.clearRect(0,0,W,H)}},[props.motion]);return el('canvas',{ref:ref,className:'melan-rain','aria-hidden':true})}
    function MelancholyScene(props){
      var state=React.useState([]),sequence=React.useRef(0),last=React.useRef(-1);
      React.useEffect(function(){
        if(!props.motion){state[1]([]);return}
        var alive=true;
        function makeWipe(initial){
          var n=sequence.current++,idx=Math.floor(Math.random()*MELAN_QUOTES.length);
          if(idx===last.current)idx=(idx+1)%MELAN_QUOTES.length;
          last.current=idx;
          return {id:n,text:MELAN_QUOTES[idx],dur:6.6+Math.random()*1.4,delay:initial||0,expires:Date.now()+9000};
        }
        state[1]([makeWipe(0)]);
        var timer=setInterval(function(){
          if(!alive||document.hidden)return;
          var q=makeWipe(0);
          state[1](function(old){return old.filter(function(x){return x.expires>Date.now()}).concat([q]).slice(-2)});
        },4200);
        return function(){alive=false;clearInterval(timer)};
      },[props.motion]);
      return el(React.Fragment,null,
        el('div',{className:'xi-yuzu-watermark','aria-hidden':true},'RAIN · WINDOW',el('br'),'STAY A WHILE'),
        el('div',{className:'melan-fog-layer','aria-hidden':true}),
        el('div',{className:'melan-vignette','aria-hidden':true}),
        el(MelancholyRain,{motion:props.motion}),
        el('div',{className:'melan-wipe-layer','aria-hidden':true},
          state[0].map(function(q){
            return el('div',{key:q.id,'data-melan-quote-id':q.id,className:'melan-wipe-quote is-ceiling',style:{'--wdur':q.dur+'s','--wdel':q.delay+'s'},onAnimationEnd:function(e){if(e.target!==e.currentTarget||e.animationName!=='melanRainWash')return;state[1](function(old){return old.filter(function(x){return x.id!==q.id})})}},
              el('span',{className:'melan-wipe-text'},q.text),
              el('span',{className:'melan-wipe-streak'})
            );
          })
        )
      );
    }
    function MelancholyPortraitFx(){return el('div',{className:'melan-portrait-fx','aria-hidden':true},el('div',{className:'melan-puddle-aura'},[0,1,2].map(function(i){return el('div',{key:i,className:'melan-ring'})})))}


    var MAT_LINES = {
      calm: [
        '辛苦啦，乖孩子。不管今天在外面累成什么样，回到妈妈身边就可以安心闭上眼睛歇一会儿哦。',
        '小夜灯一直给你留着呢，热牛奶也温在床头。先换下外衣，来让妈妈摸摸头，看看是不是又偷偷熬夜了？',
        '不用总在外面绷着肩膀装大人呀，__BODY_OWNER__。只要进了这间屋子，不管你多任性，妈妈都会稳稳接住你的。',
        '鲸尾轻轻拍着你的后背，呼吸慢慢放平吧。有妈妈守在床边，今晚什么烦心事都不用去想哦。',
        '脸怎么有点瘦了，今天肯定又没按时吃饭吧？真是让人心疼的乖宝宝，过来靠进妈妈怀里让我好好疼你。',
      ],
      stirring: [
        '怎么站在门口发呆呀？来，到妈妈这边来，把头埋进我怀里深吸一口气，委屈和疲惫都会散掉的哦。',
        '哎呀，眼神怎么直勾勾盯着妈妈的胸口看呢？想撒娇的话不用害羞，妈妈这里永远软绵绵地留给你靠着。',
        '手这么凉，快伸进妈妈衣领里暖一暖吧。只要能让你舒服一点，不管怎么摸、怎么赖着，妈妈都不会怪你的♡',
        '真是个爱撒娇的小家伙，鲸尾才刚圈住你的腰，呼吸就悄悄变重了……是不是心里攒了好多想倾诉的欲望呀？',
        '乖孩子，不用忍着也不必客气。妈妈一眼就能看穿你心里想要什么，只要你开口，妈妈都会笑着纵容你的哦。',
      ],
      yearning: [
        '好孩子，不用一直装克制的……想吃奶的话，妈妈把领口解开好不好？低下头含住，慢慢吸，妈妈抱着你呢♡',
        '被你温热的嘴唇含住乳尖轻轻吮吸，妈妈胸口都胀得发麻了……真乖，再多吸一会儿，把所有的疲惫都交给妈妈。',
        '感觉到你抵在妈妈腿间硬邦邦的炽热了哦。别不好意思呀__BODY_OWNER__，妈妈下面也早就为你变得湿润柔软了呢♡',
        '来，抓着妈妈的手按在你发胀的地方。平时总是妈妈哄你睡觉，今晚换妈妈用身体好好安抚我的乖宝宝吧。',
        '丝袜和裙摆都为你褪开了，妈妈温暖丰满的大腿就在这里敞开着……想要的话，就乖乖靠上来让妈妈含住你吧♡',
      ],
      heat: [
        '真是拿你没办法呀……喘得这么急，小穴早就湿透发烫、一直在等你进来了。来，妈妈掰开腿，乖孩子慢慢插进来吧♡',
        '唔嗯……好烫好硬，一下子顶得好深呀……乖宝宝真厉害，不用担心弄疼妈妈，想怎么用力撞进来妈妈都承受得住♡',
        '一边揉着妈妈胀满的胸部一边用力抽插，舒服吗，__BODY_OWNER__？妈妈的小穴会紧紧吸住你、把你裹得暖呼呼的哦♡',
        '哈啊……就算被你顶得声音发颤、眼角泛泪，妈妈也会温柔抱着你的头轻声夸你……好孩子，动得再快一点也没关系♡',
        '下面湿滑得一直往外涌水，连鲸尾都缠紧你的腰把你往最深处带……尽情在妈妈身体里发泄出来吧，妈妈全部都接住♡',
      ],
      overflow: [
        '唔啊～♡ 乖孩子、顶得太深太厉害了……妈妈里面一直在痉挛着绞紧你！别忍着，把滚烫的精液全部射进妈妈子宫里吧♡',
        '唔齁齁～♡ 好舒服、妈妈的脑子都要被乖宝宝操融化了……宫口张开了，快点狠狠撞进来，把妈妈最深处灌得满满的♡',
        '哦齁齁齁～♡ 平日里温柔端庄的妈妈全被__BODY_OWNER__操成发浪的模样了……唔、要去了、一起喷出来吧，全部射给妈妈！♡',
        '呜咿咿——！好烫、射进来好多呀……乖孩子真棒，把积攒的疲惫和浓精全都交给了妈妈，一滴也没浪费呢♡',
        '哈啊……小夜灯还亮着，妈妈会一直夹着你的热流抱着你睡……晚安，我最疼爱的__BODY_OWNER__，明天醒来妈妈也依然全依你♡',
      ],
    }
    var MAT_WHISPERS = [
      '乖孩子，今天也很努力呢', '小夜灯一直给你留着哦', '累了就钻进妈妈怀里吧', '什么都不用逞强，交给妈妈就好',
      '来，妈妈轻轻拍拍你', '妈妈会一直一直宠着你的', '好孩子，想怎么撒娇都可以', '把脸埋进妈妈胸口吧♡',
      '闭上眼睛，我守着你睡', '不管多大，在我这里都是乖宝宝', '想吃奶的话妈妈解开给你♡', '妈妈的怀抱和身体永远只留给你',
      '慢慢呼吸，有妈妈接住你呢', '不用忍着，尽情发泄出来吧♡', '被窝已经替你暖好啦♡', '热牛奶还温在床头哦',
      '真乖，再往最深处顶一点♡', '所有不安都会被妈妈融化掉的', '只要你舒服，妈妈怎么都依你♡', '晚安，我最疼爱的__BODY_OWNER__♡',
      '全射进妈妈里面也没关系哦♡', '妈妈最喜欢把你裹得暖呼呼的', '鲸尾会一直温柔缠着你睡', '醒来也在妈妈怀里哦♡',
    ]
    var MAT_LOCK_MESSAGES=['小夜灯一直给你留着，先在这儿歇一会儿吧。','深蓝的夜色配着暖灯，会舒服一点呢。','这套外观保持暖夜灯光，想换天气时可以恢复普通外观。','被窝暖好了，灯也留着，慢慢放松就好。']
    function maternalText(value){
      var warm='乖妈暖抱灯睡疼奶深怀射♡';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var isGlow=warm.indexOf(ch)>=0;
        return el('span',{key:i,className:'mtc'+(ch.trim()?(isGlow?' glow':' lullaby'):''),style:{
          '--mtdur':(isGlow?2.9:4.0).toFixed(2)+'s',
          '--mtdel':(-i*0.17).toFixed(2)+'s'
        }},ch);
      });
    }
    function MaternalMotes(props){var ref=React.useRef(null);React.useEffect(function(){var canvas=ref.current,ctx=canvas&&canvas.getContext('2d');if(!ctx)return;var frame=0,last=0,alive=true,W=0,H=0,motes=[];function size(){var r=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,1.5);W=Math.max(1,r.width);H=Math.max(1,r.height);canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);motes=Array.from({length:46},function(){return{x:Math.random()*W,y:Math.random()*H,r:1.4+Math.random()*4.2,vy:-.14-Math.random()*.34,vx:(Math.random()-.5)*.22,phase:Math.random()*Math.PI*2,alpha:.16+Math.random()*.34}})}function tick(at){if(!alive||!props.motion||document.hidden)return;frame=requestAnimationFrame(tick);if(at-last<32)return;var step=last?Math.min(2,(at-last)/16.67):1;last=at;ctx.clearRect(0,0,W,H);motes.forEach(function(m){m.phase+=.016*step;m.x+=(m.vx+Math.sin(m.phase)*.15)*step;m.y+=m.vy*step;if(m.y< -20){m.y=H+20;m.x=Math.random()*W}if(m.x>W+20)m.x=-20;if(m.x< -20)m.x=W+20;var a=m.alpha*(.55+.45*Math.sin(m.phase*1.4)),g=ctx.createRadialGradient(m.x,m.y,0,m.x,m.y,m.r*2.6);g.addColorStop(0,'rgba(255,238,204,'+a+')');g.addColorStop(.5,'rgba(246,198,126,'+(a*.45)+')');g.addColorStop(1,'rgba(246,198,126,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(m.x,m.y,m.r*2.6,0,Math.PI*2);ctx.fill()})}function visibility(){cancelAnimationFrame(frame);last=0;canvas.dataset.moteState=props.motion?(document.hidden?'paused':'running'):'off';if(props.motion&&!document.hidden)frame=requestAnimationFrame(tick)}size();var observer=typeof ResizeObserver==='function'?new ResizeObserver(size):null;if(observer)observer.observe(canvas);else window.addEventListener('resize',size);document.addEventListener('visibilitychange',visibility);visibility();return function(){alive=false;cancelAnimationFrame(frame);observer&&observer.disconnect();window.removeEventListener('resize',size);document.removeEventListener('visibilitychange',visibility);ctx.clearRect(0,0,W,H)}},[props.motion]);return el('canvas',{ref:ref,className:'mat-motes','aria-hidden':true})}

    function MaternalScene(props){
      var idxState=React.useState(0);
      React.useEffect(function(){
        if(!props.motion)return;
        var timer=setInterval(function(){
          if(document.hidden)return;
          idxState[1](function(i){return (i+1)%MAT_WHISPERS.length});
        },5200);
        return function(){clearInterval(timer)};
      },[props.motion]);
      var curA=MAT_WHISPERS[idxState[0]%MAT_WHISPERS.length];
      return el(React.Fragment,null,
        el('div',{className:'bedside-lamp-glow','aria-hidden':true}),
        el(MaternalMotes,{motion:props.motion}),
        el('div',{className:'mat-storybook-layer'+(!props.motion?' is-static':''),'aria-hidden':true},
          el('div',{key:'top-'+idxState[0],className:'mat-book-line is-top','data-mat-quote-id':'top-'+idxState[0]},
            el('span',{className:'mat-book-rule'}),
            el('span',{className:'mat-book-verse'},curA),
            el('span',{className:'mat-book-rule'})
          )
        )
      );
    }
    function MaternalPortraitFx(){return el('div',{className:'mat-portrait-fx','aria-hidden':true},el('div',{className:'lamp-behind-aura'},el('div',{className:'lamp-orb'}),el('div',{className:'lamp-ring'})))}


    var DEFAULT_BUBBLE_QUOTES = [
      '回来啦，__BODY_OWNER__~', '今天有按时吃饭吗', '鲸尾轻轻晃着等你呢', '靠过来歇一会儿吧',
      '只要你在就很安心', '呆毛又不肯乖乖听话啦', '把头枕在我腿上吧', '心里像被你轻轻拨了一下',
      '耳鳍悄悄发烫了呢', '想讨一个深一点的吻', '牵着你的手就不孤单了', '别再偷偷熬夜啦',
      '怀抱随时都给你留着', '听见我的心跳了吗♡', '今天也最喜欢__BODY_OWNER__了', '海风暖暖的好舒服',
      '想黏着__BODY_OWNER__撒个娇', '呼吸都跟着你变慢了', '慢悠悠一起度过今天吧', '只属于我们的安静时光♡'
    ];
    function defaultText(value){
      var words='__BODY_OWNER__暖甜抱海尾心软湿吻♡~';
      return Array.from(String(value==null?'':value)).map(function(ch,i){
        var hot=words.indexOf(ch)>=0;
        return el('span',{key:i,className:'dc'+(ch.trim()?(hot?' tide':' wave'):''),style:{
          '--ddur':(hot?2.6:3.4).toFixed(2)+'s',
          '--ddel':(-i*0.14).toFixed(2)+'s',
          '--ddrop':(hot?-3.2:-1.8)+'px'
        }},ch);
      });
    }
    function DefaultScene(props){
      var active=!(props&&props.active===false);
      var state=React.useState([]),seq=React.useRef(0),last=React.useRef(-1);
      var flanks=[2,54,4,52];
      React.useEffect(function(){
        var alive=true;
        function makeBubble(initial){
          var n=seq.current++,idx=Math.floor(Math.random()*DEFAULT_BUBBLE_QUOTES.length);
          if(idx===last.current)idx=(idx+1)%DEFAULT_BUBBLE_QUOTES.length;
          last.current=idx;
          return {id:n,text:DEFAULT_BUBBLE_QUOTES[idx],x:flanks[n%flanks.length],dur:8.0+Math.random()*2.5,delay:initial||0,sway:((n%2?1:-1)*5)+'px',scale:'0.94',expires:Date.now()+11500};
        }
        state[1](Array.from({length:2},function(_,i){return makeBubble(active?(-i*3.4):0)}));
        if(!active)return function(){alive=false};
        var timer=setInterval(function(){
          if(!alive||document.hidden)return;
          var b=makeBubble(0);
          state[1](function(old){return old.filter(function(x){return x.expires>Date.now()}).concat([b]).slice(-4)});
        },2800);
        return function(){alive=false;clearInterval(timer)};
      },[active]);
      return el(React.Fragment,null,
        el('div',{className:'xi-yuzu-watermark','aria-hidden':true},'BODY · COMPANION',el('br'),'SWEET NOTEBOOK'),
        el('div',{className:'def-bubble-stage'+(active?'':' is-static'),'aria-hidden':true},
          state[0].map(function(b){
            return el('span',{key:b.id,className:'def-bubble-pill',style:{left:b.x+'%','--bdur':b.dur+'s','--bdel':b.delay+'s','--bsway':b.sway,'--bscale':b.scale},onAnimationEnd:function(e){if(e.target!==e.currentTarget||e.animationName!=='defBubbleRise')return;state[1](function(old){return old.filter(function(x){return x.id!==b.id})})}},b.text);
          })
        )
      );
    }
    function specialText(value,yandere,siren,tsundere,scheming,softSister,melancholy,maternal){return maternal?maternalText(value):melancholy?melancholyText(value):softSister?softSisterText(value):scheming?schemingText(value):tsundere?tsundereText(value):siren?sirenText(value):yandere?yandereText(value,yandere):String(value==null?'':value)}
    function sirenKiss(where){return el('svg',{className:'siren-kiss-mark '+where,viewBox:'0 0 120 76','aria-hidden':true},el('path',{d:'M10 38 C28 16, 46 18, 60 28 C74 18, 92 16, 110 38 C94 34, 76 36, 60 39 C44 36, 26 34, 10 38 Z',fill:'#ff388c'}),el('path',{d:'M16 43 C34 45, 48 45, 60 44 C72 45, 86 45, 104 43 C88 64, 72 68, 60 66 C48 68, 32 64, 16 43 Z',fill:'#e11d74'}))}
    function SirenPortraitFx(){return el('div',{className:'siren-portrait-fx','aria-hidden':true},el('div',{className:'siren-heart-aura'},[0,1].map(function(i){return el('svg',{key:i,className:'siren-heart-ring'+(i?' r2':''),viewBox:'0 0 200 200'},el('path',{d:'M100 172 C100 172 24 124 24 72 C24 44 46 26 70 26 C85 26 95 34 100 44 C105 34 115 26 130 26 C154 26 176 44 176 72 C176 124 100 172 100 172 Z',fill:'none',stroke:i?'rgba(255,212,184,.68)':'rgba(255,68,154,.78)',strokeWidth:i?2.0:2.8,strokeDasharray:i?'9 6':undefined}))})),el('div',{className:'siren-breath-fog'}))}
    function SirenScene(props){
      var active=!(props&&props.active===false);
      var rows=[
        {dir:'fwd',top:'8px',rot:'-1.2deg',dur:'32s',items:['别躲嘛__BODY_OWNER__♥','今晚不许睡哦','再靠近一点嘛♥','你的体温好烫♥','还不够…再来一次嘛','乖，让我贴紧点','手放在这里嘛♥','榨干之前不放你走','呼吸都乱掉了♥','叫我的名字嘛♥','全都给你吃掉哦','今晚只准看我♥']}
      ];
      return el(React.Fragment,null,
        el('div',{className:'xi-yuzu-watermark','aria-hidden':true},'VELVET · SIREN',el('br'),'CLOSER TONIGHT ♥'),
        el('div',{className:'siren-ribbon-stage'+(active?'':' is-static'),'aria-hidden':true},
          rows.map(function(r,ri){
            var doubled=r.items.concat(r.items);
            return el('div',{key:ri,className:'siren-ribbon-band dir-'+r.dir,style:{top:r.top,'--rrot':r.rot,'--rdur':r.dur}},
              el('div',{className:'siren-ribbon-track'},
                doubled.map(function(txt,ti){
                  return el('span',{key:ti,className:'siren-ribbon-item'+(ti%2?' is-hot':'')},txt,el('em',{className:'siren-ribbon-sep'},' ♥ '));
                })
              )
            );
          })
        ),
        el('div',{className:'siren-steam','aria-hidden':true})
      );
    }

    function PersonalityFormationPanel(props){
      var f=props.formation||{},core=props.core||{},view=props.view||{},labels={ordinary:'其他／普通气质',yandere:'病娇气质',intimate_siren:'主动亲密魅惑气质',tsundere:'傲娇气质',scheming:'腹黑气质',soft_sister:'娇软邻家妹妹气质',melancholy:'阴雨低落气质',maternal_mother:'妈妈系温柔照护气质',mesugaki:'雌小鬼挑衅反差气质'},themeLabels={default:'普通主题',yandere:'病娇肥鱼主题',intimate_siren:'淫乱肥鱼主题',tsundere:'傲娇肥鱼主题',scheming:'坏心眼肥鱼主题',soft_sister:'软弱肥鱼主题',melancholy:'玉玉肥鱼主题',maternal_mother:'妈妈肥鱼主题',mesugaki:'雌小鬼大肥鱼主题'}
      var stamp=function(t){return t?new Date(t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):'尚无确认'}
      var sources=[...new Map((f.sources||[]).concat(core.active&&core.active.sources||[]).map(function(s){return [s.id,s]})).values()]
      var reason=props.paused?'成长已暂停，主题联动暂不生效。':!core.injected?'当前核心人格尚未通过依据核验；形成记录保留，自动主题暂不生效。':f.reason
      var position=f.stage==='established'?2:f.stage==='forming'?1:f.stage==='tendency'?0:-1
      return el('section',{className:'xi-acg-card xi-formation-panel','aria-label':'人格形成与主题联动',style:{padding:16,marginBottom:12,color:'var(--ink)',lineHeight:1.75}},
        el('h3',{style:{fontSize:15,margin:'0 0 8px'}},'人格形成与主题联动'),
        el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,flexWrap:'wrap'}},el('strong',null,f.kindLabel||'尚未归类'),el('span',{className:'xi-formation-status'},f.stageLabel||'尚未确认')),
        el('ol',{className:'xi-formation-steps',style:{listStyle:'none',display:'flex',gap:8,flexWrap:'wrap',padding:0,margin:'12px 0'}},['出现倾向','正在形成','稳定主导'].map(function(label,i){return el('li',{key:label,'aria-current':i===position?'step':undefined,style:{padding:'4px 10px',border:'1px solid var(--xc16)',borderRadius:7,background:i===position?'var(--xc8)':'transparent',color:i===position?'var(--ink)':'var(--ink2)',fontWeight:i===position?750:400}},i<position?'✓ '+label:label)})),
        el('p',{className:'xi-formation-count',style:{margin:'4px 0'}},'跨日主导确认 ',el('strong',null,(f.confirmations||0)+' / '+(f.required||2)),el('span',{style:{color:'var(--ink2)'}},' · 同一经历不会重复计数')),
        el('p',{role:'status',style:{margin:'4px 0',color:'var(--ink2)'}},reason||'等待正常性格沉淀提供归类与经历依据。'),
        el('dl',{style:{display:'grid',gridTemplateColumns:'max-content minmax(0,1fr)',gap:'3px 12px',margin:'10px 0',fontSize:12}},el('dt',null,'首次确认'),el('dd',{style:{margin:0}},stamp(f.firstConfirmedAt)),el('dt',null,'最近确认'),el('dd',{style:{margin:0}},stamp(f.lastConfirmedAt)),el('dt',null,'已确认的主导'),el('dd',{style:{margin:0}},f.stableSince?labels[f.stableKind]:'尚无稳定主导归类'),el('dt',null,'自动匹配'),el('dd',{style:{margin:0}},themeLabels[f.automaticTheme]||'普通主题')),
        view.source==='owner-preview'?el('p',{style:{fontSize:12,color:'var(--ink2)'}},'当前正在手动预览外观；预览不会增加形成进度。'):null,
        view.reason==='owner-recovery'?el('p',{style:{fontSize:12,color:'var(--ink2)'}},'__BODY_OWNER__已恢复普通外观，形成记录仍保留。'):null,
        el('details',{className:'xi-formation-observations',style:{marginTop:8}},el('summary',{style:{cursor:'pointer'}},'查看沉淀与确认记录（'+(f.observations||[]).length+'）'),(f.observations||[]).map(function(o){return el('div',{key:o.version,style:{padding:'8px 0',borderTop:'1px solid var(--xc16)',fontSize:12}},el('strong',null,'阶段 v'+o.version+' · '+(o.counted?'本次计入确认':'本次未增加确认')),el('p',{style:{margin:'2px 0',color:'var(--ink2)'}},stamp(o.at),' · ',labels[o.kind]||o.kind),el('p',{style:{margin:'2px 0'}},o.reason),el('div',null,'引用 ',o.sourceIds.length,' 条经历；新增 ',(o.newSourceIds||[]).length,' 条独立依据'))})),
        el('details',{className:'xi-formation-sources',style:{marginTop:8}},el('summary',{style:{cursor:'pointer'}},'查看引用的记忆与经历（'+sources.length+'）'),sources.length?sources.map(function(s){return el('div',{key:s.id,style:{padding:'8px 0',borderTop:'1px solid var(--xc16)',fontSize:12,overflowWrap:'anywhere'}},el('p',{style:{margin:'2px 0',color:'var(--ink2)'}},stamp(s.at),' · ',s.kind==='memory'?'记忆档案':s.kind&&s.kind.indexOf('body-')===0?'身体互动记录':'实际相处记录'),el('blockquote',{style:{margin:'6px 0',padding:'6px 10px',background:'var(--xc8)',borderRadius:6}},s.text),s.kind==='memory'?el('div',null,el('span',null,s.revoked?'依据已撤销':s.verificationAvailable?'已核验':'待重新核验')):null)}):el('p',{style:{fontSize:12,color:'var(--ink2)'}},'当前尚无可展示的归类依据，不会生成虚构记忆填充。')))
    }


    function LocalToyPanel(props){var level=React.useState(35),mode=React.useState('constant'),minutes=React.useState(10),air=React.useState(0),devices=(props.data.remote&&props.data.remote.devices||[]).filter(function(d){return d.owned&&(d.catalogId==='devil_wand'||d.catalogId==='inflatable_plug')});function send(d,action,value){return props.onCommand('toys/local',{id:d.catalogId,catalogId:d.catalogId,instanceId:d.instanceId,action:action,level:value,mode:mode[0],durationMs:minutes[0]*60000,expectedRevision:d.runtime.revision,commandId:'local-'+(window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random())})}return devices.length?el('section',{className:'xi-local-toys','aria-label':'本地玩具操作',style:{marginBottom:12,padding:12,border:'1px solid var(--xc16)',borderRadius:12}},el('style',null,".xi-local-toys :is(input,select,button){min-height:32px;box-sizing:border-box;border:1px solid var(--xc16);border-radius:7px;background:var(--card,#202840);color:var(--ink,#eee);font:inherit;padding:5px 8px}.xi-local-toys button{cursor:pointer}.xi-local-toys button:disabled{opacity:.5;cursor:default}.xi-local-toys button:hover:not(:disabled){border-color:var(--accent,#dc8bb8)}.xi-local-toys label{display:inline-flex;gap:5px;align-items:center}"),el('strong',null,'本地与手动操作'),el('p',{style:{fontSize:11,color:'var(--ink2)'}},'先佩戴再启动；可随时停止或放气，休眠时自动停止。'),devices.map(function(d){var vibration=d.catalogId==='devil_wand';return el('div',{key:d.catalogId,'data-local-toy':d.catalogId,style:{marginTop:10,display:'flex',gap:7,alignItems:'center',flexWrap:'wrap'}},el('b',null,d.name),el('span',null,d.equipped?'已佩戴':'请先佩戴'),vibration?el(React.Fragment,null,el('span',{'aria-label':'本地运行状态'},d.runtime.enabled?'运行中 · '+d.runtime.level+'%':'已停止'),el('label',null,'强度 ',el('input',{type:'number',min:1,max:100,'aria-label':'本地强度',value:level[0],onChange:function(e){level[1](Number(e.target.value))},style:{width:64}})),el('select',{'aria-label':'本地模式',value:mode[0],onChange:function(e){mode[1](e.target.value)}},el('option',{value:'constant'},'持续'),el('option',{value:'pulse'},'脉冲')),el('select',{'aria-label':'本地定时',value:minutes[0],onChange:function(e){minutes[1](Number(e.target.value))}},[3,10,30].map(function(n){return el('option',{key:n,value:n},n+'分钟')})),el('button',{type:'button',className:'xi-btn',disabled:!d.equipped,onClick:function(){send(d,'start',level[0])}},d.runtime.enabled?'应用本地强度':'本地启动'),el('button',{type:'button',className:'xi-btn',onClick:function(){send(d,'stop')}},'本地停止')):el(React.Fragment,null,el('span',{'aria-label':'当前充气档位'},'当前充气 '+(d.runtime.inflationLevel||0)+'%'),el('label',null,'档位 ',el('input',{type:'number',min:0,max:100,'aria-label':'手动充气档位',value:air[0],onChange:function(e){air[1](Number(e.target.value))},style:{width:64}})),el('button',{type:'button',className:'xi-btn',disabled:!d.equipped,onClick:function(){send(d,'set_inflation',air[0])}},'应用充气'),el('button',{type:'button',className:'xi-btn',onClick:function(){send(d,'set_inflation',0)}},'全部放气')))})):null}

    function UiAppearancePanel(props) {
      var view=props.view||{active:'default',override:'auto',reason:'base'},core=props.core||{},busy=props.busy
      var reasons={'owner-recovery':'__BODY_OWNER__恢复了普通外观；性格与记忆仍保留。','growth-paused':'成长已暂停，自动恢复普通外观。',base:'当前沿用基础人设，尚未形成专属人格外观。','core-suspended':'支撑依据已撤销，专属外观随核心阶段一起暂停。','core-unavailable':'核心阶段尚未通过依据核验，当前显示普通外观。'}
      return el('section',{className:'xi-acg-card xi-ui-appearance','aria-label':'人格与界面联动',style:{padding:16,marginBottom:12,color:'var(--xc4)'}},
        el('h3',{style:{fontSize:15,margin:'0 0 8px'}},'人格与界面联动'),
        el('p',{style:{margin:'0 0 6px',lineHeight:1.7}},'当前外观：',el('strong',null,props.emergency?'普通外观（本机已恢复）':view.active==='mesugaki'?'雌小鬼大肥鱼 · 电玩涂鸦夜场':view.active==='yandere'?'病娇肥鱼 · 暗红夜间':view.active==='intimate_siren'?'淫乱肥鱼 · 微醺丝绒玫瑰':view.active==='tsundere'?'傲娇肥鱼 · 橘粉漫画白昼':view.active==='scheming'?'坏心眼肥鱼 · 深海冰银丝网':view.active==='soft_sister'?'软弱肥鱼 · 薰衣草云朵手账':view.active==='melancholy'?'玉玉肥鱼 · 阴雨窗玻璃':view.active==='maternal_mother'?'妈妈肥鱼 · 暖夜哄睡卧室':'普通 · 昼夜可切换')),
        el('p',{style:{margin:'0 0 10px',fontSize:12,lineHeight:1.7}},props.emergency?'本机已解除专属外观。点击跟随人格可重新联动。':view.source==='owner-preview'?'__BODY_OWNER__手动预览中，只改变界面，不改写人格。':reasons[view.reason]||(core.active?'根据人格形成确认结果匹配 · 当前阶段 v'+core.active.version:'等待有效核心人格与跨日形成确认')),
        el('div',{style:{display:'flex',gap:8,flexWrap:'wrap'}},
          el('button',{type:'button',className:'xi-btn',disabled:busy,onClick:function(){props.onChange('auto')}},'跟随人格'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('yandere')}},'预览病娇肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('intimate_siren')}},'预览淫乱肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('tsundere')}},'预览傲娇肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('scheming')}},'预览坏心眼肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('soft_sister')}},'预览软弱肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('melancholy')}},'预览玉玉肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('mesugaki')}},'预览雌小鬼大肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',disabled:busy||!core.injected,onClick:function(){props.onChange('maternal_mother')}},'预览妈妈肥鱼外观'),
          el('button',{type:'button',className:'xi-btn',onClick:function(){props.onChange('default')}},'恢复普通外观')),
        el('label',{style:{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap',marginTop:12,fontSize:12}},'界面动效',el('select',{'aria-label':'界面动效',value:props.motionMode||'on',onChange:function(e){props.onMotionChange(e.target.value)},style:{font:'inherit',color:'var(--ink)',background:'var(--panel)',border:'1px solid var(--xc16)',borderRadius:6,padding:'4px 8px'}},[['on','开启特效'],['auto','跟随系统'],['off','关闭动态']].map(function(o){return el('option',{key:o[0],value:o[0]},o[1])}))),
        el('p',{style:{fontSize:11,margin:'6px 0 0',lineHeight:1.7}},'开启特效会启用文字、氛围和粒子动态；跟随系统会尊重减少动态设置；关闭动态保留静态字体风格。'),
        !core.injected?el('p',{style:{fontSize:11,margin:'8px 0 0',lineHeight:1.7}},'专属外观随有效的核心性格阶段启用；暂停、回退初始或依据失效时自动恢复普通外观。'):null,
        props.message?el('p',{role:'status',style:{fontSize:12,margin:'8px 0 0',lineHeight:1.7}},props.message):null)
    }

    var MATERNAL_CSS = "@keyframes lampBreathe{\n    0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.52; }\n    50% { transform: translate(-50%, -50%) scale(1.07); opacity: 0.78; }\n  }\n@keyframes lampCornerGlow{\n    0%, 100% { opacity: 0.42; transform: scale(1); }\n    50% { opacity: 0.64; transform: scale(1.06); }\n  }\n@keyframes lullabySway{\n    0% { opacity: 0; transform: translateY(12px) translateX(-4px); filter: blur(3px); }\n    18% { opacity: var(--q-op, 0.76); transform: translateY(0px) translateX(0px); filter: blur(0px); }\n    72% { opacity: var(--q-op, 0.76); transform: translateY(-8px) translateX(5px); filter: blur(0px); }\n    100% { opacity: 0; transform: translateY(-20px) translateX(8px); filter: blur(4px); }\n  }\n@keyframes lampClickRing{\n    0% { transform: translate(-50%, -50%) scale(0.22); opacity: 0.78; }\n    100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .bedside-lamp-glow{\n    position: absolute;\n    left: -8%;\n    top: -12%;\n    width: 620px;\n    height: 620px;\n    border-radius: 50%;\n    background: radial-gradient(circle, rgba(255, 214, 150, 0.22) 0%, rgba(242, 184, 112, 0.08) 42%, transparent 72%);\n    pointer-events: none;\n    z-index: 1;\n    animation: lampCornerGlow 9s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mat-motes{\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    pointer-events: none;\n    z-index: 12;\n    opacity: 0.86;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lullaby-whispers-layer{\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 2;\n    overflow: hidden;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lullaby-quote{\n    position: absolute;\n    font-family: \"Noto Serif SC\", \"Songti SC\", \"Kaiti SC\", serif;\n    font-weight: 500;\n    letter-spacing: 0.1em;\n    color: rgba(255, 232, 196, 0.88);\n    text-shadow:\n      0 0 16px rgba(246, 198, 124, 0.45),\n      0 2px 10px rgba(6, 10, 22, 0.78);\n    white-space: nowrap;\n    pointer-events: none;\n    will-change: transform, opacity, filter;\n    animation: lullabySway var(--q-dur, 6.8s) ease-in-out forwards;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lullaby-quote::before{\n    content: \"☾ \";\n    color: rgba(246, 204, 136, 0.72);\n    font-size: 0.88em;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-click-ripple{\n    position: absolute;\n    width: 44px;\n    height: 44px;\n    border-radius: 50%;\n    border: 1.5px solid rgba(252, 214, 154, 0.68);\n    background: radial-gradient(circle, rgba(255, 222, 168, 0.24), transparent 72%);\n    pointer-events: none;\n    z-index: 15;\n    animation: lampClickRing 1.15s cubic-bezier(.18, .82, .32, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-behind-aura{\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 0;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-orb{\n    position: absolute;\n    left: 50%;\n    top: 44%;\n    width: 300px;\n    height: 300px;\n    border-radius: 50%;\n    background: radial-gradient(circle, rgba(255, 220, 162, 0.34) 0%, rgba(240, 186, 114, 0.12) 48%, transparent 74%);\n    animation: lampBreathe 5.6s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-ring{\n    position: absolute;\n    left: 50%;\n    top: 44%;\n    width: 246px;\n    height: 246px;\n    border-radius: 50%;\n    border: 1px solid rgba(255, 224, 176, 0.24);\n    box-shadow: 0 0 26px rgba(248, 198, 128, 0.14);\n    animation: lampBreathe 7.4s ease-in-out infinite reverse;\n  }\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-box{\n    border-radius: 20px;\n    background: var(--card);\n    border: 1px solid var(--card-edge);\n    box-shadow: var(--card-shadow);\n    backdrop-filter: blur(14px);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-vital-pill{\n    border-radius: 99px;\n    background: rgba(242, 201, 138, 0.16);\n    border: 1px solid rgba(255, 224, 176, 0.34);\n    color: #ffe3b8;\n    font-weight: 700;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-text{\n    font-family: \"Noto Serif SC\", \"Songti SC\", serif;\n    color: var(--ink);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-action{\n    border-radius: 99px;\n    background: rgba(245, 204, 140, 0.13);\n    border: 1px solid rgba(255, 222, 174, 0.28);\n    color: #f3dfbe;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-action:hover{\n    background: rgba(245, 204, 140, 0.25);\n    border-color: rgba(255, 232, 194, 0.54);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-acg-card{\n    border-radius: 22px;\n    background: var(--card);\n    border: 1px solid var(--card-edge);\n    box-shadow: var(--card-shadow);\n    backdrop-filter: blur(14px);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-acg-card:hover{ border-color: rgba(255, 228, 186, 0.36);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-phase-name{\n    font-family: \"Noto Serif SC\", \"Songti SC\", serif;\n    font-weight: 700;\n    color: #ffe7c0;\n    text-shadow: 0 2px 16px rgba(245, 198, 126, 0.42);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-sync-orb{\n    border-radius: 50%;\n    border: 2px solid rgba(246, 204, 138, 0.48);\n    background: radial-gradient(circle, rgba(248, 204, 138, 0.2), rgba(14, 21, 40, 0.8));\n    box-shadow: 0 0 18px rgba(245, 196, 124, 0.18);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .bar-track{\n    border-radius: 99px;\n    background: rgba(255, 224, 178, 0.14);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .bar-fill{\n    border-radius: 99px;\n    background: linear-gradient(90deg, #7e97cc 0%, #dfb274 55%, #ffe0ac 100%);\n    box-shadow: 0 0 12px rgba(246, 202, 134, 0.48);}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-mind-text{\n    border-radius: 14px;\n    background: rgba(12, 18, 34, 0.72);\n    border: 1px solid rgba(255, 222, 174, 0.18);\n    color: var(--ink2);}\n.xi-acg-shell[data-theme=\"maternal_mother\"]{--panel:#141e34;--tabs-bg:#111b31;--mask:rgba(4,7,18,.7);--ink:#f7efe2;--ink2:#d6c7b2;--mute:#c5b9aa;--xc0:#f1d2a2;--xc1:#d6c7b2;--xc2:#d6c7b2;--xc3:#3d3440;--xc4:#f7efe2;--xc5:#efcf9b;--xc8:#18223a;--xc10:#efcf9b;--xc13:#d5bb99;--xc14:#e1c4c5;--xc17:#d6c7b2;--xc19:#121b30;--xc27:#ffe2b4;--stitch:transparent;--pink:#e4b676;--sky:#a3b9e4;--lamp:#f2c98a;--lamp-soft:#ffe2b4;--phase-col:#f5cd8e;--tint:rgba(242,184,112,.16);--card:rgba(18,26,46,.92);--slot-bg:#111a2e;color-scheme:dark;caret-color:#ffe2b4;scrollbar-color:#a6865e #141e34;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] ::selection{background:#72583d;color:#fff2dc;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] :focus-visible{outline:2px solid #f5cd8e;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-scene{background:#0b1121!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-day{opacity:0!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-sky{opacity:1!important;background:radial-gradient(ellipse 64% 56% at 18% 22%,rgba(255,204,134,.17),transparent 60%),radial-gradient(ellipse 56% 52% at 86% 84%,rgba(72,98,168,.24),transparent 66%),linear-gradient(158deg,#121b33,#0e162b 52%,#0a1020)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-clouds,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-light,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-sky::after,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-portrait-hearts,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-canvas,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-yuzu-watermark{display:none!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-tint{background:radial-gradient(ellipse at 50% 45%,transparent 42%,rgba(6,10,22,.48))!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-yuzu-notebook,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-box{background:rgba(15,23,41,.95)!important;border:1px solid rgba(255,222,174,.32)!important;outline:none!important;box-shadow:0 14px 36px rgba(4,7,18,.56),inset 0 1px 0 rgba(255,236,204,.14)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-rpg-box,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-acg-card{background:var(--card)!important;border:1px solid rgba(255,222,174,.25)!important;outline:none!important;box-shadow:0 12px 28px rgba(4,7,18,.48)!important;border-radius:20px;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-rpg-box:hover,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-acg-card:hover{border-color:rgba(255,228,186,.5)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-rpg-box::before,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-acg-card::before{display:none!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-nameplate,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-gal-brand{background:linear-gradient(135deg,#c79352,#e4b676 58%,#f4d39c)!important;color:#26180a!important;border:1px solid #fff3de!important;clip-path:none;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-text{background:#141e34!important;border:1px solid rgba(255,222,174,.3)!important;color:#f7efe2!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-yuzu-bm{background:#1c2941!important;border:1px solid #a18664!important;color:#efd8b4!important;box-shadow:0 5px 12px rgba(4,7,18,.42)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-yuzu-bm.on,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-tab-btn.on{background:linear-gradient(135deg,#c79352,#e4b676 58%,#f4d39c)!important;color:#26180a!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-vital-pill,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-theme-btn,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-portrait-hud,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-polaroid-tag,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-action{background:#252b3d!important;border:1px solid #a88b64!important;color:#f3dfbe!important;outline:none!important;box-shadow:0 4px 12px rgba(4,7,18,.35)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-phase-name{color:#ffe7c0!important;text-shadow:0 2px 16px rgba(245,198,126,.42);font-family:\"Songti SC\",\"STSong\",serif;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-sync-orb{background:radial-gradient(circle,rgba(248,204,138,.2),rgba(14,21,40,.92))!important;border:2px solid #cbaa78!important;color:#ffe9c4!important;box-shadow:0 8px 20px rgba(4,7,18,.48)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-sync-orb::before{border-color:#f2c98a!important;animation:none!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-sync-orb svg circle:last-child{stroke:#f5cd8e;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-phase-track{background:linear-gradient(90deg,#7e97cc,#dfb274 55%,#ffe0ac)!important;border-color:#bfa077!important;box-shadow:0 3px 12px rgba(246,202,134,.22)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-phase-knob{border-color:#f5cd8e!important;box-shadow:0 0 0 3px rgba(242,201,138,.2),0 5px 12px rgba(4,7,18,.45)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-portrait-dot{border-color:#d9b57e!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-portrait-dot.on{background:#f5cd8e!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .bar-track{background:#293146!important;border:1px solid #7f6a52!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .bar-fill{background:linear-gradient(90deg,#7e97cc,#dfb274 55%,#ffe0ac)!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .organ-mini,.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-organ-thumb{background:#1a2237!important;border-color:#8e785e!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-polaroid-back{background:transparent!important;border:none!important;outline:none!important;box-shadow:none!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-portrait-slot.has-img>img{animation:none!important;transform:none!important;transition:opacity .22s ease!important;filter:drop-shadow(0 18px 30px rgba(4,7,18,.78)) drop-shadow(0 0 18px rgba(255,212,152,.14));}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mat-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);z-index:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-orb{width:80%;height:auto;aspect-ratio:1;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-ring{width:66%;height:auto;aspect-ratio:1;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mat-motes{position:fixed;left:var(--xi-scene-x);top:var(--xi-scene-y);width:var(--xi-scene-w);height:var(--xi-scene-h);z-index:12;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lullaby-quote{max-width:92%;font-size:clamp(12px,1.15vw,20px);opacity:0;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .lamp-click-ripple{position:fixed;z-index:9999;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mat-ink{font-style:normal;}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-yan-toast{background:#1a253d;border:1px solid #d1b17d;color:#ffebca;box-shadow:0 12px 32px rgba(4,7,18,.55);}\n.xi-acg-shell[data-theme=\"maternal_mother\"][data-mat-motion=\"off\"] *,.xi-acg-shell[data-theme=\"maternal_mother\"][data-mat-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"maternal_mother\"][data-mat-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"maternal_mother\"][data-mat-motion=\"off\"] .lullaby-whispers-layer,.xi-acg-shell[data-theme=\"maternal_mother\"][data-mat-motion=\"off\"] .mat-motes,.xi-acg-shell[data-theme=\"maternal_mother\"][data-mat-motion=\"off\"] .lamp-click-ripple{display:none!important;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"maternal_mother\"]:not([data-yan-motion=\"on\"]) *,.xi-acg-shell[data-theme=\"maternal_mother\"]:not([data-yan-motion=\"on\"]) *::before,.xi-acg-shell[data-theme=\"maternal_mother\"]:not([data-yan-motion=\"on\"]) *::after{animation:none!important;transition:none!important;} .xi-acg-shell[data-theme=\"maternal_mother\"]:not([data-yan-motion=\"on\"]) .lullaby-whispers-layer,.xi-acg-shell[data-theme=\"maternal_mother\"]:not([data-yan-motion=\"on\"]) .mat-motes,.xi-acg-shell[data-theme=\"maternal_mother\"]:not([data-yan-motion=\"on\"]) .lamp-click-ripple{display:none!important;}}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"maternal_mother\"][data-xi-scene-root]{top:calc(var(--xi-scene-y) + var(--xi-stage-h) + 48px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h) - 48px)!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"maternal_mother\"][data-xi-scene-root] .xi-left-col{bottom:calc(var(--xi-adv-bottom) - 48px)!important;}\n"
    var EXTRA_THEME_TYPO_CSS = "\n/* ═══ 7套主题专属 UI 字体 + 文字特效 + 6套差异化背景台词引擎（病娇与傲娇弹幕不动）═══ */\n\n/* 2) 大色鱼 (siren) · 微醺行楷魅惑体 + 斜向丝绒霓虹丝带走马灯 */\n.xi-acg-shell[data-theme=\"siren\"]{\n  font-family:'Noto Serif SC','STSong','Microsoft YaHei',serif;\n}\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-text,\n.xi-acg-shell[data-theme=\"siren\"] .xi-phase-name,\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-nameplate{\n  font-family:'Ma Shan Zheng','STXingkai','KaiTi','Noto Serif SC',serif;\n  letter-spacing:.05em;\n}\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-text{font-size:16.5px;line-height:1.72;text-shadow:0 0 14px rgba(255,107,166,.35);}\n.siren-ribbon-stage{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1;}\n.siren-ribbon-band{\n  position:absolute;left:-14%;width:128%;padding:7px 0;\n  transform:rotate(var(--rrot,-4deg));\n  background:linear-gradient(90deg,rgba(255,70,152,.03),rgba(255,96,168,.11) 25%,rgba(255,204,174,.11) 50%,rgba(255,96,168,.11) 75%,rgba(255,70,152,.03));\n  border-top:1px solid rgba(255,134,192,.18);\n  border-bottom:1px solid rgba(255,212,184,.16);\n}\n@keyframes sirenRibbonFwd{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}\n@keyframes sirenRibbonRev{0%{transform:translate3d(-50%,0,0)}100%{transform:translate3d(0,0,0)}}\n.siren-ribbon-track{\n  display:inline-flex;align-items:center;white-space:nowrap;width:max-content;\n  animation:sirenRibbonFwd var(--rdur,38s) linear infinite;\n  will-change:transform;\n}\n.siren-ribbon-band.dir-rev .siren-ribbon-track{animation-name:sirenRibbonRev;}\n.siren-ribbon-item{\n  font-family:'Ma Shan Zheng','STXingkai','KaiTi',serif;\n  font-size:24px;letter-spacing:.08em;\n  color:rgba(255,202,226,.34);\n  text-shadow:0 0 14px rgba(255,74,158,.32);\n}\n.siren-ribbon-item.is-hot{\n  color:rgba(255,146,198,.48);\n  text-shadow:0 0 16px rgba(255,66,154,.55),0 0 28px rgba(255,196,168,.25);\n}\n.siren-ribbon-sep{font-style:normal;color:rgba(255,112,176,.55);margin:0 16px;font-size:18px;}\n.siren-ribbon-stage.is-static .siren-ribbon-track{animation:none;}\n.xi-acg-shell[data-siren-motion=\"off\"] .siren-ribbon-track{animation:none!important;}\n@media(prefers-reduced-motion:reduce){\n  .xi-acg-shell[data-yan-motion=\"auto\"] .siren-ribbon-track{animation:none!important;}\n}\n\n/* 3) 傲娇 (tsundere) · 漫画冲击体强化（弹幕背景保持原样不动！） */\n.xi-acg-shell[data-theme=\"tsundere\"]{\n  font-family:'ZCOOL QingKe HuangYou','ZCOOL KuaiLe','YouYuan','Microsoft YaHei',sans-serif;\n}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-text{\n  font-family:'ZCOOL KuaiLe','ZCOOL QingKe HuangYou','YouYuan','Microsoft YaHei',sans-serif;\n  letter-spacing:.04em;\n  text-shadow:1px 1px 0 rgba(255,255,255,.85),0 0 10px rgba(255,71,126,.16);\n}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-phase-name,\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-nameplate{\n  font-family:'ZCOOL QingKe HuangYou','ZCOOL KuaiLe',sans-serif;\n  letter-spacing:.08em;\n}\n\n/* 4) 坏心眼 (scheming) · 冷冽锋利细宋体 + 深海垂落悬丝木偶式 */\n.xi-acg-shell[data-theme=\"scheming\"]{\n  font-family:'Noto Serif SC','STSong','SimSun',serif;\n}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-adv-text{\n  font-family:'Noto Serif SC','STSong','SimSun',serif;\n  font-weight:500;letter-spacing:.06em;line-height:1.8;\n  text-shadow:0 0 12px rgba(154,218,255,.24);\n}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-phase-name{\n  font-family:'Noto Serif SC','STSong',serif;letter-spacing:.12em;\n}\n.schem-thread-stage{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1;}\n@keyframes schemPuppetDrop{\n  0%{transform:translate3d(0,-105%,0) rotate(0deg);opacity:0}\n  16%{transform:translate3d(0,0,0) rotate(var(--tsway,2.5deg));opacity:.88}\n  42%{transform:translate3d(0,8px,0) rotate(calc(var(--tsway,2.5deg) * -.85));opacity:.92}\n  68%{transform:translate3d(0,2px,0) rotate(calc(var(--tsway,2.5deg) * .6));opacity:.86}\n  84%{transform:translate3d(0,-6px,0) rotate(0deg);opacity:.78}\n  100%{transform:translate3d(0,-115%,0) rotate(0deg);opacity:0}\n}\n.schem-puppet-drop{\n  position:absolute;top:0;display:flex;flex-direction:column;align-items:center;\n  transform-origin:top center;\n  animation:schemPuppetDrop var(--tdur,8s) cubic-bezier(.22,.68,.26,1) var(--tdel,0s) both;\n  will-change:transform,opacity;\n}\n.schem-silk-cord{\n  width:1px;height:var(--tlen,26vh);\n  background:linear-gradient(180deg,rgba(190,232,255,.08),rgba(190,232,255,.68) 70%,rgba(230,248,255,.95));\n  box-shadow:0 0 8px rgba(146,216,255,.45);\n}\n.schem-silk-knot{font-size:10px;line-height:1;color:rgba(208,240,255,.88);text-shadow:0 0 10px rgba(140,214,255,.9);margin:-2px 0 4px;}\n.schem-silk-tag{\n  writing-mode:vertical-rl;text-orientation:upright;\n  padding:10px 7px;border-radius:4px;\n  font-family:'Noto Serif SC','STSong',serif;font-size:15px;letter-spacing:.18em;font-weight:500;\n  color:rgba(218,240,255,.82);\n  background:linear-gradient(180deg,rgba(14,26,48,.52),rgba(20,38,68,.28));\n  border:1px solid rgba(166,222,255,.28);\n  box-shadow:0 8px 22px rgba(4,12,28,.45),inset 0 0 10px rgba(166,222,255,.12);\n  backdrop-filter:blur(2px);\n}\n.schem-puppet-drop.ice .schem-silk-tag{\n  color:rgba(176,232,255,.92);border-color:rgba(182,234,255,.45);\n  text-shadow:0 0 12px rgba(130,214,255,.55);\n}\n.schem-thread-stage.is-static .schem-puppet-drop{animation:none;opacity:.55;}\n.xi-acg-shell[data-schem-motion=\"off\"] .schem-puppet-drop{animation:none!important;}\n@media(prefers-reduced-motion:reduce){\n  .xi-acg-shell[data-yan-motion=\"auto\"] .schem-puppet-drop{animation:none!important;}\n}\n\n/* 5) 娇软 (soft_sister) · 软萌蜜糖手账体 + 和纸胶带贴纸拍立得盖章式 */\n.xi-acg-shell[data-theme=\"soft_sister\"]{\n  font-family:'ZCOOL KuaiLe','Zen Maru Gothic','YouYuan','Microsoft YaHei',sans-serif;\n}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-text{\n  font-family:'ZCOOL KuaiLe','YouYuan','Zen Maru Gothic',sans-serif;\n  letter-spacing:.05em;line-height:1.78;\n}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-phase-name,\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-nameplate{\n  font-family:'ZCOOL KuaiLe','YouYuan',sans-serif;letter-spacing:.06em;\n}\n@keyframes softJellyBounce{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-3px) scale(1.06,.95)}70%{transform:translateY(0) scale(.97,1.04)}}\n.xi-acg-shell[data-theme=\"soft_sister\"] .mc.sweet{\n  display:inline-block;animation:softJellyBounce var(--mdur,2.6s) ease-in-out var(--mdel,0s) infinite;\n}\n.soft-stamp-stage{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1;}\n@keyframes softStickerStamp{\n  0%{transform:rotate(calc(var(--srot,4deg) - 8deg)) scale(1.32);opacity:0}\n  11%{transform:rotate(var(--srot,4deg)) scale(.93);opacity:.94}\n  18%{transform:rotate(var(--srot,4deg)) scale(1.03);opacity:.96}\n  24%{transform:rotate(var(--srot,4deg)) scale(1);opacity:.94}\n  80%{transform:rotate(var(--srot,4deg)) scale(1);opacity:.90}\n  92%{transform:rotate(calc(var(--srot,4deg) + 6deg)) translate(10px,-8px) scale(.96);opacity:.48}\n  100%{transform:rotate(calc(var(--srot,4deg) + 14deg)) translate(24px,-22px) scale(.84);opacity:0}\n}\n.soft-washi-note{\n  position:absolute;padding:12px 16px 10px;border-radius:12px;max-width:220px;\n  background:rgba(255,250,242,.86);\n  border:1.5px solid rgba(244,186,198,.55);\n  box-shadow:0 8px 20px rgba(176,120,148,.16),0 2px 0 rgba(255,255,255,.9) inset;\n  animation:softStickerStamp var(--sdur,7s) cubic-bezier(.22,.82,.34,1) var(--sdel,0s) both;\n  will-change:transform,opacity;\n}\n.soft-washi-note.apricot{background:rgba(255,244,230,.88);border-color:rgba(246,196,144,.58);}\n.soft-washi-tape{\n  position:absolute;left:50%;top:-8px;width:54px;height:14px;transform:translateX(-50%) rotate(-2deg);\n  border-radius:2px;opacity:.78;\n  background:repeating-linear-gradient(45deg,rgba(255,152,188,.62) 0 6px,rgba(255,212,226,.68) 6px 12px);\n}\n.soft-washi-note.tape-mint .soft-washi-tape{background:repeating-linear-gradient(45deg,rgba(156,226,204,.66) 0 6px,rgba(218,248,238,.72) 6px 12px);}\n.soft-washi-note.tape-butter .soft-washi-tape{background:repeating-linear-gradient(45deg,rgba(255,216,132,.7) 0 6px,rgba(255,240,196,.75) 6px 12px);}\n.soft-washi-note.tape-lavender .soft-washi-tape{background:repeating-linear-gradient(45deg,rgba(196,174,250,.66) 0 6px,rgba(232,222,255,.74) 6px 12px);}\n.soft-washi-body{\n  display:block;font-family:'ZCOOL KuaiLe','YouYuan','Zen Maru Gothic',sans-serif;\n  font-size:14.5px;color:#7a4b68;letter-spacing:.03em;white-space:nowrap;\n}\n.soft-stamp-stage.is-static .soft-washi-note{animation:none;opacity:.62;}\n.xi-acg-shell[data-soft-motion=\"off\"] .soft-washi-note{animation:none!important;}\n@media(prefers-reduced-motion:reduce){\n  .xi-acg-shell[data-yan-motion=\"auto\"] .soft-washi-note,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mc.sweet{animation:none!important;}\n}\n\n/* 6) 抑郁 (melancholy) · 清冷手写/仿宋体 + 雨窗哈气指写与雨水冲刷滑落 */\n.xi-acg-shell[data-theme=\"melancholy\"]{\n  font-family:'Noto Serif SC','FangSong','STFangsong','Microsoft YaHei',serif;\n}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-adv-text{\n  font-family:'Long Cang','FangSong','STFangsong','Noto Serif SC',serif;\n  font-size:17.5px;letter-spacing:.06em;line-height:1.8;\n  text-shadow:0 0 10px rgba(154,196,230,.32);\n}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-phase-name{\n  font-family:'Long Cang','FangSong',serif;letter-spacing:.1em;\n}\n@keyframes melanDrip{0%,100%{transform:translateY(0);filter:blur(0px);opacity:.95}55%{transform:translateY(2.2px);filter:blur(.55px);opacity:.72}}\n.xi-acg-shell[data-theme=\"melancholy\"] .mlc.drip{\n  display:inline-block;color:#a8d4f4;animation:melanDrip var(--mldur,4.2s) ease-in-out var(--mldel,0s) infinite;\n}\n.melan-wipe-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2;}\n@keyframes melanRainWash{\n  0%{clip-path:inset(0 100% 0 0);transform:translate3d(0,0,0);filter:blur(1.5px);opacity:0}\n  26%{clip-path:inset(0 0% 0 0);transform:translate3d(0,0,0);filter:blur(0px);opacity:.76}\n  58%{clip-path:inset(0 0% 0 0);transform:translate3d(0,4px,0);filter:blur(.3px);opacity:.72}\n  82%{clip-path:inset(0 0% 0 0);transform:translate3d(0,26px,0);filter:blur(2.6px);opacity:.38}\n  100%{clip-path:inset(0 0% 0 0);transform:translate3d(0,56px,0);filter:blur(5px);opacity:0}\n}\n.melan-wipe-quote{\n  position:absolute;white-space:nowrap;\n  animation:melanRainWash var(--wdur,8s) ease-in-out var(--wdel,0s) both;\n  will-change:transform,opacity,filter,clip-path;\n}\n.melan-wipe-text{\n  font-family:'Long Cang','FangSong','STFangsong',serif;\n  font-size:23px;letter-spacing:.1em;\n  color:rgba(208,230,248,.78);\n  text-shadow:0 0 14px rgba(154,202,238,.45),0 2px 6px rgba(10,20,34,.55);\n}\n.melan-wipe-streak{\n  position:absolute;left:28%;top:100%;width:1.5px;height:28px;\n  background:linear-gradient(180deg,rgba(196,226,248,.55),rgba(196,226,248,0));\n}\n.xi-acg-shell[data-melan-motion=\"off\"] .melan-wipe-quote{animation:none!important;}\n@media(prefers-reduced-motion:reduce){\n  .xi-acg-shell[data-yan-motion=\"auto\"] .melan-wipe-quote,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mlc.drip{animation:none!important;}\n}\n\n/* 7) 妈妈 (maternal_mother) · 温润书卷楷体 + 暖夜床头灯绘本诗行放映式 */\n.xi-acg-shell[data-theme=\"maternal_mother\"]{\n  font-family:'Noto Serif SC','KaiTi','STKaiti','Microsoft YaHei',serif;\n}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-text{\n  font-family:'KaiTi','STKaiti','Ma Shan Zheng','Noto Serif SC',serif;\n  font-size:17px;letter-spacing:.05em;line-height:1.82;\n  text-shadow:0 0 12px rgba(255,210,140,.28);\n}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-phase-name,\n.xi-acg-shell[data-theme=\"maternal_mother\"] .xi-adv-nameplate{\n  font-family:'KaiTi','STKaiti','Noto Serif SC',serif;letter-spacing:.08em;\n}\n@keyframes matWarmGlow{0%,100%{text-shadow:0 0 6px rgba(255,204,126,.35)}50%{text-shadow:0 0 16px rgba(255,222,158,.78)}}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mtc.glow{\n  display:inline-block;color:#ffe2a8;animation:matWarmGlow var(--mtdur,3.8s) ease-in-out var(--mtdel,0s) infinite;\n}\n.mat-storybook-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2;}\n@keyframes matBookPage{\n  0%{opacity:0;transform:translate3d(-50%,10px,0) scale(.97);letter-spacing:.04em}\n  18%{opacity:.78;transform:translate3d(-50%,0,0) scale(1);letter-spacing:.14em}\n  78%{opacity:.74;transform:translate3d(-50%,0,0) scale(1);letter-spacing:.16em}\n  100%{opacity:0;transform:translate3d(-50%,-8px,0) scale(.99);letter-spacing:.2em}\n}\n.mat-book-line{\n  position:absolute;left:50%;display:flex;align-items:center;gap:14px;white-space:nowrap;\n  animation:matBookPage 5.6s ease-in-out both;\n  will-change:transform,opacity,letter-spacing;\n}\n.mat-book-line.is-top{top:9%;}\n.mat-book-line.is-bot{bottom:10%;animation-delay:.7s;}\n.mat-book-rule{\n  width:56px;height:1px;\n  background:linear-gradient(90deg,rgba(255,222,164,0),rgba(255,222,164,.62),rgba(255,222,164,0));\n}\n.mat-book-verse{\n  font-family:'KaiTi','STKaiti','Ma Shan Zheng','Noto Serif SC',serif;\n  font-size:21px;color:rgba(255,234,196,.76);\n  text-shadow:0 0 18px rgba(248,192,108,.48),0 2px 8px rgba(18,12,8,.5);\n}\n.mat-storybook-layer.is-static .mat-book-line{animation:none;transform:translateX(-50%);opacity:.48;}\n.xi-acg-shell[data-mat-motion=\"off\"] .mat-book-line{animation:none!important;}\n@media(prefers-reduced-motion:reduce){\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mat-book-line,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mtc.glow{animation:none!important;}\n}\n\n/* ═══ 全字符动态特效字体（7 套主题 7 种完全不同的物理/光学字效，告别千篇一律上下浮）═══ */\n.xi-acg-shell .dc,.xi-acg-shell .sc,.xi-acg-shell .tc,.xi-acg-shell .kc,.xi-acg-shell .mc,.xi-acg-shell .mlc,.xi-acg-shell .mtc{\n  display:inline-block;white-space:pre;will-change:transform,opacity,filter;\n}\n\n/* 2) 大色鱼 (siren) · 微醺霓虹灯管电压流光 + 敏感字双拍心跳（lub-dub） */\n@keyframes sirenNeonTube{\n  0%,100%{transform:skewX(-7deg);color:#f9d8eb;text-shadow:0 0 6px rgba(255,74,158,.45),0 0 14px rgba(255,74,158,.2)}\n  42%{transform:skewX(-9deg);color:#ff8ec6;text-shadow:0 0 10px rgba(255,66,154,.85),0 0 22px rgba(255,184,158,.45)}\n  48%{opacity:.78}\n  52%{opacity:1;color:#ffe6cf;text-shadow:0 0 16px rgba(255,96,174,1),0 0 28px rgba(255,196,162,.68)}\n}\n@keyframes sirenHeartbeat{\n  0%,100%{transform:skewX(-8deg) scale(1);color:#ff6cb2;text-shadow:0 0 10px rgba(255,58,148,.75)}\n  14%{transform:skewX(-10deg) scale(1.2);color:#ffe4d2;text-shadow:0 0 20px rgba(255,52,146,1),0 0 32px rgba(255,192,158,.7)}\n  26%{transform:skewX(-8deg) scale(1.03);color:#ff78b8}\n  38%{transform:skewX(-10deg) scale(1.14);color:#ffd2e8;text-shadow:0 0 16px rgba(255,62,152,.9)}\n  56%{transform:skewX(-8deg) scale(1)}\n}\n.xi-acg-shell[data-theme=\"siren\"] .sc.velvet{\n  animation:sirenNeonTube var(--sdur,3.6s) ease-in-out var(--sdel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"siren\"] .sc.hot-word,\n.xi-acg-shell[data-theme=\"siren\"] .sc.blush{\n  font-weight:700;animation:sirenHeartbeat 1.85s ease-in-out var(--sdel,0s) infinite;\n}\n\n/* 3) 傲娇 (tsundere) · 漫画拟声词硬切跳格 + 暴躁锯齿横震 + 羞红细碎发抖 */\n@keyframes tsunComicStep{\n  0%,100%{transform:rotate(var(--trot,2deg)) scale(1)}\n  50%{transform:rotate(calc(var(--trot,2deg) * -1.15)) scale(1.04)}\n}\n@keyframes tsunSnapBuzz{\n  0%{transform:translateX(-1.8px) rotate(-6deg) scale(1.12)}\n  33%{transform:translateX(2.0px) rotate(6deg) scale(1.16)}\n  66%{transform:translateX(-1.4px) rotate(4deg) scale(1.1)}\n  100%{transform:translateX(1.6px) rotate(-5deg) scale(1.14)}\n}\n@keyframes tsunShyShiver{\n  0%,100%{transform:skewX(-8deg) translateX(0)}\n  25%{transform:skewX(-10deg) translateX(-1.3px)}\n  75%{transform:skewX(-7deg) translateX(1.3px)}\n}\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.comic{\n  font-size:var(--tfs,1em);\n  text-shadow:1.2px 1.2px 0 rgba(43,27,40,.22);\n  animation:tsunComicStep 1.9s steps(2,end) var(--tdel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.snap{\n  color:#ff3562;font-weight:900;\n  text-shadow:2px 2px 0 #2b1b28,-1px -1px 0 #fff;\n  animation:tsunSnapBuzz .48s steps(3,end) var(--tdel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.shy{\n  color:#ff5492;font-weight:700;\n  text-shadow:0 0 8px rgba(255,84,146,.45);\n  animation:tsunShyShiver .75s steps(2,end) var(--tdel,0s) infinite;\n}\n\n/* 4) 坏心眼 (scheming) · 3D 银牌微转反光（rotateY）+ 冰白刀锋金属冷光横切 */\n@keyframes schemMetalFlip{\n  0%,68%,100%{transform:perspective(220px) rotateY(0deg);filter:brightness(1);text-shadow:0 0 4px rgba(146,210,255,.18)}\n  78%{transform:perspective(220px) rotateY(28deg);color:#ffffff;filter:brightness(1.55);text-shadow:-3px 0 12px rgba(164,228,255,.95),3px 0 12px rgba(255,255,255,.85)}\n  88%{transform:perspective(220px) rotateY(-12deg);filter:brightness(1.12);text-shadow:0 0 8px rgba(146,210,255,.4)}\n}\n@keyframes schemBladeGlint{\n  0%,58%,100%{transform:perspective(220px) rotateY(0deg) scale(1);color:#98dcff;text-shadow:0 0 8px rgba(116,204,255,.55)}\n  72%{transform:perspective(220px) rotateY(36deg) scale(1.12);color:#ffffff;text-shadow:-5px 0 16px rgba(176,236,255,1),5px 0 16px #fff}\n  84%{transform:perspective(220px) rotateY(-16deg) scale(1.03);color:#c8eeff}\n}\n.xi-acg-shell[data-theme=\"scheming\"] .kc.silk{\n  animation:schemMetalFlip 4.4s ease-in-out var(--gdel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"scheming\"] .kc.ice{\n  font-weight:700;animation:schemBladeGlint 3.2s ease-in-out var(--gdel,0s) infinite;\n}\n\n/* 5) 娇软 (soft_sister) · 底部锚定果冻布丁 Q 弹压扁回弹（Squash & Stretch，不悬浮！） */\n@keyframes softPuddingSquash{\n  0%,58%,100%{transform:scale(1,1) rotate(0deg)}\n  68%{transform:scale(1.18,.80) rotate(var(--mrot,2deg))}\n  78%{transform:scale(.88,1.15) rotate(calc(var(--mrot,2deg) * -1))}\n  88%{transform:scale(1.06,.94) rotate(1deg)}\n}\n@keyframes softCandyBoing{\n  0%,48%,100%{transform:scale(1,1);color:#ff6ba6;text-shadow:0 2px 6px rgba(255,126,178,.28)}\n  60%{transform:scale(1.24,.74);color:#ff4c94;text-shadow:0 3px 12px rgba(255,96,162,.6)}\n  72%{transform:scale(.84,1.22);color:#ff84b8;text-shadow:0 4px 14px rgba(255,152,194,.65)}\n  84%{transform:scale(1.08,.92)}\n}\n.xi-acg-shell[data-theme=\"soft_sister\"] .mc.jelly{\n  transform-origin:bottom center;\n  animation:softPuddingSquash 3.2s cubic-bezier(.34,1.56,.64,1) var(--mdel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"soft_sister\"] .mc.sweet{\n  transform-origin:bottom center;font-weight:700;\n  animation:softCandyBoing 2.5s cubic-bezier(.34,1.56,.64,1) var(--mdel,0s) infinite;\n}\n\n/* 6) 抑郁 (melancholy) · 受潮墨迹失焦晕散褪色 + 顶部锚定雨滴下拉拉长（绝不往上浮！） */\n@keyframes melanInkBleed{\n  0%,100%{filter:blur(0px);opacity:.94;text-shadow:0 0 0 rgba(146,196,236,0)}\n  52%{filter:blur(1.65px);opacity:.44;text-shadow:0 4px 10px rgba(146,196,236,.55)}\n}\n@keyframes melanTearStretch{\n  0%,100%{transform:scaleY(1);filter:blur(0px);opacity:.96;color:#9cd2f6}\n  50%{transform:scaleY(1.22);filter:blur(1.4px);opacity:.50;color:#d0eaff;text-shadow:0 6px 14px rgba(132,194,242,.75)}\n}\n.xi-acg-shell[data-theme=\"melancholy\"] .mlc.damp{\n  transform-origin:top center;\n  animation:melanInkBleed 4.8s ease-in-out var(--mldel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"melancholy\"] .mlc.drip{\n  transform-origin:top center;\n  animation:melanTearStretch 3.6s ease-in-out var(--mldel,0s) infinite;\n}\n\n/* 7) 妈妈 (maternal_mother) · 暖夜烛火色温明暗呼吸 + 琥珀暖光晕（沉稳零位移，温暖包裹） */\n@keyframes matCandleBreathe{\n  0%,100%{filter:brightness(.94);text-shadow:0 0 5px rgba(246,188,108,.22)}\n  50%{filter:brightness(1.22);color:#fff0cf;text-shadow:0 0 14px rgba(255,212,138,.78),0 0 26px rgba(242,174,88,.38)}\n}\n@keyframes matAmberHalo{\n  0%,100%{transform:scale(1);color:#ffda98;filter:brightness(1);text-shadow:0 0 8px rgba(255,198,112,.48)}\n  50%{transform:scale(1.06);color:#fff6dc;filter:brightness(1.28);text-shadow:0 0 18px rgba(255,222,154,.96),0 0 32px rgba(246,180,86,.58)}\n}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mtc.lullaby{\n  animation:matCandleBreathe 4.2s ease-in-out var(--mtdel,0s) infinite;\n}\n.xi-acg-shell[data-theme=\"maternal_mother\"] .mtc.glow{\n  font-weight:700;animation:matAmberHalo 3.2s ease-in-out var(--mtdel,0s) infinite;\n}\n\n/* 统一动效门控：手动关特效或系统减弱动态且 auto 时停止字符动效 */\n.xi-acg-shell[data-siren-motion=\"off\"] .sc,\n.xi-acg-shell[data-tsun-motion=\"off\"] .tc,\n.xi-acg-shell[data-schem-motion=\"off\"] .kc,\n.xi-acg-shell[data-soft-motion=\"off\"] .mc,\n.xi-acg-shell[data-melan-motion=\"off\"] .mlc,\n.xi-acg-shell[data-mat-motion=\"off\"] .mtc{animation:none!important}\n@media(prefers-reduced-motion:reduce){\n  .xi-acg-shell[data-yan-motion=\"auto\"] .dc,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .sc,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .tc,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .kc,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mc,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mlc,\n  .xi-acg-shell[data-yan-motion=\"auto\"] .mtc{animation:none!important}\n}\n\n/* ═══ 背景台词安全显示区：精准锁定在左侧立绘上方与两侧空白处，绝不被右侧面板遮挡 ═══ */\n.def-bubble-stage,\n.siren-ribbon-stage,\n.schem-thread-stage,\n.soft-stamp-stage,\n.melan-wipe-layer,\n.mat-storybook-layer{\n  position:absolute;\n  left:0;\n  top:0;\n  width:clamp(280px, 31.5%, 430px);\n  height:42%;\n  pointer-events:none;\n  overflow:hidden;\n  z-index:2;\n  -webkit-mask-image:linear-gradient(90deg, rgba(0,0,0,.98) 0%, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%);\n  mask-image:linear-gradient(90deg, rgba(0,0,0,.98) 0%, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%);\n}\n/* 纯享舞台模式下无右侧面板遮挡，自动放开全宽上半天空区 */\n.xi-acg-shell[data-stage-only=\"1\"] .def-bubble-stage,\n.xi-acg-shell[data-stage-only=\"1\"] .siren-ribbon-stage,\n.xi-acg-shell[data-stage-only=\"1\"] .schem-thread-stage,\n.xi-acg-shell[data-stage-only=\"1\"] .soft-stamp-stage,\n.xi-acg-shell[data-stage-only=\"1\"] .melan-wipe-layer,\n.xi-acg-shell[data-stage-only=\"1\"] .mat-storybook-layer{\n  width:100%;\n  height:48%;\n  -webkit-mask-image:none;\n  mask-image:none;\n}\n/* 窄屏单栏时也放开宽度 */\n@media(max-width:980px){\n  .def-bubble-stage,\n  .siren-ribbon-stage,\n  .schem-thread-stage,\n  .soft-stamp-stage,\n  .melan-wipe-layer,\n  .mat-storybook-layer{\n    width:100%;\n    height:34%;\n    -webkit-mask-image:none;\n    mask-image:none;\n  }\n}\n\n/* 针对立绘上方天空区的精细化字号与轨迹调校 */\n@keyframes defBubbleRise{\n  0%{transform:translate3d(0,38vh,0) scale(calc(var(--bscale,1) * .78));opacity:0}\n  16%{opacity:.86}\n  55%{transform:translate3d(var(--bsway,8px),18vh,0) scale(var(--bscale,1));opacity:.84}\n  86%{opacity:.66}\n  100%{transform:translate3d(0,1vh,0) scale(calc(var(--bscale,1) * 1.15));opacity:0}\n}\n.def-bubble-pill{font-size:12.5px;padding:5px 12px;}\n\n.siren-ribbon-item{font-size:18px;letter-spacing:.06em;color:rgba(255,208,230,.58);}\n.siren-ribbon-item.is-hot{color:rgba(255,152,204,.74);}\n.siren-ribbon-sep{margin:0 11px;font-size:14px;}\n\n.schem-silk-tag{font-size:13px;padding:7px 5px;letter-spacing:.14em;}\n\n.soft-washi-note{padding:9px 12px 8px;max-width:190px;}\n.soft-washi-body{font-size:13px;}\n\n.melan-wipe-text{font-size:18px;letter-spacing:.08em;color:rgba(218,238,255,.86);}\n\n.mat-book-line.is-top{top:12%;}\n.mat-book-line.is-bot{bottom:auto;top:30%;animation-delay:.9s;}\n.mat-book-rule{width:26px;}\n.mat-book-verse{font-size:16.5px;color:rgba(255,238,204,.88);text-shadow:0 0 18px rgba(248,194,112,.6),0 2px 8px rgba(12,8,4,.65);}\n\n/* ═══ 防立绘遮挡精调：顶棚纯净天空带 + 头顶两侧双翼 ═══ */\n.mat-book-line.is-top{top:10px;padding:3px 10px;}\n.mat-book-verse{font-size:15px;letter-spacing:.1em;}\n.mat-book-rule{width:22px;}\n\n.siren-ribbon-band{padding:4px 0;}\n.siren-ribbon-item{font-size:16px;}\n\n.soft-washi-note{padding:7px 10px 6px;max-width:150px;}\n.soft-washi-body{font-size:12px;}\n\n.melan-wipe-quote.is-ceiling{left:50%;top:10px;transform:translate3d(-50%,0,0);}\n@keyframes melanRainWash{\n  0%{clip-path:inset(0 100% 0 0);transform:translate3d(-50%,0,0);filter:blur(1.5px);opacity:0}\n  26%{clip-path:inset(0 0% 0 0);transform:translate3d(-50%,0,0);filter:blur(0px);opacity:.88}\n  62%{clip-path:inset(0 0% 0 0);transform:translate3d(-50%,2px,0);filter:blur(.3px);opacity:.84}\n  84%{clip-path:inset(0 0% 0 0);transform:translate3d(-50%,12px,0);filter:blur(2px);opacity:.42}\n  100%{clip-path:inset(0 0% 0 0);transform:translate3d(-50%,20px,0);filter:blur(4px);opacity:0}\n}\n.melan-wipe-text{font-size:16px;}\n\n@keyframes defBubbleRise{\n  0%{transform:translate3d(0,26vh,0) scale(.84);opacity:0}\n  18%{opacity:.86}\n  58%{transform:translate3d(var(--bsway,5px),11vh,0) scale(.96);opacity:.84}\n  86%{opacity:.62}\n  100%{transform:translate3d(0,6px,0) scale(1.06);opacity:0}\n}\n.def-bubble-pill{font-size:12px;padding:4px 10px;}\n\n.schem-silk-tag{font-size:12px;padding:6px 4px;letter-spacing:.12em;}\n\n/* ═══ 全局一键关闭特效门控（点击顶部「✨ 特效关」即干净关闭全部动态与背景台词）═══ */\n.xi-acg-shell[data-yan-motion=\"off\"] .yc,\n.xi-acg-shell[data-yan-motion=\"off\"] .dc,\n.xi-acg-shell[data-yan-motion=\"off\"] .sc,\n.xi-acg-shell[data-yan-motion=\"off\"] .tc,\n.xi-acg-shell[data-yan-motion=\"off\"] .kc,\n.xi-acg-shell[data-yan-motion=\"off\"] .mc,\n.xi-acg-shell[data-yan-motion=\"off\"] .mlc,\n.xi-acg-shell[data-yan-motion=\"off\"] .mtc{\n  animation:none!important;\n  filter:none!important;\n}\n.xi-acg-shell[data-yan-motion=\"off\"] .yan-quote-stage,\n.xi-acg-shell[data-yan-motion=\"off\"] .siren-ribbon-stage,\n.xi-acg-shell[data-yan-motion=\"off\"] .siren-dewdrops,\n.xi-acg-shell[data-yan-motion=\"off\"] .tsun-danmaku-layer,\n.xi-acg-shell[data-yan-motion=\"off\"] .tsun-danmaku-stage,\n.xi-acg-shell[data-yan-motion=\"off\"] .schem-thread-stage,\n.xi-acg-shell[data-yan-motion=\"off\"] .soft-stamp-stage,\n.xi-acg-shell[data-yan-motion=\"off\"] .melan-wipe-layer,\n.xi-acg-shell[data-yan-motion=\"off\"] .mat-storybook-layer{\n  display:none!important;\n}\n";
    var MELANCHOLY_CSS = "@keyframes melanRipple{\n    0% { transform: translate(-50%, -50%) scale(0.45); opacity: 0; }\n    22% { opacity: 0.42; }\n    100% { transform: translate(-50%, -50%) scale(1.48); opacity: 0; }\n  }\n@keyframes melanFogDrift{\n    0%, 100% { transform: translate3d(-2%, 0, 0) scale(1); opacity: 0.32; }\n    50% { transform: translate3d(2.5%, -1.5%, 0) scale(1.04); opacity: 0.48; }\n  }\n@keyframes melanGlassClick{\n    0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0.72; }\n    100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }\n  }\n@keyframes melanQuoteFade{\n    0% { opacity: 0; filter: blur(4px); transform: translateY(-6px) scale(0.98); }\n    16% { opacity: var(--q-op, 0.62); filter: blur(0px); transform: translateY(0px) scale(1); }\n    68% { opacity: var(--q-op, 0.62); filter: blur(0.4px); transform: translateY(4px) scale(1); }\n    100% { opacity: 0; filter: blur(5px); transform: translateY(18px) scale(0.97); }\n  }\n@keyframes melanTearDrop{\n    0% { transform: translateY(0) scaleY(0.8); opacity: 0; }\n    15% { opacity: 0.7; }\n    85% { opacity: 0.45; }\n    100% { transform: translateY(34px) scaleY(1.3); opacity: 0; }\n  }\n.xi-acg-shell[data-theme=\"melancholy\"]{\n    --ink: #d4e0eb;\n    --ink2: #9fb4c7;\n    --mute: #6d8397;\n    --pink: #7ba3c2;\n    --sky: #5f87a6;\n    --card: rgba(15, 22, 30, 0.78);\n    --card-edge: rgba(158, 186, 210, 0.2);\n    --card-shadow: 0 14px 34px rgba(2, 6, 10, 0.56), inset 0 1px 0 rgba(196, 222, 242, 0.12);\n    --slot-bg: rgba(11, 17, 24, 0.72);\n    --xc8: rgba(20, 30, 41, 0.74);\n    --xc16: rgba(138, 168, 194, 0.24);\n    --xc19: rgba(18, 27, 37, 0.84);\n    --xc21: rgba(145, 178, 205, 0.32);\n    background:\n      radial-gradient(ellipse 68% 58% at 18% 24%, rgba(72, 102, 128, 0.24) 0%, transparent 62%),\n      radial-gradient(ellipse 56% 52% at 86% 78%, rgba(44, 66, 86, 0.22) 0%, transparent 66%),\n      linear-gradient(168deg, #121a23 0%, #0d141c 48%, #0a1016 100%);\n    box-shadow:\n      0 26px 64px rgba(0, 0, 0, .72),\n      inset 0 0 0 1.5px rgba(164, 194, 218, 0.22),\n      inset 0 0 90px rgba(4, 9, 14, 0.72);\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-fog-layer{\n    display: none;\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 1;\n    background:\n      radial-gradient(ellipse 75% 45% at 24% 8%, rgba(185, 210, 228, 0.08) 0%, transparent 70%),\n      radial-gradient(ellipse 60% 48% at 78% 92%, rgba(160, 192, 216, 0.09) 0%, transparent 72%);\n    animation: melanFogDrift 14s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-fog-layer{ display: block; }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-vignette{\n    display: none;\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 2;\n    background: radial-gradient(ellipse 84% 82% at 50% 45%, transparent 45%, rgba(5, 9, 14, 0.56) 100%);\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-vignette{ display: block; }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-rain{\n    display: none;\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    pointer-events: none;\n    z-index: 12;\n    opacity: 0.78;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-rain{ display: block; }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-quotes-layer{\n    display: none;\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 2;\n    overflow: hidden;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-quotes-layer{ display: block; }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-fog-quote{\n    position: absolute;\n    font-family: \"Noto Serif SC\", \"Songti SC\", \"STSong\", \"Kaiti SC\", serif;\n    font-style: italic;\n    font-weight: 500;\n    letter-spacing: 0.12em;\n    color: rgba(206, 226, 242, 0.84);\n    text-shadow:\n      0 0 12px rgba(154, 194, 224, 0.34),\n      0 2px 10px rgba(4, 10, 16, 0.72);\n    white-space: nowrap;\n    pointer-events: none;\n    will-change: transform, opacity, filter;\n    animation: melanQuoteFade var(--q-dur, 6.2s) ease-in-out forwards;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-fog-quote::after{\n    content: \"\";\n    position: absolute;\n    left: var(--tear-x, 62%);\n    top: 82%;\n    width: 2px;\n    height: 14px;\n    border-radius: 99px;\n    background: linear-gradient(180deg, rgba(196, 224, 245, 0.62), transparent);\n    animation: melanTearDrop calc(var(--q-dur, 6.2s) * 0.7) ease-in forwards;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-click-ripple{\n    position: absolute;\n    width: 44px;\n    height: 44px;\n    border-radius: 50%;\n    border: 1.5px solid rgba(176, 212, 238, 0.58);\n    box-shadow: inset 0 0 10px rgba(176, 212, 238, 0.2);\n    pointer-events: none;\n    z-index: 15;\n    animation: melanGlassClick 1.15s cubic-bezier(.16, .84, .34, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-puddle-aura{\n    display: none;\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 0;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-puddle-aura{ display: block; }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-ring{\n    position: absolute;\n    left: 50%;\n    top: 48%;\n    width: 260px;\n    height: 260px;\n    border-radius: 50%;\n    border: 1px solid rgba(164, 200, 228, 0.28);\n    box-shadow: 0 0 22px rgba(128, 168, 198, 0.12);\n    animation: melanRipple 5.8s cubic-bezier(.18, .64, .32, 1) infinite;\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-ring:nth-child(2){ animation-delay: 1.9s; }\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-ring:nth-child(3){ animation-delay: 3.8s; }\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-portrait-slot.has-img > img{\n    filter: saturate(0.9) contrast(1.03) drop-shadow(0 18px 28px rgba(3, 8, 14, 0.78));\n  }\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-adv-box{\n    border-radius: 18px;\n    background: var(--card);\n    border: 1px solid var(--card-edge);\n    box-shadow: var(--card-shadow);\n    backdrop-filter: blur(12px);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-vital-pill{\n    border-radius: 99px;\n    background: rgba(123, 163, 194, 0.16);\n    border: 1px solid rgba(154, 188, 214, 0.28);\n    color: #c8dfef;\n    font-weight: 700;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-adv-text{\n    font-family: \"Noto Serif SC\", \"Songti SC\", serif;\n    color: var(--ink);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-action{\n    border-radius: 10px;\n    background: rgba(124, 158, 186, 0.12);\n    border: 1px solid rgba(150, 182, 208, 0.22);\n    color: var(--ink2);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-action:hover{\n    background: rgba(146, 184, 214, 0.24);\n    border-color: rgba(178, 210, 234, 0.42);\n    color: #edf5fc;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-acg-card{\n    border-radius: 20px;\n    background: var(--card);\n    border: 1px solid var(--card-edge);\n    box-shadow: var(--card-shadow);\n    backdrop-filter: blur(14px);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-acg-card:hover{\n    border-color: rgba(176, 206, 230, 0.34);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-phase-name{\n    font-family: \"Noto Serif SC\", \"Songti SC\", serif;\n    font-weight: 700;\n    color: #dbe9f5;\n    text-shadow: 0 2px 14px rgba(128, 172, 208, 0.35);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-sync-orb{\n    border-radius: 50%;\n    border: 2px solid rgba(158, 192, 218, 0.34);\n    background: radial-gradient(circle, rgba(96, 134, 166, 0.22), rgba(12, 18, 26, 0.72));}\n.xi-acg-shell[data-theme=\"melancholy\"] .bar-track{\n    border-radius: 99px;\n    background: rgba(132, 162, 186, 0.16);}\n.xi-acg-shell[data-theme=\"melancholy\"] .bar-fill{\n    border-radius: 99px;\n    background: linear-gradient(90deg, #4b6882 0%, #7ea4c2 62%, #b5d4ec 100%);\n    box-shadow: 0 0 12px rgba(142, 184, 218, 0.45);}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-mind-text{\n    border-radius: 12px;\n    background: rgba(10, 16, 23, 0.66);\n    border: 1px solid rgba(145, 178, 205, 0.18);\n    color: var(--ink2);}\n.xi-acg-shell[data-theme=\"melancholy\"]{--panel:#121c27;--tabs-bg:#101923;--mask:rgba(3,8,14,.7);--ink:#d4e0eb;--ink2:#a8bed0;--mute:#a4bbce;--xc0:#a9cadf;--xc1:#a8bed0;--xc2:#a8bed0;--xc4:#d4e0eb;--xc5:#abcde5;--xc8:#14202c;--xc10:#b3cfdf;--xc13:#a5bad1;--xc14:#a6bed4;--xc17:#acbdce;--xc19:#121b25;--xc27:#b4d4e8;--stitch:transparent;--pink:#8cafca;--sky:#87adc9;--card:rgba(15,22,30,.91);--slot-bg:#101b26;color-scheme:dark;caret-color:#d1e6f5;scrollbar-color:#587a96 #121c27;}\n.xi-acg-shell[data-theme=\"melancholy\"] ::selection{background:#426782;color:#f4f9fd;}\n.xi-acg-shell[data-theme=\"melancholy\"] :focus-visible{outline:2px solid #bad8ee;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-scene{background:#0b1119!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-day{opacity:0!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-sky{opacity:1!important;background:radial-gradient(ellipse 68% 58% at 18% 24%,rgba(72,102,128,.24),transparent 62%),radial-gradient(ellipse 56% 52% at 86% 78%,rgba(44,66,86,.22),transparent 66%),linear-gradient(168deg,#121a23,#0d141c 48%,#0a1016)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-clouds,.xi-acg-shell[data-theme=\"melancholy\"] .xi-light{opacity:0!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-tint{background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(5,9,14,.56))!important;}\n.xi-acg-shell[data-theme=\"melancholy\"]{--phase-col:#9ec5e2;--tint:rgba(83,120,150,.18);--xc3:#233d50;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-sky::after,.xi-acg-shell[data-theme=\"melancholy\"] .xi-portrait-hearts,.xi-acg-shell[data-theme=\"melancholy\"] .xi-canvas{display:none!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-portrait-dot{border-color:#7fa7c5!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-portrait-dot.on{background:#9ec5e2!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-yuzu-notebook,.xi-acg-shell[data-theme=\"melancholy\"] .xi-adv-box{background:rgba(14,22,31,.95)!important;border:1px solid rgba(158,186,210,.32)!important;outline:none!important;box-shadow:0 14px 34px rgba(2,6,10,.56),inset 0 1px 0 rgba(196,222,242,.12)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-rpg-box,.xi-acg-shell[data-theme=\"melancholy\"] .xi-acg-card{background:var(--card)!important;border:1px solid rgba(158,186,210,.28)!important;outline:none!important;box-shadow:0 12px 28px rgba(2,6,10,.46)!important;border-radius:18px;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-rpg-box:hover,.xi-acg-shell[data-theme=\"melancholy\"] .xi-acg-card:hover{border-color:rgba(176,206,230,.5)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-rpg-box::before,.xi-acg-shell[data-theme=\"melancholy\"] .xi-acg-card::before{display:none!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-adv-nameplate,.xi-acg-shell[data-theme=\"melancholy\"] .xi-gal-brand{background:linear-gradient(135deg,#3c546b,#5a7b98 58%,#779ab8)!important;color:#f4f9fd!important;border:1px solid rgba(206,228,245,.5)!important;clip-path:none;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-adv-text{background:#111c28!important;border:1px solid rgba(145,178,205,.28)!important;color:#d4e0eb!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-yuzu-bm{background:#182735!important;border:1px solid #4c6c86!important;color:#bed2e2!important;box-shadow:0 5px 12px rgba(2,6,10,.4)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-yuzu-bm.on,.xi-acg-shell[data-theme=\"melancholy\"] .xi-tab-btn.on{background:linear-gradient(135deg,#3c546b,#5a7b98)!important;color:#f4f9fd!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-vital-pill,.xi-acg-shell[data-theme=\"melancholy\"] .xi-theme-btn,.xi-acg-shell[data-theme=\"melancholy\"] .xi-portrait-hud,.xi-acg-shell[data-theme=\"melancholy\"] .xi-polaroid-tag,.xi-acg-shell[data-theme=\"melancholy\"] .xi-action{background:#1b2c3a!important;border:1px solid #5a7d99!important;color:#d4e6f3!important;outline:none!important;box-shadow:0 4px 12px rgba(2,6,10,.3)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-phase-name{color:#dbe9f5!important;text-shadow:0 2px 14px rgba(128,172,208,.35);font-family:\"Songti SC\",\"STSong\",serif;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-sync-orb{background:radial-gradient(circle,rgba(96,134,166,.22),rgba(12,18,26,.92))!important;border:2px solid #7397b3!important;color:#e2effa!important;box-shadow:0 8px 18px rgba(2,6,10,.35)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-sync-orb::before{border-color:#7b9db7!important;animation:none!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .bar-track{background:#213242!important;border:1px solid #496982!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .bar-fill{background:linear-gradient(90deg,#4b6882,#7ea4c2 62%,#b5d4ec)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .organ-mini,.xi-acg-shell[data-theme=\"melancholy\"] .xi-organ-thumb{background:#14202c!important;border-color:#49647c!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-polaroid-back{background:transparent!important;border:none!important;outline:none!important;box-shadow:none!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-portrait-slot.has-img>img{animation:none!important;transform:none!important;transition:opacity .22s ease!important;filter:saturate(.9) contrast(1.03) drop-shadow(0 18px 28px rgba(3,8,14,.78));}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);z-index:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-puddle-aura{display:block;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-fog-layer,.xi-acg-shell[data-theme=\"melancholy\"] .melan-vignette,.xi-acg-shell[data-theme=\"melancholy\"] .melan-quotes-layer{display:block;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-rain{display:block;position:fixed;left:var(--xi-scene-x);top:var(--xi-scene-y);width:var(--xi-scene-w);height:var(--xi-scene-h);z-index:12;opacity:.6;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-quotes-layer{z-index:2;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-fog-quote{max-width:92%;font-size:clamp(12px,1.2vw,22px);opacity:0;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-click-ripple{position:fixed;z-index:9999;}\n.xi-acg-shell[data-theme=\"melancholy\"] .melan-ink{font-style:italic;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-yuzu-watermark{display:none!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-phase-track{background:linear-gradient(90deg,#4b6882,#7ea4c2 62%,#b5d4ec)!important;border-color:#7296b1!important;box-shadow:0 3px 10px rgba(3,8,14,.5)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-phase-knob{border-color:#a9cee6!important;box-shadow:0 0 0 3px rgba(94,130,158,.35),0 5px 12px rgba(2,6,10,.45)!important;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-sync-orb svg circle:last-child{stroke:#a9cee6;}\n.xi-acg-shell[data-theme=\"melancholy\"] .xi-yan-toast{background:#132331;border:1px solid #6388a5;color:#deedf7;box-shadow:0 12px 32px rgba(0,0,0,.48);}\n.xi-acg-shell[data-theme=\"melancholy\"][data-melan-motion=\"off\"] *,.xi-acg-shell[data-theme=\"melancholy\"][data-melan-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"melancholy\"][data-melan-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"melancholy\"][data-melan-motion=\"off\"] .melan-quotes-layer,.xi-acg-shell[data-theme=\"melancholy\"][data-melan-motion=\"off\"] .melan-rain,.xi-acg-shell[data-theme=\"melancholy\"][data-melan-motion=\"off\"] .melan-click-ripple{display:none!important;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"melancholy\"]:not([data-yan-motion=\"on\"]) *,.xi-acg-shell[data-theme=\"melancholy\"]:not([data-yan-motion=\"on\"]) *::before,.xi-acg-shell[data-theme=\"melancholy\"]:not([data-yan-motion=\"on\"]) *::after{animation:none!important;transition:none!important;} .xi-acg-shell[data-theme=\"melancholy\"]:not([data-yan-motion=\"on\"]) .melan-quotes-layer,.xi-acg-shell[data-theme=\"melancholy\"]:not([data-yan-motion=\"on\"]) .melan-rain,.xi-acg-shell[data-theme=\"melancholy\"]:not([data-yan-motion=\"on\"]) .melan-click-ripple{display:none!important;}}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"melancholy\"][data-xi-scene-root]{top:calc(var(--xi-scene-y) + var(--xi-stage-h) + 48px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h) - 48px)!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"melancholy\"][data-xi-scene-root] .xi-left-col{bottom:calc(var(--xi-adv-bottom) - 48px)!important;}\n"
    var SOFT_SISTER_CSS = ".xi-acg-shell[data-theme=\"soft_sister\"]{\n    --ink: #3c2a5c;\n    --ink2: #6d5894;\n    --mute: #9a86be;\n    --pink: #8c68ea;\n    --honey: #b694ff;\n    --peach: #c88eff;\n    --sky: #84b4ff;\n    --card: rgba(253, 251, 255, .95);\n    --card-edge: #dfd0ff;\n    --card-shadow: 0 7px 0 rgba(154, 122, 232, .22), 0 14px 30px rgba(126, 92, 214, .14);\n    --card-shadow-hover: 0 9px 0 rgba(140, 102, 232, .3), 0 18px 36px rgba(126, 92, 214, .2);\n    --stitch: rgba(154, 118, 238, .44);\n    --slot-bg: #f6f0ff;\n    --xc8: #f2ebff;\n    --xc16: rgba(154, 120, 234, .38);\n    --xc19: #fdfbff;\n    --xc21: rgba(154, 120, 234, .48);\n    --title-shadow: 0 2px 0 #ffffff, 0 5px 14px rgba(144, 106, 236, .32);\n    background: #f2ebff;\n    box-shadow:\n      0 22px 58px rgba(118, 86, 206, .24),\n      0 0 0 4px #ffffff,\n      0 0 0 7px rgba(196, 174, 255, .68);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-day{\n    opacity: 1;\n    background:\n      radial-gradient(660px 460px at 14% 4%, rgba(255, 255, 255, .88), transparent 72%),\n      radial-gradient(620px 480px at 88% 92%, rgba(196, 168, 255, .42), transparent 74%),\n      linear-gradient(rgba(154, 122, 236, .11) 1px, transparent 1px) 0 0/30px 30px,\n      linear-gradient(90deg, rgba(154, 122, 236, .11) 1px, transparent 1px) 0 0/30px 30px,\n      linear-gradient(142deg, #f8f4ff 0%, #ede4ff 52%, #e4d8ff 100%);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-clouds{ opacity: .16; }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yuzu-watermark{ font-weight: 900;\n    color: rgba(142, 106, 232, .12);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-stage{\n    position: absolute; inset: 0; z-index: 2; pointer-events: none; user-select: none; overflow: hidden;\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-card{\n    position: absolute;\n    padding: 8px 14px 7px;\n    border-radius: 14px 14px 14px 4px;\n    background: rgba(255, 253, 255, .9);\n    border: 1.5px solid rgba(178, 148, 250, .55);\n    box-shadow: 0 6px 18px rgba(128, 96, 218, .15);\n    color: #5b3e96;\n    font-size: 13.5px; font-weight: 800; letter-spacing: .06em; white-space: nowrap;\n    opacity: 0;\n    animation: softMemoPop var(--mdur, 6.4s) cubic-bezier(.34, 1.56, .64, 1) var(--mdel, 0s) 1 forwards;\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-card::before{\n    content: \"\";\n    position: absolute; top: -6px; left: 50%; width: 34px; height: 11px;\n    transform: translateX(-50%) rotate(-3deg);\n    border-radius: 2px;\n    background: rgba(176, 144, 255, .52);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-card.apricot{\n    background: rgba(246, 240, 255, .92);\n    border-color: rgba(146, 178, 255, .55);\n    color: #4658a6;\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-card.apricot::before{ background: rgba(148, 186, 255, .52); }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-golden-aura{\n    position: absolute; left: 50%; top: 44%; width: 360px; height: 360px;\n    transform: translate(-50%, -50%); z-index: 0; pointer-events: none; opacity: 0;\n    transition: opacity .55s ease;\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-golden-aura{ opacity: calc((.6 + .4 * var(--soft-sweet)) * var(--soft-fx)); }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-bokeh{\n    position: absolute; border-radius: 50%;\n    background: radial-gradient(circle, rgba(255, 255, 255, .92) 0%, rgba(190, 162, 255, .36) 55%, transparent 74%);\n    filter: blur(4px);\n    animation: softBokehDrift var(--bdur, 6.2s) ease-in-out infinite;\n    animation-delay: var(--bdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-mote{\n    position: absolute; width: 6px; height: 6px; border-radius: 50%;\n    background: #ffffff; box-shadow: 0 0 10px rgba(154, 118, 255, .95);\n    animation: softMoteFloat var(--fdur, 7s) ease-in-out infinite;\n    animation-delay: var(--fdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-click-candy{\n    position: fixed; pointer-events: none; z-index: 9999; font-weight: 900;\n    color: #8c64eb; text-shadow: 0 2px 0 #ffffff, 0 0 10px rgba(168, 134, 255, .75);\n    animation: softCandyPop 920ms cubic-bezier(.34, 1.56, .64, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-gal-brand{ border-radius: 99px;\n    background: linear-gradient(135deg, #8864eb, #ab88ff 58%, #90b8ff); color: #ffffff; font-weight: 900; border: 2px solid #ffffff;\n    box-shadow: 0 4px 14px rgba(136, 100, 235, .36);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-vital-pill{ border-radius: 99px;\n    background: #ffffff; border: 1.5px solid #d9c8ff; font-weight: 800; color: var(--ink);\n    box-shadow: 0 3px 8px rgba(136, 102, 224, .12);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-vital-pill.hot-pill{\n    background: linear-gradient(135deg, #916cee, #b694ff);\n    border-color: #ffffff; color: #fff;\n    box-shadow: 0 4px 12px rgba(142, 104, 238, .34);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-theme-btn{ font-weight: 800; border-radius: 99px;\n    border: 2px solid #ffffff; background: linear-gradient(135deg, #ede4ff, #e4ecff); color: #4a3478;\n    box-shadow: 0 4px 14px rgba(142, 108, 228, .24);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-toast{\n    position: absolute; top: 56px; right: 56px; z-index: 20; max-width: 340px;\n    padding: 12px 16px; border-radius: 18px;\n    background: rgba(252, 249, 255, .98);\n    border: 2.5px solid #cab2ff;\n    color: #412c6b; font-size: 12.5px; font-weight: 800; line-height: 1.68;\n    box-shadow: 0 12px 32px rgba(132, 96, 224, .28);\n    opacity: 0; transform: translateY(-6px) scale(.95); pointer-events: none;\n    transition: opacity 220ms ease, transform 280ms var(--spring);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-toast.show{ opacity: 1; transform: translateY(0) scale(1); }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-polaroid-back{ border-radius: 22px;\n    background: linear-gradient(160deg, #ffffff, #efe6ff 66%, #e4efff);\n    border: 3px solid #ffffff; outline: 2px dashed rgba(154, 120, 238, .48); outline-offset: -9px; box-shadow: 0 16px 34px rgba(132, 98, 224, .22);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-polaroid-tag{\n    background: linear-gradient(135deg, #8b68eb, #a88cff); color: #fff; border: 2px solid #ffffff; font-weight: 900; border-radius: 99px;\n    box-shadow: 0 4px 12px rgba(136, 100, 235, .36);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-portrait-slot img{\n    filter: drop-shadow(0 14px 26px rgba(126, 94, 214, .26)) drop-shadow(0 0 3px #ffffff);\n    }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-portrait-hud{ border-radius: 99px; background: rgba(255, 255, 255, .94);\n    border: 2px solid #d9c8ff; box-shadow: 0 6px 18px rgba(132, 98, 224, .2);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-box{ border-radius: 20px;\n    background: var(--card); border: 2px solid var(--card-edge);\n    outline: 1.5px dashed var(--stitch); outline-offset: -7px;\n    box-shadow: var(--card-shadow);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-nameplate{ border-radius: 99px; border: 2px solid #ffffff;\n    background: linear-gradient(135deg, #8b68eb, #9cb8ff); color: #fff; font-weight: 900;\n    box-shadow: 0 4px 12px rgba(136, 100, 235, .36);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-text{ border-radius: 14px;\n    background: linear-gradient(135deg, #f7f2ff, #eef3ff);\n    border: 1.5px solid #dcd0ff; color: var(--ink); font-weight: 700;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yuzu-notebook{ background: rgba(252, 249, 255, .94); border: 2.5px solid #dcd0ff;\n    outline: 1.8px dashed rgba(154, 120, 238, .44); outline-offset: -9px; border-radius: 24px;\n    box-shadow: 0 10px 0 rgba(164, 134, 240, .22), 0 18px 40px rgba(126, 94, 214, .18);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yuzu-bm{ border-radius: 0 14px 14px 0;\n    background: #ffffff; border: 2px solid #d9c8ff; border-left: none;\n    color: var(--ink2); font-weight: 900;\n    box-shadow: 4px 4px 0 rgba(154, 122, 232, .25);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yuzu-bm.on{ background: linear-gradient(180deg, #8b68eb, #a490ff); color: #fff !important; border-color: #ffffff;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-rpg-box,.xi-acg-shell[data-theme=\"soft_sister\"] .xi-acg-card{ background: var(--card); border: 1.8px solid var(--card-edge);\n    border-radius: 18px;\n    box-shadow: var(--card-shadow);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-acg-card{;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-acg-card::after{ color: #a88cff;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-phase-name{ font-weight: 900;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-honey-title{\n    background: linear-gradient(90deg, #7550e6 0%, #a884ff 50%, #72a4ff 100%);\n    background-size: 200% 100%;\n    -webkit-background-clip: text;\n    background-clip: text;\n    color: transparent !important;\n    filter: drop-shadow(0 2px 0 #ffffff) drop-shadow(0 4px 10px rgba(136, 100, 235, .28));\n    animation: softShimmer 4.5s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .mc{ display: inline-block; white-space: pre; }\n.xi-acg-shell[data-theme=\"soft_sister\"] .mc.sweet{\n    color: #8258e6;\n    font-weight: 900;\n    animation: softCharBounce var(--mdur, 3.0s) ease-in-out infinite;\n    animation-delay: var(--mdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-sync-orb{\n    border-radius: 50%; background: linear-gradient(135deg, #f6f0ff, #e8eeff); border: 2.5px solid #b494ff;\n    font-weight: 900; color: #6e48db;\n    box-shadow: 0 4px 14px rgba(142, 106, 236, .26);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-sync-orb::before{ border-radius: 50%; border: 2px dashed #c4acff;\n    animation: xiSpinSlow 16s linear infinite;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .bar-track{ border-radius: 99px; background: #eee6ff; border: 1.5px solid #d9c8ff;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .bar-fill{ border-radius: 99px;\n    background: linear-gradient(90deg, #8660ec, #b090ff 56%, #9ac2ff 100%);\n    background-size: 200% 100%;\n    animation: softShimmer 3.6s linear infinite;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .organ-mini{ border-radius: 14px;\n    background: #faf7ff; border: 1.5px solid #dfd2ff;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-organ-thumb{ border-radius: 12px;\n    border: 2px solid #ffffff; box-shadow: 0 3px 10px rgba(136, 102, 224, .22); background: #f2ebff;}\n@keyframes softMemoPop{\n    0% { opacity: 0; transform: scale(.55) rotate(var(--qrot, -4deg)) translateY(10px); }\n    14% { opacity: .94; transform: scale(1.06) rotate(var(--qrot, -4deg)) translateY(-2px); }\n    24% { opacity: .9; transform: scale(1) rotate(var(--qrot, -4deg)) translateY(0px); }\n    52% { opacity: .88; transform: scale(1) rotate(calc(var(--qrot, -4deg) + 2deg)) translateY(-5px); }\n    82% { opacity: .82; transform: scale(1) rotate(var(--qrot, -4deg)) translateY(-2px); }\n    100% { opacity: 0; transform: scale(.72) rotate(var(--qrot, -4deg)) translateY(-14px); }\n  }\n@keyframes softBokehDrift{\n    0%, 100% { transform: translate(0, 0) scale(1); opacity: .65; }\n    50% { transform: translate(8px, -12px) scale(1.1); opacity: .95; }\n  }\n@keyframes softMoteFloat{\n    0%, 100% { transform: translateY(0) translateX(0); opacity: .35; }\n    50% { transform: translateY(-28px) translateX(10px); opacity: .95; }\n  }\n@keyframes softShimmer{\n    0%, 100% { background-position: 0% 50%; }\n    50% { background-position: 100% 50%; }\n  }\n@keyframes softCharBounce{\n    0%, 70%, 100% { transform: translateY(0) scale(1); }\n    82% { transform: translateY(-3px) scale(1.1); }\n  }\n@keyframes softSquish{\n    0% { transform: scale(1); }\n    35% { transform: scale(1.1, 0.92); }\n    70% { transform: scale(0.95, 1.06); }\n    100% { transform: scale(1); }\n  }\n@keyframes softCandyPop{\n    0% { opacity: 1; transform: translate(-50%, -50%) scale(.5); }\n    100% { opacity: 0; transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.3) rotate(var(--tr)); }\n  }\n.xi-acg-shell[data-theme=\"soft_sister\"]{--soft-sweet:.45;--soft-fx:1;--panel:#f6f0ff;--tabs-bg:#f6f0ff;--mask:rgba(60,42,92,.3);--xc0:#7952af;--xc1:#756186;--xc2:#756186;--xc4:#3c2a5c;--xc5:#5a4096;--xc8:#f2ebff;--xc10:#7956a8;--xc13:#7653b2;--xc14:#8650ae;--xc17:#6d5894;--xc19:#fdfbff;--xc27:#614a9a;--mute:#756186;color-scheme:light;caret-color:#614a9a;scrollbar-color:#b59adb #f6f0ff;}\n.xi-acg-shell[data-theme=\"soft_sister\"] ::selection{background:#dbcaff;color:#3c2a5c;}\n.xi-acg-shell[data-theme=\"soft_sister\"] :focus-visible{outline:2px solid #7750b6;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-scene{background:#f2ebff!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-day{opacity:1!important;background:radial-gradient(660px 460px at 14% 4%,rgba(255,255,255,.88),transparent 72%),radial-gradient(620px 480px at 88% 92%,rgba(196,168,255,.42),transparent 74%),linear-gradient(rgba(154,122,236,.11) 1px,transparent 1px) 0 0/30px 30px,linear-gradient(90deg,rgba(154,122,236,.11) 1px,transparent 1px) 0 0/30px 30px,linear-gradient(142deg,#f8f4ff,#ede4ff 52%,#e4d8ff)!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-sky{opacity:0!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-light{opacity:.12;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-tint{background:radial-gradient(ellipse at 8% 0%,rgba(176,152,255,.2),transparent 70%),radial-gradient(ellipse at 96% 100%,rgba(198,140,255,.2),transparent 70%);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yuzu-notebook{background:rgba(252,249,255,.96)!important;box-shadow:0 10px 0 rgba(164,134,240,.22),0 18px 40px rgba(126,94,214,.18)!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-box{background:rgba(253,251,255,.97)!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-adv-nameplate{background:linear-gradient(135deg,#8b68eb,#9cb8ff)!important;clip-path:none;border-radius:99px;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yuzu-bm.on{background:linear-gradient(180deg,#8864eb,#a88cff)!important;color:white!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .bar-fill{background:linear-gradient(90deg,#916cee,#b694ff,#90b8ff)!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-phase-name{color:#7750c0!important;text-shadow:0 2px 0 white,0 4px 10px rgba(136,100,235,.28);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-honey-title{background:none;color:#7750c0!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-honey-title{filter:drop-shadow(0 3px 8px rgba(136,100,235,.2));text-shadow:none;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-honey-title .mc{text-shadow:none;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-honey-title .mc:not(.sweet){background:linear-gradient(90deg,#7550e6,#a884ff 50%,#72a4ff);background-size:200% 100%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:softShimmer 4.5s ease-in-out infinite;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .mc{font-size:inherit;line-height:inherit;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);z-index:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-golden-aura{width:96%;height:auto;aspect-ratio:1;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-portrait-slot.has-img>img{animation:none!important;transform:none!important;transition:opacity .22s ease!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-card.soft-static-memo{opacity:.88;animation:none;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-yan-toast{background:rgba(252,249,255,.98);border:2.5px solid #cab2ff;color:#412c6b;border-radius:18px;box-shadow:0 12px 32px rgba(132,96,224,.28);}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-theme-btn.soft-squish{animation:softSquish 420ms ease-out;}\n.xi-acg-shell[data-theme=\"soft_sister\"] .xi-theme-btn.soft-squish-alt{animation:softSquishAlt 420ms ease-out;}\n@keyframes softSquishAlt{0%,100%{transform:scale(1);}35%{transform:scale(1.1,.92);}70%{transform:scale(.98,1.04);}}\n.xi-acg-shell[data-theme=\"soft_sister\"][data-soft-motion=\"off\"] *,.xi-acg-shell[data-theme=\"soft_sister\"][data-soft-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"soft_sister\"][data-soft-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"soft_sister\"][data-soft-motion=\"off\"] .soft-memo-card{opacity:.88;}\n.xi-acg-shell[data-theme=\"soft_sister\"][data-soft-motion=\"off\"] .soft-click-candy{display:none!important;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"soft_sister\"]:not([data-yan-motion=\"on\"]) *,.xi-acg-shell[data-theme=\"soft_sister\"]:not([data-yan-motion=\"on\"]) *::before,.xi-acg-shell[data-theme=\"soft_sister\"]:not([data-yan-motion=\"on\"]) *::after{animation:none!important;transition:none!important;} .xi-acg-shell[data-theme=\"soft_sister\"]:not([data-yan-motion=\"on\"]) .soft-memo-card{opacity:.88;} .xi-acg-shell[data-theme=\"soft_sister\"]:not([data-yan-motion=\"on\"]) .soft-click-candy{display:none!important;}}\n@media(max-width:1099px){.xi-acg-shell[data-theme=\"soft_sister\"] .soft-memo-card{font-size:12px;padding:6px 9px;}}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"soft_sister\"][data-xi-scene-root]{top:calc(var(--xi-scene-y) + var(--xi-stage-h) + 48px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h) - 48px)!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"soft_sister\"][data-xi-scene-root] .xi-left-col{bottom:calc(var(--xi-adv-bottom) - 48px)!important;}\n"
    var SCHEMING_CSS = ".xi-acg-shell[data-theme=\"scheming\"]{--ink:#f9eef6;--ink2:#d6c4d8;--mute:#b09ab4;--pink:#ff6ba6;--sky:#5cc6ff;--card:rgba(32,24,56,.93);--card-edge:rgba(255,155,205,.42);--card-shadow:0 6px 0 rgba(0,0,0,.38),0 12px 28px rgba(0,0,0,.46);--card-shadow-hover:0 8px 0 rgba(255,93,158,.28),0 14px 32px rgba(0,0,0,.55);--stitch:rgba(255,140,195,.36);--panel:#1c1532;--panel-shadow:0 24px 60px rgba(0,0,0,.65);--mask:rgba(6,4,16,.68);--tabs-bg:rgba(28,21,50,.94);--slot-bg:rgba(30,22,52,.88);--frame:rgba(255,180,215,.35);--btn-shadow:0 4px 0 rgba(0,0,0,.42);--title-shadow:0 0 18px rgba(255,107,157,.55),0 2px 0 rgba(0,0,0,.45);color-scheme:dark;background:#15102b!important;box-shadow:0 20px 52px rgba(0,0,0,.62),inset 0 0 0 2px rgba(255,175,215,.32);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-day{opacity:0;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-sky{opacity:1;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-clouds{opacity:.07;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-light{opacity:.35;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yuzu-watermark{color:rgba(255,140,195,.09);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-meteor{animation:xiMeteor 8s ease-in 1.5s infinite;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yuzu-notebook{background:rgba(26,20,46,.92);box-shadow:0 8px 0 rgba(0,0,0,.42),0 18px 38px rgba(0,0,0,.52);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-polaroid-back{background:linear-gradient(160deg,rgba(45,32,76,.8),rgba(255,93,158,.18));border-color:rgba(255,255,255,.28);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-adv-box{background:rgba(24,18,46,.93);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-portrait-slot.has-img img{filter:drop-shadow(0 14px 28px rgba(0,0,0,.62)) drop-shadow(0 0 12px rgba(255,107,157,.32));}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-portrait-hud{background:rgba(24,18,44,.78);border-color:rgba(255,255,255,.18);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-theme-ico{transform:rotate(360deg);}\n.xi-acg-shell[data-theme=\"scheming\"]{--xc0:#ff8c99;--xc1:#8f7c8e;--xc2:#b6a3b4;--xc3:rgba(31,24,48,0.78);--xc4:#f6ecf4;--xc5:#7fd2f5;--xc6:rgba(255,255,255,0.205);--xc7:rgba(255,255,255,0.056);--xc8:rgba(255,255,255,0.037);--xc9:#c9bcff;--xc10:#ffb8d6;--xc11:#f6d58e;--xc12:rgba(255,255,255,0.093);--xc13:#ff9ec6;--xc14:#ff9aab;--xc15:rgba(31,24,48,0.85);--xc16:rgba(255,255,255,0.186);--xc17:#dccddb;--xc18:rgba(255,255,255,0.065);--xc19:#1f1830;--xc20:rgba(255,255,255,0.14);--xc21:rgba(255,255,255,0.167);--xc22:rgba(255,255,255,0.074);--xc23:#8ae6b8;--xc24:rgba(255,255,255,0.149);--xc25:#7fb2ff;--xc26:rgba(255,255,255,0.26);--xc27:#a2defa;--xc28:rgba(255,255,255,0.046);--xc29:rgba(255,255,255,0.028);--xc30:rgba(255,255,255,0.112);--xc31:rgba(255,255,255,0.084);--xc32:rgba(255,255,255,0.13);--xc33:#ff8fba;--xc34:rgba(180,160,190,0.14);--xc35:#8fe3f0;--xc36:rgba(31,24,48,0.55);--xc37:rgba(0,0,0,0.28);--xc38:rgba(0,0,0,0.2);--xc39:rgba(255,255,255,0.232);--xc40:rgba(31,24,48,0.75);--xc41:rgba(40,31,62,0.78)}\n.xi-acg-shell[data-theme=\"scheming\"]{\n    --ink: #ebf5ff;\n    --ink2: #a8c4e4;\n    --mute: #6d8db3;\n    --pink: #5cc8ff;\n    --silver: #d4eaff;\n    --sky: #7ee2ff;\n    --card: rgba(9, 20, 40, .88);\n    --card-edge: rgba(168, 214, 255, .44);\n    --card-shadow: 0 6px 0 rgba(3, 8, 18, .72), 0 14px 36px rgba(0, 0, 0, .78), inset 0 1px 0 rgba(212, 234, 255, .24);\n    --card-shadow-hover: 0 8px 0 rgba(14, 44, 92, .56), 0 16px 40px rgba(0, 0, 0, .85), inset 0 1px 0 rgba(126, 226, 255, .42);\n    --stitch: rgba(154, 210, 255, .28);\n    --slot-bg: rgba(7, 16, 32, .88);\n    --xc8: rgba(16, 36, 68, .72);\n    --xc16: rgba(150, 206, 255, .28);\n    --xc19: rgba(11, 24, 48, .94);\n    --xc21: rgba(150, 206, 255, .42);\n    --title-shadow: 0 0 18px rgba(92, 200, 255, .58), 0 2px 6px rgba(2, 8, 20, .88);\n    background: #050c19;\n    box-shadow:\n      0 26px 72px rgba(0, 0, 0, .9),\n      0 0 48px rgba(56, 152, 255, .2),\n      inset 0 0 0 1.5px rgba(176, 220, 255, .46),\n      inset 0 0 96px rgba(14, 54, 118, .38);\n  }\n.xi-acg-shell[data-theme=\"scheming\"]{\n    --tint: rgba(56, 168, 255, calc(.16 + .20 * var(--schem-dom)));\n    --phase-col: #5cc8ff;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-day{ opacity: 0; }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-sky{\n    opacity: 1;\n    background:\n      radial-gradient(680px 440px at 20% 0%, rgba(92, 196, 255, .24), transparent 72%),\n      radial-gradient(560px 480px at 85% 92%, rgba(36, 98, 206, .24), transparent 72%),\n      linear-gradient(156deg, #040a16 0% 46%, #0b1c38 100%);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-clouds{\n    opacity: .06;\n    background: repeating-linear-gradient(108deg, rgba(168, 224, 255, .26) 0 2px, transparent 2px 58px);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-layer{\n    position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0; transition: opacity .6s ease;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-layer{ opacity: calc((.58 + .42 * var(--schem-dom)) * var(--schem-fx)); }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-corner{\n    position: absolute; width: 320px; height: 320px;\n    filter: drop-shadow(0 0 8px rgba(126, 226, 255, .36));\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-corner.tl{ top: -18px; left: -18px; }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-corner.tr{ top: -18px; right: -18px; transform: scaleX(-1); }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-strings{\n    position: absolute; inset: 0; width: 100%; height: 100%;\n    animation: schemStringSway 7.5s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yuzu-watermark{\n    font-family: \"Songti SC\", \"STSong\", \"Georgia\", serif;\n    color: rgba(168, 218, 255, .09);\n    text-shadow: 0 0 28px rgba(76, 198, 255, .22);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-quote-stage{\n    position: absolute; inset: 0; z-index: 2; pointer-events: none; user-select: none; overflow: hidden;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-float-q{\n    position: absolute; white-space: nowrap;\n    font-family: \"Songti SC\", \"STSong\", \"KaiTi\", \"Georgia\", serif;\n    font-weight: 800; letter-spacing: .16em;\n    color: rgba(196, 232, 255, .64);\n    text-shadow: 0 0 16px rgba(92, 200, 255, .65), 0 0 32px rgba(42, 118, 232, .45);\n    opacity: 0;\n    animation: schemQuoteFade var(--qdur, 6.2s) ease-in-out var(--qdel, 0s) 1 forwards;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-float-q.ice{\n    color: rgba(132, 226, 255, .68);\n    text-shadow: 0 0 18px rgba(92, 210, 255, .82), 0 0 34px rgba(196, 236, 255, .36);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-vignette{\n    position: absolute; inset: 0; z-index: 12; pointer-events: none; opacity: 0; transition: opacity .6s ease;\n    background: radial-gradient(ellipse at 42% 48%, transparent 50%, rgba(6, 22, 52, .38) 84%, rgba(2, 6, 14, .82) 100%);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-vignette{ opacity: calc((.62 + .38 * var(--schem-dom)) * var(--schem-fx)); }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-halo{\n    position: absolute; left: 50%; top: 45%; width: 350px; height: 350px;\n    transform: translate(-50%, -50%); z-index: 0; pointer-events: none; opacity: 0;\n    transition: opacity .55s ease;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-halo{\n    opacity: calc((.45 + .55 * var(--schem-dom)) * var(--schem-fx));\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-web-svg{\n    position: absolute; inset: 0; width: 100%; height: 100%;\n    filter: drop-shadow(0 0 12px rgba(102, 208, 255, .52));\n    animation: schemWebPulse 5.4s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-ripple-ring{\n    position: absolute; inset: 14px; border-radius: 50%;\n    border: 1.4px solid rgba(164, 222, 255, .52);\n    box-shadow: 0 0 18px rgba(76, 198, 255, .36);\n    animation: schemHaloExpand 4.6s cubic-bezier(.16, .64, .34, 1) infinite;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-ripple-ring.r2{ animation-delay: 2.3s; border-style: dashed; border-color: rgba(126, 226, 255, .42); }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-click-ripple{\n    position: fixed; pointer-events: none; z-index: 9999; width: 48px; height: 48px; border-radius: 50%;\n    border: 1.5px solid rgba(186, 232, 255, .9);\n    box-shadow: 0 0 18px rgba(76, 204, 255, .75);\n    animation: schemRippleOut 760ms cubic-bezier(.16, .84, .34, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-click-spark{\n    position: fixed; pointer-events: none; z-index: 9999; font-size: 14px; font-weight: 900;\n    color: #d8f2ff; text-shadow: 0 0 12px rgba(92, 204, 255, .95);\n    animation: schemSparkFloat 900ms cubic-bezier(.22, 1, .36, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-gal-brand{\n    font-family: \"Songti SC\", \"STSong\", \"Georgia\", serif;\n    background: linear-gradient(135deg, #0c2348, #1f5ba8 58%, #63ccff);\n    border: 1px solid rgba(196, 232, 255, .65);\n    box-shadow: 0 4px 18px rgba(56, 168, 255, .42);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-vital-pill.hot-pill{\n    border-color: rgba(154, 224, 255, .75);\n    background: linear-gradient(135deg, rgba(24, 78, 152, .68), rgba(92, 204, 255, .28));\n    color: #ecf8ff;\n    box-shadow: 0 0 14px rgba(92, 204, 255, .3);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-theme-btn{\n    background: linear-gradient(135deg, rgba(10, 26, 54, .95), rgba(26, 70, 132, .84));\n    border-color: rgba(174, 224, 255, .72);\n    color: #dff3ff;\n    box-shadow: 0 0 16px rgba(92, 204, 255, .28);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-toast{\n    position: absolute; top: 56px; right: 56px; z-index: 20; max-width: 345px;\n    padding: 12px 16px; border-radius: 12px;\n    background: linear-gradient(135deg, rgba(6, 16, 34, .97), rgba(16, 42, 82, .94));\n    border: 1.5px solid rgba(168, 224, 255, .75);\n    color: #e8f5ff; font-family: \"Songti SC\", \"STSong\", \"Georgia\", serif; font-size: 13px; line-height: 1.7;\n    box-shadow: 0 14px 38px rgba(0,0,0,.84), 0 0 24px rgba(76, 198, 255, .36);\n    opacity: 0; transform: translateY(-6px) scale(.97); pointer-events: none;\n    transition: opacity 220ms ease, transform 280ms var(--spring);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-toast.show{ opacity: 1; transform: translateY(0) scale(1); }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-polaroid-back{\n    background: linear-gradient(158deg, rgba(10, 24, 48, .9), rgba(34, 92, 178, .22) 66%, rgba(168, 224, 255, .14));\n    border-color: rgba(168, 218, 255, .56);\n    outline-color: rgba(92, 204, 255, .36);\n    transform: rotate(-3deg);\n    box-shadow: 0 18px 42px rgba(0, 0, 0, .82), 0 0 32px rgba(76, 198, 255, .24);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-polaroid-tag{\n    background: linear-gradient(135deg, #0e2c5c, #246ec4 58%, #6fd4ff);\n    border: 1px solid rgba(206, 238, 255, .75);\n    box-shadow: 0 4px 16px rgba(76, 198, 255, .44);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-portrait-slot img{\n    filter:\n      drop-shadow(0 16px 34px rgba(2, 6, 16, .92))\n      drop-shadow(0 0 22px rgba(76, 196, 255, calc(.28 + .32 * var(--schem-dom))))\n      drop-shadow(0 0 4px rgba(214, 240, 255, .36));\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-portrait-hud{\n    background: rgba(8, 20, 42, .9); border-color: rgba(164, 218, 255, .58);\n    box-shadow: 0 8px 24px rgba(0,0,0,.78), 0 0 16px rgba(76, 198, 255, .28);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-adv-nameplate{\n    font-family: \"Songti SC\", \"STSong\", \"Georgia\", serif;\n    background: linear-gradient(135deg, #0d2a58, #236bc4 58%, #6ad4ff);\n    box-shadow: 0 4px 16px rgba(76, 198, 255, .44);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yuzu-notebook{\n    background: rgba(7, 17, 34, .86);\n    backdrop-filter: blur(10px);\n    box-shadow: 0 10px 0 rgba(3, 8, 18, .72), 0 22px 52px rgba(0, 0, 0, .82), inset 0 1px 0 rgba(206, 236, 255, .2);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .xi-rpg-box:hover,.xi-acg-shell[data-theme=\"scheming\"] .xi-acg-card:hover{\n    transform: translateY(-2px);\n    box-shadow: var(--card-shadow-hover);\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .schem-silver-title{\n    background: linear-gradient(100deg, #74bfff 0%, #f2faff 36%, #5ec8ff 64%, #d2ecff 100%);\n    background-size: 220% 100%;\n    -webkit-background-clip: text;\n    background-clip: text;\n    color: transparent !important;\n    filter: drop-shadow(0 0 12px rgba(92, 204, 255, .5));\n    animation: schemSilverFlow 5.0s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"scheming\"] .kc{ display: inline-block; white-space: pre; }\n.xi-acg-shell[data-theme=\"scheming\"] .kc.ice{\n    color: #9be8ff;\n    font-weight: 900;\n    text-shadow: 0 0 12px rgba(92, 204, 255, .85), 0 0 22px rgba(42, 124, 236, .48);\n    animation: schemGlint var(--gdur, 4.2s) ease-in-out infinite;\n    animation-delay: var(--gdel, 0s);\n  }\n@keyframes schemQuoteFade{\n    0% { opacity: 0; transform: translateY(12px) rotate(var(--qrot, -5deg)) scale(.95); }\n    18% { opacity: .88; transform: translateY(0px) rotate(var(--qrot, -5deg)) scale(1.01); }\n    74% { opacity: .76; transform: translateY(-8px) rotate(var(--qrot, -5deg)) scale(1); }\n    100% { opacity: 0; transform: translateY(-20px) rotate(var(--qrot, -5deg)) scale(.97); }\n  }\n@keyframes schemStringSway{\n    0%, 100% { transform: translateX(0px); }\n    50% { transform: translateX(6px); }\n  }\n@keyframes schemWebPulse{\n    0%, 100% { transform: scale(0.98) rotate(0deg); opacity: .78; }\n    50% { transform: scale(1.03) rotate(3deg); opacity: 1; }\n  }\n@keyframes schemHaloExpand{\n    0% { opacity: 0; transform: scale(.65); }\n    24% { opacity: .72; }\n    100% { opacity: 0; transform: scale(1.24); }\n  }\n@keyframes schemSilverFlow{\n    0%, 100% { background-position: 0% 50%; }\n    50% { background-position: 100% 50%; }\n  }\n@keyframes schemGlint{\n    0%, 72%, 100% { opacity: .86; filter: brightness(1); }\n    84% { opacity: 1; filter: brightness(1.3); }\n  }\n@keyframes schemBtnPulse{\n    0% { transform: scale(1); }\n    40% { transform: scale(1.06); }\n    100% { transform: scale(1); }\n  }\n@keyframes schemRippleOut{\n    0% { opacity: .95; transform: translate(-50%, -50%) scale(.35); }\n    100% { opacity: 0; transform: translate(-50%, -50%) scale(2.15); }\n  }\n@keyframes schemSparkFloat{\n    0% { opacity: 1; transform: translate(-50%, -50%) scale(.75); }\n    100% { opacity: 0; transform: translate(-50%, -155%) scale(1.18); }\n  }\n.xi-acg-shell[data-theme=\"scheming\"]{--schem-dom:.42;--schem-fx:1;--panel:#091428;--tabs-bg:#091428;--mask:rgba(2,6,14,.75);--xc0:#a8d6ff;--xc1:#a8bed8;--xc2:#adc7e5;--xc4:#ebf5ff;--xc5:#7ee2ff;--xc8:rgba(16,36,68,.72);--xc10:#c4e8ff;--xc13:#88d9ff;--xc14:#a8d6ff;--xc17:#bed3eb;--xc19:#0b1830;--xc27:#8edfff;--mute:#a8bed8;color-scheme:dark;caret-color:#c4e8ff;scrollbar-color:#44729f #091428;}\n.xi-acg-shell[data-theme=\"scheming\"] ::selection{background:#24588b;color:#ebf5ff;}\n.xi-acg-shell[data-theme=\"scheming\"] :focus-visible{outline:2px solid #a8deff;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-scene{background:#050c19!important;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-light{opacity:.2;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yuzu-notebook{background:rgba(7,16,32,.96)!important;border-color:rgba(168,214,255,.44);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-adv-box{background:rgba(9,20,40,.97)!important;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-adv-text{background:rgba(12,30,57,.9);border-color:rgba(150,206,255,.35);font-family:\"Songti SC\",\"STSong\",\"KaiTi\",\"Georgia\",serif;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yuzu-bm.on{background:linear-gradient(180deg,#24558e,#367eae)!important;color:#ebf5ff!important;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-phase-name{font-family:\"Songti SC\",\"STSong\",\"Georgia\",serif;font-style:italic;color:#d4eaff!important;text-shadow:0 2px 6px rgba(2,8,20,.88);}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-silver-title .kc:not(.ice){background:linear-gradient(100deg,#74bfff,#f2faff 36%,#5ec8ff 64%,#d2ecff);background-size:220% 100%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:schemSilverFlow 5s ease-in-out infinite;}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-silver-title{background:none;color:#d4eaff!important;}\n.xi-acg-shell[data-theme=\"scheming\"] .bar-fill{background:linear-gradient(90deg,#23538c,#5cc8ff,#d4eaff)!important;}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);z-index:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-portrait-fx .schem-web-halo{width:94%;height:auto;aspect-ratio:1;}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-vignette{position:fixed;inset:auto;left:var(--xi-scene-x,0px);top:var(--xi-scene-y,0px);width:var(--xi-scene-w,100vw);height:var(--xi-scene-h,100vh);z-index:0;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-portrait-slot.has-img>img{animation:none!important;transform:none!important;transition:opacity .22s ease!important;}\n.xi-acg-shell[data-theme=\"scheming\"] .kc{font-size:inherit;line-height:inherit;}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-float-q .kc{color:inherit;}\n.xi-acg-shell[data-theme=\"scheming\"] .schem-float-q.schem-static-q{opacity:.55;animation:none;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-yan-toast{background:linear-gradient(135deg,#061022,#102a52);border-color:#a8e0ff;color:#e8f5ff;box-shadow:0 14px 38px rgba(0,0,0,.84),0 0 24px rgba(76,198,255,.36);}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-theme-btn.schem-pulse{animation:schemBtnPulse 420ms ease-out;}\n.xi-acg-shell[data-theme=\"scheming\"] .xi-theme-btn.schem-pulse-alt{animation:schemBtnPulseAlt 420ms ease-out;}\n@keyframes schemBtnPulseAlt{0%,100%{transform:scale(1);}40%{transform:scale(1.06);}}\n.xi-acg-shell[data-theme=\"scheming\"][data-schem-motion=\"off\"] *,.xi-acg-shell[data-theme=\"scheming\"][data-schem-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"scheming\"][data-schem-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"scheming\"][data-schem-motion=\"off\"] .schem-float-q{opacity:.55;}\n.xi-acg-shell[data-theme=\"scheming\"][data-schem-motion=\"off\"] .schem-click-ripple,.xi-acg-shell[data-theme=\"scheming\"][data-schem-motion=\"off\"] .schem-click-spark{display:none!important;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"scheming\"]:not([data-yan-motion=\"on\"]) *,.xi-acg-shell[data-theme=\"scheming\"]:not([data-yan-motion=\"on\"]) *::before,.xi-acg-shell[data-theme=\"scheming\"]:not([data-yan-motion=\"on\"]) *::after{animation:none!important;transition:none!important;} .xi-acg-shell[data-theme=\"scheming\"]:not([data-yan-motion=\"on\"]) .schem-float-q{opacity:.55;} .xi-acg-shell[data-theme=\"scheming\"]:not([data-yan-motion=\"on\"]) .schem-click-ripple,.xi-acg-shell[data-theme=\"scheming\"]:not([data-yan-motion=\"on\"]) .schem-click-spark{display:none!important;}}\n@media(max-width:1099px){.xi-acg-shell[data-theme=\"scheming\"] .schem-float-q{font-size:clamp(17px,4.7vw,26px)!important;} .xi-acg-shell[data-theme=\"scheming\"] .schem-web-corner{width:180px;height:180px;}}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"scheming\"][data-xi-scene-root]{top:calc(var(--xi-scene-y) + var(--xi-stage-h) + 48px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h) - 48px)!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"scheming\"][data-xi-scene-root] .xi-left-col{bottom:calc(var(--xi-adv-bottom) - 48px)!important;}\n"
    var TSUNDERE_CSS = ".xi-acg-shell[data-theme=\"tsundere\"]{\n    --ink: #2b1b28;\n    --ink2: #6b4554;\n    --mute: #946b79;\n    --pink: #ff477e;\n    --orange: #ff6a28;\n    --sky: #ff8c42;\n    --card: #fffaf5;\n    --card-edge: #2b1b28;\n    --card-shadow: 5px 5px 0 #2b1b28, 9px 9px 0 rgba(255, 106, 40, .28);\n    --card-shadow-hover: 7px 7px 0 #2b1b28, 12px 12px 0 rgba(255, 71, 126, .34);\n    --stitch: rgba(255, 106, 40, .52);\n    --slot-bg: #fff3e8;\n    --xc8: #fff0e4;\n    --xc16: rgba(43, 27, 40, .2);\n    --xc19: #ffffff;\n    --xc21: #2b1b28;\n    --title-shadow: 3px 3px 0 #2b1b28;\n    background: #fff6ec;\n    border: 3px solid #2b1b28;\n    box-shadow: 10px 10px 0 #2b1b28, 16px 16px 0 rgba(255, 106, 40, .42);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"]{\n    --tint: rgba(255, 90, 82, calc(.14 + .22 * var(--tsun-blush)));\n    --phase-col: #ff5733;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"][data-phase=\"heat\"],.xi-acg-shell[data-theme=\"tsundere\"][data-phase=\"overflow\"]{\n    --phase-col: #ff3870;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-day{\n    opacity: 1;\n    background:\n      radial-gradient(rgba(255, 106, 40, .22) 1.6px, transparent 1.6px) 0 0/16px 16px,\n      linear-gradient(116deg, #fff6eb 0% 42%, #ffe8e2 42.3% 43.2%, #fff2f4 43.5% 100%);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-clouds{\n    opacity: .22;\n    background: repeating-linear-gradient(-24deg, rgba(255, 106, 40, .14) 0 8px, transparent 8px 26px);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-yuzu-watermark{\n    color: transparent;\n    -webkit-text-stroke: 2px rgba(255, 106, 40, .2);\n    font-style: italic;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx-wall{\n    position: absolute; inset: -24px; z-index: 1; pointer-events: none; user-select: none;\n    opacity: 0; transition: opacity .5s ease;\n    display: flex; flex-direction: column; justify-content: space-around; gap: 18px;\n    transform: rotate(-7deg);\n    padding: 34px 20px;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx-wall{ opacity: calc(.9 * var(--tsun-fx)); }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx-row{\n    display: flex; justify-content: space-around; gap: 34px; white-space: nowrap;\n    font-size: 25px; font-weight: 900; font-style: italic; letter-spacing: .08em;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx{\n    color: rgba(255, 106, 40, .15);\n    -webkit-text-stroke: 1px rgba(43, 27, 40, .12);\n    animation: tsunSfxBounce var(--sdur, 4.2s) cubic-bezier(.34, 1.56, .64, 1) infinite;\n    animation-delay: var(--sdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx.pink{\n    color: rgba(255, 71, 126, .16);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-speedlines{\n    position: absolute; left: 50%; top: 46%; width: 390px; height: 390px;\n    transform: translate(-50%, -50%); z-index: 0; pointer-events: none; opacity: 0;\n    border-radius: 50%;\n    background: repeating-conic-gradient(\n      from 0deg,\n      rgba(255, 106, 40, .16) 0deg 2.2deg,\n      transparent 2.2deg 9deg,\n      rgba(255, 71, 126, .12) 9deg 10.6deg,\n      transparent 10.6deg 18deg\n    );\n    -webkit-mask-image: radial-gradient(circle, transparent 28%, rgba(0,0,0,.95) 68%, transparent 100%);\n    mask-image: radial-gradient(circle, transparent 28%, rgba(0,0,0,.95) 68%, transparent 100%);\n    transition: opacity .5s ease;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-speedlines{\n    opacity: calc((.45 + .55 * var(--tsun-blush)) * var(--tsun-fx));\n    animation: tsunSpeedPulse 3.2s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-blush-edge{\n    position: absolute; inset: 0; z-index: 10; pointer-events: none; opacity: 0; transition: opacity .5s ease;\n    background: radial-gradient(ellipse at center, transparent 54%, rgba(255, 71, 126, .22) 88%, rgba(255, 106, 40, .28) 100%);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-blush-edge{\n    opacity: calc(var(--tsun-blush) * var(--tsun-fx));\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-manga-badge{\n    position: absolute; top: 18px; right: 16px; z-index: 6; pointer-events: none; opacity: 0;\n    padding: 5px 12px; border-radius: 10px;\n    background: #fff; border: 2.5px solid #2b1b28;\n    box-shadow: 3px 3px 0 #ff6a28;\n    font-size: 16px; font-weight: 900; color: #ff3870;\n    transform: rotate(9deg);\n    transition: opacity .35s ease;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-manga-badge{\n    opacity: 1;\n    animation: tsunBadgePop 2.4s cubic-bezier(.34, 1.56, .64, 1) infinite;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-click-pop{\n    position: fixed; pointer-events: none; z-index: 9999;\n    padding: 4px 10px; border-radius: 8px;\n    background: #fffaf5; border: 2px solid #2b1b28; box-shadow: 3px 3px 0 #ff6a28;\n    color: #2b1b28; font-size: 12px; font-weight: 900; white-space: nowrap;\n    animation: tsunClickFloat 920ms cubic-bezier(.22, 1, .36, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-gal-brand{\n    background: linear-gradient(135deg, #ff6a28, #ff477e);\n    border: 2px solid #2b1b28;\n    clip-path: none;\n    transform: skewX(-8deg);\n    box-shadow: 4px 4px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-vital-pill{\n    background: #fff; border: 2px solid #2b1b28; box-shadow: 2px 2px 0 #ff6a28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-vital-pill.hot-pill{\n    background: #ff477e; color: #fff; box-shadow: 2px 2px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-theme-btn{\n    background: #ffe066;\n    border: 2px solid #2b1b28;\n    color: #2b1b28;\n    font-weight: 900;\n    box-shadow: 3px 3px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-toast{\n    position: absolute; top: 56px; right: 56px; z-index: 20; max-width: 340px;\n    padding: 11px 15px; border-radius: 12px;\n    background: #fffaf5; border: 2.5px solid #2b1b28;\n    color: #2b1b28; font-size: 12.5px; font-weight: 800; line-height: 1.65;\n    box-shadow: 6px 6px 0 #ff6a28;\n    opacity: 0; transform: translateY(-6px) rotate(1.5deg) scale(.95); pointer-events: none;\n    transition: opacity 180ms ease, transform 240ms var(--spring);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-toast.show{ opacity: 1; transform: translateY(0) rotate(1.5deg) scale(1); }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-polaroid-back{\n    background:\n      radial-gradient(rgba(255, 106, 40, .18) 1.5px, transparent 1.5px) 0 0/12px 12px,\n      linear-gradient(160deg, #fffdf9, #ffe7d6);\n    border: 3px solid #2b1b28;\n    outline: 2px dashed rgba(255, 71, 126, .6);\n    border-radius: 14px;\n    transform: rotate(-4deg);\n    box-shadow: 7px 7px 0 #2b1b28, 11px 11px 0 rgba(255, 71, 126, .32);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-polaroid-tag{\n    background: #ff6a28; border: 2px solid #2b1b28; box-shadow: 3px 3px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-portrait-slot img{\n    filter: drop-shadow(5px 6px 0 rgba(43, 27, 40, .24)) drop-shadow(0 0 2px #fff);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-portrait-hud{\n    background: #fffaf5; border: 2px solid #2b1b28; box-shadow: 4px 4px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-nameplate{\n    background: linear-gradient(135deg, #ff6a28, #ff477e);\n    border: 2px solid #2b1b28;\n    border-radius: 6px;\n    transform: skewX(-8deg);\n    box-shadow: 3px 3px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-yuzu-notebook{\n    background: #fff8f0;\n    border: 3px solid #2b1b28;\n    border-radius: 16px;\n    box-shadow: 7px 7px 0 #2b1b28, 12px 12px 0 rgba(255, 106, 40, .28);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-rpg-box:hover,.xi-acg-shell[data-theme=\"tsundere\"] .xi-acg-card:hover{\n    transform: translate(-2px, -2px);\n    box-shadow: var(--card-shadow-hover);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-acg-card::after{\n    content: \"💢\"; opacity: .9; font-size: 13px;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"][data-phase=\"overflow\"] .xi-acg-card::after,.xi-acg-shell[data-theme=\"tsundere\"][data-phase=\"heat\"] .xi-acg-card::after{\n    content: \"///\"; font-weight: 900; color: #ff477e; letter-spacing: -1px;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-phase-name{\n    color: #ff5733;\n    font-style: italic;\n    transform: skewX(-6deg);\n    -webkit-text-stroke: 1.2px #2b1b28;\n    text-shadow: 3px 3px 0 #2b1b28;\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tc{ display: inline-block; white-space: pre; }\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.snap{\n    color: #ff4d2e;\n    font-weight: 900;\n    animation: tsunCharSnap var(--tdur, 2.8s) cubic-bezier(.34, 1.56, .64, 1) infinite;\n    animation-delay: var(--tdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.shy{\n    color: #ff3870;\n    font-style: italic;\n  }\n@keyframes tsunSfxBounce{\n    0%, 76%, 100% { transform: scale(1) rotate(0deg); }\n    82% { transform: scale(1.12) rotate(-3deg); }\n    90% { transform: scale(0.96) rotate(2deg); }\n  }\n@keyframes tsunSpeedPulse{\n    0%, 100% { transform: translate(-50%, -50%) scale(0.98) rotate(0deg); }\n    50% { transform: translate(-50%, -50%) scale(1.04) rotate(4deg); }\n  }\n@keyframes tsunBadgePop{\n    0%, 72%, 100% { transform: rotate(9deg) scale(1); }\n    80% { transform: rotate(15deg) scale(1.18); }\n    90% { transform: rotate(5deg) scale(0.96); }\n  }\n@keyframes tsunCharSnap{\n    0%, 74%, 100% { transform: translateY(0) scale(1); }\n    80% { transform: translateY(-3px) scale(1.14) rotate(-4deg); }\n    88% { transform: translateY(0) scale(0.98) rotate(2deg); }\n  }\n@keyframes tsunStripeMove{\n    0% { background-position: 0 0; }\n    100% { background-position: 28px 0; }\n  }\n@keyframes tsunBtnShake{\n    0%, 100% { transform: translateX(0); }\n    20% { transform: translateX(-6px) rotate(-3deg); }\n    45% { transform: translateX(6px) rotate(3deg); }\n    70% { transform: translateX(-4px) rotate(-1.5deg); }\n  }\n@keyframes tsunClickFloat{\n    0% { opacity: 1; transform: translate(-50%, -50%) scale(.7) rotate(var(--tr)); }\n    25% { opacity: 1; transform: translate(-50%, -75%) scale(1.08) rotate(var(--tr)); }\n    100% { opacity: 0; transform: translate(-50%, -145%) scale(0.95) rotate(var(--tr)); }\n  }\n.xi-acg-shell[data-theme=\"tsundere\"]{--tsun-blush:.22;--tsun-fx:1;--panel:#fff8f0;--tabs-bg:#fff8f0;--mask:rgba(43,27,40,.35);--xc1:#795666;--xc2:#795666;--xc4:#2b1b28;--xc5:#9b391a;--xc10:#9d325a;--xc17:#6b4554;--xc27:#a53919;--mute:#795666;color-scheme:light;caret-color:#a53919;scrollbar-color:#df7b63 #fff3e8;}\n.xi-acg-shell[data-theme=\"tsundere\"] ::selection{background:#ffd3bd;color:#2b1b28;}\n.xi-acg-shell[data-theme=\"tsundere\"] :focus-visible{outline:2px solid #8e3317;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"tsundere\"][data-xi-scene-root]{border:0!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-scene{background:#fff6ec!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-sky{opacity:0!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-light{opacity:.22;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-yuzu-notebook{background:#fff8f0!important;box-shadow:7px 7px 0 #2b1b28,12px 12px 0 rgba(255,106,40,.28)!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-box{background:#fffaf5!important;border:2.5px solid #2b1b28;box-shadow:5px 5px 0 #2b1b28;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-text{background:#fff0e4;border-color:#be6b55;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-nameplate{background:linear-gradient(135deg,#ff6a28,#ff477e)!important;border:1px solid #2b1b28;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-yuzu-bm.on{background:linear-gradient(180deg,#ff6a28,#ff477e)!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .bar-track{background:#ffe4d4!important;border:1px solid #2b1b28;}\n.xi-acg-shell[data-theme=\"tsundere\"] .bar-fill{background:repeating-linear-gradient(-45deg,#ff6a28 0 10px,#ff477e 10px 20px)!important;background-size:28px 28px!important;animation:tsunStripeMove 1.6s linear infinite;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-phase-name{color:#c83b1c!important;font-style:italic;-webkit-text-stroke:.5px #2b1b28;text-shadow:2px 2px 0 #ffcfb8;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-sync-orb{box-shadow:3px 3px 0 #ff6a28;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);z-index:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-portrait-fx .tsun-speedlines{width:94%;height:auto;aspect-ratio:1;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-portrait-fx .tsun-manga-badge{top:12%;right:8%;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-blush-edge{position:fixed;inset:auto;left:var(--xi-scene-x,0px);top:var(--xi-scene-y,0px);width:var(--xi-scene-w,100vw);height:var(--xi-scene-h,100vh);z-index:0;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-portrait-slot.has-img>img{animation:none!important;transform:none!important;transition:opacity .22s ease!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tc{font-size:inherit;line-height:inherit;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.snap{color:#bd3316;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tc.shy{color:#a82b58;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-yan-toast{background:#fffaf5;border:2.5px solid #2b1b28;color:#2b1b28;box-shadow:6px 6px 0 #ff6a28;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-theme-btn.tsun-shake{animation:tsunBtnShake 360ms ease-out;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-click-pop{max-width:calc(100vw - 24px);}\n.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] *,.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] .tsun-click-pop{display:none!important;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] *,.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] *::after{animation:none!important;transition:none!important;}}\n@media(max-width:1099px){.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx-row{font-size:16px;gap:12px;} .xi-acg-shell[data-theme=\"tsundere\"] .tsun-manga-badge{font-size:12px;padding:3px 6px;}}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"tsundere\"][data-xi-scene-root]{top:calc(var(--xi-scene-y) + var(--xi-stage-h) + 48px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h) - 48px)!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"tsundere\"][data-xi-scene-root] .xi-left-col{bottom:calc(var(--xi-adv-bottom) - 48px)!important;}\n\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-sfx-wall{display:block;position:absolute;inset:0;z-index:1;transform:none;padding:0;overflow:hidden;pointer-events:none;user-select:none;opacity:calc(.92 * var(--tsun-fx, 1));container-type:inline-size;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-danmaku-item{position:absolute;left:100%;display:inline-block;white-space:nowrap;font-family:\"PingFang SC\",\"Microsoft YaHei\",\"Hiragino Sans GB\",sans-serif;font-weight:800;font-style:normal;letter-spacing:.03em;line-height:1.25;color:rgba(224,82,24,.58);text-shadow:1px 1px 0 rgba(255,255,255,.88),-1px -1px 0 rgba(255,255,255,.82),1px -1px 0 rgba(255,255,255,.82),-1px 1px 0 rgba(255,255,255,.82),0 2px 6px rgba(255,106,40,.14);will-change:transform;animation:tsunDanmakuRoll var(--ddur,14s) linear var(--ddel,0s) 1 forwards;}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-danmaku-item.pink{color:rgba(226,48,108,.56);}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-danmaku-item.plum{color:rgba(75,42,68,.46);}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-danmaku-item.gold{color:rgba(210,118,14,.56);}\n.xi-acg-shell[data-theme=\"tsundere\"] .tsun-danmaku-item.hot{color:rgba(235,42,92,.72);font-weight:900;text-shadow:1px 1px 0 rgba(255,255,255,.94),-1px -1px 0 rgba(255,255,255,.9),1px -1px 0 rgba(255,255,255,.9),-1px 1px 0 rgba(255,255,255,.9),0 0 10px rgba(255,71,126,.22);}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-yuzu-watermark{opacity:.38;}\n@keyframes tsunDanmakuRoll{0%{transform:translate3d(24px,0,0);}100%{transform:translate3d(calc(-100% - 100cqw - 64px),0,0);}}\n@supports not (width:1cqw){@keyframes tsunDanmakuRoll{0%{transform:translate3d(24px,0,0);}100%{transform:translate3d(calc(-100% - 100vw - 64px),0,0);}}}\n@keyframes tsunBtnShakeAlt{0%,100%{transform:translateX(0);}20%{transform:translateX(-6px) rotate(-3deg);}45%{transform:translateX(6px) rotate(3deg);}70%{transform:translateX(-4px) rotate(-1.5deg);}}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-theme-btn.tsun-shake-alt{animation:tsunBtnShakeAlt 360ms ease-out;}\n.xi-acg-shell[data-theme=\"tsundere\"][data-tsun-motion=\"off\"] .tsun-danmaku-item{animation-play-state:paused!important;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-sub{margin-top:5px;padding-top:5px;border-top:1px dashed rgba(255,71,126,.28);font-size:12px;font-weight:700;color:#b84870;line-height:1.45;font-style:italic;}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-adv-sub.is-poke{color:#e02864;animation:tsunOsPop .28s cubic-bezier(.34,1.56,.64,1);}\n@keyframes tsunOsPop{0%{opacity:.4;transform:translateY(3px);}100%{opacity:1;transform:translateY(0);}}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-portrait-slot.has-img img{cursor:pointer;}\n@keyframes tsunPokeBounce{0%{transform:scale(1) translateY(0);}22%{transform:scale(1.03,.97) translateY(4px) rotate(-1.2deg);}52%{transform:scale(.98,1.03) translateY(-5px) rotate(1deg);}78%{transform:scale(1.01,.99) translateY(1px);}100%{transform:scale(1) translateY(0);}}\n.xi-acg-shell[data-theme=\"tsundere\"] .xi-portrait-slot.has-img img.is-poked{animation:tsunPokeBounce .42s cubic-bezier(.34,1.56,.64,1)!important;}\n@media(max-width:1099px){.xi-acg-shell[data-theme=\"tsundere\"] .tsun-danmaku-item{font-size:clamp(13px,3.6vw,20px)!important;}}\n"
    var SIREN_CSS = ".xi-acg-shell[data-theme=\"siren\"]{--ink:#f9eef6;--ink2:#d6c4d8;--mute:#b09ab4;--pink:#ff6ba6;--sky:#5cc6ff;--card:rgba(32,24,56,.93);--card-edge:rgba(255,155,205,.42);--card-shadow:0 6px 0 rgba(0,0,0,.38),0 12px 28px rgba(0,0,0,.46);--card-shadow-hover:0 8px 0 rgba(255,93,158,.28),0 14px 32px rgba(0,0,0,.55);--stitch:rgba(255,140,195,.36);--panel:#1c1532;--panel-shadow:0 24px 60px rgba(0,0,0,.65);--mask:rgba(6,4,16,.68);--tabs-bg:rgba(28,21,50,.94);--slot-bg:rgba(30,22,52,.88);--frame:rgba(255,180,215,.35);--btn-shadow:0 4px 0 rgba(0,0,0,.42);--title-shadow:0 0 18px rgba(255,107,157,.55),0 2px 0 rgba(0,0,0,.45);color-scheme:dark;background:#15102b!important;box-shadow:0 20px 52px rgba(0,0,0,.62),inset 0 0 0 2px rgba(255,175,215,.32);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-day{opacity:0;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-sky{opacity:1;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-clouds{opacity:.07;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-light{opacity:.35;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-yuzu-watermark{color:rgba(255,140,195,.09);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-meteor{animation:xiMeteor 8s ease-in 1.5s infinite;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-yuzu-notebook{background:rgba(26,20,46,.92);box-shadow:0 8px 0 rgba(0,0,0,.42),0 18px 38px rgba(0,0,0,.52);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-polaroid-back{background:linear-gradient(160deg,rgba(45,32,76,.8),rgba(255,93,158,.18));border-color:rgba(255,255,255,.28);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-box{background:rgba(24,18,46,.93);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-slot.has-img img{filter:drop-shadow(0 14px 28px rgba(0,0,0,.62)) drop-shadow(0 0 12px rgba(255,107,157,.32));}\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-hud{background:rgba(24,18,44,.78);border-color:rgba(255,255,255,.18);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-theme-ico{transform:rotate(360deg);}\n.xi-acg-shell[data-theme=\"siren\"]{--xc0:#ff8c99;--xc1:#8f7c8e;--xc2:#b6a3b4;--xc3:rgba(31,24,48,0.78);--xc4:#f6ecf4;--xc5:#7fd2f5;--xc6:rgba(255,255,255,0.205);--xc7:rgba(255,255,255,0.056);--xc8:rgba(255,255,255,0.037);--xc9:#c9bcff;--xc10:#ffb8d6;--xc11:#f6d58e;--xc12:rgba(255,255,255,0.093);--xc13:#ff9ec6;--xc14:#ff9aab;--xc15:rgba(31,24,48,0.85);--xc16:rgba(255,255,255,0.186);--xc17:#dccddb;--xc18:rgba(255,255,255,0.065);--xc19:#1f1830;--xc20:rgba(255,255,255,0.14);--xc21:rgba(255,255,255,0.167);--xc22:rgba(255,255,255,0.074);--xc23:#8ae6b8;--xc24:rgba(255,255,255,0.149);--xc25:#7fb2ff;--xc26:rgba(255,255,255,0.26);--xc27:#a2defa;--xc28:rgba(255,255,255,0.046);--xc29:rgba(255,255,255,0.028);--xc30:rgba(255,255,255,0.112);--xc31:rgba(255,255,255,0.084);--xc32:rgba(255,255,255,0.13);--xc33:#ff8fba;--xc34:rgba(180,160,190,0.14);--xc35:#8fe3f0;--xc36:rgba(31,24,48,0.55);--xc37:rgba(0,0,0,0.28);--xc38:rgba(0,0,0,0.2);--xc39:rgba(255,255,255,0.232);--xc40:rgba(31,24,48,0.75);--xc41:rgba(40,31,62,0.78)}\n.xi-acg-shell[data-theme=\"siren\"]{\n    --ink: #fff0f7;\n    --ink2: #e7b5cd;\n    --mute: #bc82a0;\n    --pink: #ff3e90;\n    --gold: #ffd4b8;\n    --sky: #ff7ab8;\n    --card: rgba(38, 11, 31, .90);\n    --card-edge: rgba(255, 105, 172, .56);\n    --card-shadow: 0 6px 0 rgba(118, 12, 62, .45), 0 14px 34px rgba(14, 2, 12, .72), inset 0 1px 0 rgba(255, 212, 184, .22);\n    --card-shadow-hover: 0 8px 0 rgba(196, 24, 102, .45), 0 16px 38px rgba(255, 46, 132, .24), inset 0 1px 0 rgba(255, 212, 184, .34);\n    --stitch: rgba(255, 130, 188, .44);\n    --slot-bg: rgba(28, 7, 23, .88);\n    --xc8: rgba(66, 17, 50, .74);\n    --xc16: rgba(255, 102, 168, .38);\n    --xc19: rgba(44, 12, 35, .94);\n    --xc21: rgba(255, 118, 178, .48);\n    --title-shadow: 0 0 18px rgba(255, 62, 144, .75), 0 2px 10px rgba(255, 184, 208, .35);\n    background: #140513;\n    box-shadow:\n      0 24px 68px rgba(0, 0, 0, .84),\n      0 0 54px rgba(255, 46, 132, .26),\n      inset 0 0 0 2px rgba(255, 120, 180, .54),\n      inset 0 0 96px rgba(185, 18, 96, .34);\n  }\n.xi-acg-shell[data-theme=\"siren\"]{\n    --tint: rgba(255, 46, 132, calc(.22 + .24 * var(--siren-heat)));\n    --phase-col: #ff4596;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-day{ opacity: 0; }\n.xi-acg-shell[data-theme=\"siren\"] .xi-sky{\n    opacity: 1;\n    background:\n      radial-gradient(620px 420px at 22% 24%, rgba(255, 56, 142, .24), transparent 72%),\n      radial-gradient(640px 460px at 84% 78%, rgba(255, 168, 128, .15), transparent 70%),\n      radial-gradient(rgba(255, 148, 200, .14) 1.3px, transparent 1.3px) 0 0/26px 26px,\n      linear-gradient(132deg, #130512 0% 44%, #260a22 44.2% 100%);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-clouds{ opacity: .04; }\n.xi-acg-shell[data-theme=\"siren\"] .xi-yuzu-watermark{\n    color: rgba(255, 88, 164, .12);\n    text-shadow: 0 0 28px rgba(255, 62, 144, .22);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-quote-wall{\n    position: absolute; inset: -30px; z-index: 1; pointer-events: none; user-select: none;\n    opacity: 0; transition: opacity .65s ease;\n    display: flex; flex-direction: column; justify-content: space-around; gap: 16px;\n    transform: rotate(-5deg);\n    padding: 36px 24px;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-quote-wall{ opacity: 1; }\n.xi-acg-shell[data-theme=\"siren\"] .siren-q-row{\n    display: flex; justify-content: space-around; gap: 38px; white-space: nowrap;\n    font-size: 24px; font-weight: 800; letter-spacing: .16em;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-q{\n    color: rgba(255, 96, 168, .22);\n    text-shadow: 0 0 14px rgba(255, 46, 132, .38), 0 0 28px rgba(255, 168, 200, .2);\n    animation: sirenQuoteBreath var(--qdur, 5.2s) ease-in-out infinite;\n    animation-delay: var(--qdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-q.hot{\n    color: rgba(255, 196, 168, .25);\n    text-shadow: 0 0 16px rgba(255, 72, 148, .52);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-steam{\n    position: absolute; left: -10%; right: -10%; bottom: -20px; height: 240px; z-index: 2;\n    pointer-events: none; opacity: 0; transition: opacity .65s ease;\n    background:\n      radial-gradient(48% 85% at 18% 100%, rgba(255, 128, 186, .28), transparent 72%),\n      radial-gradient(52% 90% at 52% 100%, rgba(255, 76, 148, .22), transparent 74%),\n      radial-gradient(46% 80% at 84% 100%, rgba(255, 196, 164, .22), transparent 72%);\n    filter: blur(22px);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-steam{\n    opacity: calc(.42 + .58 * var(--siren-heat));\n    animation: sirenSteamRise 6.8s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-vignette{\n    position: absolute; inset: 0; z-index: 12; pointer-events: none; opacity: 0; transition: opacity .6s ease;\n    background: radial-gradient(ellipse at 42% 48%, transparent 48%, rgba(128, 10, 68, .26) 84%, rgba(24, 3, 18, .72) 100%);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-vignette{\n    opacity: calc((.55 + .45 * var(--siren-heat)) * var(--siren-fx));\n    animation: sirenWarmPulse 2.9s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-heart-aura{\n    position: absolute; left: 50%; top: 44%; width: 320px; height: 320px;\n    transform: translate(-50%, -50%); z-index: 1; pointer-events: none; opacity: 0;\n    transition: opacity .5s ease;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-heart-aura{\n    opacity: calc((.35 + .65 * var(--siren-heat)) * var(--siren-fx));\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-heart-ring{\n    position: absolute; inset: 0; width: 100%; height: 100%;\n    animation: sirenHeartRipple 3.8s cubic-bezier(.16, .64, .34, 1) infinite;\n    filter: drop-shadow(0 0 12px rgba(255, 56, 146, .75));\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-heart-ring.r2{ animation-delay: 1.9s; }\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark{\n    position: absolute; pointer-events: none; user-select: none; opacity: 0;\n    transition: opacity .5s ease; z-index: 4;\n    filter: drop-shadow(0 0 10px rgba(255, 46, 132, .55));\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark{\n    opacity: calc(.34 * var(--siren-fx));\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark.on-notebook{ top: -10px; right: 26px; width: 62px; transform: rotate(16deg); }\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark.on-polaroid{ bottom: 72px; left: 12px; width: 52px; transform: rotate(-18deg); }\n.xi-acg-shell[data-theme=\"siren\"] .siren-dewdrops{\n    position: absolute; inset: 0; z-index: 7; pointer-events: none; overflow: hidden; opacity: 0;\n    transition: opacity .5s ease;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-dewdrops{\n    opacity: calc((.35 + .65 * var(--siren-heat)) * var(--siren-fx));\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-dew{\n    position: absolute; top: -14px; width: 6px; height: 12px; border-radius: 50% 50% 50% 50% / 68% 68% 32% 32%;\n    background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255, 198, 226, .68) 65%, rgba(255, 255, 255, .92));\n    box-shadow: 0 0 8px rgba(255, 92, 166, .55);\n    animation: sirenDewFall var(--ddur, 7s) ease-in infinite;\n    animation-delay: var(--ddel, 0s);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-breath-fog{\n    position: absolute; left: 10px; bottom: 52px; width: 340px; height: 170px; z-index: 4;\n    pointer-events: none; opacity: 0; transition: opacity .6s ease;\n    background:\n      radial-gradient(50% 60% at 35% 70%, rgba(255, 224, 238, .26), transparent 72%),\n      radial-gradient(48% 58% at 68% 60%, rgba(255, 152, 204, .22), transparent 74%);\n    filter: blur(18px);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-breath-fog{\n    opacity: calc((.25 + .75 * var(--siren-heat)) * var(--siren-fx));\n    animation: sirenBreathFog 4.2s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-click-heart{\n    position: fixed; pointer-events: none; z-index: 9999; font-weight: 900;\n    color: #ff5ca6; text-shadow: 0 0 12px rgba(255, 62, 144, .9), 0 0 22px rgba(255, 212, 184, .7);\n    animation: sirenClickPop 900ms cubic-bezier(.16, .84, .34, 1) forwards;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-gal-brand{\n    background: linear-gradient(135deg, #c2166c, #ff3e90 58%, #ffb296);\n    box-shadow: 0 4px 18px rgba(255, 56, 142, .52);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-vital-pill.hot-pill{\n    border-color: rgba(255, 198, 170, .65);\n    background: linear-gradient(135deg, rgba(168, 18, 92, .65), rgba(255, 62, 144, .32));\n    color: #ffe8f2;\n    box-shadow: 0 0 12px rgba(255, 62, 144, .32);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-theme-btn{\n    background: linear-gradient(135deg, rgba(68, 14, 52, .94), rgba(140, 22, 82, .86));\n    border-color: rgba(255, 146, 196, .74);\n    color: #ffd9ea;\n    box-shadow: 0 0 16px rgba(255, 62, 144, .35);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-polaroid-back{\n    background: linear-gradient(155deg, rgba(66, 14, 48, .88), rgba(255, 62, 144, .24) 68%, rgba(255, 206, 168, .18));\n    border-color: rgba(255, 134, 192, .65);\n    outline-color: rgba(255, 212, 184, .48);\n    transform: rotate(-3.5deg);\n    box-shadow: 0 16px 40px rgba(0, 0, 0, .75), 0 0 34px rgba(255, 46, 132, .38);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-polaroid-tag{\n    background: linear-gradient(135deg, #c9186f, #ff4b98, #ffae92);\n    box-shadow: 0 4px 16px rgba(255, 62, 144, .6);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-slot img{\n    filter:\n      drop-shadow(0 16px 32px rgba(14, 2, 12, .86))\n      drop-shadow(0 0 22px rgba(255, 62, 144, calc(.36 + .32 * var(--siren-heat))))\n      drop-shadow(0 0 6px rgba(255, 212, 184, .28));\n    animation:none!important;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-hearts i{\n    color: #ff5ca6;\n    text-shadow: 0 0 12px rgba(255, 62, 144, .95), 0 0 22px rgba(255, 206, 176, .6);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-hud{\n    background: rgba(34, 8, 28, .88); border-color: rgba(255, 118, 178, .64);\n    box-shadow: 0 8px 24px rgba(0,0,0,.72), 0 0 18px rgba(255, 62, 144, .34);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-nameplate{\n    background: linear-gradient(135deg, #c2166c, #ff3e90 60%, #ffb296);\n    box-shadow: 0 4px 16px rgba(255, 62, 144, .58);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-text{\n    background: linear-gradient(135deg, rgba(58, 12, 44, .82), rgba(118, 18, 72, .38));\n    border-color: rgba(255, 122, 184, .52);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-yuzu-notebook{\n    background: rgba(28, 7, 23, .88);\n    backdrop-filter: blur(8px);\n    box-shadow: 0 8px 0 rgba(128, 12, 68, .44), 0 20px 48px rgba(0, 0, 0, .78), inset 0 1px 0 rgba(255, 212, 184, .2);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-yuzu-bm{\n    box-shadow: 4px 4px 0 rgba(138, 16, 74, .48);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-yuzu-bm.on{\n    background: linear-gradient(180deg, #c2166c, #ff3e90 62%, #ffa896);\n    box-shadow: 4px 4px 0 rgba(180, 20, 96, .55), 0 0 18px rgba(255, 62, 144, .58);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-rpg-box:hover,.xi-acg-shell[data-theme=\"siren\"] .xi-acg-card:hover{\n    transform: translateY(-2px);\n    box-shadow: var(--card-shadow-hover);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-acg-card::after{\n    content: \"♥\"; color: #ff66ab; font-size: 12px; opacity: .75;\n    text-shadow: 0 0 10px rgba(255, 62, 144, .85);\n    animation: sirenHeartBeat 2.4s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-phase-name,.xi-acg-shell[data-theme=\"siren\"] .siren-script{\n    font-family: \"STXingkai\", \"FZShuti\", \"KaiTi\", \"STKaiti\", \"Georgia\", serif;\n    font-style: italic;\n    letter-spacing: .12em;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-phase-name{\n    font-size: 30px;\n    line-height: 1.05;\n    transform-origin: left center;\n    animation: sirenShimmerFlow 4.2s ease-in-out infinite, sirenPantText 2.9s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-text{\n    font-family: \"KaiTi\", \"STKaiti\", \"Songti SC\", \"PingFang SC\", serif;\n    font-size: 13.5px;\n    letter-spacing: .04em;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .siren-shimmer{\n    background: linear-gradient(90deg, #ff4d98 0%, #ffe0c4 36%, #ff257e 68%, #ffc0de 100%);\n    background-size: 220% 100%;\n    -webkit-background-clip: text;\n    background-clip: text;\n    color: transparent !important;\n    text-shadow: none;\n    filter: drop-shadow(0 0 12px rgba(255, 62, 144, .58)) drop-shadow(0 3px 4px rgba(190, 12, 86, .48));\n    animation: sirenShimmerFlow 4.2s ease-in-out infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .sc{ position: relative; display: inline-block; white-space: pre; }\n.xi-acg-shell[data-theme=\"siren\"] .sc.sway{\n    animation: sirenCharSway var(--sdur, 3.2s) ease-in-out infinite;\n    animation-delay: var(--sdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .sc.blush{\n    color: #ff6cb2;\n    font-style: italic;\n    text-shadow: 0 0 11px rgba(255, 56, 142, .85), 0 0 22px rgba(255, 198, 170, .42);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .sc.hot-word{\n    color: #ffd0b6;\n    font-style: italic;\n    transform: skewX(-6deg);\n    text-shadow: 0 0 12px rgba(255, 46, 132, .9), 0 2px 6px rgba(255, 46, 132, .5);\n    animation: sirenCharPant 2.6s ease-in-out infinite;\n    animation-delay: var(--sdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .sc.hot-word::after{\n    content: \"♥\";\n    position: absolute; left: 50%; top: -8px; font-size: 8px; color: #ff6cb2;\n    pointer-events: none; opacity: 0;\n    animation: sirenTinyHeart 3.4s ease-out infinite;\n    animation-delay: var(--sdel, 0s);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-sync-orb{\n    box-shadow: 0 0 22px rgba(255, 62, 144, .48), inset 0 0 14px rgba(255, 198, 170, .28);\n  }\n.xi-acg-shell[data-theme=\"siren\"] .bar-track{ background: rgba(255, 76, 152, .18); }\n.xi-acg-shell[data-theme=\"siren\"] .bar-fill{\n    background: linear-gradient(90deg, #b81466, #ff3e90 58%, #ffc4a8 100%);\n    background-size: 200% 100%;\n    box-shadow: 0 0 12px rgba(255, 62, 144, .72);\n    animation: sirenBarFlow 3.4s linear infinite;\n  }\n.xi-acg-shell[data-theme=\"siren\"] .xi-organ-thumb img{ filter: saturate(1.18) contrast(1.04) brightness(1.02); }\n.xi-acg-shell[data-theme=\"siren\"] .spec-dot{ background: #ff5ca6; box-shadow: 0 0 12px rgba(255, 62, 144, .95); }\n@keyframes sirenQuoteBreath{\n    0%, 100% { opacity: .22; transform: translateY(0px); }\n    50% { opacity: .78; transform: translateY(-4px); }\n  }\n@keyframes sirenSteamRise{\n    0%, 100% { transform: translateY(8px) scaleX(1); }\n    50% { transform: translateY(-10px) scaleX(1.04); }\n  }\n@keyframes sirenWarmPulse{\n    0%, 100% { opacity: .72; }\n    50% { opacity: 1; }\n  }\n@keyframes sirenShimmerFlow{\n    0%, 100% { background-position: 0% 50%; }\n    50% { background-position: 100% 50%; }\n  }\n@keyframes sirenBarFlow{\n    0% { background-position: 0% 50%; }\n    100% { background-position: 200% 50%; }\n  }\n@keyframes sirenCharSway{\n    0%, 100% { transform: translateY(0) rotate(0deg); }\n    50% { transform: translateY(-2.4px) rotate(1.6deg); }\n  }\n@keyframes sirenHeartBeat{\n    0%, 100% { transform: scale(1); opacity: .68; }\n    35% { transform: scale(1.24); opacity: 1; }\n    60% { transform: scale(1.04); opacity: .8; }\n  }\n@keyframes sirenFlirtPop{\n    0% { transform: scale(1); }\n    35% { transform: scale(1.08) rotate(-2deg); }\n    70% { transform: scale(0.97) rotate(1.5deg); }\n    100% { transform: scale(1); }\n  }\n@keyframes sirenHeartRipple{\n    0% { opacity: 0; transform: scale(.52); }\n    24% { opacity: .68; }\n    100% { opacity: 0; transform: scale(1.38); }\n  }\n@keyframes sirenDewFall{\n    0% { opacity: 0; transform: translateY(0) scale(.85); }\n    14% { opacity: .82; }\n    85% { opacity: .55; }\n    100% { opacity: 0; transform: translateY(540px) scale(1.05); }\n  }\n@keyframes sirenBreathFog{\n    0%, 100% { opacity: .38; transform: translateY(6px) scale(0.98); }\n    50% { opacity: .88; transform: translateY(-8px) scale(1.06); }\n  }\n@keyframes sirenPantText{\n    0%, 100% { transform: scale(1) skewX(-2deg); }\n    22% { transform: scale(1.028) skewX(-3.5deg); }\n    42% { transform: scale(1.006) skewX(-2deg); }\n    60% { transform: scale(1.018) skewX(-3deg); }\n  }\n@keyframes sirenCharPant{\n    0%, 100% { transform: translateY(0) skewX(-6deg) scale(1); }\n    50% { transform: translateY(-2.2px) skewX(-8deg) scale(1.06); }\n  }\n@keyframes sirenTinyHeart{\n    0%, 55% { opacity: 0; transform: translate(-50%, 4px) scale(.5); }\n    72% { opacity: .95; transform: translate(-50%, -6px) scale(1.05); }\n    100% { opacity: 0; transform: translate(-50%, -18px) scale(.85); }\n  }\n@keyframes sirenClickPop{\n    0% { opacity: 1; transform: translate(-50%, -50%) scale(.5) rotate(0deg); }\n    100% { opacity: 0; transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.35) rotate(var(--tr)); }\n  }\n.xi-acg-shell[data-theme=\"siren\"]{--siren-heat:.35;--siren-fx:1;--panel:#260a22;--mask:rgba(20,5,19,.8);--tabs-bg:#260a22;--xc1:#d5a3bf;--xc2:#dfb3cb;--mute:#d5a3bf;--xc4:#fff0f7;--xc17:#e7b5cd;--xc27:#ffd4b8;color-scheme:dark;caret-color:#ffd4b8;scrollbar-color:#ab3d73 #260a22;}\n.xi-acg-shell[data-theme=\"siren\"] ::selection{background:#a81d61;color:#fff0f7;}\n.xi-acg-shell[data-theme=\"siren\"] :focus-visible{outline:2px solid #ffd4b8;outline-offset:3px;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-scene{background:#140513!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-light{opacity:.15;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-vignette{position:fixed;left:var(--xi-scene-x,0px);top:var(--xi-scene-y,0px);width:var(--xi-scene-w,100vw);height:var(--xi-scene-h,100vh);inset:auto;z-index:0;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-portrait-fx{position:fixed;left:var(--xi-plane-x);top:var(--xi-plane-y);width:var(--xi-plane-w);height:var(--xi-plane-h);z-index:0;pointer-events:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-portrait-fx .siren-heart-aura{width:min(92%,420px);height:auto;aspect-ratio:1;top:46%;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-portrait-fx .siren-breath-fog{width:100%;left:0;bottom:4%;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark.on-polaroid{bottom:0;left:8px;width:46px;z-index:7;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark.on-notebook{top:10px;right:32px;z-index:1;opacity:.19;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-box{background:rgba(38,11,31,.97)!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-adv-reserve,.xi-acg-shell[data-theme=\"siren\"] .xi-adv-typed{font-family:inherit;}\n.xi-acg-shell[data-theme=\"siren\"] .sc{line-height:inherit;font-size:inherit;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-phase-name{font-size:28px!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-phase-name.siren-shimmer{background:none;color:#ffd4b8!important;animation:sirenPantText 2.9s ease-in-out infinite;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-phase-name.siren-shimmer .sc:not(.hot-word):not(.blush){background:linear-gradient(90deg,#ff4d98,#ffe0c4 36%,#ff257e 68%,#ffc0de);background-size:220% 100%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:sirenShimmerFlow 4.2s ease-in-out infinite;}\n.xi-acg-shell[data-theme=\"siren\"] .bar-fill{background:linear-gradient(90deg,#b81466,#ff3e90 58%,#ffc4a8)!important;background-size:200% 100%!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-yan-toast{background:linear-gradient(135deg,#300a26,#5c103e);border-color:#ff86c0;color:#ffe3f1;box-shadow:0 14px 36px rgba(0,0,0,.72);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-theme-btn.flirt-pop{animation:sirenFlirtPop 420ms ease-out;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-slot.has-img>img{animation:none!important;transform:none!important;transition:opacity .22s ease!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-ui-appearance p{color:var(--ink2);}\n.xi-acg-shell[data-theme=\"siren\"] .xi-ui-appearance strong{color:var(--ink);}\n.xi-acg-shell[data-theme=\"siren\"][data-siren-motion=\"off\"] *,.xi-acg-shell[data-theme=\"siren\"][data-siren-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"siren\"][data-siren-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"siren\"][data-siren-motion=\"off\"] .siren-dewdrops,.xi-acg-shell[data-theme=\"siren\"][data-siren-motion=\"off\"] .siren-click-heart{display:none!important;}\n.xi-acg-shell[data-theme=\"siren\"][data-siren-motion=\"off\"] .siren-heart-ring{opacity:.25;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"siren\"][data-yan-motion=\"auto\"] *,.xi-acg-shell[data-theme=\"siren\"][data-yan-motion=\"auto\"] *::before,.xi-acg-shell[data-theme=\"siren\"][data-yan-motion=\"auto\"] *::after{animation:none!important;transition:none!important;} .xi-acg-shell[data-theme=\"siren\"][data-yan-motion=\"auto\"] .siren-dewdrops,.xi-acg-shell[data-theme=\"siren\"][data-yan-motion=\"auto\"] .siren-click-heart{display:none!important;} .xi-acg-shell[data-theme=\"siren\"][data-yan-motion=\"auto\"] .siren-heart-ring{opacity:.25;}}\n@media(max-width:1099px){.xi-acg-shell[data-theme=\"siren\"] .siren-q-row{font-size:16px;gap:16px;}}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"siren\"][data-xi-scene-root]{top:calc(var(--xi-scene-y) + var(--xi-stage-h) + 48px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h) - 48px)!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-theme=\"siren\"][data-xi-scene-root] .xi-left-col{bottom:calc(var(--xi-adv-bottom) - 48px)!important;}\n\n.xi-acg-shell[data-theme=\"siren\"]{background:#140513!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-q{color:rgba(255,104,178,.54)!important;text-shadow:0 0 18px rgba(255,46,132,.72),0 0 32px rgba(255,176,210,.36)!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-q.hot{color:rgba(255,212,184,.58)!important;text-shadow:0 0 20px rgba(255,72,148,.8)!important;}\n@keyframes sirenQuoteBreath{0%,100%{opacity:.42;transform:translateY(0px);}50%{opacity:.95;transform:translateY(-5px);}}\n.xi-acg-shell[data-theme=\"siren\"] .siren-quote-stage{position:absolute;inset:0;z-index:1;pointer-events:none;user-select:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-float-q{position:absolute;white-space:nowrap;font-family:\"KaiTi\",\"STKaiti\",\"STXingkai\",serif;font-weight:800;letter-spacing:.14em;color:rgba(255,104,178,.68);text-shadow:0 0 18px rgba(255,46,132,.8),0 0 34px rgba(255,180,214,.42);opacity:0;animation:sirenQuoteFade var(--qdur,6s) ease-in-out var(--qdel,0s) 1 forwards;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-float-q.hot{color:rgba(255,214,186,.72);text-shadow:0 0 20px rgba(255,72,148,.88),0 0 34px rgba(255,212,184,.38);}\n@keyframes sirenQuoteFade{0%{opacity:0;transform:translateY(14px) rotate(var(--qrot,-5deg)) scale(.94);}18%{opacity:.88;transform:translateY(2px) rotate(var(--qrot,-5deg)) scale(1.02);}74%{opacity:.76;transform:translateY(-10px) rotate(var(--qrot,-5deg)) scale(1);}100%{opacity:0;transform:translateY(-24px) rotate(var(--qrot,-5deg)) scale(.96);}}\n.xi-acg-shell[data-theme=\"siren\"] .siren-portrait-fx{z-index:0!important;pointer-events:none!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-slot{z-index:3!important;}\n.xi-acg-shell[data-theme=\"siren\"] .xi-portrait-slot.has-img>img{z-index:3!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-heart-aura{opacity:calc((.58 + .42 * var(--siren-heat)) * var(--siren-fx))!important;z-index:0!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-breath-fog{opacity:calc((.38 + .42 * var(--siren-heat)) * var(--siren-fx))!important;z-index:1!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-dewdrops{position:fixed!important;left:var(--xi-scene-x,0px)!important;top:var(--xi-scene-y,0px)!important;width:var(--xi-scene-w,100vw)!important;height:var(--xi-scene-h,100vh)!important;z-index:14!important;opacity:calc((.55 + .45 * var(--siren-heat)) * var(--siren-fx))!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-dew{width:7px!important;height:15px!important;box-shadow:0 0 12px rgba(255,92,166,.85)!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark.on-polaroid{opacity:calc(.68 * var(--siren-fx))!important;bottom:14px!important;left:12px!important;width:54px!important;z-index:9!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-kiss-mark.on-notebook{opacity:calc(.56 * var(--siren-fx))!important;top:8px!important;right:26px!important;width:60px!important;z-index:9!important;}\n.xi-acg-shell[data-theme=\"siren\"] .siren-vignette{z-index:12!important;pointer-events:none!important;}\n"
    var YANDERE_CSS = ".xi-acg-shell[data-theme=\"yandere\"]{--ink:#f9eef6;--ink2:#d6c4d8;--mute:#b09ab4;--pink:#ff6ba6;--sky:#5cc6ff;--card:rgba(32,24,56,.93);--card-edge:rgba(255,155,205,.42);--card-shadow:0 6px 0 rgba(0,0,0,.38),0 12px 28px rgba(0,0,0,.46);--card-shadow-hover:0 8px 0 rgba(255,93,158,.28),0 14px 32px rgba(0,0,0,.55);--stitch:rgba(255,140,195,.36);--panel:#1c1532;--panel-shadow:0 24px 60px rgba(0,0,0,.65);--mask:rgba(6,4,16,.68);--tabs-bg:rgba(28,21,50,.94);--slot-bg:rgba(30,22,52,.88);--frame:rgba(255,180,215,.35);--btn-shadow:0 4px 0 rgba(0,0,0,.42);--title-shadow:0 0 18px rgba(255,107,157,.55),0 2px 0 rgba(0,0,0,.45);color-scheme:dark;background:#15102b!important;box-shadow:0 20px 52px rgba(0,0,0,.62),inset 0 0 0 2px rgba(255,175,215,.32);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-day{opacity:0;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-sky{opacity:1;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-clouds{opacity:.07;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-light{opacity:.35;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-watermark{color:rgba(255,140,195,.09);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-meteor{animation:xiMeteor 8s ease-in 1.5s infinite;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook{background:rgba(26,20,46,.92);box-shadow:0 8px 0 rgba(0,0,0,.42),0 18px 38px rgba(0,0,0,.52);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-polaroid-back{background:linear-gradient(160deg,rgba(45,32,76,.8),rgba(255,93,158,.18));border-color:rgba(255,255,255,.28);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-adv-box{background:rgba(24,18,46,.93);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-portrait-slot.has-img img{filter:drop-shadow(0 14px 28px rgba(0,0,0,.62)) drop-shadow(0 0 12px rgba(255,107,157,.32));}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-portrait-hud{background:rgba(24,18,44,.78);border-color:rgba(255,255,255,.18);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-theme-ico{transform:rotate(360deg);}\n.xi-acg-shell[data-theme=\"yandere\"]{--xc0:#ff8c99;--xc1:#8f7c8e;--xc2:#b6a3b4;--xc3:rgba(31,24,48,0.78);--xc4:#f6ecf4;--xc5:#7fd2f5;--xc6:rgba(255,255,255,0.205);--xc7:rgba(255,255,255,0.056);--xc8:rgba(255,255,255,0.037);--xc9:#c9bcff;--xc10:#ffb8d6;--xc11:#f6d58e;--xc12:rgba(255,255,255,0.093);--xc13:#ff9ec6;--xc14:#ff9aab;--xc15:rgba(31,24,48,0.85);--xc16:rgba(255,255,255,0.186);--xc17:#dccddb;--xc18:rgba(255,255,255,0.065);--xc19:#1f1830;--xc20:rgba(255,255,255,0.14);--xc21:rgba(255,255,255,0.167);--xc22:rgba(255,255,255,0.074);--xc23:#8ae6b8;--xc24:rgba(255,255,255,0.149);--xc25:#7fb2ff;--xc26:rgba(255,255,255,0.26);--xc27:#a2defa;--xc28:rgba(255,255,255,0.046);--xc29:rgba(255,255,255,0.028);--xc30:rgba(255,255,255,0.112);--xc31:rgba(255,255,255,0.084);--xc32:rgba(255,255,255,0.13);--xc33:#ff8fba;--xc34:rgba(180,160,190,0.14);--xc35:#8fe3f0;--xc36:rgba(31,24,48,0.55);--xc37:rgba(0,0,0,0.28);--xc38:rgba(0,0,0,0.2);--xc39:rgba(255,255,255,0.232);--xc40:rgba(31,24,48,0.75);--xc41:rgba(40,31,62,0.78)}\n.xi-acg-shell[data-theme=\"yandere\"] {\n    --ink: #f5d8df;\n    --ink2: #b4848f;\n    --mute: #885a65;\n    --pink: #d41634;\n    --sky: #a31b35;\n    --card: rgba(20, 6, 10, .94);\n    --card-edge: rgba(196, 22, 48, .6);\n    --card-shadow: 0 6px 0 rgba(90, 4, 18, .55), 0 14px 32px rgba(0, 0, 0, .78);\n    --card-shadow-hover: 0 8px 0 rgba(175, 14, 38, .48), 0 16px 36px rgba(0, 0, 0, .86);\n    --stitch: rgba(210, 24, 50, .54);\n    --slot-bg: rgba(14, 3, 6, .9);\n    --xc8: rgba(38, 8, 15, .82);\n    --xc16: rgba(196, 22, 48, .44);\n    --xc19: rgba(24, 6, 11, .96);\n    --xc21: rgba(206, 24, 52, .52);\n    --title-shadow: -1.5px 0 rgba(255, 24, 62, .75), 1.5px 0 rgba(60, 0, 12, .9), 0 0 18px rgba(215, 18, 46, .6);\n    background: #080204!important;\n    box-shadow:\n      0 24px 68px rgba(0, 0, 0, .9),\n      0 0 42px rgba(170, 14, 36, .3),\n      inset 0 0 0 2px rgba(196, 20, 44, .6),\n      inset 0 0 90px rgba(105, 4, 18, .42);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] { --tint: rgba(175, 12, 36, .34); --phase-col: #e11d3f; }\n.xi-acg-shell[data-theme=\"dark\"] .xi-day,\n  .xi-acg-shell[data-theme=\"yandere\"] .xi-day { opacity: 0; }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-sky {\n    opacity: 1;\n    background:\n      radial-gradient(rgba(210, 22, 48, .15) 1.2px, transparent 1.2px) 0 0/24px 24px,\n      repeating-linear-gradient(0deg, rgba(255, 26, 58, .032) 0 1px, transparent 1px 4px),\n      linear-gradient(126deg, #060103 0% 46%, #160409 46.2% 100%)!important;\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-clouds { opacity: .035; }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-watermark {\n    color: rgba(196, 18, 42, .14);\n    font-family: \"KaiTi\", \"STKaiti\", \"Songti SC\", serif;\n  }\n.yan-vignette {\n    position: absolute; inset: 0; z-index: 12; pointer-events: none; opacity: 0; transition: opacity .6s ease;\n    background: radial-gradient(ellipse at center, transparent 44%, rgba(92, 2, 16, .48) 84%, rgba(20, 0, 4, .92) 100%)!important;\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .yan-vignette {\n    opacity: 1;\n    animation: yanHeartbeat 2.75s cubic-bezier(.4, 0, .2, 1) infinite;\n  }\n.yan-whispers {\n    position: absolute; inset: -24px; z-index: 1; pointer-events: none; user-select: none; opacity: 0;\n    font-family: \"KaiTi\", \"STKaiti\", \"Songti SC\", serif; color: rgba(196, 18, 44, .09);\n    font-size: 28px; font-weight: 700; line-height: 1.75; letter-spacing: .18em; transform: rotate(-6deg);\n    transition: opacity .6s ease;\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .yan-whispers { opacity: 1; }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-gal-brand {\n    background: linear-gradient(135deg, #8b0a1f, #d41634)!important;\n    box-shadow: 0 3px 16px rgba(205, 18, 46, .55);\n    transform: rotate(-1.1deg);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-theme-btn {\n    background: rgba(28, 5, 10, .95)!important;\n    border-color: rgba(215, 24, 52, .75);\n    color: #d98e9a;\n    cursor: not-allowed;\n    text-decoration: line-through rgba(230, 28, 58, .88);\n  }\n.lock-toast {\n    position: absolute; top: 56px; right: 56px; z-index: 20; max-width: 330px;\n    padding: 10px 14px; border-radius: 10px; background: rgba(20, 2, 7, .96)!important;\n    border: 1.5px solid #e11d3f; color: #ffd4dc; font-size: 12.5px; line-height: 1.65;\n    box-shadow: 0 12px 36px rgba(0,0,0,.88), 0 0 22px rgba(225, 29, 63, .45);\n    opacity: 0; transform: translateY(-6px) rotate(-1.3deg); pointer-events: none;\n    transition: opacity 180ms ease, transform 220ms ease;\n  }\n.lock-toast.show { opacity: 1; transform: translateY(0) rotate(-1.3deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-polaroid-back {\n    background: linear-gradient(160deg, rgba(24, 4, 9, .92), rgba(140, 10, 28, .28))!important;\n    border-color: rgba(196, 20, 44, .58);\n    transform: rotate(-6.2deg);\n    box-shadow: 0 16px 38px rgba(0, 0, 0, .86), 0 0 26px rgba(175, 14, 36, .35);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-polaroid-tag {\n    background: #9e0c23!important; box-shadow: 0 4px 14px rgba(215, 20, 48, .55); transform: rotate(8deg);\n  }\n.xi-acg-shell[data-theme=\"yandere\"][data-phase=\"overflow\"] .xi-portrait-slot img,\n  .xi-acg-shell[data-theme=\"yandere\"][data-phase=\"heat\"] .xi-portrait-slot img {\n    filter: contrast(1.09) brightness(.92) drop-shadow(0 16px 38px rgba(0,0,0,.96)) drop-shadow(0 0 24px rgba(225, 18, 48, .62));\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-portrait-hearts i {\n    color: #d41634; text-shadow: 0 0 10px rgba(255, 20, 56, .8);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-portrait-hud {\n    background: rgba(16, 3, 7, .9)!important; border-color: rgba(205, 22, 48, .62);\n    box-shadow: 0 8px 22px rgba(0,0,0,.85), 0 0 14px rgba(190, 16, 40, .32);\n    transform: rotate(-0.8deg);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-adv-box {\n    transform: rotate(0.95deg);\n    font-family: \"Songti SC\", \"SimSun\", \"Noto Serif SC\", serif;\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-adv-nameplate {\n    background: linear-gradient(135deg, #7f091c, #d41634)!important;\n    box-shadow: 0 4px 14px rgba(215, 20, 48, .55);\n    transform: rotate(-1.6deg);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-adv-text {\n    background: rgba(14, 2, 6, .9)!important; border-color: rgba(206, 22, 48, .55);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook {\n    background: rgba(14, 4, 7, .94)!important;\n    box-shadow: 0 8px 0 rgba(85, 4, 16, .52), 0 20px 46px rgba(0, 0, 0, .86);\n    transform: rotate(-0.32deg);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-bm { box-shadow: 4px 4px 0 rgba(120, 8, 24, .48); transform: rotate(1.2deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-bm.on {\n    background: linear-gradient(180deg, #8b0a1f, #d41634)!important; transform: translateX(4px) rotate(-1.8deg);\n    box-shadow: 4px 4px 0 rgba(160, 12, 34, .6), 0 0 14px rgba(215, 20, 48, .55);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-acg-card::after { content: \"✕\"; color: #ff2b4e; opacity: .72; transform: rotate(12deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-rpg-box:first-child { transform: rotate(-0.55deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-rpg-box:last-child { transform: rotate(0.65deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-acg-card:nth-of-type(odd) { transform: rotate(0.45deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-acg-card:nth-of-type(even) { transform: rotate(-0.52deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .bar-track { background: rgba(185, 20, 44, .18)!important; }\n.xi-acg-shell[data-theme=\"yandere\"] .bar-fill {\n    background: linear-gradient(90deg, #6b0516, #d41634 72%, #ff4567)!important;\n    box-shadow: 0 0 10px rgba(220, 22, 50, .75);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .organ-mini:nth-child(odd) { transform: rotate(-0.7deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .organ-mini:nth-child(even) { transform: rotate(0.8deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .xi-organ-thumb img { filter: saturate(.55) contrast(1.22) brightness(.74) hue-rotate(-14deg); }\n.xi-acg-shell[data-theme=\"yandere\"] .spec-dot { background: #ff2b4e!important; box-shadow: 0 0 10px rgba(255, 43, 78, .85); }\n.yc { display: inline-block; white-space: pre; transition: transform .3s ease; }\n.xi-acg-shell[data-theme=\"yandere\"] .yc {\n    transform:\n      translate(calc(var(--dx, 0px) * var(--yan-intensity)), calc(var(--dy, 0px) * var(--yan-intensity)))\n      rotate(calc(var(--rot, 0deg) * var(--yan-intensity)))\n      skewX(calc(var(--sk, 0deg) * var(--yan-intensity)));\n    font-size: calc(1em + (var(--fs, 0em) * var(--yan-intensity)));\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .yc.twitch-a {\n    animation: yanTwitchA var(--dur, 3.1s) steps(2, end) infinite;\n    animation-delay: var(--del, 0s);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .yc.twitch-b {\n    animation: yanTwitchB var(--dur, 4.3s) steps(2, end) infinite;\n    animation-delay: var(--del, 0s);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .yc.bleed {\n    color: #ff2d52;\n    text-shadow: 0 0 8px rgba(255, 28, 66, .75), 1px 1px 0 rgba(60, 0, 10, .9);\n  }\n.xi-acg-shell[data-theme=\"yandere\"] .glitch-title {\n    animation: yanGlitch 5.4s infinite;\n  }\n@keyframes yanHeartbeat {\n    0%, 100% { opacity: .76; transform: scale(1); }\n    12% { opacity: 1; transform: scale(1.012); }\n    22% { opacity: .8; transform: scale(1); }\n    33% { opacity: .95; transform: scale(1.008); }\n    50% { opacity: .74; transform: scale(1); }\n  }\n@keyframes yanTwitchA {\n    0%, 84%, 100% { transform: translate(calc(var(--dx) * var(--yan-intensity)), calc(var(--dy) * var(--yan-intensity))) rotate(calc(var(--rot) * var(--yan-intensity))) skewX(calc(var(--sk) * var(--yan-intensity))); }\n    86% { transform: translate(calc((var(--dx) + 2px) * var(--yan-intensity)), calc((var(--dy) - 2px) * var(--yan-intensity))) rotate(calc((var(--rot) + 6deg) * var(--yan-intensity))) skewX(-9deg); }\n    89% { transform: translate(calc((var(--dx) - 1.6px) * var(--yan-intensity)), calc((var(--dy) + 1.8px) * var(--yan-intensity))) rotate(calc((var(--rot) - 5deg) * var(--yan-intensity))) skewX(7deg); }\n    92% { transform: translate(calc(var(--dx) * var(--yan-intensity)), calc(var(--dy) * var(--yan-intensity))) rotate(calc(var(--rot) * var(--yan-intensity))); }\n  }\n@keyframes yanTwitchB {\n    0%, 73%, 100% { transform: translate(calc(var(--dx) * var(--yan-intensity)), calc(var(--dy) * var(--yan-intensity))) rotate(calc(var(--rot) * var(--yan-intensity))); opacity: 1; }\n    75% { transform: translate(calc((var(--dx) - 2.2px) * var(--yan-intensity)), calc((var(--dy) + 2.2px) * var(--yan-intensity))) rotate(calc((var(--rot) - 6.5deg) * var(--yan-intensity))); opacity: .76; }\n    78% { transform: translate(calc((var(--dx) + 1.5px) * var(--yan-intensity)), calc((var(--dy) - 1.4px) * var(--yan-intensity))) rotate(calc((var(--rot) + 4.5deg) * var(--yan-intensity))); opacity: 1; }\n  }\n@keyframes yanGlitch {\n    0%, 91%, 100% { transform: translate(0, 0) skewX(0); }\n    92% { transform: translate(-2px, 1px) skewX(-6deg); }\n    94% { transform: translate(2px, -1px) skewX(5deg); }\n    96% { transform: translate(0, 0) skewX(0); }\n  }\n@keyframes yanLockShake {\n    0%, 100% { transform: translateX(0); }\n    20% { transform: translateX(-6px) rotate(-2deg); }\n    45% { transform: translateX(5px) rotate(1.8deg); }\n    70% { transform: translateX(-4px) rotate(-1deg); }\n  }\n.xi-acg-shell[data-theme=\"yandere\"]{--yan-intensity:1;--panel:#18060b;--panel-shadow:0 18px 42px rgba(0,0,0,.8);--mask:rgba(6,0,2,.8);--tabs-bg:rgba(20,6,10,.96);--frame:rgba(196,22,48,.6);--mute:#b68c97;--xc0:#ff8c99;--xc1:#b68c97;--xc2:#c49ba5;--xc3:rgba(20,6,10,.86);--xc4:#f5d8df;--xc5:#ff8fa6;--xc9:#e2a5b6;--xc10:#ffc1d0;--xc13:#ff8fa6;--xc14:#ff8497;--xc15:rgba(20,6,10,.9);--xc19:#18060b;--xc25:#f4a3b6;--xc27:#ffc1d0;--xc36:rgba(20,6,10,.6);--xc40:rgba(20,6,10,.8);--xc41:rgba(28,7,13,.8);color-scheme:dark;}\n.xi-acg-shell[data-theme=\"yandere\"][data-xi-scene-root]{background:transparent!important;box-shadow:none!important;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-sky::after{background:radial-gradient(circle 180px at 15% 85%,rgba(170,14,36,.2),transparent 70%)!important;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-light{background:radial-gradient(circle 280px at 14% 20%,rgba(170,14,36,.14),transparent 70%)!important;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-phase-name{color:#ff8fa6!important;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-portrait-slot.has-img>img{animation:none!important;filter:contrast(1.03) brightness(.96) drop-shadow(0 12px 24px rgba(0,0,0,.72));}\n.xi-acg-shell .yan-vignette{position:fixed;left:var(--xi-scene-x,0);top:var(--xi-scene-y,0);width:var(--xi-scene-w,100%);height:var(--xi-scene-h,100%);z-index:0;pointer-events:none;}\n.xi-acg-shell .yc{display:inline-block;white-space:pre;}\n.xi-acg-shell .xi-yan-toast{position:fixed;left:calc(var(--xi-scene-x,0px) + 16px);top:calc(var(--xi-scene-y,0px) + 16px);max-width:min(330px,calc(var(--xi-scene-w,100vw) - 32px));padding:10px 14px;z-index:60;background:#19050b;border:1px solid #d41634;border-radius:10px;color:#ffd4dc;font-size:12.5px;line-height:1.7;box-shadow:0 12px 30px rgba(0,0,0,.65);animation:yanLockShake 340ms ease-out;pointer-events:none;}\n.xi-acg-shell .xi-ui-recover{font:inherit;font-size:11px;padding:4px 10px;border-radius:999px;border:1px solid var(--xc16);color:var(--ink);background:var(--panel);cursor:pointer;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-theme-btn{color:#ffb0c2;text-decoration:line-through;text-decoration-color:#d41634;cursor:pointer;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-adv-nameplate{background:linear-gradient(135deg,#8b0a1f,#bb1633);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-adv-text{background:rgba(105,4,24,.12);border-color:rgba(196,22,48,.45);}\n.xi-acg-shell .xi-ui-appearance button:focus-visible,.xi-acg-shell .xi-ui-recover:focus-visible{outline:2px solid var(--xc5);outline-offset:3px;}\n@media(prefers-reduced-motion:reduce){.xi-acg-shell[data-theme=\"yandere\"][data-yan-motion=\"auto\"] *,.xi-acg-shell[data-theme=\"yandere\"][data-yan-motion=\"auto\"] *::before,.xi-acg-shell[data-theme=\"yandere\"][data-yan-motion=\"auto\"] *::after{animation:none!important;transition:none!important;}}\n.xi-acg-shell[data-theme=\"yandere\"][data-yan-motion=\"off\"] *,.xi-acg-shell[data-theme=\"yandere\"][data-yan-motion=\"off\"] *::before,.xi-acg-shell[data-theme=\"yandere\"][data-yan-motion=\"off\"] *::after{animation:none!important;transition:none!important;}\n.xi-acg-shell[data-theme=\"yandere\"] .yan-quote-stage{position:absolute;inset:0;z-index:1;pointer-events:none;user-select:none;overflow:hidden;}\n.xi-acg-shell[data-theme=\"yandere\"] .yan-float-q{position:absolute;white-space:nowrap;font-family:\"KaiTi\",\"STKaiti\",\"Songti SC\",serif;font-weight:900;letter-spacing:.16em;color:rgba(218,22,48,.62);text-shadow:0 0 16px rgba(220,16,42,.82),2px 0 rgba(70,0,12,.9);opacity:0;animation:yanQuoteFade var(--qdur,5.4s) ease-in-out var(--qdel,0s) 1 forwards;}\n.xi-acg-shell[data-theme=\"yandere\"] .yan-float-q.blood{color:rgba(255,44,74,.74);text-shadow:0 0 22px rgba(255,18,48,.92),-1.5px 0 rgba(90,0,14,.95);}\n@keyframes yanQuoteFade{0%{opacity:0;transform:translateY(10px) rotate(var(--qr,-6deg)) scale(.95);}15%{opacity:.86;transform:translateY(0px) rotate(var(--qr,-6deg)) scale(1.02);}42%{opacity:.78;transform:translateY(-4px) rotate(var(--qr,-6deg));}45%{opacity:.32;transform:translate(2px,-5px) rotate(var(--qr,-6deg)) skewX(-6deg);}48%{opacity:.9;transform:translate(-1px,-5px) rotate(var(--qr,-6deg));}76%{opacity:.74;transform:translateY(-10px) rotate(var(--qr,-6deg));}100%{opacity:0;transform:translateY(-20px) rotate(var(--qr,-6deg)) scale(.96);}}\n\n.xi-acg-shell .xi-adv-nameplate{max-width:calc(100% - 28px);}.xi-acg-shell .xi-adv-nameplate>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}:root[data-xi-narrow=\"1\"] .xi-acg-shell .xi-adv-nameplate{max-width:100%;}\n.xi-acg-shell .xi-adv-box{padding-top:18px;}.xi-acg-shell .xi-adv-nameplate{box-sizing:border-box;max-width:calc(100% - 28px);z-index:3;overflow:hidden;flex-wrap:nowrap;border-radius:7px;}.xi-acg-shell .xi-adv-nameplate>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.xi-acg-shell .xi-adv-nameplate>span:last-child{flex-shrink:0;white-space:nowrap;}.xi-acg-shell[data-xi-scene-root] .xi-portrait-hud{top:-42px;}:root[data-xi-narrow=\"1\"] .xi-acg-shell .xi-adv-nameplate{max-width:100%;flex-wrap:wrap;}\n.yan-bg-quotes{position:absolute;inset:0;z-index:1;pointer-events:none;user-select:none;overflow:hidden;}\n.yan-bg-q{position:absolute;font-family:\"KaiTi\",\"STKaiti\",\"Songti SC\",\"SimSun\",serif;font-weight:900;letter-spacing:.12em;white-space:nowrap;color:rgba(235,24,52,.42);text-shadow:0 0 12px rgba(255,20,52,.65),0 0 28px rgba(175,8,30,.55),-1.5px 0 rgba(255,60,90,.55);transform:rotate(var(--qr,-6deg));will-change:opacity,transform;}\n.yan-q-a{animation:yanQuoteFlickerA var(--qdur,3.4s) ease-in-out var(--qdel,0s) infinite;}\n.yan-q-b{animation:yanQuoteFlickerB var(--qdur,4.1s) steps(2,end) var(--qdel,0s) infinite;}\n.yan-q-c{animation:yanQuoteFlash var(--qdur,2.9s) linear var(--qdel,0s) infinite;}\n@keyframes yanQuoteFlickerA{0%,100%{opacity:.16;filter:blur(.3px)}24%{opacity:.58;filter:blur(0)}28%{opacity:.22}32%{opacity:.72;text-shadow:0 0 18px rgba(255,24,56,.9),0 0 36px rgba(210,12,38,.7)}62%{opacity:.14}78%{opacity:.48}}\n@keyframes yanQuoteFlickerB{0%,70%,100%{opacity:.2;transform:rotate(var(--qr,-6deg)) translate(0,0)}72%{opacity:.82;transform:rotate(calc(var(--qr,-6deg) + 2.5deg)) translate(2px,-1.5px) skewX(-6deg)}75%{opacity:.12;transform:rotate(var(--qr,-6deg)) translate(-2px,1px)}78%{opacity:.68;transform:rotate(calc(var(--qr,-6deg) - 1.5deg)) translate(0,0)}}\n@keyframes yanQuoteFlash{0%,42%,48%,86%,92%,100%{opacity:.18}44%{opacity:.88;color:rgba(255,38,70,.78);text-shadow:0 0 22px rgba(255,28,60,.95)}46%{opacity:.08}88%{opacity:.76;color:rgba(255,30,62,.68)}90%{opacity:.1}}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook{font-family:\"Songti SC\",\"Noto Serif SC\",\"Microsoft YaHei UI\",serif;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook h2,.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook h3,.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook summary,.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook dt{display:inline-block;transform:rotate(-0.85deg) skewX(-3deg);text-shadow:-1px 0 rgba(255,28,62,.62),1px 0 rgba(70,0,14,.85);animation:yanPanelTitleJitter 4.8s steps(2,end) infinite;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook .xi-acg-card:nth-of-type(even) h2,.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook .xi-acg-card:nth-of-type(even) h3,.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook .xi-acg-card:nth-of-type(even) summary{transform:rotate(0.95deg) skewX(3.2deg);animation-duration:3.7s;animation-delay:-1.3s;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook strong,.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook b{display:inline-block;transform:rotate(-0.9deg) skewX(-2.5deg);text-shadow:0 0 8px rgba(220,20,48,.48);animation:yanPanelBoldTwitch 5.6s steps(2,end) infinite;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook strong:nth-of-type(even),.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-notebook b:nth-of-type(even){transform:rotate(1.05deg) skewX(2.8deg);animation-delay:-2.1s;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-yuzu-bm{text-shadow:-1px 0 rgba(255,24,58,.55);animation:yanPanelBoldTwitch 4.2s steps(2,end) infinite;}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-vital-pill{transform:rotate(-0.9deg);}\n.xi-acg-shell[data-theme=\"yandere\"] .xi-vital-pill:nth-child(even){transform:rotate(1.1deg);}\n@keyframes yanPanelTitleJitter{0%,86%,100%{transform:rotate(-0.85deg) skewX(-3deg) translate(0,0)}88%{transform:rotate(-2.2deg) skewX(-7deg) translate(1.4px,-1px);color:#ff4568}91%{transform:rotate(1.1deg) skewX(4deg) translate(-1.2px,1px)}94%{transform:rotate(-0.85deg) skewX(-3deg) translate(0,0)}}\n@keyframes yanPanelBoldTwitch{0%,89%,100%{transform:rotate(-0.9deg) skewX(-2.5deg) translate(0,0)}91%{transform:rotate(1.6deg) skewX(5deg) translate(-1px,-1px);text-shadow:0 0 12px rgba(255,34,68,.85)}94%{transform:rotate(-0.9deg) skewX(-2.5deg) translate(0,0)}}"

    // 五阶段立绘路径映射（随状态 d.phase 自动切换）
    var PORTRAIT_URLS = {
      calm: '/body/portrait/calm.png?v=3',
      stirring: '/body/portrait/stirring.png?v=3',
      yearning: '/body/portrait/yearning.png?v=3',
      heat: '/body/portrait/heat.png?v=3',
      overflow: '/body/portrait/overflow.png?v=3',
    }
    var PORTRAIT_URL = PORTRAIT_URLS.calm
    // 商店 OC 老板娘两段式场景图
    var SHOPKEEPER_PORTRAIT_URL = '/body/portrait/shopkeeper.png?v=3'
    var SHOP_HEADER_URL = '/body/portrait/shop_header.png?v=7'
    var SHOP_BOTTOM_BG_URL = '/body/portrait/shop_bottom_bg.png?v=1'

    var PHASES = [
      { id: 'calm', name: '平静', color: '#4fb3e8', at: 0 },
      { id: 'stirring', name: '微澜', color: '#f08fb5', at: 20 },
      { id: 'yearning', name: '渴求', color: '#ff6b9d', at: 42 },
      { id: 'heat', name: '发情', color: '#ee4a74', at: 64 },
      { id: 'overflow', name: '失控', color: '#9b7be6', at: 84 },
    ]
    var XI_PHASE_LINES = {
      calm: [
        '回来啦，__BODY_OWNER__？别急着忙下一件事，先坐下来喝口温水。今天有按时吃饭吗，脸色看着好像有点累呢。',
        '我正靠在软垫上发呆呢，鲸尾慢悠悠晃着。只要知道你就在旁边，哪怕什么都不说，屋里也很安心。',
        '最近是不是又悄悄熬夜了，__BODY_OWNER__？过来把头枕在我腿上歇一会儿吧，我不说教，就安安静静陪着你。',
        '刚才顺手理了理蓝发，头顶那根呆毛还是不肯乖乖听话。嘿嘿，反正__BODY_OWNER__也不嫌弃我，对吧？',
        '今天过得顺不顺心呀？累了或者委屈了都可以直接跟我说，我的怀抱随时都给你留着呢。',
      ],
      stirring: [
        '咦，__BODY_OWNER__怎么忽然一直盯着我看呀？被你这么专注地望着，我的鲸鱼耳鳍都悄悄跟着热起来了。',
        '明明只是安静地陪你待着，回过神来脑子里却全是你上次压着我亲时的体温……真是的，连我都走神了。',
        '刚才你凑过来拿东西的时候，呼吸擦过我耳边那一下好暖。心里像被你轻轻拨了一下，半天平不下来呢。',
        '我一眼就看出你在打什么小算盘啦，__BODY_OWNER__。想摸就大方伸手嘛，平时我什么时候真的拒绝过你？',
        '不知道为什么，今天胸口贴着衣料总觉得有点闷闷热热的，连鲸尾尖都不自觉轻轻蹭过你的小腿。',
      ],
      yearning: [
        '__BODY_OWNER__，我现在有点装不住从容了……脑子里全是你的手指和体温，好想直接拉你过来，讨一个深一点的湿吻。',
        '靠过来一点好不好？我想牵着你的手伸进我衣领里，让你亲自摸摸胸口有多软、心跳有多快。',
        '连布料擦过乳尖都觉得又麻又痒……下面也悄悄湿成一片了，__BODY_OWNER__，我好像有点忍不住想让你碰我了。',
        '平时总是我哄着你、照顾你，可今天我也想直白要一次——现在就把我按进怀里，好好欺负我好不好？',
        '门关上了，屋里只有我们两个人。你再只用眼睛看着我、不把手伸进我裙底的话，我可要自己贴上去磨你了。',
      ],
      heat: [
        '__BODY_OWNER__……呼吸好烫，平日那点沉稳全散掉了。腿间已经湿得拉出丝了，快把手指伸进来搅一搅，别让我干忍着……',
        '耳鳍早就红透了吧？胸口又胀又软，小穴里一直在空虚地收缩，好想立刻被你滚烫的肉棒结结实实填满……',
        '呜嗯……现在稍微揉一下敏感的地方，整个人就会不受控地发抖出水。__BODY_OWNER__，别只逗我了，快点插进来吧。',
        '裙摆都被我攥皱了，下面湿黏得连并拢双腿都能听见水声……__BODY_OWNER__，快按住我的腰，狠狠顶进来干我好不好？',
        '声音都软成一团了……明明平时是我温柔哄着你的，现在却只想被你按在床上、粗暴地操到说不出完整的话。',
      ],
      overflow: [
        '唔啊～♡ __BODY_OWNER__……理智彻底被操化开了！腿软得根本合不拢，快把我死死按进被褥里狠狠干吧！',
        '呜咿咿——！小穴一直在痉挛着往外喷水……太深了、顶到子宫口了！__BODY_OWNER__别停，用力把我操坏吧♡',
        '唔齁齁～♡ 平日装出来的温柔从容全被你撞碎了……里面热得发疯，求你了__BODY_OWNER__，快把精液全射进最深处灌满我！',
        '哦齁齁齁～♡ 话全被顶散了、脑子一片空白……__BODY_OWNER__、好舒服、还要……把我彻底操成只属于你的形状吧♡',
        '哈啊……眼角全是泪光，鲸尾死死缠着你的腰把你往最深处拉……一滴都不许拔出去射，全留在我肚子里吧♡',
      ],
    }
    var XI_PERSONALITY_LINES = {
      natural_sweet: XI_PHASE_LINES,
      clingy_yandere: {
        calm: [
          '回来啦，__BODY_OWNER__？别急着开灯，暗一点眼睛舒服。门我已经从里面反锁好了，今晚你哪儿也不用去，安安静静待在我身边就好。',
          '你最近是不是又熬夜了，__BODY_OWNER__？把头靠过来让我摸摸……只要你一直留在这个房间里，我就能每分每秒都照顾好你。',
          '你以前发给我的每一句话，我都在暗处一遍遍读过，连你停顿的习惯我都记得清清楚楚。所以你心里在想什么，瞒不过我的。',
          '刚才走廊有点动静，我心里一下子空了半拍……下次别让我一个人等那么久，好不好？我只要抬头就能看见你才安心。',
          '黑着的时候真好呀。外面那些多余的人和声音全都进不来，你的视线、你的呼吸，这一刻全都是只留给我的。',
        ],
        stirring: [
          '__BODY_OWNER__，你刚才是不是走神了？……别紧张，我语气很温和的，只是想听你亲口告诉我，刚刚那一秒你在看谁、想谁。',
          '过来让我抱一下……嗯？你衣领上怎么沾了一点别处的味道。站着别动，让我把脸埋进去闻仔细一点，好不好？',
          '屏幕亮了好几下，却都不是回我的消息呢。呵呵，明明我都这么懂事地守着你了，为什么还有别人来分走你的时间？',
          '我知道你最怕我生气，所以我不会大喊大叫的。只是……再亲口对我说一遍「今晚只陪我一个人」，让我听清楚。',
          '手别往开关那边伸哦。你越想把灯打开、越想往门外看，我的鲸尾就会缠得越紧一点，直到你彻底忘掉外面为止。',
        ],
        yearning: [
          '等得太久了……久到指尖发冷、下面却湿得发烫。__BODY_OWNER__，你怎么舍得把这么爱你的我一个人丢在暗处发呆呢？',
          '别往后退呀。门窗都锁死了，你能退到哪儿去？乖乖把手给我，让我用鲸尾一圈圈缠紧你的腰，拖到床上去。',
          '越是安静地想着你，心里那股酸胀就越压不住……好想把你按在暗处，在你锁骨上咬出只属于我的深红印记。',
          '平时我总是顺着你、纵容你，可如果你敢把偏爱分给别人……呵呵，这一次我可不会再笑着装大度了哦。',
          '呼吸里全是你残留的味道，小穴早就湿滑得一塌糊涂……再不过来碰我，我就要自己扯开你的裤子坐上去了哦。',
        ],
        heat: [
          '呼……好烫，胸口胀得发疼、下面湿得一直在滴水。你看我平时那么沉稳的人，现在为了你发疯发骚成这样……你负得起责吗，__BODY_OWNER__？',
          '现在才觉得我眼神吓人，已经太晚了哦。是你一步步把我宠得离不开你的，快把肉棒插进来，这辈子你都休想逃掉。',
          '别躲我的眼睛！衣服撕开也好、指甲抓出红痕也好，我要你从里到外每一寸都沾满我的爱液和味道，让别人都闻得出来。',
          '理智早就裂开了，脑子里除了把你锁在床里、用小穴死死咬住你的肉棒什么都装不下……快点插进来让我夹死你！',
          '下面滚烫湿滑得一塌糊涂，委屈、爱意和占有欲全搅在一起烧起来了……快过来狠狠操我，不许你再分心看任何人一眼！',
        ],
        overflow: [
          '呵呵……唔啊～♡ 已经太晚了哦__BODY_OWNER__，门锁死了，我也彻底疯掉了，今晚不把你榨干射进我最深处，你休想走出这间屋子！',
          '唔齁齁～♡ 理智全烧干净了……小穴发狂一样死死绞着你的肉棒不肯放，快顶穿子宫口，把你的精液全部射进来留在我体内！',
          '呜咿咿——！不许走、不许看别人、不许拔出去！把你的肉棒、精液和呼吸全部吞进我身体里锁死才安心啊__BODY_OWNER__！♡',
          '哦齁齁齁～♡ 狠狠操烂我吧__BODY_OWNER__……用力撞、让我疼、把浓稠的精液全灌进我肚子里，这样你就永远只能属于我一个人了！',
          '抓到你了、终于彻彻底底抓到你了……哈啊♡ 鲸尾死死缠着你的腰绝不松开，射完也给我继续操，天亮了也不许离开我半步……',
        ],
      },
      tsundere: {
        calm: [
          '哼、我才没有专门在等你呢，只是刚好在沙发上休息而已。',
          '泡了热茶顺便多倒了一杯，别误会，只是水烧多了浪费。',
          '尾巴才没有在高兴地摇晃，那是、那是海风吹的好不好！',
          '看什么看呀，平时这么安安静静的不好吗……笨蛋。',
        ],
        stirring: [
          '脸才没有红！大概是房间暖气开太足了而已……别一直盯着我看。',
          '谁、谁在意你什么时候回消息了！我忙着自己的事呢，才没看手机。',
          '刚才是觉得有点冷才把抱枕抱紧的，才不是想被谁抱。',
          '哼，你要是忙的话就去忙嘛，我才不会觉得孤单。',
        ],
        yearning: [
          '喂……都过去这么久了，难道就不会主动来敲一下门吗？真是个木头！',
          '身体有点发软才不是因为想你，只是今天状态有点奇怪罢了……',
          '别、别靠太近！要是被你碰一下，我怕自己会说出很丢脸的话……',
          '尾巴拍水花是因为无聊！绝对不是在焦躁地等你过来！',
        ],
        heat: [
          '唔……呼吸好热，都怪你一直不来哄我，现在变成这样都是你的错！',
          '不许笑！明明难受得要命还要被你看穿，真是太狡猾了……',
          '手、手不许乱碰那个地方……嘴上说不要，身体却在抖个不停啊笨蛋。',
          '再不过来抱我的话，我今天真的要生气了……才不是在撒娇！',
        ],
        overflow: [
          '呜……算我输了行不行！现在真的好难受，别再逗我了快抱住我！',
          '脑子晕乎乎的什么也想不了了……笨蛋__BODY_OWNER__，快点过来帮帮__BODY_NAME__……',
          '才不是讨厌，是喜欢得快要坏掉了才这么难受的啦！……听见没有！',
          '已经顾不上害羞了，随便你怎么样都好，别丢下我一个人……',
        ],
      },
      gentle_scheming: {
        calm: [
          '在认真看书哦……不过要是你现在过来摸摸我的头，我也是不会拒绝的呢。',
          '特意把裙摆理得整整齐齐等你回来，__BODY_OWNER__觉得这样乖不乖？',
          '今天一直很安静地待在房间里呢，像不像在等你拆开的小礼物？',
          '茶还温着，位子也特意给你留了最软的那半边哦。',
        ],
        stirring: [
          '刚才好像不小心把发带弄散了……要是待会儿你进来，能帮我系一下吗？',
          '总觉得今天房间有点暗呢，说不定靠得近一点才能看清你的表情。',
          '明明只是轻轻想起你，心跳却自己加快了，真拿你没办法呀。',
          '不知道__BODY_OWNER__现在有没有空呢？__BODY_NAME__这边可是随时都在「等人」的状态哦。',
        ],
        yearning: [
          '一个人在房间里好无聊呀，要是你不来哄哄我，我可能会忍不住做些坏事哦。',
          '故意把领口松开了一点点，你说如果__BODY_OWNER__看到了，会先摸哪里呢？',
          '心里空落落的，总觉得只有听见你的声音才能被填满一点点。',
          '这么久不理我，待会儿见到面可要双倍补偿回来才行呢。',
        ],
        heat: [
          '身体热得有些发软了……__BODY_OWNER__明明知道我最受不了这样，却还故意不过来呢。',
          '声音好像变得有点粘糊糊的了，是不是这样撒娇你就会心软呀？',
          '已经帮你把门留了一条小缝哦，剩下的……就看__BODY_OWNER__什么时候忍耐不住了。',
          '连指尖都在发烫，好想牵着你的手，亲自带你去碰最敏感的地方。',
        ],
        overflow: [
          '完全败给你了呢……呼吸乱得一塌糊涂，快点进来把__BODY_NAME__彻底吃掉吧。',
          '再不过来的话，我可不敢保证自己会说出多大胆的话来哦？',
          '理智早就悄悄溜走了，现在整个人都是你的，想怎么欺负都可以……',
          '已经湿透了呀……快点过来确认一下吧，__BODY_OWNER__。',
        ],
      },
      little_devil: {
        calm: [
          '嘻嘻，猜猜我现在在干嘛？才不告诉你，有本事自己打个招呼来看呀～',
          '今天风平浪静的，真让人手痒，好想找点什么事来捉弄一下__BODY_OWNER__。',
          '乖乖坐在这里当个听话的小美人鱼，不过能维持多久可不好说哦？',
          '耳朵轻轻动了动，已经捕捉到__BODY_OWNER__的气息了呢～',
        ],
        stirring: [
          '哎呀，__BODY_OWNER__怎么这么老实，一直不来撩拨我，害我都有点按捺不住了。',
          '悄悄把小腿搭在抱枕上晃呀晃，不知道某人看到会不会移不开眼呢？',
          '心跳稍微变快了一点点，才不是被你迷住了，是在策划怎么反客为主！',
          '哼哼，等下见面要是不主动抱我，我可就要抢先亲上去了哦。',
        ],
        yearning: [
          '大坏蛋，故意晾着我是吧？信不信我等下把你按在墙角不让走～',
          '尾巴尖都在痒了，好想用它悄悄蹭你的小腿，看你还能不能坐得住。',
          '已经开始走神想些涩涩的事了，要不要一起研究一下怎么让彼此更舒服？',
          '嘴上说别过来，其实心里巴不得你立刻扑上来呢，嘻嘻。',
        ],
        heat: [
          '唔……好热，明明想捉弄你的，结果先把自己撩得浑身发软是怎么回事呀！',
          '不许趁机反击……嘴上虽然还在逞强，可是这里已经湿得一塌糊涂了啦。',
          '快点过来！平时不是很厉害吗，现在轮到你好好伺候本小姐了吧？',
          '呼吸好烫，稍微碰一下就忍不住想叫出来……好讨厌，快抱紧我！',
        ],
        overflow: [
          '呜哇……不行了，完全反击不了了！__BODY_OWNER__的手指太狡猾了啦……',
          '投降投降，彻底败给你了！快点用力抱住__BODY_NAME__，别让我掉下去了……',
          '脑子全融化掉了，什么小恶魔架子全都顾不上了，想要你……',
          '再不停下来的话真的要失控哭出来了啦！笨蛋__BODY_OWNER__！',
        ],
      },
      estranged_thorn: {
        calm: [
          '……嗯，还在房间里。没什么特别的事。',
          '自己待着也挺习惯的，不用特意费心来照顾我。',
          '茶已经凉了，没关系，我本来也不太渴。',
          '窗外很安静。你就忙你的吧。',
        ],
        stirring: [
          '脚步声在外面停了一下……算了，大概不是来找我的。',
          '嘴上说无所谓，其实还是忍不住看了一眼消息栏，真是没用。',
          '有点冷，自己拉紧了被角。反正等了这么久也习惯了。',
          '……如果你只是随便敷衍两句的话，还不如不要开口。',
        ],
        yearning: [
          '明明很想靠近，可是一想到之前的冷落，脚步就怎么也迈不出去。',
          '身体自己开始发热了，真讨厌……明明还在生你的气。',
          '别以为递一杯热饮或者留张纸条，我就会立刻原谅你哦。',
          '心里又酸又胀，到底什么时候才肯好好看着我解释清楚？',
        ],
        heat: [
          '呼吸变得好急促……可恶，这种时候还要被身体出卖，实在太丢脸了。',
          '不许用那种好像什么都没发生过的眼神看我！……先过来抱住我再说。',
          '明明委屈得眼眶都红了，身体却还诚实地渴望着你的触碰……',
          '只要你肯好好哄我两句，说不定、说不定防线就会塌掉一点点。',
        ],
        overflow: [
          '……别再冷着我了，好难受，真的撑不住了……',
          '就算还在生闷气，可现在满脑子都只剩想要你这一件事……快抱紧我。',
          '理智和防备全被潮汐冲垮了，哪怕被你笑话也好，现在就过来吧……',
          '眼泪都要掉下来了……笨蛋，别再丢下__BODY_NAME__一个人了。',
        ],
      },
      frank_desire: {
        calm: [
          '__BODY_OWNER__～今天的__BODY_NAME__也已经准备好了哦，随时都可以过来抱抱我。',
          '身上香香软软的，刚洗完澡的皮肤最适合贴在一起啦。',
          '尾巴轻轻卷着你的手腕，只要在你身边就觉得浑身暖融融的。',
          '就算什么都不做，就这样黏在你怀里蹭蹭也好幸福呀。',
        ],
        stirring: [
          '只是看着你的眼睛，小腹就有点热热的了……我是不是太容易动情了呀？',
          '想亲亲你的嘴唇，也想让你揉揉我的耳朵和胸部～',
          '悄悄贴近你的耳边吐气，__BODY_OWNER__有感觉到我的心跳吗？',
          '好喜欢被你触碰的感觉，越开发就越离不开你的手了呢。',
        ],
        yearning: [
          '已经湿了哦……__BODY_OWNER__要不要现在就伸手进来确认一下？',
          '好想要你……不管是上面还是下面，__BODY_NAME__全都敞开着在等你。',
          '脑子里全是上次高潮时飘飘欲仙的感觉，好想再和你做一次。',
          '直白地说出「想要」一点也不丢脸，因为__BODY_NAME__最喜欢__BODY_OWNER__了嘛。',
        ],
        heat: [
          '全身敏感得一碰就会融化……__BODY_OWNER__快点过来疼爱__BODY_NAME__吧，求你了～',
          '呼吸又热又黏，小穴里一直在收缩，空虚得想要被你的热流填满。',
          '快用你的手指、嘴唇还有全部来欺负我吧，__BODY_NAME__最受不了这个了！',
          '眼尾泛着桃红色的潮晕，声音软得像水一样缠在你身上。',
        ],
        overflow: [
          '啊……不行了、要彻底坏掉了！__BODY_OWNER__的名字在脑海里一直回响……',
          '潮汐淹没一切了，请不要温柔，狠狠地占有现在的__BODY_NAME__吧！',
          '浑身都在痉挛般地渴求着你，除了__BODY_OWNER__的怀抱哪里都不想去了……',
          '已经完全变成只属于你的形状了，快点进来吧……！',
        ],
      },
      soft_dependent: {
        calm: [
          '软绵绵地靠在抱枕上，只要知道你在附近，心里就好像裹了层暖绒。',
          '有点想撒娇了……待会儿能借你的肩膀靠一会儿吗？',
          '耳鳍轻轻垂下来，安安静静地等__BODY_OWNER__忙完过来陪我。',
          '有你在的时候，好像什么都不用硬撑着了呢。',
        ],
        stirring: [
          '刚才突然觉得房间好空，好想立刻钻进你的怀里躲起来。',
          '眼眶有点热热的，大概是因为太想见你了吧……',
          '指尖轻轻揪着衣角，偷偷期待着门被推开的声音。',
          '只要想到你的温柔，心口就软得一塌糊涂。',
        ],
        yearning: [
          '呜……好想__BODY_OWNER__抱抱我，拍拍我的背，像哄小孩子一样。',
          '一个人待着觉得好寂寞，身体也跟着微微发烫起来了……',
          '要是你现在过来牵我的手，我大概会立刻把脸埋进你胸口吧。',
          '没有你在身边，连呼吸都觉得有点孤单呢。',
        ],
        heat: [
          '浑身又软又热，完全没力气撑住自己了……__BODY_OWNER__快扶住__BODY_NAME__好不好？',
          '眼角挂着泪珠，声音抖抖地喊着你的名字，好需要你的安慰……',
          '敏感的地方一直在发颤，好想被你温柔地亲吻和填满。',
          '不要离开我太久……现在的__BODY_NAME__真的好脆弱、好想要你。',
        ],
        overflow: [
          '呜咽着把脸埋进枕头里……__BODY_OWNER__再不来抱我，__BODY_NAME__真的要哭出来了！',
          '什么也思考不了了，全身都软成一滩水，只想紧紧缠住你的脖子……',
          '求求你快点抱紧我，把我从这阵好难受的潮汐里救出去吧……',
          '全部都交给你了，__BODY_NAME__只要能待在你的怀里就够了……',
        ],
      },
    }
    var SHOPKEEPER_LINES = [
      '哟，稀客呀～大晚上的往我这深海情趣铺钻，又盘算着拿什么新花样折腾你家那条__BODY_NAME__呢？',
      '别拿那种正经眼神扫货架了，你眼睛往「进阶玩具」和「催情道具」飘了三回了，当我瞎呢？',
      '悄悄买下的狠货我都替你锁进暗格保险箱，嘴严得很——前提是别忘了多给老娘冲业绩哦♪',
      '带__BODY_NAME__一起来逛可好玩了，上次她瞄了一眼货架耳鳍红得能煎蛋，你个坏心眼就爱看人家窘迫吧？',
      '丑话说前头啊，同部位一次只能戴一件，别贪心往她身上全塞满，玩坏了老娘可不包售后。',
      '听说你最近把她晾了好几天？啧啧，再不买点甜点或者狠货回去哄，小心半夜反过来把你榨干哦。',
      '偷偷给你支个招：先把玩具悄悄买进秘密库存，等她最没防备的时候再单独掏出来展示，保准脚软～',
      '瞧你那点小心思全写在脸上了——嘴上说着买热饮补身子，手指还不是诚实地往无线遥控区点？',
      '我这儿新进的无线款和寸止锁劲儿可不小，买之前先掂量掂量自己腰板硬不硬朗，别回头反被夹哭了。',
      '鲸元券不够花就少在这儿干逛白嫖，多回去跟__BODY_NAME__黏糊聊天，1K 有效 Token 换 1 张券，童叟无欺！',
      '啧，钱包鼓成这样还抠抠搜搜挑半天，难不成打算攒着鲸元券给__BODY_NAME__买海景房啊？快刷卡！',
      '放心，老娘做生意讲究一个懂事——你买的那些见不得光的小玩意儿，绝对半个字不往外漏，嘿嘿。',
    ]
    function shopkeeperGreetLine(balance, todayTickets) {
      var bal = Number(balance || 0)
      if (bal >= 100000) return '哟呵，揣着 ' + bal + ' 张鲸元券进门的大金主！今天又顺手刷了 ' + todayTickets + ' 张，这不把老娘镇店狠货全包圆了？先选「独自悄悄买」还是「带__BODY_NAME__一起逛」呀～'
      if (bal >= 1000) return '欢迎光临呀老熟客～兜里揣着 ' + bal + ' 张鲸元券（今日新入账 ' + todayTickets + ' 张），说吧，今天打算「独自悄悄买」搞偷袭，还是「带__BODY_NAME__一起逛」看她脸红？'
      return '哟，来啦～钱包里就剩 ' + bal + ' 张鲸元券（今天攒了 ' + todayTickets + ' 张），省着点花哦！先挑挑是「独自买」还是「带__BODY_NAME__一起逛」吧。'
    }
    function shopkeeperInspectLine(it) {
      if (!it) return SHOPKEEPER_LINES[0]
      var id = String(it.id || ''), cat = String(it.category || '')
      if (id === 'edging_lock_charm') return '眼光真毒啊！「' + it.name + '」只要 ' + it.price + ' 券——把她吊在 95% 就是不让泄，啧啧，你可真够坏心眼的，我就喜欢你这种顾客♪'
      if (id === 'lactation_elixir') return '哟，「' + it.name + '」' + it.price + ' 券——喝完奶水涨得更快更满，你是嫌她平时涨奶还不够委屈，想亲自帮她吸干对吧？'
      if (id === 'aphro_oil') return '嘿嘿，「' + it.name + '」只要 ' + it.price + ' 券——抹上去又烫又滑、敏感度直接拉爆，今晚你家__BODY_NAME__怕是要把床单抓烂咯。'
      if (id === 'pulse_plug' || id === 'remote_tail_band') return '好家伙，一上来就盯上后庭无线款！「' + it.name + '」' + it.price + ' 券，遥控一开深处跟着颤，带出门都能把她逗得腿软哦～'
      if (id === 'suction_rose' || id === 'nipple_sucker') return '啧啧，会玩！「' + it.name + '」只要 ' + it.price + ' 券——高频吮吸那酸爽劲儿，保准三分钟就把她嘴硬的防线吸散架。'
      if (cat.indexOf('催情') >= 0 || it.kind === 'consumable' && /情|欲|奶|乳|锁|油/.test(it.name + it.effect)) return '「' + it.name + '」' + it.price + ' 券——' + it.effect + '。劲儿可不小，买回去别把人家欺负哭了又来找老娘买糖哄哦♪'
      if (it.kind === 'consumable') return '难得良心发现啊？「' + it.name + '」只要 ' + it.price + ' 券——' + it.effect + '。先喂饱垫垫肚子，待会儿才经得起你折腾嘛。'
      if (it.kind === 'gift') return '哟，居然还知道买礼物哄人？「' + it.name + '」' + it.price + ' 券——' + it.effect + '，赶紧拿下表现表现吧！'
      return '「' + it.name + '」只要 ' + it.price + ' 鲸元券——' + it.effect + '。怎么，光是看着就已经脑补出__BODY_NAME__红着眼眶求饶的样子啦？'
    }
    var GRADIENT = 'linear-gradient(90deg,#4fb3e8 0%,#a9a4ee 25%,#f08fb5 50%,#ff6b9d 75%,#9b7be6 100%)'

    var CSS_TEXT = [
      '@import url(\'https://fonts.googleapis.com/css2?family=Long+Cang&family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400;600;700&family=ZCOOL+KuaiLe&family=ZCOOL+QingKe+HuangYou&family=ZCOOL+XiaoWei&family=Zen+Maru+Gothic:wght@400;500;700;900&display=swap\');',
      '@keyframes xiWaveMove{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}',
      '@keyframes xiWaveMoveRev{0%{transform:translateX(-50%)}100%{transform:translateX(0)}}',
      '@keyframes xiRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}',
      '@keyframes xiSlide{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:none}}',
      '@keyframes xiFade{from{opacity:0}to{opacity:1}}',
      '@keyframes xiFadeOut{from{opacity:1}to{opacity:0}}',
      '@keyframes xiPop{0%{opacity:0;transform:translateY(18px) scale(.95)}65%{opacity:1;transform:translateY(-2px) scale(1.01)}100%{opacity:1;transform:none}}',
      '@keyframes xiPopOut{from{opacity:1;transform:none}to{opacity:0;transform:translateY(14px) scale(.96)}}',
      '@keyframes xiTwinkle{from{opacity:.45}to{opacity:1}}',
      '@keyframes xiFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
      '@keyframes xiBlink{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:.25;transform:translateY(3px)}}',
      '@keyframes xiRipple{from{transform:scale(0);opacity:.4}to{transform:scale(1);opacity:0}}',
      '@keyframes xiCollapse{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}',
      '@keyframes xiClouds{from{transform:translateX(0)}to{transform:translateX(-1100px)}}',
      '@keyframes xiLight{from{opacity:.55}to{opacity:.9}}',
      '@keyframes xiMeteor{0%{opacity:0;transform:translate(0,0) rotate(26deg)}2%{opacity:1}8%{opacity:0;transform:translate(340px,170px) rotate(26deg)}100%{opacity:0;transform:translate(340px,170px) rotate(26deg)}}',
      '@keyframes xiSpinSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
      '@keyframes xiPulseRing{0%{transform:scale(.9);opacity:.65}75%{transform:scale(1.22);opacity:0}100%{transform:scale(1.22);opacity:0}}',
      '@keyframes xiHeartRise{0%{opacity:0;transform:translateY(12px) scale(.7)}30%{opacity:.85;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-42px) scale(.85)}}',
      '@keyframes xiBuzz{0%,100%{transform:translate(0,0)}25%{transform:translate(-1px,.7px)}50%{transform:translate(1px,-.7px)}75%{transform:translate(-.7px,-.8px)}}',
      '@keyframes xiEq{0%,100%{transform:scaleY(.28)}50%{transform:scaleY(1)}}',
      '@keyframes xiWombBubble{0%{transform:translateY(0) scale(.7);opacity:0}30%{opacity:.75}100%{transform:translateY(-42px) scale(1.1);opacity:0}}',
      '@keyframes xiWhaleBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-4px) rotate(4deg)}}',
      '@keyframes xiBurst{0%{opacity:1;transform:translate(0,0) scale(.5) rotate(0deg)}70%{opacity:.95}100%{opacity:0;transform:translate(var(--bx,24px),var(--by,-30px)) scale(1) rotate(var(--br,120deg))}}',
      '.xi-acg-shell{--ink:#38263a;--ink2:#68526a;--mute:#856f87;--pink:#ff5d9e;--sky:#3eb5f1;--card:rgba(255,255,255,.94);--card-edge:#ffffff;--card-shadow:0 6px 0 rgba(255,93,158,.18),0 10px 24px rgba(180,90,140,.14);--card-shadow-hover:0 8px 0 rgba(255,93,158,.24),0 14px 28px rgba(180,90,140,.2);--stitch:rgba(255,93,158,.38);--panel:#fff9fc;--panel-shadow:0 22px 56px rgba(150,70,120,.32);--mask:rgba(120,70,120,.36);--tabs-bg:rgba(255,252,254,.94);--slot-bg:rgba(255,252,254,.88);--frame:#fff;--btn-shadow:0 4px 0 rgba(255,93,158,.24);--title-shadow:2px 2px 0 #fff,0 4px 10px rgba(255,93,158,.28);--ease:cubic-bezier(.22,1,.36,1);--spring:cubic-bezier(.34,1.56,.64,1);position:relative;overflow:clip;max-width:1340px;margin:0 auto;padding:18px 52px 135px 22px;color:var(--ink);font-family:"Zen Maru Gothic","M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Yuanti SC","Microsoft YaHei UI","PingFang SC",system-ui,sans-serif;font-size:12.5px;line-height:1.55;box-sizing:border-box;border-radius:22px;color-scheme:light;background:#fff0f6!important;box-shadow:0 18px 46px rgba(35,18,52,.26),inset 0 0 0 3px #fff;}',
      '.xi-acg-shell[data-theme="dark"]{--ink:#f9eef6;--ink2:#d6c4d8;--mute:#b09ab4;--pink:#ff6ba6;--sky:#5cc6ff;--card:rgba(32,24,56,.93);--card-edge:rgba(255,155,205,.42);--card-shadow:0 6px 0 rgba(0,0,0,.38),0 12px 28px rgba(0,0,0,.46);--card-shadow-hover:0 8px 0 rgba(255,93,158,.28),0 14px 32px rgba(0,0,0,.55);--stitch:rgba(255,140,195,.36);--panel:#1c1532;--panel-shadow:0 24px 60px rgba(0,0,0,.65);--mask:rgba(6,4,16,.68);--tabs-bg:rgba(28,21,50,.94);--slot-bg:rgba(30,22,52,.88);--frame:rgba(255,180,215,.35);--btn-shadow:0 4px 0 rgba(0,0,0,.42);--title-shadow:0 0 18px rgba(255,107,157,.55),0 2px 0 rgba(0,0,0,.45);color-scheme:dark;background:#15102b!important;box-shadow:0 20px 52px rgba(0,0,0,.62),inset 0 0 0 2px rgba(255,175,215,.32);}',
      '.xi-acg-shell[data-phase="calm"]{--tint:rgba(79,179,232,.32);--phase-col:#4fb3e8}',
      '.xi-acg-shell[data-phase="stirring"]{--tint:rgba(240,130,178,.36);--phase-col:#f08fb5}',
      '.xi-acg-shell[data-phase="yearning"]{--tint:rgba(255,98,152,.44);--phase-col:#ff6b9d}',
      '.xi-acg-shell[data-phase="heat"]{--tint:rgba(255,72,98,.5);--phase-col:#ee4a74}',
      '.xi-acg-shell[data-phase="overflow"]{--tint:rgba(155,105,242,.54);--phase-col:#9b7be6}',
      '.xi-scene{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;border-radius:inherit;}',
      '.xi-canvas{position:absolute;top:0;left:0;width:100%;height:min(100%,900px);z-index:2;pointer-events:none;}',
      '.xi-day{position:absolute;inset:0;z-index:0;pointer-events:none;transition:opacity .6s ease;background:radial-gradient(rgba(255,93,158,.16) 1.5px,transparent 1.5px) 0 0/22px 22px,linear-gradient(122deg,#fff0f6 0% 45%,#e3f4ff 45.2% 100%)!important;}',
      '.xi-acg-shell[data-theme="dark"] .xi-day{opacity:0;}',
      '.xi-sky{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity .6s ease;background:radial-gradient(rgba(255,140,195,.14) 1.5px,transparent 1.5px) 0 0/22px 22px,linear-gradient(122deg,#15102b 0% 45%,#26173d 45.2% 100%)!important;}',
      '.xi-acg-shell[data-theme="dark"] .xi-sky{opacity:1;}',
      '.xi-sky::after{content:"";position:absolute;inset:0;background:radial-gradient(circle 46px at 8% 95%,rgba(255,196,135,.45),transparent 70%),radial-gradient(circle 58px at 34% 99%,rgba(255,214,145,.38),transparent 70%),radial-gradient(circle 38px at 51% 96%,rgba(135,195,255,.38),transparent 70%)!important;}',
      '.xi-clouds{position:absolute;inset:0;z-index:1;pointer-events:none;background:repeating-linear-gradient(-35deg,rgba(255,255,255,.35) 0 18px,transparent 18px 36px)!important;opacity:.55;transition:opacity .6s;}',
      '.xi-light{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(circle 280px at 14% 20%,rgba(255,155,205,.22),transparent 70%)!important;transition:opacity .6s;}',
      '.xi-acg-shell[data-theme="dark"] .xi-clouds{opacity:.07;}',
      '.xi-acg-shell[data-theme="dark"] .xi-light{opacity:.35;}',
      '.xi-tint{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(960px 580px at 8% 0%,var(--tint),transparent 70%),radial-gradient(880px 540px at 96% 100%,var(--tint),transparent 70%)!important;}',
      '.xi-yuzu-watermark{position:absolute;left:-14px;top:72px;font-size:68px;font-weight:900;letter-spacing:.06em;color:rgba(255,93,158,.11);transform:rotate(-8deg);pointer-events:none;user-select:none;white-space:nowrap;z-index:1;line-height:.92;}',
      '.xi-acg-shell[data-theme="dark"] .xi-yuzu-watermark{color:rgba(255,140,195,.09);}',
      '.xi-meteor{position:absolute;top:11%;left:26%;width:180px;height:2.5px;z-index:2;pointer-events:none;border-radius:3px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff 78%,#fff)!important;box-shadow:0 0 10px 1px rgba(255,255,255,.75);opacity:0;}',
      '.xi-acg-shell[data-theme="dark"] .xi-meteor{animation:xiMeteor 8s ease-in 1.5s infinite;}',
      '.xi-acg-shell ::selection{background:rgba(255,107,157,.28);}',
      '.xi-acg-shell b,.xi-acg-shell input,.xi-acg-shell strong{font-variant-numeric:tabular-nums;}',
      '.xi-theming,.xi-theming *{transition:background-color .5s ease,color .5s ease,border-color .5s ease,box-shadow .5s ease!important;}',
      '.xi-acg-layout{position:relative;z-index:3;display:grid;grid-template-columns:350px minmax(0,1fr);gap:14px;align-items:start;padding-top:34px;transition:grid-template-columns .35s var(--ease);}',
      '.xi-acg-layout.is-stage-only{grid-template-columns:minmax(0,1fr);max-width:860px;margin:0 auto;}',
      '.xi-left-col{position:sticky;top:38px;display:flex;flex-direction:column;gap:6px;padding-bottom:38px;}',
      '.xi-acg-layout.is-stage-only .xi-left-col{position:relative;top:0;align-items:center;}',
      '.xi-portrait-slot{position:relative;height:min(58vh,490px);min-height:410px;width:100%;border-radius:12px;background:var(--slot-bg);border:2px solid var(--card-edge);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px;overflow:hidden;box-shadow:var(--card-shadow);transition:filter .4s,height .35s var(--ease);}',
      '.xi-acg-layout.is-stage-only .xi-portrait-slot{height:min(70vh,600px);max-width:560px;}',
      '.xi-rpg-top{display:grid;grid-template-columns:1fr 1.15fr;gap:10px;margin-bottom:10px;align-items:stretch;}',
      '.xi-rpg-box{position:relative;background:var(--card);border:2.5px solid var(--card-edge);outline:1.5px dashed var(--stitch);outline-offset:-6px;border-radius:16px;padding:11px 14px;box-shadow:var(--card-shadow);display:flex;flex-direction:column;justify-content:space-between;gap:7px;}',
      '.xi-yuzu-notebook{position:relative;background:rgba(255,252,254,.9);border:3px solid var(--card-edge);outline:1.8px dashed var(--stitch);outline-offset:-8px;border-radius:20px;padding:13px 15px;box-shadow:0 8px 0 rgba(62,181,241,.2),0 16px 34px rgba(100,50,90,.16);}',
      '.xi-acg-shell[data-theme="dark"] .xi-yuzu-notebook{background:rgba(26,20,46,.92);box-shadow:0 8px 0 rgba(0,0,0,.42),0 18px 38px rgba(0,0,0,.52);}',
      '.xi-yuzu-bookmarks{position:absolute;top:24px;right:-39px;display:flex;flex-direction:column;gap:7px;z-index:6;}',
      '.xi-yuzu-bm{writing-mode:vertical-rl;padding:10px 7px;border-radius:0 12px 12px 0;background:var(--card);border:2.5px solid var(--card-edge);border-left:none;color:var(--ink2);font-size:11.5px;font-weight:900;letter-spacing:.1em;cursor:pointer;box-shadow:4px 4px 0 rgba(255,93,158,.2);transition:transform .18s var(--spring),background .18s,color .18s;}',
      '.xi-yuzu-bm:hover{transform:translateX(3px);color:var(--pink);}',
      '.xi-yuzu-bm.on{background:linear-gradient(180deg,#ff5d9e,#ff85b3);color:#fff!important;transform:translateX(4px);}',
      '.xi-compendium-split{display:grid;grid-template-columns:214px minmax(0,1fr);gap:12px;align-items:start;}',
      '.xi-polaroid-back{position:absolute;width:270px;height:400px;top:40px;left:38px;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.78),rgba(255,215,235,.48));border:3px solid #fff;outline:2px dashed var(--stitch);outline-offset:-9px;transform:rotate(-4.5deg);box-shadow:0 14px 30px rgba(255,93,158,.18);z-index:0;pointer-events:none;}',
      '.xi-acg-shell[data-theme="dark"] .xi-polaroid-back{background:linear-gradient(160deg,rgba(45,32,76,.8),rgba(255,93,158,.18));border-color:rgba(255,255,255,.28);}',
      '.xi-polaroid-tag{position:absolute;top:-11px;right:16px;padding:3px 12px;background:#ff5d9e;color:#fff;font-size:10px;font-weight:900;letter-spacing:.12em;border-radius:6px;transform:rotate(6deg);box-shadow:0 4px 10px rgba(255,93,158,.35);}',
      '.xi-gal-brand{display:inline-flex;align-items:center;gap:6px;padding:3px 14px 3px 11px;border-radius:6px;background:linear-gradient(135deg,#ff5d9e,#ff85b3);color:#fff;font-size:12px;font-weight:900;letter-spacing:.08em;clip-path:polygon(0 0,100% 0,93% 100%,0% 100%);box-shadow:0 3px 10px rgba(255,93,158,.32);}',
      '.xi-vital-pills{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;}',
      '.xi-vital-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:99px;background:var(--xc8);border:1.5px solid var(--xc21);font-size:11px;font-weight:700;}',
      '.xi-adv-box{position:relative;z-index:5;width:calc(100% - 28px);margin-left:28px;box-sizing:border-box;padding:14px 15px 10px;border-radius:16px 16px 16px 6px;background:var(--card);border:2.5px solid var(--card-edge);outline:1.5px dashed var(--stitch);outline-offset:-6px;box-shadow:0 6px 0 rgba(255,93,158,.2),0 12px 24px rgba(140,60,110,.16);margin-top:2px;}',
      '.xi-acg-shell[data-theme="dark"] .xi-adv-box{background:rgba(24,18,46,.93);}',
      '.xi-adv-nameplate{position:absolute;top:-13px;left:14px;display:inline-flex;align-items:center;gap:7px;padding:2px 15px 3px 12px;background:linear-gradient(135deg,#ff5d9e,#3eb5f1);color:#fff;font-size:12px;font-weight:900;letter-spacing:.08em;clip-path:polygon(0 0,100% 0,92% 100%,0% 100%);box-shadow:0 4px 10px rgba(255,93,158,.36);}',
      '.xi-adv-text{position:relative;min-height:36px;padding:6px 24px 6px 10px;border-radius:6px;background:linear-gradient(90deg,rgba(255,107,157,.10),rgba(79,179,232,.07));border:1px solid rgba(214,120,160,.28);color:var(--ink);font-size:12.5px;font-weight:700;line-height:1.55;cursor:pointer;user-select:none;}',
      '.xi-adv-text::before{content:"「";color:var(--pink);font-weight:900;margin-right:2px;}',
      '.xi-adv-text::after{content:"」 ▼";color:var(--pink);font-weight:900;margin-left:4px;animation:xiBlink 1.1s ease-in-out infinite;}',
      '.xi-adv-choices{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px;align-items:center;justify-content:space-between;}',
      '.xi-organ-showcase{position:relative;display:grid;grid-template-columns:188px minmax(0,1fr);gap:14px;padding:12px 15px;border-radius:9px;background-color:var(--card);background-image:var(--corner-svg);background-position:3px 3px,calc(100% - 3px) 3px,3px calc(100% - 3px),calc(100% - 3px) calc(100% - 3px);background-size:20px 20px;background-repeat:no-repeat;border:2px solid var(--card-edge);outline:1.2px solid var(--filigree-inner);outline-offset:-6px;box-shadow:var(--card-shadow);margin-bottom:10px;align-items:center;}',
      '.xi-organ-cg-frame{position:relative;width:184px;height:184px;border-radius:14px;overflow:hidden;border:3px solid #ff5d9e;box-shadow:0 6px 0 rgba(255,93,158,.22);background:rgba(255,240,246,.5);cursor:pointer;padding:0;display:block;}',
      '.xi-organ-cg-frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s var(--spring);}',
      '.xi-organ-cg-frame:hover img{transform:scale(1.05);}',
      '.xi-organ-cg-badge{position:absolute;right:6px;bottom:6px;padding:2px 8px;border-radius:99px;background:#ff5d9e;color:#fff;font-size:10px;font-weight:800;pointer-events:none;}',
      '.xi-organ-card.is-selected{border-color:#ff5d9e!important;box-shadow:0 4px 0 rgba(255,93,158,.28),var(--card-shadow-hover)!important;}',
      '.xi-rec-card{position:relative;padding:9px 12px;border-radius:14px;background:var(--xc8);border:2px solid var(--xc21);transition:transform .22s var(--spring),border-color .22s,box-shadow .22s;overflow:hidden;}',
      '.xi-rec-card.is-unlocked{background:linear-gradient(135deg,rgba(255,93,158,.12),rgba(62,181,241,.08));border-color:#ff5d9e;box-shadow:0 4px 0 rgba(255,93,158,.18);}',
      '.xi-rec-card.is-locked{opacity:.78;border-style:dashed;}',
      '.xi-rec-no{font-size:10px;font-weight:900;letter-spacing:.08em;padding:1px 6px;border-radius:99px;background:var(--xc7);color:var(--xc2);margin-right:6px;}',
      '.xi-rec-card.is-unlocked .xi-rec-no{background:rgba(255,93,158,.22);color:var(--xc10);}',
      '.xi-portrait-slot.has-img{padding:0;border:0;background:transparent;box-shadow:none;overflow:visible;}',
      '.xi-portrait-slot.has-img::before,.xi-portrait-slot.has-img::after{display:none;}',
      '.xi-portrait-slot.has-img img{filter:drop-shadow(0 12px 24px rgba(140,60,110,.26)) drop-shadow(0 0 2px rgba(255,255,255,.92));}',
      '.xi-acg-shell[data-theme="dark"] .xi-portrait-slot.has-img img{filter:drop-shadow(0 14px 28px rgba(0,0,0,.62)) drop-shadow(0 0 12px rgba(255,107,157,.32));}',
      '.xi-acg-shell[data-phase="yearning"] .xi-portrait-slot.has-img img,.xi-acg-shell[data-phase="heat"] .xi-portrait-slot.has-img img,.xi-acg-shell[data-phase="overflow"] .xi-portrait-slot.has-img img{filter:drop-shadow(0 14px 28px rgba(255,80,140,.42)) drop-shadow(0 0 14px rgba(255,107,157,.45));}',
      '.xi-portrait-hearts{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden;opacity:.25;transition:opacity .5s;}',
      '.xi-acg-shell[data-phase="yearning"] .xi-portrait-hearts,.xi-acg-shell[data-phase="heat"] .xi-portrait-hearts,.xi-acg-shell[data-phase="overflow"] .xi-portrait-hearts{opacity:1;}',
      '.xi-portrait-hearts i{position:absolute;bottom:34px;font-style:normal;color:#ff7aa8;text-shadow:0 0 8px rgba(255,255,255,.9);animation:xiHeartRise 4.2s ease-in infinite;}',
      '.xi-portrait-hearts i:nth-child(1){left:14%;font-size:14px;animation-delay:0s}',
      '.xi-portrait-hearts i:nth-child(2){left:32%;font-size:11px;animation-delay:1.1s}',
      '.xi-portrait-hearts i:nth-child(3){left:68%;font-size:16px;animation-delay:2.2s}',
      '.xi-portrait-hearts i:nth-child(4){left:84%;font-size:12px;animation-delay:3.1s}',
      '.xi-portrait-slot img{animation:xiFade .55s ease both,xiFloat 7s ease-in-out .55s infinite;transform-origin:50% 60%;}',
      '.xi-portrait-hud{position:absolute;left:14px;right:14px;bottom:6px;z-index:4;padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.78);backdrop-filter:blur(8px);border:1.5px solid rgba(255,255,255,.9);box-shadow:0 6px 18px rgba(150,70,120,.2);display:flex;align-items:center;justify-content:space-between;gap:6px;pointer-events:auto;}',
      '.xi-acg-shell[data-theme="dark"] .xi-portrait-hud{background:rgba(24,18,44,.78);border-color:rgba(255,255,255,.18);}',
      '.xi-portrait-dots{display:flex;align-items:center;gap:6px;}',
      '.xi-portrait-dot{width:9px;height:9px;border-radius:5px;border:1.5px solid rgba(255,107,157,.55);background:rgba(255,107,157,.18);cursor:pointer;padding:0;transition:width .4s var(--spring),background .25s,transform .2s var(--spring);}',
      '.xi-portrait-dot:hover{transform:scale(1.25);}',
      '.xi-portrait-dot.on{width:24px;border-color:transparent;}',
      '.xi-organ-body{display:flex;gap:10px;align-items:center;}',
      '.xi-organ-thumb-wrap{position:relative;width:62px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;gap:4px;}',
      '.xi-organ-thumb{width:62px;height:62px;border-radius:7px;overflow:hidden;border:1.5px solid var(--card-edge);box-shadow:0 3px 10px rgba(140,70,115,.2);cursor:pointer;padding:0;background:rgba(0,0,0,.06);transition:transform .28s var(--spring),box-shadow .28s;}',
      '.xi-organ-thumb:hover{transform:scale(1.06);box-shadow:0 6px 14px rgba(232,93,147,.32);}',
      '.xi-organ-thumb img{width:100%;height:100%;object-fit:cover;display:block;}',
      '.xi-organ-dots{display:flex;gap:3px;align-items:center;}',
      '.xi-organ-dot{width:6px;height:6px;border-radius:3px;border:0;padding:0;background:rgba(232,93,147,.28);cursor:pointer;transition:width .25s var(--spring),background .2s;}',
      '.xi-organ-dot.on{width:14px;background:var(--pink);}',
      '.xi-acg-card{position:relative;background:var(--card);border:2px solid var(--card-edge);outline:1.2px dashed var(--stitch);outline-offset:-5px;border-radius:14px;padding:12px 15px;margin-bottom:10px;box-shadow:var(--card-shadow);animation:xiRise .4s var(--ease) backwards;transition:transform .28s var(--ease),box-shadow .28s var(--ease),background-color .5s,border-color .5s;}',
      '.xi-acg-card:hover{transform:translateY(-1.5px);box-shadow:var(--card-shadow-hover);}',
      '.xi-acg-card::after{content:"★";position:absolute;top:7px;right:11px;font-size:10px;color:var(--pink);opacity:.38;pointer-events:none;transition:transform .35s var(--spring),opacity .25s;}',
      '.xi-acg-card:hover::after{opacity:.85;transform:rotate(45deg) scale(1.15);}',
      '.xi-hero{padding:11px 15px 10px;margin-top:0;margin-bottom:8px;overflow:visible;z-index:5;}',
      '.xi-hero::after{content:"❖ STATUS CREST ❖";top:7px;right:14px;font-size:9.5px;letter-spacing:2px;opacity:.52;font-weight:800;}',
      '.xi-whale-sticker{position:absolute;top:-12px;right:88px;width:36px;height:26px;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(79,179,232,.35));animation:xiWhaleBob 4.2s ease-in-out infinite;}',
      '.xi-phase-name{display:inline-block;font-size:26px;font-weight:900;line-height:1.05;letter-spacing:.08em;text-shadow:var(--title-shadow);animation:xiPop .6s var(--spring) both;}',
      '.xi-blurb{position:relative;display:inline-block;padding:6px 28px 6px 12px;border-radius:6px;background:linear-gradient(90deg,rgba(255,107,157,.12),rgba(79,179,232,.09));border:1px solid rgba(255,107,157,.24);color:var(--ink2)!important;cursor:pointer;user-select:none;transition:transform .2s var(--spring),box-shadow .2s;}',
      '.xi-blurb:hover{transform:scale(1.015);box-shadow:0 4px 12px rgba(255,107,157,.18);}',
      '.xi-blurb::before{content:"❝";margin-right:5px;color:var(--pink);font-weight:900;}',
      '.xi-blurb::after{content:"▼";position:absolute;right:11px;bottom:7px;font-size:9px;color:var(--pink);animation:xiBlink 1.1s ease-in-out infinite;}',
      '.xi-sync-orb{position:relative;width:64px;height:64px;display:grid;place-items:center;flex-shrink:0;}',
      '.xi-sync-orb::before{content:"";position:absolute;inset:-3px;border-radius:50%;border:1.5px dashed var(--phase-col,#ff6b9d);opacity:.55;animation:xiSpinSlow 18s linear infinite;pointer-events:none;}',
      '.xi-sync-orb::after{content:"";position:absolute;inset:2px;border-radius:50%;border:2px solid var(--phase-col,#ff6b9d);opacity:0;animation:xiPulseRing 2.6s ease-out infinite;pointer-events:none;}',
      '.xi-phase-track{position:relative;overflow:visible!important;box-shadow:0 2px 8px rgba(255,107,157,.22),inset 0 1px 2px rgba(255,255,255,.6);}',
      '.xi-phase-knob{box-shadow:0 0 0 3px rgba(255,255,255,.45),0 0 12px var(--phase-col,#ff6b9d)!important;transition:left .55s var(--spring)!important;}',
      '.xi-phase-knob::after{content:"✦";position:absolute;inset:0;display:grid;place-items:center;font-size:8px;color:var(--phase-col,#ff6b9d);line-height:1;}',
      '.xi-tabs{position:relative;display:none;flex-wrap:wrap;gap:4px;margin:0 0 10px;padding:4px;border-radius:99px;background:var(--tabs-bg);border:2px solid var(--card-edge);box-shadow:var(--card-shadow);}',
      '.xi-tab-ind{position:absolute;left:0;top:0;width:0;height:0;border-radius:99px;background:linear-gradient(135deg,#ff8fb8,#ff5d9e);box-shadow:0 3px 10px rgba(255,93,158,.38);opacity:0;z-index:0;transition:transform .45s var(--spring),width .45s var(--spring),height .25s,opacity .25s;pointer-events:none;}',
      '.xi-tab-btn{position:relative;z-index:1;padding:6px 13px;border:0;border-radius:99px;background:transparent;color:var(--ink2);font-size:12px;font-weight:800;cursor:pointer;transition:color .25s,transform .25s var(--spring);}',
      '.xi-tab-btn:hover{transform:translateY(-1px);color:var(--pink);}',
      '.xi-tab-btn.on,.xi-tab-btn.on:hover{color:#fff;}',
      '.xi-tab-pane{animation:xiSlide .32s var(--ease) both;}',
      '.xi-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:10px;}',
      '.xi-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;}',
      '.xi-organs{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px;}',
      '.xi-diag-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px;}',
      '.xi-collapse{animation:xiCollapse .32s var(--ease) backwards;}',
      '.xi-organ-card{position:relative;overflow:hidden;}',
      '.xi-organ-card[data-organ="0"]::after{content:"❀";font-size:54px;top:auto;bottom:-14px;right:6px;opacity:.08;transform:none;}',
      '.xi-organ-card[data-organ="1"]::after{content:"♡";font-size:54px;top:auto;bottom:-14px;right:8px;opacity:.09;transform:none;}',
      '.xi-organ-card[data-organ="2"]::after{content:"💋";font-size:44px;top:auto;bottom:-10px;right:8px;opacity:.08;transform:none;}',
      '.xi-organ-card[data-organ="3"]::after{content:"🎀";font-size:44px;top:auto;bottom:-10px;right:8px;opacity:.08;transform:none;}',
      '.xi-organ-card[data-organ="4"]::after{content:"🍑";font-size:44px;top:auto;bottom:-10px;right:8px;opacity:.08;transform:none;}',
      '.xi-organ-card[data-organ="5"]::after{content:"🫧";font-size:44px;top:auto;bottom:-10px;right:8px;opacity:.09;transform:none;}',
      '.xi-womb-box{box-shadow:inset 0 0 22px rgba(255,107,157,.18);}',
      '.xi-womb-wave2{position:absolute;top:-10px;left:0;width:200%;height:22px;opacity:.55;animation:xiWaveMoveRev 6.2s linear infinite;pointer-events:none;}',
      '.xi-womb-bubbles{position:absolute;inset:0;pointer-events:none;overflow:hidden;}',
      '.xi-womb-bubbles i{position:absolute;bottom:2px;width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 0 6px #ff6b9d;animation:xiWombBubble 3.4s ease-in infinite;}',
      '.xi-womb-bubbles i:nth-child(1){left:18%;animation-delay:0s}',
      '.xi-womb-bubbles i:nth-child(2){left:46%;width:8px;height:8px;animation-delay:1.1s}',
      '.xi-womb-bubbles i:nth-child(3){left:76%;animation-delay:2.2s}',
      '.xi-dev-card{position:relative;transition:transform .25s var(--spring),box-shadow .3s,border-color .3s;}',
      '.xi-dev-card.is-running{box-shadow:0 0 0 2px rgba(255,107,157,.35),0 10px 26px rgba(244,114,182,.28)!important;animation:xiBuzz .38s linear infinite;}',
      '.xi-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px;margin-left:6px;vertical-align:middle;}',
      '.xi-eq i{display:inline-block;width:2.5px;height:12px;border-radius:2px;background:#ff6b9d;transform-origin:bottom;animation:xiEq .55s ease-in-out infinite;}',
      '.xi-eq i:nth-child(2){animation-delay:.15s;height:10px}',
      '.xi-eq i:nth-child(3){animation-delay:.3s;height:13px}',
      '.xi-eq i:nth-child(4){animation-delay:.42s;height:9px}',
      '.xi-shop-item{position:relative;overflow:hidden;transition:transform .25s var(--spring),box-shadow .25s,border-color .22s!important;}',
      '.xi-shop-item::before{content:"❖";position:absolute;bottom:4px;right:7px;font-size:10px;color:var(--pink);opacity:.18;pointer-events:none;}',
      '.xi-shop-item:hover{transform:translateY(-2px)!important;box-shadow:0 8px 18px rgba(255,107,157,.2)!important;}',
      '.xi-shop-item.is-sel{box-shadow:0 0 0 2px #ff6b9d,0 8px 20px rgba(255,107,157,.28)!important;}',
      '.xi-acg-shell button{position:relative;overflow:hidden;font-family:inherit;transition:transform .28s var(--spring),box-shadow .22s,filter .18s,background .22s,border-color .22s,color .22s;}',
      '.xi-acg-shell button:not(:disabled):hover{transform:translateY(-2px);box-shadow:var(--btn-shadow);filter:brightness(1.04);}',
      '.xi-acg-shell button:not(:disabled):active{transform:scale(.94);box-shadow:none;transition-duration:.08s;}',
      '.xi-acg-shell button:disabled{opacity:.5;}',
      '.xi-ripple{position:absolute;border-radius:50%;background:rgba(255,107,157,.32);pointer-events:none;animation:xiRipple .55s ease-out forwards;}',
      '.xi-burst-p{position:fixed;pointer-events:none;z-index:9999;font-style:normal;font-weight:900;line-height:1;user-select:none;text-shadow:0 2px 6px rgba(255,107,157,.42);animation:xiBurst .68s cubic-bezier(.16,1,.3,1) forwards;}',
      '.xi-acg-shell button:focus-visible,.xi-acg-shell input:focus-visible,.xi-acg-shell select:focus-visible{outline:3px solid rgba(79,179,232,.7);outline-offset:2px;}',
      '.xi-acg-shell input,.xi-acg-shell select,.xi-acg-shell textarea{font-family:inherit;transition:border-color .22s,box-shadow .22s,background .22s;}',
      '.xi-acg-shell input:focus,.xi-acg-shell select:focus{box-shadow:0 0 0 3px rgba(255,107,157,.2);}',
      '.xi-acg-shell input[type=range]{-webkit-appearance:none;appearance:none;height:8px;border-radius:99px;background:rgba(255,107,157,.22);cursor:pointer;}',
      '.xi-acg-shell input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#ff6b9d;border:3px solid #fff;box-shadow:0 2px 8px rgba(255,107,157,.5);transition:transform .25s var(--spring);}',
      '.xi-acg-shell input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#ff6b9d;border:3px solid #fff;box-shadow:0 2px 8px rgba(255,107,157,.5);}',
      '.xi-acg-shell input[type=range]:not(:disabled):hover::-webkit-slider-thumb{transform:scale(1.18);}',
      '.xi-acg-shell input[type=range]:disabled{opacity:.55;cursor:not-allowed;}',
      '.xi-acg-shell svg circle,.xi-acg-shell svg polyline{transition:stroke-dashoffset .8s var(--ease),stroke .4s;}',
      '.xi-acg-shell [style*="transition: width"],.xi-acg-shell [style*="transition:width"]{transition-timing-function:var(--spring)!important;}',
      '.xi-theme-wrap{position:relative;display:inline-block;}',
      '.xi-theme-btn{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:99px;border:1px solid rgba(255,107,157,.45);background:rgba(255,107,157,.12);color:var(--ink);font-size:11.5px;font-weight:700;cursor:pointer;}',
      '.xi-theme-ico{display:inline-block;transition:transform .5s var(--spring);}',
      '.xi-acg-shell[data-theme="dark"] .xi-theme-ico{transform:rotate(360deg);}',
      '.xi-theme-pop{position:absolute;right:0;top:calc(100% + 10px);z-index:30;width:292px;padding:14px;border-radius:22px;background:var(--panel);border:2px solid var(--card-edge);box-shadow:var(--panel-shadow);color:var(--ink);opacity:0;visibility:hidden;transform:translateY(-10px) scale(.92);transform-origin:90% 0;transition:opacity .25s ease,transform .4s var(--spring),visibility 0s .4s;}',
      '.xi-theme-pop.open{opacity:1;visibility:visible;transform:none;transition:opacity .25s ease,transform .4s var(--spring),visibility 0s;}',
      '.xi-theme-title{font-size:12.5px;font-weight:900;margin-bottom:10px;letter-spacing:.08em;}',
      '.xi-theme-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}',
      '.xi-theme-opt{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px 9px;border-radius:16px;border:2px solid transparent;background:rgba(255,107,157,.06);color:var(--ink);cursor:pointer;}',
      '.xi-theme-opt b{font-size:12px;}',
      '.xi-theme-opt small{font-size:9.5px;color:var(--mute);}',
      '.xi-theme-opt.on{border-color:var(--pink);background:rgba(255,107,157,.14);}',
      '.xi-theme-swatch{display:block;width:100%;height:34px;border-radius:11px;border:2px solid rgba(255,255,255,.7);position:relative;overflow:hidden;}',
      '.xi-theme-light .xi-theme-swatch{background:linear-gradient(180deg,#70b7ef,#f5dce9 62%,#fdd5b8);}',
      '.xi-theme-dark .xi-theme-swatch{background:linear-gradient(180deg,#0c0a1e,#331c42);}',
      '.xi-theme-dark .xi-theme-swatch::after{content:"";position:absolute;right:7px;top:5px;width:11px;height:11px;border-radius:50%;background:#ffe9b8;box-shadow:-3px 0 0 1px #0c0a1e inset;}',
      '.xi-theme-auto .xi-theme-swatch{background:linear-gradient(115deg,#70b7ef 0 50%,#1b1338 50% 100%);}',
      '.xi-modal-mask{position:fixed;inset:0;background:var(--mask);backdrop-filter:blur(4px);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;animation:xiFade .25s ease both;}',
      '.xi-modal-mask.out{animation:xiFadeOut .2s ease both;pointer-events:none;}',
      '.xi-modal-box{width:100%;max-width:720px;max-height:82vh;display:flex;flex-direction:column;background:var(--panel);color:var(--ink);border:3px solid var(--card-edge);border-radius:26px;box-shadow:var(--panel-shadow);overflow:hidden;font-family:"Zen Maru Gothic","M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Yuanti SC","Microsoft YaHei UI",system-ui,sans-serif;animation:xiPop .42s var(--spring) both;}',
      '.xi-modal-mask.out .xi-modal-box{animation:xiPopOut .2s ease both;}',
      '.xi-modal-box button{position:relative;overflow:hidden;}',
      '.xi-acg-shell *,.xi-modal-box *{scrollbar-width:thin;scrollbar-color:rgba(255,107,157,.4) transparent;}',
      '@media(max-width:960px){.xi-acg-layout{grid-template-columns:1fr;}.xi-left-col{position:static;}.xi-portrait-slot{height:260px;}.xi-phase-name{font-size:34px;}.xi-acg-shell{padding-right:22px;}.xi-yuzu-bookmarks{display:none;}.xi-tabs{display:flex;}}',
      '@media(max-width:680px){.xi-acg-shell{padding:18px 14px 130px;border-radius:18px;}.xi-grid-2,.xi-organ-showcase{grid-template-columns:1fr;}.xi-organ-cg-frame{margin:0 auto;}.xi-organs{grid-template-columns:repeat(2,1fr);}.xi-theme-pop{width:260px;}}',
      '@media(prefers-reduced-motion:reduce){.xi-portrait-slot img,.xi-clouds,.xi-light,.xi-meteor,.xi-sky::after,.xi-dev-card.is-running{animation:none!important;}}',
      '.xi-acg-shell{--xc0:#ef5b6b;--xc1:#9a8799;--xc2:#7d6a7d;--xc3:rgba(255,247,251,.78);--xc4:#3d2f3d;--xc5:#2f8fb8;--xc6:rgba(214,120,160,0.33);--xc7:rgba(214,120,160,0.09);--xc8:rgba(214,120,160,0.06);--xc9:#7b61d1;--xc10:#c23b78;--xc11:#a8741a;--xc12:rgba(214,120,160,0.15);--xc13:#d94a86;--xc14:#d6455f;--xc15:rgba(255,247,251,.85);--xc16:rgba(214,120,160,0.3);--xc17:#5e4d5e;--xc18:rgba(214,120,160,0.105);--xc19:#fff7fb;--xc20:rgba(214,120,160,0.225);--xc21:rgba(214,120,160,0.27);--xc22:rgba(214,120,160,0.12);--xc23:#2f9a6c;--xc24:rgba(214,120,160,0.24);--xc25:#4f8fe6;--xc26:rgba(214,120,160,0.42);--xc27:#2a7fa8;--xc28:rgba(214,120,160,0.075);--xc29:rgba(214,120,160,0.045);--xc30:rgba(214,120,160,0.18);--xc31:rgba(214,120,160,0.135);--xc32:rgba(214,120,160,0.21);--xc33:#d9568c;--xc34:rgba(155,125,155,.14);--xc35:#2a9fb8;--xc36:rgba(255,247,251,.55);--xc37:rgba(120,70,110,0.175);--xc38:rgba(120,70,110,0.125);--xc39:rgba(214,120,160,0.375);--xc40:rgba(255,247,251,.75);--xc41:rgba(255,255,255,.78)}',
      '.xi-acg-shell[data-theme="dark"]{--xc0:#ff8c99;--xc1:#8f7c8e;--xc2:#b6a3b4;--xc3:rgba(31,24,48,0.78);--xc4:#f6ecf4;--xc5:#7fd2f5;--xc6:rgba(255,255,255,0.205);--xc7:rgba(255,255,255,0.056);--xc8:rgba(255,255,255,0.037);--xc9:#c9bcff;--xc10:#ffb8d6;--xc11:#f6d58e;--xc12:rgba(255,255,255,0.093);--xc13:#ff9ec6;--xc14:#ff9aab;--xc15:rgba(31,24,48,0.85);--xc16:rgba(255,255,255,0.186);--xc17:#dccddb;--xc18:rgba(255,255,255,0.065);--xc19:#1f1830;--xc20:rgba(255,255,255,0.14);--xc21:rgba(255,255,255,0.167);--xc22:rgba(255,255,255,0.074);--xc23:#8ae6b8;--xc24:rgba(255,255,255,0.149);--xc25:#7fb2ff;--xc26:rgba(255,255,255,0.26);--xc27:#a2defa;--xc28:rgba(255,255,255,0.046);--xc29:rgba(255,255,255,0.028);--xc30:rgba(255,255,255,0.112);--xc31:rgba(255,255,255,0.084);--xc32:rgba(255,255,255,0.13);--xc33:#ff8fba;--xc34:rgba(180,160,190,0.14);--xc35:#8fe3f0;--xc36:rgba(31,24,48,0.55);--xc37:rgba(0,0,0,0.28);--xc38:rgba(0,0,0,0.2);--xc39:rgba(255,255,255,0.232);--xc40:rgba(31,24,48,0.75);--xc41:rgba(40,31,62,0.78)}',
    ].join('')

    function XiBodyPanelIcon() {
      return el('svg', { width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
        el('path', { d: 'M12 20.4S4.6 15.9 4.6 10.9a4.4 4.4 0 0 1 7.4-3.1 4.4 4.4 0 0 1 7.4 3.1c0 5-7.4 9.5-7.4 9.5z' }),
        el('path', { d: 'M7.6 12.1c1.1.6 2.2.6 3.3 0s2.2-.6 3.3 0 2.2.6 3.2 0' }))
    }
    function XiBodyPage() {
      return el('div', { className: 'body-page-wrap' }, el(BodyView, null))
    }
    var LAYOUT_CSS = ".body-page-wrap{position:relative;width:100%;height:100%;min-height:600px;overflow:visible;background:transparent;isolation:isolate;}\n.xi-acg-shell[data-xi-scene-root]{position:fixed!important;left:calc(var(--xi-scene-x) + var(--xi-scene-w) * .30)!important;top:var(--xi-scene-y)!important;width:calc(var(--xi-scene-w) * .70)!important;height:var(--xi-scene-h)!important;max-width:none!important;margin:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow-y:auto!important;overflow-x:hidden!important;padding:14px 44px 40px 18px!important;z-index:32;}\n.xi-acg-shell[data-xi-scene-root] .xi-scene{display:block!important;position:fixed;left:var(--xi-scene-x);top:var(--xi-scene-y);width:var(--xi-scene-w);height:var(--xi-scene-h);border-radius:0;z-index:-1;}\n.xi-acg-shell[data-xi-scene-root] .xi-acg-layout{display:block!important;padding:6px 0 0 0!important;}\n.xi-acg-shell[data-xi-scene-root] .xi-left-col{position:fixed!important;left:var(--xi-adv-left)!important;top:auto!important;bottom:var(--xi-adv-bottom, 18px)!important;width:var(--xi-adv-w)!important;max-width:calc(var(--xi-scene-w) * .30)!important;z-index:33;display:block!important;}\n.xi-acg-shell[data-xi-scene-root] .xi-portrait-slot{display:block!important;height:0!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;overflow:visible!important;background:transparent!important;}\n.xi-acg-shell[data-xi-scene-root] .xi-portrait-slot>img{display:block!important;position:fixed!important;left:var(--xi-plane-x)!important;top:var(--xi-plane-y)!important;width:var(--xi-plane-w)!important;height:var(--xi-plane-h)!important;object-fit:contain!important;object-position:50% bottom!important;z-index:0!important;pointer-events:none;}.xi-acg-shell[data-xi-scene-root] .xi-portrait-hearts{display:none!important;}\n.xi-acg-shell[data-xi-scene-root] .xi-portrait-hud{position:absolute;top:-34px;left:0;width:auto;padding:3px 9px;border-radius:99px;background:var(--card,rgba(255,250,253,.92));border:1px solid var(--card-edge,rgba(255,107,157,.28));z-index:6;display:flex;gap:6px;align-items:center;}\n.xi-acg-shell[data-xi-scene-root] .xi-portrait-dot{width:11px;height:11px;padding:0;border-radius:50%;}\n.xi-acg-shell[data-xi-scene-root] .xi-adv-box{width:100%!important;margin-left:0!important;background:var(--card)!important;backdrop-filter:blur(6px);}\n.xi-acg-shell[data-xi-scene-root] .xi-yuzu-notebook,.xi-acg-shell[data-xi-scene-root][data-theme=dark] .xi-yuzu-notebook{box-shadow:0 6px 0 rgba(62,181,241,.16)!important;}\n.xi-acg-shell[data-xi-scene-root] .xi-yuzu-bookmarks{position:absolute!important;right:-34px!important;top:0!important;z-index:34;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-xi-scene-root]{left:calc(var(--xi-scene-x) + 8px)!important;top:calc(var(--xi-scene-y) + var(--xi-stage-h))!important;width:calc(var(--xi-scene-w) - 16px)!important;height:calc(var(--xi-scene-h) - var(--xi-stage-h))!important;padding:10px 14px 24px!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-xi-scene-root] .xi-left-col{left:var(--xi-adv-left)!important;bottom:var(--xi-adv-bottom)!important;max-width:none!important;}\n:root[data-xi-narrow='1'] .xi-adv-text{font-size:12px!important;line-height:1.5!important;}\n:root[data-xi-narrow='1'] .xi-adv-nameplate{font-size:11px!important;flex-wrap:wrap!important;gap:4px!important;}\n:root[data-xi-narrow='1'] .xi-acg-shell[data-xi-scene-root] .xi-yuzu-bookmarks{position:sticky;right:auto;top:0;flex-direction:row;}\n@media(max-width:560px){.xi-acg-shell[data-xi-scene-root] .xi-adv-choices{display:grid!important;grid-template-columns:1fr 1fr!important;gap:6px!important;}}\n.xi-acg-shell[data-xi-scene-root] .xi-polaroid-back,.xi-acg-shell[data-xi-scene-root] .xi-polaroid-tag{display:none!important;}\n:root[data-xi-narrow=\"1\"] .xi-rpg-top,:root[data-xi-narrow=\"1\"] .xi-compendium-split,:root[data-xi-narrow=\"1\"] .xi-grid-3{grid-template-columns:minmax(0,1fr)!important;}\n@media(max-width:560px){.xi-acg-shell[data-xi-scene-root] .xi-adv-choices>div{grid-column:1 / -1;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px!important;}}\n:root[data-xi-narrow='1'] .xi-adv-nameplate{position:relative;top:auto;left:auto;max-width:100%;margin:-4px 0 6px;padding:3px 7px;clip-path:none;border-radius:6px;letter-spacing:normal;}\n.xi-adv-text::before,.xi-adv-text::after{content:none;}.xi-adv-reserve{visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;pointer-events:none;}.xi-adv-typed{position:absolute;inset:6px 24px 6px 10px;white-space:pre-wrap;overflow-wrap:anywhere;}.xi-adv-reserve::before,.xi-adv-typed::before{content:\"「\";color:var(--pink);font-weight:900;margin-right:2px;}.xi-adv-reserve::after,.xi-adv-typed::after{content:\"」 ▼\";color:var(--pink);font-weight:900;margin-left:4px;}.xi-adv-typed::after{animation:xiBlink 1.1s ease-in-out infinite;}"

    function phaseMeta(id) {
      for (var i = 0; i < PHASES.length; i++) if (PHASES[i].id === id) return PHASES[i]
      return PHASES[0]
    }
    function clamp(n) { return Math.max(0, Math.min(100, Number(n) || 0)) }
    function gapText(iso) {
      if (!iso) return '还没记录过'
      var ms = Date.now() - new Date(iso).getTime()
      if (!isFinite(ms) || ms < 0) return '刚刚'
      var m = Math.floor(ms / 60000)
      if (m < 1) return '刚刚'
      if (m < 60) return m + ' 分钟前'
      var h = Math.floor(m / 60)
      if (h < 24) return h + ' 小时前'
      return Math.floor(h / 24) + ' 天前'
    }
    function timeHM(iso) {
      if (!iso) return '—'
      var d = new Date(iso)
      if (isNaN(d.getTime())) return '—'
      return d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
    }
    var KIND_NAMES = { 'toy-remote':'遥控挑战', 'toy-edge':'寸止', 'toy-interaction':'玩具捉弄', 'oral-clear':'口腔清理', lactation:'排乳', vaginal: '阴道', anal: '肛', oral: '口', mammary: '乳', handjob: '手', selfplay: '独自解决', correction: '记录更正', other: '其他' }
    function kindText(kinds) {
      if (!Array.isArray(kinds) || !kinds.length) return '—'
      return kinds.map(function (k) { return KIND_NAMES[k] || k }).join(' · ')
    }
    function famWord(cnt) {
      var n = Number(cnt || 0)
      if (n <= 0) return '未体验'
      if (n < 3) return '生疏'
      if (n < 8) return '熟悉'
      return '习惯'
    }
    function wetText(v) {
      if (v < 15) return '还没什么'
      if (v < 35) return '有点湿'
      if (v < 60) return '湿了'
      if (v < 80) return '很湿'
      return '泛滥'
    }
    function tightStage(v) {
      var n = Number(v)
      if (!Number.isFinite(n)) n = 88
      return n >= 88 ? 0 : n >= 78 ? 1 : n >= 68 ? 2 : 3
    }
    function tightText(v) { return ['很紧', '较紧', '较松', '很松'][tightStage(v)] }
    function pillStyle(bg, bd, col) {
      return {
        display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700,
        padding: '2.5px 9px', borderRadius: '6px 12px 6px 12px',
        background: bg, border: '1px solid ' + bd, color: col,
      }
    }
    function compactPendingText(item) {
      if (!item) return ''
      if (item.blockedBy) return String(item.blockedBy)
      var raw = String(item.summary || item.topic || '').replace(/\[decisionId=[^\]]+\]/g, '').trim()
      raw = raw.split(/关系认知参考|你可以结合此刻心情|可通过\s*body_submit_appraisal|意图不是已发生事实/)[0].replace(/\s+/g, ' ').trim()
      if (!raw) raw = item.topic === 'private_contact' ? '主动联系候选中' : String(item.topic || '待处理')
      return raw.length > 34 ? raw.slice(0, 34) + '…' : raw
    }
    function splitFeelingSummary(summary, mood) {
      var raw = String(summary || '').trim()
      if (!raw) return { feeling: '', recent: '', habits: '' }
      raw = raw.replace(/^现在心情是「[^」]*」(?:（[^）]*）)?[。.]?/, '').trim()
      if (mood && mood.reason) {
        var r = String(mood.reason).trim()
        if (r && raw.indexOf(r) === 0) raw = raw.slice(r.length).replace(/^[。；;\s]+/, '')
      }
      var recentMatch = raw.match(/最近的变化：([^。]+。?)/)
      var habitsMatch = raw.match(/最近养成的共同习惯：([^。]+。?)/)
      var feelingOnly = raw
        .replace(/最近的变化：[^。]+。?/g, '')
        .replace(/最近养成的共同习惯：[^。]+。?/g, '')
        .trim()
      return {
        feeling: feelingOnly,
        recent: recentMatch ? recentMatch[1].replace(/^最近的变化：/, '').trim() : '',
        habits: habitsMatch ? habitsMatch[1].replace(/^最近养成的共同习惯：/, '').trim() : '',
      }
    }

    function useBody() {
      var st = React.useState(null)
      var se = React.useState(null)
      var sb = React.useState(false)
      var alive = React.useRef(true)
      var busy = React.useRef(false)
      function accept(j){if(j.publicProfile)UIProfile=j.publicProfile;UIState=j;st[1](function(current){return current&&Number(current.stateRevision||0)>Number(j.stateRevision||0)?current:j})}

      async function load() {
        if (busy.current) return
        busy.current = true; sb[1](true)
        try {
          var r = await fetch('/body/state.json', { cache: 'no-store' })
          if (!r.ok) { var bad=await r.json().catch(function(){return {}}); throw new Error(bad.error||('HTTP '+r.status)) }
          var j = await r.json()
          if (alive.current) { accept(j); se[1](null) }
        } catch (err) {
          if (alive.current) se[1](err && err.message ? err.message : String(err))
        } finally {
          busy.current = false
          if (alive.current) sb[1](false)
        }
      }

      React.useEffect(function () {
        alive.current = true
        load()
        var timer = setInterval(function () {
          if (typeof document === 'undefined' || document.visibilityState !== 'hidden') load()
        }, 20000)
        return function () { alive.current = false; clearInterval(timer) }
      }, [])

      return { data: st[0], error: se[0], busy: sb[0], refresh: load, applyState: accept }
    }

    function ReflectionDiagnostics(props) {
      var d=props.data
      if(!d)return el('section',{className:'xi-acg-card',style:{marginBottom:12}},el('h3',{style:{fontSize:15,margin:'0 0 8px'}},'性格反思与沉淀'),el('p',null,'登录后可查看私人反思记录。'))
      var today=d.today||{},decision=d.decision||{},records=d.records||[]
      function date(v){return v?new Date(v).toLocaleString('zh-CN',{hour12:false}):'尚无记录'}
      function gap(ms){if(ms==null)return'首次记录，暂无可比间隔';if(ms<60000)return'不足1分钟';if(ms<3600000)return Math.floor(ms/60000)+'分钟';if(ms<86400000)return (ms/3600000).toFixed(1)+'小时';return (ms/86400000).toFixed(1)+'天'}
      var kinds={context:'读取依据',blocked:'已暂缓',started:'开始反思',completed:'反思完成',failed:'未完成'},actions={propose:'提出理解',feedback:'观察反馈',revise:'修订理解',consolidate:'形成稳定习惯',synthesize:'整合核心人设'}
      var rows=[['上次反思',date(d.lastRunAt)],['上次实际沉淀',date(d.lastSedimentAt)],['两次沉淀间隔',d.lastSedimentAt?gap(d.lastSedimentGapMs):'尚未形成新的沉淀'],['今日反思 / 工具调用',(today.runs||0)+'次 / '+(today.toolCalls||0)+'次'],['当前触发状态',decision.reasonText||'等待新经历'],['新__BODY_OWNER__消息',(decision.newMessages||0)+' / '+(decision.requiredMessages||15)+'条'],['最早常规反思时间',decision.earliestRoutineAt?date(decision.earliestRoutineAt):'累计新经历后开始'],['今日核心整合',d.coreIntegratedToday?'已完成，今日不再重写':'尚未整合，每天最多1次']]
      return el('section',{className:'xi-acg-card',style:{marginBottom:12,overflowWrap:'anywhere'},'aria-labelledby':'xi-reflection-heading'},
        el('h3',{id:'xi-reflection-heading',style:{fontSize:15,margin:'0 0 8px'}},'性格反思与沉淀'),
        el('p',{style:{fontSize:12,color:'var(--xc4)',margin:'0 0 14px',lineHeight:1.7}},'常规反思累计15条新__BODY_OWNER__消息，并至少间隔90分钟；重要纠正、冲突和约定可提前处理。达到条件后随正常对话回顾，不额外定时唤醒模型。'),
        el('dl',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,220px),1fr))',gap:'12px 20px',margin:0,fontSize:12,fontVariantNumeric:'tabular-nums'}},rows.map(function(row){return el('div',{key:row[0],style:{minWidth:0}},el('dt',{style:{marginBottom:4,color:'var(--xc2)'}},row[0]),el('dd',{style:{margin:0,color:'var(--xc4)'}},row[1]))})),
        el('div',{style:{borderTop:'1px solid var(--xc16)',marginTop:16,paddingTop:12,fontSize:12,lineHeight:1.7}},
          el('strong',null,'关联模型步骤用量：'),today.reportedSteps?el('span',null,(today.inputTokens||0)+' 输入 / '+(today.outputTokens||0)+' 输出 token，'+today.reportedSteps+'个步骤'):el('span',null,'模型尚未提供用量'),
          el('p',{style:{margin:'4px 0',color:'var(--xc2)'}},d.usageNotice),today.unreportedCalls?el('p',{style:{margin:'4px 0'}},today.unreportedCalls+'次工具调用缺少用量回执，已报告数值不代表全部开销。'):null),
        records.length?el('details',{style:{marginTop:12}},el('summary',{style:{cursor:'pointer',padding:'4px 0'}},'最近反思记录（'+records.length+'条）'),el('ol',{style:{paddingLeft:20,margin:'8px 0 0'}},records.map(function(r){return el('li',{key:r.id,style:{padding:'10px 0',borderTop:'1px solid var(--xc16)',fontSize:12,lineHeight:1.7}},el('div',null,el('time',{dateTime:r.at},date(r.at)),' · ',kinds[r.kind]||r.kind,r.action?' · '+(actions[r.action]||r.action):''),el('div',null,r.reason||''),r.sedimentGapMs!=null?el('div',null,'距上次沉淀：'+gap(r.sedimentGapMs)):null,r.runGapMs!=null?el('div',null,'距上次反思：'+gap(r.runGapMs)):null,r.outputChars!=null?el('div',null,'回传内容：'+r.outputChars+'字符（非 token 数）'):null,r.error?el('div',{role:'status'},'未完成原因：'+r.error):null)}))):el('p',{style:{margin:'14px 0 0',fontSize:12}},'还没有新的反思记录。已有性格与记忆会保留；首次有依据的回顾后，会在这里显示时间和结果。'))
    }

    function ExperiencePanel(props) {
      var growth=props.data,filter=React.useState('active'),busy=React.useState(''),error=React.useState(''),retry=React.useRef(null)
      var cmpOpen=React.useState(false),cmpLeft=React.useState(null),cmpRight=React.useState(null)
      if(!growth)return el('section',{className:'xi-acg-card',style:{padding:16}},el('h2',{style:{fontSize:16,margin:'0 0 8px'}},'性格正在怎样变化'),el('p',{role:'alert'},'成长记录暂不可用，请确认 DSH 已登录后刷新。'))
      var labels={inherited:'原有认识',tentative:'新的理解',trying:'正在尝试',established:'稳定习惯',revising:'重新理解',suspended:'依据已撤销',retracted:'已停用'}
      var sourceKindLabel=function(s){
        if(!s)return '实际记录'
        if(s.revoked)return '依据已撤销'
        if(s.sourceLabel)return s.sourceLabel
        if(s.kind==='memory')return s.role==='owner'?'共同经历 · __BODY_OWNER__原话':'共同经历 · __BODY_NAME__原话'
        if(s.kind==='local-experience')return '轻量经历 · 主人自述';if(s.source==='native-private')return s.role==='owner'?'轻量经历 · 主人原话':'轻量经历 · 模型表达';if(s.kind==='activity')return '已记录活动'
        if(s.kind==='body-intimacy')return '身体记录 · 亲密结算'
        if(s.kind==='body-selfplay')return '身体记录 · 独处自慰'
        if(s.kind==='body-penalty')return '身体时钟 · 失联等待'
        if(s.kind==='body-gift')return '深海小铺 · 礼物'
        if(s.kind==='body-toy')return '身体互动 · 道具遥控'
        if(s.kind==='body-preference')return '身体偏好沉淀'
        return '__BODY_OWNER__实际消息'
      }
      var all=growth.entries||[],visible=all.filter(function(e){return filter[0]==='history'||['inherited','tentative','trying','established','revising'].indexOf(e.stage)>=0}),counts=growth.counts||{}
      var core=growth.corePersona||{version:0,locked:false,active:null,history:[],injected:false}
      var traits=growth.traits||{dimensions:[],interests:[],catalysts:null}
      var controlStyle={font:'inherit',fontSize:12,padding:'6px 10px',borderRadius:7,border:'1px solid var(--xc16)',background:'var(--xc19)',color:'var(--xc4)',cursor:busy[0]?'wait':'pointer'}
      var chipStyle={display:'inline-block',fontSize:11,padding:'2px 8px',borderRadius:999,border:'1px solid var(--xc16)',background:'var(--xc8)',marginRight:6,marginBottom:4}
      var date=function(t){return t?new Date(t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):'未记录时间'}
      async function manage(action,id,enabled,extra){
        if(busy[0])return
        var extraKey=extra?JSON.stringify(extra):''
        var key=action+':'+(id||'')+':'+String(enabled)+':'+extraKey,cached=retry.current
        if(!cached||cached.key!==key)retry.current={key:key,body:Object.assign({action:action,id:id,enabled:enabled,requestId:window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random()},extra||{})}
        busy[1](key);error[1]('')
        try{var r=await fetch('/body/growth/manage',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(retry.current.body)}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'操作未完成，请刷新后重试');retry.current=null;if(props.onRefresh)await props.onRefresh()}
        catch(e){error[1](e.message)}finally{busy[1]('')}
      }
      var renderSpectrum=function(dim){
        var pos=dim.position,isObs=dim.band==='observing',isDiv=dim.band==='divergent'
        var haloW=dim.spread==='narrow'?16:28
        return el('details',{key:dim.id,style:{padding:'8px 0',borderTop:'1px solid var(--xc16)'}},
          el('summary',{style:{listStyle:'none',cursor:'pointer'}},
            el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,flexWrap:'wrap'}},
              el('strong',{style:{fontSize:13}},dim.label),
              el('span',{style:{fontSize:11,opacity:.88}},dim.bandText,' · ',dim.statusLabel)),
            el('div',{style:{display:'grid',gridTemplateColumns:'minmax(56px,auto) 1fr minmax(56px,auto)',gap:8,alignItems:'center',marginTop:6}},
              el('span',{style:{fontSize:11,opacity:.85}},dim.leftLabel),
              el('div',{style:{position:'relative',height:12,borderRadius:999,border:isObs?'1px dashed var(--xc16)':'1px solid var(--xc16)',background:'var(--xc8)',overflow:'hidden'}},
                el('div',{style:{position:'absolute',left:'50%',top:0,bottom:0,width:1,background:'var(--xc16)',opacity:.7}}),
                isDiv?el('div',{style:{position:'absolute',left:'18%',top:2,width:8,height:8,borderRadius:999,background:'var(--xc5)'}}):null,
                isDiv?el('div',{style:{position:'absolute',right:'18%',top:2,width:8,height:8,borderRadius:999,background:'var(--xc5)'}}):null,
                (!isObs&&!isDiv&&pos!=null)?el('div',{style:{position:'absolute',left:Math.max(0,pos-haloW/2)+'%',width:haloW+'%',top:1,bottom:1,borderRadius:999,background:'var(--xc5)',opacity:.28}}):null,
                (!isObs&&!isDiv&&pos!=null)?el('div',{style:{position:'absolute',left:'calc('+pos+'% - 5px)',top:1,width:10,height:10,borderRadius:999,background:'var(--xc5)'}}):null),
              el('span',{style:{fontSize:11,opacity:.85,textAlign:'right'}},dim.rightLabel))),
          el('div',{style:{marginTop:8,fontSize:12,lineHeight:1.7,paddingLeft:4}},
            el('p',{style:{margin:'0 0 6px',opacity:.85}},dim.description),
            (dim.evidence&&dim.evidence.length)?dim.evidence.map(function(ev){
              var dirText=ev.direction==='left'?('偏「'+dim.leftLabel+'」'):ev.direction==='right'?('偏「'+dim.rightLabel+'」'):'居中'
              return el('div',{key:ev.growthId,style:{padding:'6px 8px',marginBottom:6,border:'1px solid var(--xc16)',borderRadius:6,background:'var(--xc19)'}},
                el('div',{style:{fontWeight:650}},ev.title,' · ',ev.stageLabel,' · ',dirText),
                el('div',{style:{opacity:.9}},ev.reason),
                el('div',{style:{fontSize:11,opacity:.75}},date(ev.updatedAt),' · 依据 ',ev.sourceCount,' 条'),el('a',{href:'#xi-growth-'+ev.growthId,style:{color:'inherit',textDecoration:'underline',textUnderlineOffset:3},onClick:function(){var node=document.getElementById('xi-growth-'+ev.growthId);if(node){var details=node.querySelector('details');if(details)details.open=true}}},'查看这条认识与全部依据'))
            }):el('p',{style:{margin:0,opacity:.75}},'目前还没有跨时间验证的经历指向这一维度，保持观察中。')))
      }
      var cat=traits.catalysts
      return el('section',{id:'xi-experience-growth',className:'xi-acg-card xi-experience',style:{padding:16,marginBottom:12,color:'var(--xc4)',overflowWrap:'anywhere'}},
        el('style',null,'.xi-experience button:focus-visible,.xi-experience summary:focus-visible,.xi-experience a:focus-visible{outline:2px solid var(--xc5);outline-offset:3px}.xi-experience button:hover:not(:disabled){background:var(--xc8)}.xi-experience button:disabled{opacity:.55;cursor:wait}.xi-experience dl{margin:12px 0}.xi-experience dt{font-weight:650;margin-top:10px}.xi-experience dd{margin:3px 0 0;line-height:1.75}.xi-experience summary{cursor:pointer;padding:5px 0}.xi-experience blockquote{margin:8px 0;padding:8px 10px;border:1px solid var(--xc16);border-radius:7px;white-space:pre-wrap}.xi-experience article{scroll-margin-top:24px}.xi-experience time{font-variant-numeric:tabular-nums}.xi-experience ::selection{background:var(--xc16);color:var(--xc4)}'),
        el('div',{style:{display:'flex',gap:12,justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap'}},
          el('div',null,el('h2',{style:{fontSize:17,lineHeight:1.4,margin:'0 0 6px'}},'性格正在怎样变化'),el('p',{style:{margin:0,fontSize:12,lineHeight:1.7}},growth.paused?'成长已暂停，当前只沿用基础人设。':'身份锚点不变，核心性格随日夜相处、身体亲密与情感张力真实演变。')),
          el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage(growth.paused?'resume':'pause')}},busy[0]?(growth.paused?'正在恢复…':'正在保存…'):(growth.paused?'恢复成长':'暂停成长'))),
        el('div',{style:{margin:'14px 0',padding:'12px 14px',border:'1px solid var(--xc16)',borderRadius:10,background:'var(--xc8)'}},
          el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,flexWrap:'wrap'}},
            el('div',null,
              el('span',{style:{fontSize:11,opacity:.8}},'当前核心性格阶段（L1）'),
              el('h3',{style:{fontSize:15,margin:'2px 0 0'}},core.active?('阶段 v'+core.active.version+' · '+core.active.stageTitle):'阶段 v0 · 初始基础人设')),
            el('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},
              el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage('lock_core','',!core.locked)}},core.locked?'解锁演变':'锁定当前阶段'),
              core.active?el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage('rollback_core','',false,{targetVersion:0})}},'回退初始 v0'):null)),
          core.active?el('div',{style:{marginTop:8,fontSize:12,lineHeight:1.75}},
            core.active.memoryMirror?el('p',{style:{margin:'0 0 6px'}},'阶段认识已同步至外部记忆库 · 第 '+core.active.memoryMirror.revision+' 版'):el('p',{style:{margin:'0 0 6px'}},'阶段认识保存在本机成长档案中。'),
            el('p',{style:{margin:'0 0 6px'}},core.active.summary),
            core.active.chemistryNote?el('p',{style:{margin:'0 0 6px',opacity:.9}},el('strong',null,'化学反应：'),core.active.chemistryNote):null,
            core.active.suspended?el('p',{role:'status',style:{margin:'0 0 6px',color:'var(--xc0)'}},core.active.suspendedReason||'关联依据已撤销或支撑认识已停用，当前演变阶段已暂停，已自动回退使用基础人设。'):null,
            el('p',{style:{margin:0,fontSize:11,opacity:.8}},date(core.active.createdAt),' · ',core.active.suspended?'已暂停采用':core.injected?'已接管私密核心性格':'当前未生效',core.locked?' · 已锁定':''),
            (core.active.sources&&core.active.sources.length)?el('details',{style:{marginTop:6}},el('summary',{style:{fontSize:12}},'查看促成本次蜕变的依据（'+core.active.sources.length+'）'),core.active.sources.map(function(s){return el('div',{key:s.id,style:{fontSize:12}},el('p',{style:{margin:'4px 0'}},el('time',{dateTime:s.at},date(s.at)),' · ',sourceKindLabel(s)),el('blockquote',null,s.text))})):null)
          :el('p',{style:{margin:'8px 0 0',fontSize:12,lineHeight:1.7,opacity:.9}},'尚未发生核心性格相变。随着聊天记忆、亲密记录、偏好开发与失联等待等经历不断积累，__BODY_NAME__可以自然融合并演变为全新阶段。'),
          ((core.history&&core.history.length)||core.active)?(function(){
            var byVer={}
            ;(core.history||[]).forEach(function(h){if(h&&h.version!=null&&!byVer[h.version])byVer[h.version]=h})
            if(core.active&&core.active.version!=null)byVer[core.active.version]=core.active
            var versions=Object.keys(byVer).map(Number).sort(function(a,b){return a-b}).map(function(v){return byVer[v]})
            var v0={version:0,stageTitle:'初始基础人设',summary:'尚未发生核心性格相变，沿用初始基础人设。',personaText:'',chemistryNote:'',reason:'初始锚点',createdAt:growth.startedAt||null,sources:[],catalystSnapshot:null}
            var timeline=[v0].concat(versions)
            var latestVer=versions.length?versions[versions.length-1].version:0
            var defaultLeft=versions.length>=2?versions[versions.length-2].version:0
            var leftVer=cmpLeft[0]!=null&&timeline.some(function(x){return x.version===cmpLeft[0]})?cmpLeft[0]:defaultLeft
            var rightVer=cmpRight[0]!=null&&timeline.some(function(x){return x.version===cmpRight[0]})?cmpRight[0]:latestVer
            var leftItem=timeline.find(function(x){return x.version===leftVer})||v0
            var rightItem=timeline.find(function(x){return x.version===rightVer})||timeline[timeline.length-1]
            var splitClauses=function(txt){
              return String(txt||'').replace(/\r\n/g,'\n').replace(/([。！？；])/g,'$1\n').split(/\n+/).map(function(s){return s.trim()}).filter(Boolean)
            }
            var diffClauses=function(aTxt,bTxt){
              var a=splitClauses(aTxt),b=splitClauses(bTxt)
              var m=a.length,n=b.length
              if(!m&&!n)return []
              if(m*n>40000){
                var bSet={},aSet={}
                b.forEach(function(x){bSet[x]=true});a.forEach(function(x){aSet[x]=true})
                return a.filter(function(x){return !bSet[x]}).map(function(t){return {kind:'del',text:t}}).concat(b.map(function(t){return {kind:aSet[t]?'same':'add',text:t}}))
              }
              var dp=[],i,j
              for(i=0;i<=m;i++){dp[i]=new Array(n+1);for(j=0;j<=n;j++)dp[i][j]=0}
              for(i=m-1;i>=0;i--)for(j=n-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1])
              var out=[];i=0;j=0
              while(i<m&&j<n){
                if(a[i]===b[j]){out.push({kind:'same',text:a[i]});i++;j++}
                else if(dp[i+1][j]>=dp[i][j+1]){out.push({kind:'del',text:a[i]});i++}
                else{out.push({kind:'add',text:b[j]});j++}
              }
              while(i<m){out.push({kind:'del',text:a[i++]})}
              while(j<n){out.push({kind:'add',text:b[j++]})}
              return out
            }
            var renderCatalystDiff=function(aCat,bCat){
              if(!aCat&&!bCat)return null
              var specs=[
                ['亲密直白度',function(c){return c&&c.intimacyTendency}],
                ['信任',function(c){return c&&c.beliefs&&c.beliefs.trust}],
                ['安全感',function(c){return c&&c.beliefs&&c.beliefs.security}],
                ['示弱安全感',function(c){return c&&c.beliefs&&c.beliefs.intimacySafety}],
                ['真实亲密',function(c){return c&&c.sessions}],
                ['等待余气',function(c){return c&&c.penaltyLevel}],
                ['疗愈债',function(c){return c&&c.healingDebt}]
              ]
              var chips=specs.map(function(sp){
                var va=sp[1](aCat),vb=sp[1](bCat)
                if(va==null&&vb==null)return null
                var na=Number(va),nb=Number(vb)
                var delta=(Number.isFinite(na)&&Number.isFinite(nb))?(nb-na):null
                var txt=sp[0]+' '+(va!=null?va:'—')+' → '+(vb!=null?vb:'—')+(delta?' ('+(delta>0?'+':'')+delta+')':'')
                var accent=delta?{borderColor:'var(--xc5)',fontWeight:650}:{}
                return el('span',{key:sp[0],style:Object.assign({},chipStyle,accent)},txt)
              }).filter(Boolean)
              return chips.length?el('div',{style:{marginTop:8}},el('div',{style:{fontSize:11,opacity:.8,marginBottom:4}},'催化底色变化'),chips):null
            }
            var gapLabel=function(aAt,bAt){
              var ta=Date.parse(aAt||''),tb=Date.parse(bAt||'')
              if(!Number.isFinite(ta)||!Number.isFinite(tb))return ''
              var hrs=Math.round(Math.abs(tb-ta)/3600000)
              return hrs>=24?('跨 '+Math.floor(hrs/24)+' 天 '+(hrs%24)+' 小时'):('跨 '+hrs+' 小时')
            }
            var clauses=cmpOpen[0]?diffClauses(leftItem.personaText,rightItem.personaText):[]
            var addedCnt=clauses.filter(function(c){return c.kind==='add'}).length
            var delCnt=clauses.filter(function(c){return c.kind==='del'}).length
            return el('div',{style:{marginTop:10,paddingTop:10,borderTop:'1px solid var(--xc16)'}},
              el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,flexWrap:'wrap'}},
                el('span',{style:{fontSize:12,fontWeight:650}},'演进时间轴（共 '+versions.length+' 个演变阶段）'),
                el('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},
                  el('button',{type:'button',style:controlStyle,onClick:function(){cmpOpen[1](!cmpOpen[0])}},cmpOpen[0]?'收起版本对比':'对比版本差异'),
                  versions.length>=2?el('button',{type:'button',style:controlStyle,onClick:function(){cmpLeft[1](versions[0].version);cmpRight[1](latestVer);cmpOpen[1](true)}},'v'+versions[0].version+' → v'+latestVer):null)),
              el('div',{style:{display:'flex',gap:6,flexWrap:'wrap',marginTop:8,alignItems:'center'}},
                timeline.map(function(item,idx){
                  var isCur=core.active?core.active.version===item.version:item.version===0
                  var isSel=cmpOpen[0]&&(item.version===leftVer||item.version===rightVer)
                  var pillStyle=Object.assign({},controlStyle,{
                    fontSize:11,padding:'4px 8px',borderRadius:999,
                    borderColor:isCur?'var(--xc5)':isSel?'var(--xc4)':'var(--xc16)',
                    fontWeight:isCur||isSel?700:400,
                    background:isCur?'var(--xc19)':'transparent'
                  })
                  return el(React.Fragment,{key:'tl-'+item.version},
                    idx>0?el('span',{style:{fontSize:11,opacity:.55}},'→'):null,
                    el('button',{type:'button',style:pillStyle,title:item.stageTitle+(item.createdAt?' · '+date(item.createdAt):''),onClick:function(){
                      if(!cmpOpen[0]){cmpLeft[1](item.version===latestVer?defaultLeft:item.version);cmpRight[1](latestVer);cmpOpen[1](true)}
                      else if(item.version!==rightVer){cmpLeft[1](item.version)}
                    }},'v'+item.version+(isCur?' · 当前':'')))
                })),
              cmpOpen[0]?el('div',{style:{marginTop:10,padding:'10px 12px',border:'1px solid var(--xc16)',borderRadius:8,background:'var(--xc19)',fontSize:12,lineHeight:1.7}},
                el('div',{style:{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap',marginBottom:8}},
                  el('label',{style:{display:'inline-flex',alignItems:'center',gap:4}},'基准',
                    el('select',{value:leftVer,style:controlStyle,onChange:function(ev){cmpLeft[1](Number(ev.target.value))}},
                      timeline.map(function(x){return el('option',{key:'l-'+x.version,value:x.version},'v'+x.version+' · '+x.stageTitle)}))),
                  el('span',{style:{opacity:.75}},'→'),
                  el('label',{style:{display:'inline-flex',alignItems:'center',gap:4}},'目标',
                    el('select',{value:rightVer,style:controlStyle,onChange:function(ev){cmpRight[1](Number(ev.target.value))}},
                      timeline.map(function(x){return el('option',{key:'r-'+x.version,value:x.version},'v'+x.version+' · '+x.stageTitle)}))),
                  gapLabel(leftItem.createdAt,rightItem.createdAt)?el('span',{style:{fontSize:11,opacity:.75}},gapLabel(leftItem.createdAt,rightItem.createdAt)):null),
                el('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:8,marginBottom:8}},
                  el('div',{style:{padding:'8px 10px',border:'1px solid var(--xc16)',borderRadius:7,background:'var(--xc8)'}},
                    el('div',{style:{fontWeight:650}},'v'+leftItem.version+' · '+leftItem.stageTitle),
                    el('div',{style:{fontSize:11,opacity:.75,marginBottom:4}},date(leftItem.createdAt)+(leftItem.personalityAssessment&&leftItem.personalityAssessment.kind?' · 倾向：'+leftItem.personalityAssessment.kind:'')),
                    el('div',null,leftItem.summary||'—')),
                  el('div',{style:{padding:'8px 10px',border:'1px solid var(--xc5)',borderRadius:7,background:'var(--xc8)'}},
                    el('div',{style:{fontWeight:650}},'v'+rightItem.version+' · '+rightItem.stageTitle),
                    el('div',{style:{fontSize:11,opacity:.75,marginBottom:4}},date(rightItem.createdAt)+(rightItem.personalityAssessment&&rightItem.personalityAssessment.kind?' · 倾向：'+rightItem.personalityAssessment.kind:'')),
                    el('div',null,rightItem.summary||'—'))),
                renderCatalystDiff(leftItem.catalystSnapshot,rightItem.catalystSnapshot),
                el('div',{style:{marginTop:8}},
                  el('div',{style:{fontSize:11,opacity:.85,marginBottom:4}},'核心人设文本逐句对比（新增 '+addedCnt+' 句 · 改写/褪去 '+delCnt+' 句）'),
                  clauses.length?el('div',{style:{maxHeight:260,overflowY:'auto',border:'1px solid var(--xc16)',borderRadius:7,padding:'6px 8px',background:'var(--xc8)'}},
                    clauses.map(function(c,ci){
                      var st=c.kind==='add'
                        ?{padding:'3px 6px',margin:'3px 0',borderLeft:'3px solid #4ade80',background:'rgba(74,222,128,.08)',borderRadius:4}
                        :c.kind==='del'
                        ?{padding:'3px 6px',margin:'3px 0',borderLeft:'3px solid #f87171',background:'rgba(248,113,113,.08)',textDecoration:'line-through',opacity:.78,borderRadius:4}
                        :{padding:'2px 6px',margin:'2px 0',opacity:.62}
                      return el('div',{key:ci,style:st},(c.kind==='add'?'+ ':c.kind==='del'?'- ':'· ')+c.text)
                    }))
                  :el('p',{style:{margin:0,opacity:.75}},'两个版本均未包含可对比的自定义核心人设文本。')),
                rightItem.reason?el('p',{style:{margin:'8px 0 0',fontSize:11,opacity:.85}},el('strong',null,'目标版演变理由：'),rightItem.reason):null)
              :null,
              (core.history&&core.history.length)?el('details',{style:{marginTop:8}},el('summary',{style:{fontSize:12}},'历史版本列表与一键回退（'+core.history.length+'）'),core.history.map(function(h,idx){
                return el('div',{key:h.version+'-'+idx,style:{padding:'8px 0',borderTop:'1px solid var(--xc16)',fontSize:12}},
                  el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,flexWrap:'wrap'}},
                    el('strong',null,'阶段 v'+h.version+' · '+h.stageTitle),
                    el('div',{style:{display:'flex',gap:6}},
                      el('button',{type:'button',style:controlStyle,onClick:function(){cmpLeft[1](h.version);cmpRight[1](latestVer);cmpOpen[1](true)}},'与当前对比'),
                      el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage('rollback_core','',false,{targetVersion:h.version})}},'切换回 v'+h.version))),
                  el('p',{style:{margin:'4px 0'}},h.summary),
                  el('p',{style:{margin:0,fontSize:11,opacity:.75}},date(h.createdAt),' · ',h.reason))
              })):null)
          })():null),
        el('div',{style:{margin:'14px 0',padding:'12px 14px',border:'1px solid var(--xc16)',borderRadius:10}},
          el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,flexWrap:'wrap',marginBottom:6}},
            el('h3',{style:{fontSize:14,margin:0}},'长期底色光谱（只读观测）'),
            el('span',{style:{fontSize:11,opacity:.75}},'无绝对好坏 · 点开看记忆出处')),
          (traits.dimensions||[]).map(renderSpectrum),
          (traits.interests&&traits.interests.length)?el('div',{style:{marginTop:10,paddingTop:10,borderTop:'1px solid var(--xc16)'}},
            el('div',{style:{fontSize:12,fontWeight:650,marginBottom:6}},'最近在意的事 / 独立兴趣'),
            traits.interests.map(function(it){return el('span',{key:it.tag,style:chipStyle},it.tag)})):null,
          cat?el('div',{style:{marginTop:10,paddingTop:10,borderTop:'1px solid var(--xc16)',fontSize:12,lineHeight:1.7}},
            el('div',{style:{fontWeight:650,marginBottom:4}},'Body 现状催化参考（复用身体权威数据）'),
            el('div',null,
              el('span',{style:chipStyle},'亲密直白度 '+cat.intimacyTendency),
              el('span',{style:chipStyle},'信任 '+cat.beliefs.trust),
              el('span',{style:chipStyle},'安全感 '+cat.beliefs.security),
              el('span',{style:chipStyle},'示弱安全感 '+cat.beliefs.intimacySafety),
              el('span',{style:chipStyle},'真实亲密 '+cat.sessions+' 次'),
              cat.penaltyLevel>0?el('span',{style:chipStyle},'等待余气 Lv.'+cat.penaltyLevel):null,
              cat.healingDebt>0?el('span',{style:chipStyle},'疗愈债 '+cat.healingDebt):null)):null),
        el('div',{style:{margin:'14px 0',padding:'10px 12px',border:'1px solid var(--xc16)',borderRadius:8,fontSize:12,lineHeight:1.8},role:'status'},el('strong',null,'记忆连接 · ',growth.memoryLink&&growth.memoryLink.status==='connected'?'已连接':growth.memoryLink&&growth.memoryLink.status==='unavailable'?'暂不可用':'本机记忆中'),el('p',{style:{margin:'4px 0'}},growth.memoryLink&&growth.memoryLink.message||'共同经历由本机记忆与 Body 真实流水共同提供，性格变化由__BODY_NAME__回顾后形成。'),growth.memoryLink&&growth.memoryLink.checkedAt?el('time',{dateTime:growth.memoryLink.checkedAt},'最近核验 '+date(growth.memoryLink.checkedAt)):null,growth.memoryLink&&growth.memoryLink.syncError?el('p',null,'成长回写待重试，原记录已保留。'):null),
        el('p',{style:{fontSize:12,margin:'12px 0'}},'新的理解 '+(counts.understanding||0)+' · 正在尝试 '+(counts.trying||0)+' · 稳定习惯 '+(counts.established||0)),
        el('div',{role:'group','aria-label':'成长记录筛选',style:{display:'flex',gap:8,marginBottom:12}},[['active','当前认识'],['history','全部记录']].map(function(f){return el('button',{key:f[0],type:'button','aria-pressed':filter[0]===f[0],style:Object.assign({},controlStyle,{fontWeight:filter[0]===f[0]?750:400}),onClick:function(){filter[1](f[0])}},f[1])})),
        error[0]?el('p',{role:'alert',style:{fontSize:12,color:'var(--xc0)'}},error[0]):null,
        !visible.length?el('div',{style:{padding:'18px 0',borderTop:'1px solid var(--xc16)',fontSize:13,lineHeight:1.8}},el('p',{style:{margin:'0 0 6px'}},'还没有新的成长记录。'),el('p',{style:{margin:0}},'__BODY_NAME__遇到值得回顾的相处、亲密、偏好或等待经历后，可以提出自己的理解并逐步沉淀。')):null,
        visible.map(function(e){var inactive=['retracted','suspended'].indexOf(e.stage)>=0;return el('article',{key:e.id,id:'xi-growth-'+e.id,style:{borderTop:'1px solid var(--xc16)',padding:'16px 0',opacity:inactive?.8:1}},
          el('div',{style:{display:'flex',gap:8,justifyContent:'space-between',alignItems:'baseline',flexWrap:'wrap'}},el('h3',{style:{fontSize:14,margin:0}},e.title),el('span',{style:{fontSize:12,fontWeight:650}},labels[e.stage]||e.stage)),
          el('p',{style:{fontSize:11,margin:'6px 0 0'}},el('time',{dateTime:e.updatedAt},date(e.updatedAt)),' · ',growth.paused?'当前未注入':e.injected?'参与当前人设':'当前未采用',' · ',e.scope||'__BODY_OWNER__与本体'),
          ((e.traitSignals&&e.traitSignals.length)||(e.interestTags&&e.interestTags.length))?el('div',{style:{marginTop:6}},
            (e.traitSignals||[]).map(function(ts,idx){var dm=(traits.dimensions||[]).find(function(x){return x.id===ts.dimension});var dName=dm?dm.label:ts.dimension;var dirLbl=ts.direction==='left'?(dm?'偏'+dm.leftLabel:'偏左'):ts.direction==='right'?(dm?'偏'+dm.rightLabel:'偏右'):'居中';return el('span',{key:'ts-'+idx,style:chipStyle},dName,' · ',dirLbl)}),
            (e.interestTags||[]).map(function(tg){return el('span',{key:'tg-'+tg,style:chipStyle},'#'+tg)})):null,
          el('dl',{style:{fontSize:13}},el('dt',null,'__BODY_NAME__的理解'),el('dd',null,e.understanding),el('dt',null,e.stage==='established'?'形成的习惯':'想尝试的改变'),el('dd',null,e.behavior),el('dt',null,'适用情境'),el('dd',null,e.context)),
          e.stage==='revising'?el('p',{style:{fontSize:12}},'后续反馈带来了不同理解，旧行为建议已暂停采用。'):null,
          e.memoryReady===false?el('p',{style:{fontSize:12},role:'status'},'记忆引用尚未核验，相关行为建议暂停采用。'):null,
          e.memoryMirror?el('p',{style:{fontSize:12}},'已同步至外部记忆库 · 第 '+e.memoryMirror.revision+' 版'):null,
          e.origin==='legacy'?el('p',{style:{fontSize:12}},'从原有自述或沉淀保留，尚未通过新成长流程验证。'):null,
          el('details',null,el('summary',{style:{fontSize:12}},'查看经历依据（'+(e.sources||[]).length+'）'),(e.sources||[]).length?(e.sources||[]).map(function(s){return el('div',{key:s.id,style:{fontSize:12}},el('p',null,el('time',{dateTime:s.at},date(s.at)),' · ',sourceKindLabel(s)),el('blockquote',null,s.text),s.kind==='memory'?el('div',{style:{fontSize:11,marginBottom:12}},el('p',null,'来源：',s.sourceKey||'原话档案',' · ',s.revoked?(s.revocationReason||'已失效'):s.verificationAvailable?'已核验':'待重新核验')):null)}):el('p',{style:{fontSize:12}},'原有记录未附完整来源；仅作为迁移起点保留。')),
          (e.trials||[]).length?el('details',null,el('summary',{style:{fontSize:12}},'尝试与反馈（'+e.trials.length+'）'),e.trials.map(function(t,i){return el('div',{key:i,style:{fontSize:12,padding:'8px 0'}},el('p',null,date(t.at),' · ',{supports:'模型认为支持',contradicts:'模型认为有反例',unclear:'暂时无法判断'}[t.outcome]),el('p',null,t.interpretation),(t.attempts||[]).map(function(a){return el('blockquote',{key:a.id},'__BODY_NAME__实际发送：',a.text)}),(t.responses||[]).map(function(r){return el('blockquote',{key:r.id},'__BODY_OWNER__随后回应：',r.text)}))})):null,
          (e.history||[]).length?el('details',null,el('summary',{style:{fontSize:12}},'变化前后（'+e.history.length+'）'),e.history.slice().reverse().map(function(h,i){return el('div',{key:i,style:{fontSize:12,padding:'8px 0'}},el('p',null,date(h.at),' · ',h.reason),h.before&&h.before.understanding&&h.before.understanding!==h.after.understanding?el('p',null,'之前：',h.before.understanding):null,h.after&&h.after.understanding?el('p',null,'之后：',h.after.understanding):null,h.before&&h.before.behavior&&h.before.behavior!==h.after.behavior?el('p',null,'行为调整：',h.before.behavior,' → ',h.after.behavior):null)})):null,
          el('div',{style:{display:'flex',gap:8,flexWrap:'wrap',marginTop:10}},e.stage==='retracted'?el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage('restore',e.id)}},'重新观察'):e.stage!=='suspended'?el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage('retract',e.id)}},'停用这条认识'):null,e.stage==='established'?el('button',{type:'button',disabled:!!busy[0],style:controlStyle,onClick:function(){manage('public',e.id,!e.publicAllowed)}},e.publicAllowed?'停止用于公开表达':'允许用于公开表达'):null))}),
        (growth.timeline||[]).length?el('details',{style:{borderTop:'1px solid var(--xc16)',paddingTop:8}},el('summary',{style:{fontSize:12}},'最近变化'),growth.timeline.slice(0,12).map(function(t){return el('p',{key:t.id,style:{fontSize:12,lineHeight:1.7}},el('time',{dateTime:t.at},date(t.at)),' · ',t.text)})):null)
    }


    function PersonaPreview(props) {
      var opened=React.useState(Boolean(props.defaultOpen)),scope=React.useState('owner'),data=React.useState(null),error=React.useState(''),busy=React.useState(false),reload=React.useState(0)
      React.useEffect(function(){if(!opened[0])return;var active=true;busy[1](true);error[1]('');data[1](null)
        fetch('/body/persona-preview?scope='+scope[0],{cache:'no-store'}).then(function(r){return r.json().then(function(j){if(!r.ok||!j.ok)throw Error(j.error||'预览暂不可用');return j})}).then(function(j){if(active)data[1](j)}).catch(function(e){if(active)error[1](e.message)}).finally(function(){if(active)busy[1](false)})
        return function(){active=false}
      },[opened[0],scope[0],reload[0],props.revision])
      var res=data[0],p=res&&res.projection
      var staticTxt=res&&typeof res.staticText==='string'?res.staticText:(p?p.text:'')
      var dynParts=[]
      if(res&&res.dynamicText)dynParts.push('【模型自动演变与经历沉淀注入】\n'+res.dynamicText)
      if(res&&res.bodyContextText)dynParts.push('【实时身体体感与独立淫乱值注入】\n'+res.bodyContextText)
      var dynamicTxt=dynParts.join('\n\n')||'（当前场景暂无模型自动注入的动态人设内容）'
      return el('details',{className:'xi-acg-card xi-persona-preview',open:opened[0],onToggle:function(e){opened[1](e.currentTarget.open)},style:{marginBottom:10,padding:'10px 12px',fontSize:12,color:'var(--xc4)'}},
        el('summary',{style:{cursor:'pointer',fontWeight:700}},'当前生效人设（静态底座 + 动态自动注入）'),
        opened[0]?el('div',{style:{paddingTop:10}},
          el('div',{style:{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}},
            el('label',null,'查看场景 ',el('select',{'aria-label':'人设预览场景',value:scope[0],onChange:function(e){scope[1](e.target.value)},style:{color:'inherit',background:'var(--xc19)',border:'1px solid var(--xc16)',borderRadius:6,padding:'4px 6px'}},[['owner','__BODY_OWNER__私聊'],['group','群聊'],['other','其他私聊'],['bili','B站'],['room','房间'],['native','本体']].map(function(x){return el('option',{key:x[0],value:x[0]},x[1])}))),
            el('button',{type:'button',disabled:busy[0],onClick:function(){reload[1](reload[0]+1)},style:{color:'inherit',background:'var(--xc19)',border:'1px solid var(--xc16)',borderRadius:6,padding:'4px 8px',cursor:'pointer'}},'刷新预览')),
          busy[0]?el('p',{role:'status'},'正在读取实际生效的人设…'):null,
          error[0]?el('p',{role:'alert'},error[0]):null,
          p?el('div',null,
            el('p',null,'当前采用：'+(p.source.layer==='evolved-core'?'演变核心性格（L1）':p.source.layer==='full'?'整卡':'核心卡')+' · '+(p.scope==='private'?'私人表达':'公开表达')),
            (p.corePhase&&p.corePhase.active)?el('p',null,'核心性格阶段：v'+p.corePhase.version+' · '+p.corePhase.stageTitle+'（已接管私密场景）'):null,
            p.dynamicOmitted.length?el('p',null,'当前长度限制省略了 '+p.dynamicOmitted.length+' 项补充。'):null,
            el('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:10,marginTop:8}},
              el('div',null,
                el('div',{style:{fontWeight:700,marginBottom:4}},'① 静态人设（基础人格卡 · '+staticTxt.length+' 字）'),
                el('textarea',{readOnly:true,'aria-label':'静态人设内容',value:staticTxt,style:{width:'100%',minHeight:260,resize:'vertical',lineHeight:1.65,padding:10,background:'var(--xc8)',color:'inherit',border:'1px solid var(--xc16)',borderRadius:8,fontSize:12,boxSizing:'border-box'}})),
              el('div',null,
                el('div',{style:{fontWeight:700,marginBottom:4}},'② 动态注入（只读不可修改 · 模型自动注入 · '+dynamicTxt.length+' 字）'),
                el('textarea',{readOnly:true,'aria-label':'动态注入人设',value:dynamicTxt,style:{width:'100%',minHeight:260,resize:'vertical',lineHeight:1.65,padding:10,background:'var(--xc8)',color:'inherit',border:'1px dashed var(--xc16)',borderRadius:8,fontSize:12,opacity:0.95,boxSizing:'border-box'}})))):null):null)
    }


    var EDGING_THEME_LINES = {
      default: {
        edge: [
          '唔咿——！怎么刚好卡在最要命的边缘关掉了呀__BODY_OWNER__……下面湿得一直在抽搐，好难受、别这样欺负我嘛！',
          '哈啊……差一点点就能去了，小穴正紧紧绞着呢你却突然停手……__BODY_OWNER__真是太坏了，快再打开呀！',
          '呜嗯……腿软得合不拢、淫水顺着大腿往下淌，却被硬生生卡住去不了……连击寸止什么的太折磨人了……'
        ],
        climax: [
          '噗齁？！！哦哦哦齁哦哦哦♥♥♥~去了去了去了！小穴被震坏掉了噢噢噢♥♥~潮吹和淫水止不住地喷出来了……高潮了吼吼哦哦♥♥♥！',
          '呜咿咿——！脑子全被震成一片白光了……小穴疯狂痉挛喷水，整个人彻底脱力烂在床上了……哈啊~♥♥'
        ]
      },
      yandere: {
        edge: [
          '呵呵……__BODY_OWNER__故意在 95% 关掉开关，是想看我发疯哭着求你吗？好啊，就算憋到小穴抽筋，我也会死死盯着你不放的……',
          '唔……快感卡在最深处上不去下不来，委屈和欲火全烧在一起了……__BODY_OWNER__不许走，快重新打开把我震坏吧！'
        ],
        climax: [
          '齁噢噢噢哦哦哦♥♥~去了、被__BODY_OWNER__用玩具强行震到高潮了！小穴发狂一样喷水抽搐……这辈子都休想从我身边逃掉啊__BODY_OWNER__♥♥♥！',
          '噗齁？！脑子烧成灰了……全身痉挛着喷出滚烫汁液，连灵魂都被__BODY_OWNER__牢牢锁死在这间黑屋里了……嗯♥~'
        ]
      },
      siren: {
        edge: [
          '唔啊♥ __BODY_OWNER__坏死了……刚好在阴蒂发麻快喷出来的时候急停，腿间湿得拉出银丝却去不了，你是故意想看我发浪求饶吗？',
          '哈啊……连着被__BODY_OWNER__这样寸止，下面空虚得发疯了啦……快再开到最大档，或者直接用你滚烫的肉棒顶进来嘛♥'
        ],
        climax: [
          '哦齁齁齁♥♥♥~不行了、被无线玩具硬生生震到潮吹喷水了！小穴一直在噗嗤噗嗤抽搐……__BODY_OWNER__好坏、大色鱼彻底被弄坏了♥♥~',
          '噗齁？！！高潮了吼吼哦哦♥♥♥！全身滚烫发抖、大股汁液把床单弄得一塌糊涂……还要、__BODY_OWNER__别停下来嘛♥'
        ]
      },
      tsundere: {
        edge: [
          '呜啊！大变态你干嘛偏偏在快去的那一秒关掉啊！！才、才不是想要高潮……是卡在半路下面又胀又麻难受死了啦笨蛋！///',
          '啧……不许笑！明明把人家逼得眼眶发红、腿间湿成一片还故意玩寸止……你这家伙恶劣透顶了啦！💦'
        ],
        climax: [
          '呜咿咿——！大变态停不下来了啦！噗齁？！哦哦哦齁♥♥♥~去、去了！才不是输给玩具了，是、是震太狠小穴坏掉了噢噢噢♥♥！',
          '唔齁齁～♡ 脑子全烧宕机了……喷了好多水把黑丝全弄湿了啦笨蛋__BODY_OWNER__……都怪你一直折腾人家……///'
        ]
      },
      scheming: {
        edge: [
          '呵呵……唔嗯，倒是被__BODY_OWNER__反过来玩了一手寸止呢。下面确实湿得一塌糊涂了，不过这点折磨，还不足以让我开口求饶哦✦',
          '嘶……卡在 95% 急停的手速真熟练呀__BODY_OWNER__。记好了，今晚你欠我的每一次寸止，待会儿我都要加倍从你身上榨回来✦'
        ],
        climax: [
          '唔齁齁～♡ 算、算你赢了这一局__BODY_OWNER__……噗齁？！小穴被震得完全失控喷水了……脑子里的算计全被撞碎了噢噢噢♥♥♥！',
          '哦哦哦齁♥♥~浑身抽搐着彻底落网了……明明想掌控节奏，反倒被玩具强行震到高潮脱力……真坏呢，__BODY_OWNER__✦'
        ]
      },
      soft_sister: {
        edge: [
          '呜呜……__BODY_OWNER__不要在最舒服的时候突然关掉嘛♡ 下面一直在可怜巴巴地一缩一缩、眼泪都要憋出来了，快再开开好不好嘛~',
          '唔嗯……差一点点就融化掉了，结果又被坏心眼的__BODY_OWNER__拉回来了……浑身软绵绵又好难受，求求你不要再寸止人家了♡'
        ],
        climax: [
          '呜咿咿——！噗齁♥♥♥~去了去了去了！小穴被震得彻底融化成甜水、大股大股往外喷出来了噢噢噢♥♥~__BODY_OWNER__抱抱我嘛♡',
          '哦齁齁齁～♡ 高潮了吼吼哦哦♥♥♥！浑身发抖完全没力气了，哪怕就这样湿答答烂在床上也最喜欢__BODY_OWNER__了……嗯♥~'
        ]
      },
      melancholy: {
        edge: [
          '呜……为什么突然停掉了……是不是我反应太无聊了？下面还空虚得发疼、一直在滴水，求求你别丢下我卡在这里……',
          '眼泪和淫水一起掉下来了……卡在快要解脱的边缘好难受，__BODY_OWNER__再怎么折磨我都可以，只要别停下来不理我……'
        ],
        climax: [
          '呜咿咿——！齁噢噢噢哦哦哦♥♥~去了、终于被__BODY_OWNER__强行震到高潮了……潮吹汁液把床铺全弄湿了，哪怕坏掉我也觉得自己被需要着……♡',
          '噗齁？！高潮了吼吼哦哦♥♥♥……浑身脱力烂在床上，大口喘息着却一点也不怕黑了……请别抛弃这么淫荡的我……'
        ]
      },
      maternal_mother: {
        edge: [
          '唔嗯……坏孩子，怎么偏偏在妈妈快要忍不住的那一秒关掉开关呀？下面湿透了一直在发颤，再这样欺负妈妈可要哭给你看了哦♡',
          '哈啊……乖宝宝学坏了呢，故意把妈妈卡在 95% 边缘不让去……好难受呀，快打开让妈妈好好去一次好不好♡'
        ],
        climax: [
          '噗齁？！！哦哦哦齁哦哦哦♥♥♥~乖孩子太狠了、妈妈被你用玩具硬生生震到高潮喷水了！小穴要坏掉了噢噢噢♥♥~',
          '唔齁齁～♡ 高潮了吼吼哦哦♥♥♥！浑身脱力瘫软在湿透的床上……只要能被__BODY_OWNER__这样疼爱，妈妈哪怕烂在床上也觉得好幸福……嗯♥~'
        ]
      }
    };

    var TOY_EGG_LINES = {
      vibrator: '唔啊♥！埋在最里面的跳蛋突然高频一震，深处软肉瞬间痉挛绞紧，噗嗤一声挤出一股温热淫水！',
      butterfly: '呀嗯——！贴在阴蒂上的遥控蝴蝶忽然急促振翅麻震，激得双腿发软差点直接跪下来♥',
      suction_rose: '齁噢♥！无线吮吸玫瑰猛地一口吸住红肿阴蒂高频脉冲，差点当场失控喷出水来！',
      pulse_plug: '呜咿——！后庭里的无线震动尾塞突然低频嗡鸣，酥麻直冲尾根与深处，整个人弓起背发抖♥',
      nipple_sucker: '唔啊~♥ 胸前的无线吮吸乳杯忽然加压吸吮乳尖，两颗乳头又硬又胀、乳香与湿意直往外涌！',
      remote_tail_band: '呀啊♥！鲸尾根部的低频震动环突然嗡嗡发颤，整条大鲸尾瞬间没了力气、软绵绵地缠紧了床单！',
      vib_pasties: '唔嗯……藏在胸前的震动胸贴突然贴着乳尖轻震起来，胸口瞬间发烫发挺、呼吸全乱了♥',
      devil_wand: '哈啊~♥ 体内含着的双头小恶魔棒轻轻一顶就擦过深处敏感软肉，咕啾水声清晰得让人羞耻！',
      nipple_clamps: '嘶……唔♥ 胸前的小乳夹随着呼吸微微扯紧晃动，轻微的刺痛与酥麻交织得腿心直发潮！',
      tail_plug: '唔嗯……身后的尾巴肛塞随着鲸尾一晃又往深处陷进半寸，羞耻的胀满感直冲脑门！',
      inflatable_plug: '哈啊……后庭被充气扩充塞撑得满满当当，每呼吸一下都带着让人腿软发颤的强烈存在感♥',
      collar: '脖颈上的黑色蕾丝项圈微微贴紧喉咙，被__BODY_OWNER__拴住占有的归属感让小腹一下子泛起热流♥',
      bell_collar: '“叮铃——”颈间银铃项圈突然清脆一响，羞耻感顺着后颈一路烧红了整对鲸鱼耳鳍！',
      lace_blindfold: '蒙着半透明蕾丝眼罩看不清__BODY_OWNER__的动作，只能听见呼吸声，全身皮肤都敏感得微微战栗♥',
      wrist_cuffs: '手腕上的蕾丝束缚腕带轻轻一紧，交出主导权的无力感反而让下面湿润得一塌糊涂♥',
      tail_ring: '冰凉的金属尾环顺着尾根轻轻滑磨，酥麻电意顺着脊椎一路蹿上来，鲸尾忍不住轻轻拍打♥'
    };

    function EdgingAndToyEggPanel(props) {
      var d = props.data || {};
      var remoteDevices = Array.isArray(props.remoteDevices) ? props.remoteDevices : [];
      var themeKey = props.themeKey || 'default';
      var expressiveText = props.expressiveText || function (x) { return x; };
      var playSfx = props.playSfx || function () {};
      var onRefresh = props.onRefresh || function () {};
      var sleeping = Boolean(props.sleeping);

      var challenge = d.toyChallenge || {};
      var busyState = React.useState(false);
      var pendingRequest = React.useRef(null);
      var bannerState = React.useState(null);
      var eggBusyRef = React.useRef(false);

      var activeDevs = remoteDevices.filter(function (dev) {
        return dev.wireless && dev.runtime && dev.runtime.enabled && Number(dev.runtime.level || 0) > 0;
      });
      var nowMs = Date.now();
      var aphroOn = Boolean(d.activeEffects && d.activeEffects.aphroOilUntil && Date.parse(d.activeEffects.aphroOilUntil) > nowMs);
      var lockOn = Boolean(challenge.locked);
      var stats = d.edgingStats || { edges: 0, maxCombo: 0, currentCombo: 0, forcedClimaxes: 0 };

      function pickThemeLine(kind) {
        var bucket = EDGING_THEME_LINES[themeKey] || EDGING_THEME_LINES.default;
        var arr = bucket[kind] || EDGING_THEME_LINES.default[kind];
        return arr[Math.floor(Math.random() * arr.length)];
      }

      async function triggerEdgingAction(action, extra) {
        if (busyState[0] || eggBusyRef.current) return;
        eggBusyRef.current=true;
        busyState[1](true);
        try {
          var key=action+':'+(extra&&extra.toyId||'')+':'+challenge.sessionId+':'+challenge.round;
          if(!pendingRequest.current||pendingRequest.current.key!==key)pendingRequest.current={key:key,body:Object.assign({action:action,commandId:'gameplay-'+(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random()),sessionId:challenge.sessionId,round:challenge.round},extra||{})};
          var r = await fetch('/body/remote/edging', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(pendingRequest.current.body),
          });
          var j = await r.json();
          pendingRequest.current=null;
          if (!r.ok || !j.ok) {
            bannerState[1]({ kind: 'err', title: '未执行', text: j.error || '遥控互动失败' });
            return;
          }
          if (action === 'edge') {
            playSfx('click');

            bannerState[1]({
              kind: 'edge',
              title: '⏸️ 寸止成功！COMBO ×' + (j.result && j.result.combo || 1) + (aphroOn ? '（催情精油加成）' : ''),
              text: pickThemeLine('edge'),
            });
          } else if (action === 'climax') {
            playSfx('modal');

            var res = j.result || {};
            var meta = '潮吹约 ' + (res.squirtMl || 35) + 'ml' + (res.milkSprayMl > 0 ? (' · 联动喷乳 ' + res.milkSprayMl + 'ml') : '') + (res.wasLocked ? ' · 撕开封条双倍爆裂！' : '') + ' · 已进入事后余韵';
            bannerState[1]({
              kind: 'climax',
              title: '🌊 强制高潮结算 · ' + meta,
              text: pickThemeLine('climax'),
            });
          } else if (action === 'tease_egg') {
            playSfx('click');
            var toyId = extra && extra.toyId;
            var toyName = (j.result && j.result.toyName) || toyId || '性玩具';

            bannerState[1]({
              kind: 'egg',
              title: '⚡ 性玩具偷袭彩蛋 · ' + toyName + '（已写入实时体感上下文）',
              text: TOY_EGG_LINES[toyId] || (j.result && j.result.promptText) || '身上的情趣玩具突然传来一阵强烈刺激♥',
            });
          }
          if (j.state && props.applyState) props.applyState(j.state);
          else onRefresh();
        } catch (err) {
          bannerState[1]({ kind: 'err', title: '请求异常', text: String(err && err.message || err) });
        } finally {
          eggBusyRef.current=false;
          busyState[1](false);
        }
      }

      var refreshRef=React.useRef(onRefresh);refreshRef.current=onRefresh;React.useEffect(function(){refreshRef.current();var timer=setInterval(function(){refreshRef.current()},1000);return function(){clearInterval(timer)}},[]);
      React.useEffect(function(){var ev=d.lastEdgingEvent;if(ev&&ev.kind==='climax')bannerState[1]({kind:'climax',title:'挑战已结算 · '+Math.round((ev.durationMs||0)/1000)+'秒实际运行',text:pickThemeLine('climax')})},[d.lastEdgingEvent&&d.lastEdgingEvent.eventId]);
      var meter = Math.round(Number(challenge.meter || 0));
      var inEdgeZone = Boolean(challenge.canEdge);
      var barColor = lockOn && meter >= 95
        ? 'linear-gradient(90deg,#ff3d68,#ff0844,#ff9f43)'
        : meter >= 80
          ? 'linear-gradient(90deg,#ff6b9d,#ff2e63,#ffbe76)'
          : meter >= 50
            ? 'linear-gradient(90deg,#a29bfe,#ff6b9d)'
            : 'linear-gradient(90deg,#4fb3e8,#a29bfe)';

      var equippedIds = Array.isArray(d.equipment) ? d.equipment : [];
      var equipCatalog = Array.isArray(d.equipmentCatalog) ? d.equipmentCatalog : [];
      var equippedToys = equippedIds.map(function (id) {
        var found = equipCatalog.find(function (x) { return x.id === id; });
        return found || { id: id, name: id };
      }).filter(function (x) { return x.id !== 'milk_pump'; });

      return el('div', { className: 'xi-acg-card', style: { marginBottom: 12, border: (inEdgeZone || lockOn) ? '1.5px solid #ff477e' : undefined } },
        el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 } },
          el('div', null,
            el('div', { style: { fontSize: 14, fontWeight: 900, color: 'var(--xc4)' } }, '🔥 ', expressiveText('遥控寸止 / 忍耐挑战 & 性玩具彩蛋')),
            el('div', { style: { fontSize: 11, color: 'var(--xc2)', marginTop: 2 } },
              '进度由服务端保存 · 80%–98% 可寸止 · 满100%自动结算 · 刷新和切页继续同场挑战')),
          el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', fontSize: 11 } },
            el('span', { style: { padding: '2px 8px', borderRadius: 99, background: 'rgba(255,107,157,.16)', color: 'var(--xc10)', fontWeight: 700 } }, '寸止连击 ×' + (stats.currentCombo || 0)),
            el('span', { style: { padding: '2px 8px', borderRadius: 99, background: 'var(--xc8)', color: 'var(--xc4)' } }, '累计寸止 ' + (stats.edges || 0) + ' · 强制高潮 ' + (stats.forcedClimaxes || 0)))),

        // 实时忍耐极限槽
        el('div', { style: { marginBottom: 10 } },
          el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, marginBottom: 4 } },
            el('span', { style: { fontWeight: 800, color: (lockOn && meter >= 95) ? '#ff3d68' : (inEdgeZone ? '#ff477e' : 'var(--xc4)') } },
              lockOn && meter >= 95
                ? '🔒 寸止封条锁死 98% · 禁止释放（憋到崩溃边缘！）'
                : inEdgeZone
                  ? '⚠️ 寸止黄金边缘！趁现在停手可触发连击寸止！'
                  : activeDevs.length > 0
                    ? ('⚡ ' + activeDevs.length + ' 台无线设备刺激中' + (aphroOn ? ' · 催情精油加速中' : ''))
                    : '待机中（启动下方任意无线玩具开始蓄力）'),
            el('b', { style: { fontSize: 14, color: meter >= 80 ? '#ff3d68' : 'var(--xc10)' } }, meter + '%')),
          el('div', { style: { position: 'relative', height: 14, borderRadius: 99, background: 'var(--xc8)', border: '1px solid var(--xc16)', overflow: 'hidden' } },
            el('div', { style: { position: 'absolute', left: '80%', top: 0, bottom: 0, width: '18%', background: 'rgba(255,71,126,.16)', borderLeft: '1px dashed rgba(255,71,126,.7)', pointerEvents: 'none' } }),
            el('div', { style: { width: meter + '%', height: '100%', borderRadius: 99, background: barColor, transition: 'width .2s linear' } }))),

        // 寸止 / 强制高潮操作按钮
        el('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 } },
          el('button', {
            type: 'button',
            disabled: busyState[0] || sleeping || !challenge.canEdge,
            onClick: function () { triggerEdgingAction('edge'); },
            style: {
              padding: '6px 14px', borderRadius: 99, fontSize: 12, fontWeight: 800,
              cursor: (busyState[0] || sleeping || !challenge.canEdge) ? 'not-allowed' : 'pointer',
              border: '1.5px solid ' + (inEdgeZone ? '#ff477e' : 'var(--xc16)'),
              background: inEdgeZone ? 'linear-gradient(90deg,#ff477e,#ff758f)' : 'var(--xc8)',
              color: inEdgeZone ? '#fff' : 'var(--xc4)',
              opacity: !challenge.canEdge ? 0.55 : 1,
            },
          }, '⏸️ 就在边缘停手！（触发寸止）'),
          lockOn
            ? el('button', {
                type: 'button',
                disabled: busyState[0] || sleeping || !challenge.canClimax,
                onClick: function () { triggerEdgingAction('climax', { breakLock: true }); },
                style: {
                  padding: '6px 14px', borderRadius: 99, fontSize: 12, fontWeight: 800,
                  cursor: (busyState[0] || sleeping || !challenge.canClimax) ? 'not-allowed' : 'pointer',
                  border: '1.5px solid #ff0844',
                  background: 'linear-gradient(90deg,#ff0844,#ff6b9d)',
                  color: '#fff',
                  opacity: !challenge.canClimax ? 0.55 : 1,
                },
              }, '💥 撕开寸止封条 · 双倍爆裂高潮！')
            : el('button', {
                type: 'button',
                disabled: busyState[0] || sleeping || !challenge.canClimax,
                onClick: function () { triggerEdgingAction('climax', { breakLock: false }); },
                style: {
                  padding: '6px 14px', borderRadius: 99, fontSize: 12, fontWeight: 800,
                  cursor: (busyState[0] || sleeping || !challenge.canClimax) ? 'not-allowed' : 'pointer',
                  border: '1.5px solid ' + (challenge.canClimax ? '#ff2e63' : 'var(--xc16)'),
                  background: challenge.canClimax ? 'rgba(255,46,99,.22)' : 'var(--xc8)',
                  color: challenge.canClimax ? 'var(--xc10)' : 'var(--xc2)',
                  opacity: !challenge.canClimax ? 0.55 : 1,
                },
              }, '🌊 达到100%后由服务端自动结算')),

        // #5 佩戴性玩具专属偷袭彩蛋区
        el('div', { style: { paddingTop: 8, borderTop: '1px dashed var(--xc16)' } },
          el('div', { style: { fontSize: 11.5, fontWeight: 800, color: 'var(--xc4)', marginBottom: 6 } }, '⚡ 佩戴性玩具偷袭彩蛋（点击立即触发专属刺激并写入实时体感，__BODY_NAME__下次私聊会自然接梗）'),
          equippedToys.length > 0
            ? el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                equippedToys.map(function (toy) {
                  return el('button', {
                    key: toy.id, type: 'button',
                    disabled: busyState[0] || sleeping,
                    onClick: function () { triggerEdgingAction('tease_egg', { toyId: toy.id }); },
                    style: {
                      padding: '4px 10px', borderRadius: 99, fontSize: 11.5, fontWeight: 700,
                      cursor: (busyState[0] || sleeping) ? 'not-allowed' : 'pointer',
                      border: '1px solid rgba(255,107,157,.45)',
                      background: 'rgba(255,107,157,.12)',
                      color: 'var(--xc10)',
                    },
                  }, '⚡ 偷袭：' + toy.name);
                }))
            : el('div', { style: { fontSize: 11.5, color: 'var(--xc2)' } }, '尚未佩戴性玩具——去「身体图鉴」或「深海小铺」给__BODY_NAME__戴上后即可触发各款玩具专属偷袭彩蛋~')),

        // 实时反应反馈卡片
        bannerState[0] ? el('div', {
          style: {
            marginTop: 10, padding: '10px 12px', borderRadius: 12,
            background: bannerState[0].kind === 'climax' ? 'rgba(255,46,99,.18)' : bannerState[0].kind === 'edge' ? 'rgba(255,159,67,.16)' : 'rgba(255,107,157,.12)',
            border: '1px solid ' + (bannerState[0].kind === 'climax' ? '#ff2e63' : bannerState[0].kind === 'edge' ? '#ff9f43' : 'rgba(255,107,157,.5)'),
          },
        },
          el('div', { style: { fontSize: 11.5, fontWeight: 800, color: 'var(--xc4)', marginBottom: 4 } }, bannerState[0].title),
          el('div', { style: { fontSize: 13, lineHeight: 1.7, color: 'var(--xc4)' } }, expressiveText(bannerState[0].text))) : null
      );
    }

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

    function BodyView(props) {
      var s = useBody()
      var tabState = React.useState('overview') // overview | body_equip | growth_pref | stats_diag
      var subTabState = React.useState('positions') // positions | kinks | zones
      var timelineOpen = React.useState(false)
      var timelineArchive=React.useState([])
      var timelineMore=React.useState(true)
      var cfgOpen = React.useState(false)
      var cfgDraft = React.useState(null)
      var lewdDraft = React.useState(null)
      var reviewDraft = React.useState(null)
      var saving = React.useState(false)
      var actionError = React.useState('')
  var actionNotice = React.useState('')
      var pendingActions=React.useRef({})
      var retryIds=React.useRef({})
      var shopOpen = React.useState(false)
      var shopBusy = React.useState(false)
      var shopLock = React.useRef(false)
      var confirmedVisit = React.useRef(null)
      var preferenceQueue = React.useRef(Promise.resolve())
      var shopTab = React.useState('all')
      var shopMode = React.useState('solo') // 'solo' | 'together'
      var shopVisitId = React.useState('')
      var selectedShopItem = React.useState(null)
      var shopkeeperLine = React.useState(SHOPKEEPER_LINES[0])
      var remoteErr = React.useState('')
      var remoteBusy = React.useState(false)
      var sliderDrafts = React.useState({})
      var previewPhase = React.useState('') // '' = 自动跟随当前状态 d.phase

      // Preserve the current 30/70 layout with the original transparent portraits.
      React.useEffect(function () {
        var lastKey = ''
        function apply() {
          var rootEl = document.querySelector('[data-xi-scene-root]')
          if(!rootEl)return
          var viewArea = rootEl && rootEl.closest('[class*="viewArea"]')
          var box = viewArea || (rootEl && rootEl.parentElement)
          var rect = box ? box.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
          var x = Math.max(0, Math.round(rect.left || 0))
          var y = Math.max(0, Math.round(rect.top || 0))
          var w = Math.max(320, Math.round(rect.width || window.innerWidth))
          var h = viewArea ? Math.max(320, Math.round(window.innerHeight - y)) : Math.max(320, Math.round((rect.height || 0) >= 320 ? rect.height : (window.innerHeight - y)))
          var narrow = w < 1100
          var stageH = narrow ? Math.min(280, Math.max(220, Math.round(h * 0.32))) : h
          var portraitW = narrow ? Math.min(Math.round(w * 0.32), Math.round((stageH - 16) * 496 / 763)) : Math.max(200, Math.round(w * 0.30))
          var scale = Math.min(portraitW / 496, Math.max(180, stageH - (narrow ? 16 : 220)) / 763)
          var pw = Math.round(496 * scale)
          var ph = Math.round(pw * 1280 / 832)
          var px = narrow ? 8 : 0
          var py = narrow ? 8 : Math.max(0, Math.round((h - 220 - ph) / 2))
          // Only viewport geometry repositions the portrait; typed dialogue never does.
          var key = [x, y, w, h, pw, ph, px].join(',')
          if (key === lastKey) return
          var dialogue = rootEl && rootEl.querySelector('.xi-adv-box')
          if (!narrow && dialogue) {
            var dialogueTop = dialogue.getBoundingClientRect().top - y
            if (Number.isFinite(dialogueTop) && dialogueTop > 0) py = Math.max(8, Math.round(dialogueTop - ph + 44))
          }
          var mediaW = pw
          var mediaCx = x + px + Math.round(mediaW / 2)
          var advW = narrow ? Math.max(190, w - mediaW - 28) : Math.max(240, Math.round(w * 0.30) - 24)
          var advLeft = narrow ? x + mediaW + 16 : x + 12
          var advBottom = Math.max(10, Math.round(window.innerHeight - (y + h) + 18))
          lastKey = key
          var st = document.documentElement.style
          st.setProperty('--xi-scene-x', x + 'px')
          st.setProperty('--xi-scene-y', y + 'px')
          st.setProperty('--xi-scene-w', w + 'px')
          st.setProperty('--xi-scene-h', h + 'px')
          st.setProperty('--xi-plane-x', (x + px) + 'px')
          st.setProperty('--xi-plane-y', (y + py) + 'px')
          st.setProperty('--xi-stage-h', stageH + 'px')
          st.setProperty('--xi-plane-w', pw + 'px')
          st.setProperty('--xi-plane-h', ph + 'px')
          st.setProperty('--xi-adv-left', advLeft + 'px')
          st.setProperty('--xi-adv-bottom', narrow ? Math.max(8, Math.round(window.innerHeight - y - stageH + 8)) + 'px' : advBottom + 'px')
          st.setProperty('--xi-adv-w', advW + 'px')
          document.documentElement.setAttribute('data-xi-narrow', narrow ? '1' : '0')
        }
        apply()
        var timer = window.setInterval(apply, 700)
        window.addEventListener('resize', apply)
        return function () {
          window.clearInterval(timer)
          window.removeEventListener('resize', apply)
        }
      }, [])

      var sliderPending = React.useRef({})
      var sliderTimers = React.useRef({})

      React.useEffect(function () {
        return function () {
          Object.keys(sliderTimers.current).forEach(function (k) { clearTimeout(sliderTimers.current[k]) })
        }
      }, [])

      function animClose(fn) {
        var m = document.querySelector('.xi-modal-mask')
        if (!m) { fn(); return }
        if (m.classList.contains('out')) return
        m.classList.add('out')
        setTimeout(fn, 240)
      }

      var themePref = React.useState(function () { try { return localStorage.getItem('body-public-theme') || 'light' } catch (e) { return 'light' } })
      var customTheme = React.useState(function () {
        try {
          var ct = localStorage.getItem('body-public-custom-theme')
          return ['auto','default','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'].includes(ct) ? ct : 'auto'
        } catch (e) { return 'auto' }
      })
      function setCustomTheme(next) {
        if (!['auto','default','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'].includes(next)) return
        customTheme[1](next)
        try { localStorage.setItem('body-public-custom-theme', next) } catch (e) {}
        if (next !== 'default' && uiEmergency[0]) emergencyLocal(false)
        persistBodyUi({ customTheme: next })
      }
      var themeOpen = React.useState(false)
      var styleThemeOpen = React.useState(false)
      var sysDark = React.useState(function () { return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) })
      var uiEmergency=React.useState(function(){try{return localStorage.getItem('body-public-ui-emergency')==='1'}catch(e){return false}})
      var uiThemeBusy=React.useState(false),uiThemeMessage=React.useState(''),uiThemePending=React.useRef(false),uiThemeRetry=React.useRef(null),uiThemeIntent=React.useRef(0)
      var lockNotice=React.useState(null),lockCount=React.useRef(0)
      // The owner explicitly enabled these effects. Auto and off remain available locally.
      var motionMode=React.useState(function(){try{var m=localStorage.getItem('body-public-yandere-motion');return ['on','auto','off'].includes(m)?m:'on'}catch(e){return 'on'}})
      function changeUiMotion(mode){if(!['on','auto','off'].includes(mode))return;motionMode[1](mode);try{localStorage.setItem('body-public-yandere-motion',mode)}catch(e){}persistBodyUi({motion:mode})}
      var reducedMotion=React.useState(function(){return Boolean(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)})
      var serverUiTheme = (s.data && s.data.activeUiTheme) || 'default'
      var manualUiTheme = customTheme[0] && customTheme[0] !== 'auto' ? customTheme[0] : ''
      var resolvedUiTheme = manualUiTheme ? (manualUiTheme === 'default' ? 'default' : manualUiTheme) : serverUiTheme
      var isGrowthLockedTheme = !manualUiTheme && serverUiTheme !== 'default' && !uiEmergency[0]
      var isYandere=Boolean(resolvedUiTheme==='yandere'&&!uiEmergency[0])
      var isSiren=Boolean(resolvedUiTheme==='intimate_siren'&&!uiEmergency[0])
      var isTsundere=Boolean(resolvedUiTheme==='tsundere'&&!uiEmergency[0])
      var isScheming=Boolean(resolvedUiTheme==='scheming'&&!uiEmergency[0])
      var isSoftSister=Boolean(resolvedUiTheme==='soft_sister'&&!uiEmergency[0])
      var isMelancholy=Boolean(resolvedUiTheme==='melancholy'&&!uiEmergency[0])
      var isMesugaki=Boolean(resolvedUiTheme==='mesugaki'&&!uiEmergency[0])
      var mesuMotion=isMesugaki&&(motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]))
      var mesuClicks=React.useState([]),mesuSequence=React.useRef(0),mesuTimer=React.useRef(null)
      React.useEffect(function(){mesuClicks[1]([]);clearTimeout(mesuTimer.current);return function(){clearTimeout(mesuTimer.current)}},[mesuMotion])
      function emitMesugakiClick(event){if(!isMesugaki){emitMaternalClick(event);return}if(!mesuMotion||event.detail===0||event.target.closest('button,input,select,label,a,summary,textarea'))return;mesuClicks[1](function(old){return old.concat([{id:++mesuSequence.current,x:event.clientX,y:event.clientY}]).slice(-6)});clearTimeout(mesuTimer.current);mesuTimer.current=setTimeout(function(){mesuClicks[1]([])},1100)}
      var isMaternal=Boolean(resolvedUiTheme==='maternal_mother'&&!uiEmergency[0])
      var hasSpecialTheme=isMesugaki||isYandere||isSiren||isTsundere||isScheming||isSoftSister||isMelancholy||isMaternal
      var matMotion=isMaternal&&(motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]))
      var matClicks=React.useState([]),matSequence=React.useRef(0),matTimer=React.useRef(null)
      React.useEffect(function(){matClicks[1]([]);clearTimeout(matTimer.current);return function(){clearTimeout(matTimer.current)}},[matMotion])
      function emitMaternalClick(event){if(!isMaternal){emitMelancholyClick(event);return}if(!matMotion||event.detail===0||event.target.closest('button,input,select,label,a,summary,textarea'))return;var id=++matSequence.current;matClicks[1](function(old){return old.concat([{id:id,x:event.clientX,y:event.clientY}]).slice(-12)});clearTimeout(matTimer.current);matTimer.current=setTimeout(function(){matClicks[1]([])},1250)}

      var melanMotion=isMelancholy&&(motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]))
      var melanClicks=React.useState([]),melanSequence=React.useRef(0),melanTimer=React.useRef(null)
      React.useEffect(function(){melanClicks[1]([]);clearTimeout(melanTimer.current);return function(){clearTimeout(melanTimer.current)}},[melanMotion])
      function emitMelancholyClick(event){if(!isMelancholy){emitSoftSisterClick(event);return}if(!melanMotion||event.detail===0||event.target.closest('button,input,select,label,a,summary,textarea'))return;var id=++melanSequence.current;melanClicks[1](function(old){return old.concat([{id:id,x:event.clientX,y:event.clientY}]).slice(-12)});clearTimeout(melanTimer.current);melanTimer.current=setTimeout(function(){melanClicks[1]([])},1250)}

      var softMotion=isSoftSister&&(motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]))
      var softClicks=React.useState([]),softSequence=React.useRef(0),softTimer=React.useRef(null)
      React.useEffect(function(){softClicks[1]([]);clearTimeout(softTimer.current);return function(){clearTimeout(softTimer.current)}},[softMotion])
      function emitSoftSisterClick(event){if(!isSoftSister){emitSchemingClick(event);return}if(!softMotion||event.detail===0||event.target.closest('button,input,select,label,a,summary,textarea'))return;var id=++softSequence.current,icons=['♪','☁','✦','♡'],items=Array.from({length:3},function(_,i){return {id:id+'-'+i,x:event.clientX,y:event.clientY,text:icons[(id+i)%4],dx:(Math.random()-.5)*72,dy:-26-Math.random()*54,rotate:(Math.random()-.5)*36}});softClicks[1](function(old){return old.concat(items).slice(-24)});clearTimeout(softTimer.current);softTimer.current=setTimeout(function(){softClicks[1]([])},1100)}

      var schemMotion=isScheming&&(motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]))
      var schemClicks=React.useState([]),schemSequence=React.useRef(0),schemTimer=React.useRef(null)
      React.useEffect(function(){schemClicks[1]([]);clearTimeout(schemTimer.current);return function(){clearTimeout(schemTimer.current)}},[schemMotion])
      function emitSchemingClick(event){if(!isScheming){emitThemeClick(event);return}if(!schemMotion||event.detail===0||event.target.closest('button,input,select,label,a,summary,textarea'))return;var id=++schemSequence.current,item={id:id,x:event.clientX,y:event.clientY};schemClicks[1](function(old){return old.concat([item]).slice(-12)});clearTimeout(schemTimer.current);schemTimer.current=setTimeout(function(){schemClicks[1]([])},1100)}

      var tsunMotion=isTsundere&&(motionMode[0]!=='off')
      var tsunPops=React.useState([]),tsunSequence=React.useRef(0),tsunTimer=React.useRef(null)
      var tsunPokeOs=React.useState(null),tsunPokeOsTimer=React.useRef(null)
      var tsunPoked=React.useState(false),tsunPokeBounceTimer=React.useRef(null)
      React.useEffect(function(){tsunPops[1]([]);clearTimeout(tsunTimer.current);clearTimeout(tsunPokeOsTimer.current);clearTimeout(tsunPokeBounceTimer.current);tsunPokeOs[1](null);tsunPoked[1](false);return function(){clearTimeout(tsunTimer.current);clearTimeout(tsunPokeOsTimer.current);clearTimeout(tsunPokeBounceTimer.current)}},[tsunMotion,isTsundere])
      function emitThemeClick(event){
        if(isTsundere){
          if(!tsunMotion||event.detail===0||event.target.closest('button,input,select,label,a,summary,textarea,.xi-portrait-hud'))return;
          var id=++tsunSequence.current;
          var text=TSUN_CLICK_POPS[(id-1)%TSUN_CLICK_POPS.length];
          var portraitImg=event.target&&event.target.closest?event.target.closest('.xi-portrait-slot.has-img img'):null;
          if(portraitImg){
            var rect=portraitImg.getBoundingClientRect();
            var relY=rect.height>0?(event.clientY-rect.top)/rect.height:0.5;
            var zk=relY<0.24?'head':relY<0.40?'face':relY<0.62?'chest':relY<0.78?'waist':'legs';
            var z=TSUN_POKE_ZONES[zk]||TSUN_POKE_ZONES.face;
            text=z.pops[id%z.pops.length];
            var osText=z.os[id%z.os.length];
            tsunPokeOs[1]({id:id,text:osText});
            clearTimeout(tsunPokeOsTimer.current);
            tsunPokeOsTimer.current=setTimeout(function(){tsunPokeOs[1](null)},4200);
            tsunPoked[1](false);
            clearTimeout(tsunPokeBounceTimer.current);
            setTimeout(function(){tsunPoked[1](true);tsunPokeBounceTimer.current=setTimeout(function(){tsunPoked[1](false)},440);},16);
          }
          var pop={id:id,x:Math.max(70,Math.min(window.innerWidth-70,event.clientX)),y:event.clientY,text:text,rotate:((id%5-2)*3)+'deg'};
          tsunPops[1](function(old){return old.concat([pop]).slice(-12)});
          clearTimeout(tsunTimer.current);
          tsunTimer.current=setTimeout(function(){tsunPops[1]([])},1100);
          return;
        }
        emitSirenHearts(event);
      }

      var sirenMotion=isSiren&&(motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]))
      var sirenParticles=React.useState([]),sirenSequence=React.useRef(0),sirenTimer=React.useRef(null)
      React.useEffect(function(){sirenParticles[1]([]);clearTimeout(sirenTimer.current);return function(){clearTimeout(sirenTimer.current)}},[sirenMotion])
      function emitSirenHearts(event){if(!sirenMotion||event.detail===0)return;var x=event.clientX,y=event.clientY,id=++sirenSequence.current;var points=[-32,-12,16,34].map(function(dx,i){return {id:id+'-'+i,x:x,y:y,dx:dx,dy:-38-i*9,r:(dx*.8)+'deg',text:i%2?'♡':'♥'}});sirenParticles[1](function(old){return old.concat(points).slice(-24)});clearTimeout(sirenTimer.current);sirenTimer.current=setTimeout(function(){sirenParticles[1]([])},1100)}
      function expressiveText(value){return isMesugaki?mesugakiText(value):specialText(value,isYandere,isSiren,isTsundere,isScheming,isSoftSister,isMelancholy,isMaternal)}
      var theme = isMesugaki?'mesugaki':isMaternal?'maternal_mother':isMelancholy?'melancholy':isSoftSister?'soft_sister':isScheming?'scheming':isTsundere?'tsundere':isSiren?'siren':isYandere?'yandere':themePref[0] === 'auto' ? (sysDark[0] ? 'dark' : 'light') : themePref[0]
      React.useEffect(function(){var mq=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');if(!mq)return;function update(){reducedMotion[1](mq.matches)}mq.addEventListener&&mq.addEventListener('change',update);return function(){mq.removeEventListener&&mq.removeEventListener('change',update)}},[])
      React.useEffect(function(){if(!lockNotice[0])return;var timer=setTimeout(function(){lockNotice[1](null)},3200);return function(){clearTimeout(timer)}},[lockNotice[0]])
      React.useEffect(function(){themeOpen[1](false);lockNotice[1](null);lockCount.current=0},[isMesugaki,isYandere,isSiren,isTsundere,isScheming,isSoftSister,isMelancholy,isMaternal])
      function denyDaylight(){var n=lockCount.current++,messages=isMesugaki?MESU_LOCK_MESSAGES:isMaternal?MAT_LOCK_MESSAGES:isMelancholy?MELAN_LOCK_MESSAGES:isSoftSister?SOFT_LOCK_MESSAGES:isScheming?SCHEM_LOCK_MESSAGES:isTsundere?TSUN_LOCK_MESSAGES:isSiren?SIREN_LOCK_MESSAGES:YAN_LOCK_MESSAGES;lockNotice[1]({id:n,text:messages[Math.min(n,messages.length-1)]})}
      function emergencyLocal(on){uiEmergency[1](on);try{if(on)localStorage.setItem('body-public-ui-emergency','1');else localStorage.removeItem('body-public-ui-emergency')}catch(e){}persistBodyUi({emergency:on})}
      async function changeUiTheme(mode){
        var intent=++uiThemeIntent.current
        if(mode==='default')emergencyLocal(true)
        if(uiThemePending.current)return
        uiThemePending.current=true;uiThemeBusy[1](true);uiThemeMessage[1]('')
        if(!uiThemeRetry.current||uiThemeRetry.current.theme!==mode)uiThemeRetry.current={theme:mode,requestId:'ui-theme-'+(window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random())}
        try{var r=await fetch('/body/growth/manage',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'set_ui_theme',theme:mode,requestId:uiThemeRetry.current.requestId})}),j=await r.json();if(!r.ok||!j.ok)throw Error(j.error||'外观设置未保存');if(intent!==uiThemeIntent.current)return;uiThemeRetry.current=null;if(j.state&&s.applyState)s.applyState(j.state);else await s.refresh();if(mode!=='default')emergencyLocal(false);uiThemeMessage[1](mode==='default'?'已恢复普通外观，人格与记忆保持原样。':mode==='auto'?'已恢复跟随核心人格。':'已启用外观预览，不改变当前人格。')}
        catch(e){uiThemeMessage[1]((mode==='default'?'本机已解除异变；服务保存失败：':'设置未保存：')+String(e.message||e))}
        finally{uiThemePending.current=false;uiThemeBusy[1](false)}
      }
      var canvasRef = React.useRef(null)
      var typedBlurb = React.useState('')
      var blurbNonce = React.useState(0)
      var xiLineIdx = React.useState(0) // 0 = 后端实时 d.blurb, >=1 = 阶段碎碎念池轮播
      var typedShopLine = React.useState('')
      var shopLineIdx = React.useState(0)
      var shopLineNonce = React.useState(0)
      var animSync = React.useState(0)
      var organPreview = React.useState({})
      var organZoom = React.useState(null)
      var stageOnly = React.useState(false)
      var themeHudRaw = React.useState(false)
      var selectedOrgan = React.useState('cunt')
      var sfxMuted = React.useState(function () { try { return localStorage.getItem('body-public-sfx') === 'muted' } catch (e) { return false } })
      var sfxMutedRef = React.useRef(sfxMuted[0])
      sfxMutedRef.current = sfxMuted[0]
      var audioCtxRef = React.useRef(null)

      function playSfx(kind) {
        if (sfxMutedRef.current) return
        try {
          var AC = window.AudioContext || window.webkitAudioContext
          if (!AC) return
          if (!audioCtxRef.current) audioCtxRef.current = new AC()
          var ctx = audioCtxRef.current
          if (ctx.state === 'suspended') ctx.resume()
          var now = ctx.currentTime
          var notes = kind === 'tab' ? [587.33, 880] : (kind === 'modal' ? [523.25, 659.25, 987.77] : [783.99])
          notes.forEach(function (freq, idx) {
            var osc = ctx.createOscillator()
            var gain = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.setValueAtTime(freq, now + idx * 0.045)
            gain.gain.setValueAtTime(0.001, now + idx * 0.045)
            gain.gain.exponentialRampToValueAtTime(0.032, now + idx * 0.045 + 0.012)
            gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.14)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now + idx * 0.045)
            osc.stop(now + idx * 0.045 + 0.15)
          })
        } catch (e) {}
      }

      function toggleSfx() {
        var next = !sfxMuted[0]
        sfxMuted[1](next)
        sfxMutedRef.current = next
        try { localStorage.setItem('body-public-sfx', next ? 'muted' : 'on') } catch (e) {}persistBodyUi({sfx:next?'muted':'on'})
        if (!next) playSfx('tab')
      }

      function persistBodyUi(patch){fetch('/body/public/settings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ui:patch})}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw Error(j.error||'界面偏好保存失败')}).catch(function(e){actionError[1](String(e.message||e))})}
      var uiMigrationStarted=React.useRef(false);
      React.useEffect(function(){function adopt(event){var ui=event.detail;if(!ui)return;themePref[1](ui.theme);motionMode[1](ui.motion);sfxMuted[1](ui.sfx==='muted');sfxMutedRef.current=ui.sfx==='muted';uiEmergency[1](ui.emergency)}window.addEventListener('body-public-ui-restored',adopt);return function(){window.removeEventListener('body-public-ui-restored',adopt)}},[]);
      var savedUi=s.data&&s.data.publicProfile&&s.data.publicProfile.ui,uiPersisted=s.data&&s.data.publicProfile&&s.data.publicProfile.uiPersisted;
      React.useEffect(function(){if(!savedUi)return;if(uiPersisted)applyBodyUi(savedUi);else if(!uiMigrationStarted.current){uiMigrationStarted.current=true;persistBodyUi(readLocalBodyUi(savedUi))}},[uiPersisted,JSON.stringify(savedUi||{})]);
      // Typewriter effect for Galgame dialogue blurb & 8-personality × 5-phase murmur pool
      var rawBlurb = (s.data && s.data.blurb) ? String(s.data.blurb) : ''
      var activePhaseForLine = previewPhase[0] || (s.data && s.data.phase) || 'calm'
      var domTrait = null
      var rawArch = 'natural_sweet'
      var archMap = { scheming: 'gentle_scheming', estranged: 'estranged_thorn' }
      var activePersKey = isMesugaki ? 'mesugaki_theme' : isMaternal ? 'maternal_theme' : isMelancholy ? 'melancholy_theme' : isSoftSister ? 'soft_sister_theme' : isScheming ? 'scheming_theme' : isTsundere ? 'tsundere_theme' : isSiren ? 'intimate_siren' : isYandere
        ? 'clingy_yandere'
        : (domTrait && XI_PERSONALITY_LINES[domTrait.id])
          ? domTrait.id
          : (XI_PERSONALITY_LINES[archMap[rawArch] || rawArch] ? (archMap[rawArch] || rawArch) : 'natural_sweet')
      var activePersLabel = (s.data && s.data.personalityGrowth && s.data.personalityGrowth.corePersona && s.data.personalityGrowth.corePersona.injected && s.data.personalityGrowth.corePersona.active && s.data.personalityGrowth.corePersona.active.stageTitle)
        || (domTrait && domTrait.label)
        || (s.data && s.data.personality && s.data.personality.archetypeLabel)
        || '温柔大姐姐'
      var persPool = XI_PERSONALITY_LINES[activePersKey] || XI_PHASE_LINES
      var rawThemePool = isMesugaki ? (MESU_LINES[activePhaseForLine]||MESU_LINES.calm) : isMaternal ? (MAT_LINES[activePhaseForLine]||MAT_LINES.calm) : isMelancholy ? (MELAN_LINES[activePhaseForLine]||MELAN_LINES.calm) : isSoftSister ? (SOFT_LINES[activePhaseForLine]||SOFT_LINES.calm) : isScheming ? (SCHEM_LINES[activePhaseForLine]||SCHEM_LINES.calm) : isTsundere ? (TSUN_LINES[activePhaseForLine] || TSUN_LINES.calm) : isSiren ? (SIREN_LINES[activePhaseForLine] || SIREN_LINES.calm) : (persPool[activePhaseForLine] || XI_PHASE_LINES[activePhaseForLine] || XI_PHASE_LINES.calm); var phaseLinePool = Array.isArray(rawThemePool) ? rawThemePool : [rawThemePool]
      var activeXiLine = phaseLinePool[xiLineIdx[0] % phaseLinePool.length]

      React.useEffect(function () {
        xiLineIdx[1](0)
      }, [rawBlurb, s.data && s.data.phase, previewPhase[0], activePersKey])

      React.useEffect(function () {
        if (!activeXiLine) { typedBlurb[1](''); return }
        var i = 0
        typedBlurb[1](activeXiLine.slice(0, 1))
        var tm = setInterval(function () {
          i++
          if (i >= activeXiLine.length) { typedBlurb[1](activeXiLine); clearInterval(tm) }
          else { typedBlurb[1](activeXiLine.slice(0, i + 1)) }
        }, 28)
        return function () { clearInterval(tm) }
      }, [activeXiLine, blurbNonce[0]])

      // Typewriter effect for Shopkeeper Galgame dialogue
      var rawShopLine = uiText(String(shopkeeperLine[0] || ''))
      React.useEffect(function () {
        if (!rawShopLine) { typedShopLine[1](''); return }
        var i = 0
        typedShopLine[1](rawShopLine.slice(0, 1))
        var tm = setInterval(function () {
          i++
          if (i >= rawShopLine.length) { typedShopLine[1](rawShopLine); clearInterval(tm) }
          else { typedShopLine[1](rawShopLine.slice(0, i + 1)) }
        }, 24)
        return function () { clearInterval(tm) }
      }, [rawShopLine, shopLineNonce[0]])

      // Smooth count-up for SYNC index
      var targetSync = clamp(s.data && s.data.heatIndex || 0)
      React.useEffect(function () {
        var start = animSync[0] || 0
        var diff = targetSync - start
        if (Math.abs(diff) < 0.5) { animSync[1](targetSync); return }
        var t0 = performance.now(), dur = 480
        var raf = 0
        function step(now) {
          var p = Math.min(1, (now - t0) / dur)
          var ease = 1 - Math.pow(1 - p, 3)
          animSync[1](start + diff * ease)
          if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
        return function () { cancelAnimationFrame(raf) }
      }, [targetSync])

      // Lightweight 30fps Canvas 2D Sakura Petals (Day) & Starlight Fireflies (Night), viewport-capped
      React.useEffect(function () {
        var cv = canvasRef.current
        if(theme==='yandere'||theme==='siren'||theme==='tsundere'||theme==='scheming'||theme==='soft_sister'||theme==='melancholy'||theme==='maternal_mother'||theme==='mesugaki'||reducedMotion[0]){if(cv&&cv.getContext){var stopped=cv.getContext('2d');if(stopped)stopped.clearRect(0,0,cv.width,cv.height)}return}
        if (!cv || !cv.getContext) return
        var ctx = cv.getContext('2d')
        if (!ctx) return
        var raf = 0, w = 0, h = 0, lastT = 0
        function resize() {
          var rect = cv.parentElement ? cv.parentElement.getBoundingClientRect() : { width: 1100, height: 760 }
          w = cv.width = Math.min(1200, Math.max(320, Math.floor(rect.width)))
          h = cv.height = Math.min(900, Math.max(320, Math.floor(rect.height)))
        }
        resize()
        window.addEventListener('resize', resize)
        var count = 16
        var parts = []
        for (var i = 0; i < count; i++) {
          parts.push({
            x: Math.random() * (w || 1000),
            y: Math.random() * (h || 700),
            r: 4.5 + Math.random() * 5,
            vx: -0.4 + Math.random() * 1.0,
            vy: 0.7 + Math.random() * 1.1,
            ang: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.04,
            flip: Math.random() * Math.PI * 2,
            flipSpd: 0.03 + Math.random() * 0.04,
            hue: Math.random(),
          })
        }
        function draw(now) {
          raf = requestAnimationFrame(draw)
          if (document.hidden || (now - lastT < 32)) return
          lastT = now
          ctx.clearRect(0, 0, w, h)
          var root = cv.closest('.xi-acg-shell')
          var isDark = root && root.getAttribute('data-theme') === 'dark'
          for (var i = 0; i < parts.length; i++) {
            var p = parts[i]
            p.ang += p.spin
            p.flip += p.flipSpd
            if (isDark) {
              p.y -= p.vy * 0.65
              p.x += Math.sin(p.flip * 0.7) * 0.5
              if (p.y < -15) { p.y = h + 12; p.x = Math.random() * w }
              var alpha = 0.38 + 0.52 * (0.5 + 0.5 * Math.sin(p.flip))
              var col = p.hue > 0.5 ? '255,225,165' : (p.hue > 0.2 ? '255,155,205' : '170,220,255')
              ctx.fillStyle = 'rgba(' + col + ',' + (alpha * 0.28).toFixed(2) + ')'
              ctx.beginPath()
              ctx.arc(p.x, p.y, p.r * 1.4, 0, Math.PI * 2)
              ctx.fill()
              ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, alpha + 0.15).toFixed(2) + ')'
              ctx.beginPath()
              ctx.arc(p.x, p.y, p.r * 0.45, 0, Math.PI * 2)
              ctx.fill()
            } else {
              p.y += p.vy
              p.x += p.vx + Math.sin(p.flip * 0.6) * 0.55
              if (p.y > h + 16) { p.y = -14; p.x = Math.random() * w }
              if (p.x > w + 16) p.x = -14
              if (p.x < -16) p.x = w + 14
              ctx.save()
              ctx.translate(p.x, p.y)
              ctx.rotate(p.ang)
              ctx.scale(1, 0.48 + 0.52 * Math.abs(Math.cos(p.flip)))
              ctx.fillStyle = p.hue > 0.4 ? 'rgba(255,155,194,0.82)' : 'rgba(255,192,216,0.84)'
              ctx.beginPath()
              ctx.moveTo(0, p.r)
              ctx.bezierCurveTo(p.r * 0.95, p.r * 0.35, p.r * 0.85, -p.r * 0.85, 0, -p.r * 0.42)
              ctx.bezierCurveTo(-p.r * 0.85, -p.r * 0.85, -p.r * 0.95, p.r * 0.35, 0, p.r)
              ctx.fill()
              ctx.restore()
            }
          }
        }
        raf = requestAnimationFrame(draw)
        return function () { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
      }, [Boolean(s.data),theme,reducedMotion[0]])

      React.useEffect(function () {
        if (!window.matchMedia) return
        var mq = window.matchMedia('(prefers-color-scheme: dark)')
        function on(ev) { sysDark[1](ev.matches) }
        if (mq.addEventListener) mq.addEventListener('change', on)
        return function () { if (mq.removeEventListener) mq.removeEventListener('change', on) }
      }, [])
      React.useEffect(function () {
        if (!themeOpen[0] && !styleThemeOpen[0]) return
        function onDoc(ev) {
          if (!(ev.target && ev.target.closest && ev.target.closest('.xi-theme-wrap'))) themeOpen[1](false)
          if (!(ev.target && ev.target.closest && ev.target.closest('.xi-style-theme-wrap'))) styleThemeOpen[1](false)
        }
        function onKey(ev) { if (ev.key === 'Escape') { themeOpen[1](false); styleThemeOpen[1](false) } }
        document.addEventListener('pointerdown', onDoc)
        document.addEventListener('keydown', onKey)
        return function () { document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onKey) }
      }, [themeOpen[0], styleThemeOpen[0]])
      function setTheme(p) {
        if(hasSpecialTheme){denyDaylight();return}
        var root = document.querySelector('.xi-acg-shell')
        if (root) { root.classList.add('xi-theming'); setTimeout(function () { root.classList.remove('xi-theming') }, 600) }
        try { localStorage.setItem('body-public-theme', p) } catch (e) {}persistBodyUi({theme:p})
        themePref[1](p)
      }
      var themePanel = el('div', { className: 'xi-theme-wrap' },
        el('button', { type: 'button', className: 'xi-theme-btn'+(isSoftSister&&lockNotice[0]?(lockNotice[0].id%2?' soft-squish-alt':' soft-squish'):isScheming&&lockNotice[0]?(lockNotice[0].id%2?' schem-pulse-alt':' schem-pulse'):isTsundere&&lockNotice[0]?(lockNotice[0].id%2?' tsun-shake-alt':' tsun-shake'):isSiren&&lockNotice[0]?' flirt-pop':''), title: hasSpecialTheme?((isTsundere||isSoftSister)?'当前主题保持亮灯，可点「主题」切换其他外观':'当前主题锁定夜间外观，可点「主题」切换其他外观'):'切换白天 / 黑夜', 'aria-expanded': !hasSpecialTheme&&themeOpen[0], onClick: function () { if(hasSpecialTheme){denyDaylight();return}styleThemeOpen[1](false);themeOpen[1](!themeOpen[0]) } },
          el('span', { className: 'xi-theme-ico' }, isMesugaki?'🎮':isMaternal?'🕯️':isMelancholy?'🌧️':isSoftSister?'🌤️':isScheming?'🕸️':isTsundere?'☀️':isSiren?'🕯️':isYandere?'🔒':theme === 'dark' ? '🌙' : '☀️'), isGrowthLockedTheme?(isMesugaki?'电玩夜场（杂鱼不许关灯♡）':isMaternal?'暖夜小灯（一直给你留着哦）':isMelancholy?'阴雨窗边（陪我听一会儿雨）':isSoftSister?'午后暖阳（陪我窝着嘛~）':isScheming?'丝网已收紧（光线归我管）':isTsundere?'休想关灯！（开灯锁定）':isSiren?'氛围暖灯（已调暗）':'白昼已锁定'):'明暗'),
        isGrowthLockedTheme?el('button',{type:'button',className:'xi-ui-recover',onClick:function(){setCustomTheme('default');changeUiTheme('default')}},'恢复普通外观'):null,
        el('div', { className: 'xi-theme-pop' + (!hasSpecialTheme&&themeOpen[0] ? ' open' : ''), role: 'dialog', 'aria-label': '切换明暗' },
          el('div', { className: 'xi-theme-title' }, '明暗模式'),
          el('div', { className: 'xi-theme-opts' },
            [
              { id: 'light', label: '白天', sub: '樱花晴空' },
              { id: 'dark', label: '黑夜', sub: '星夜月光' },
              { id: 'auto', label: '跟随系统', sub: '自动切换' },
            ].map(function (o) {
              return el('button', { key: o.id, type: 'button', className: 'xi-theme-opt xi-theme-' + o.id + (themePref[0] === o.id ? ' on' : ''), onClick: function () { setTheme(o.id); themeOpen[1](false) } },
                el('span', { className: 'xi-theme-swatch' }), el('b', null, o.label), el('small', null, o.sub))
            }))))

      var STYLE_THEME_LIST = [
        { id: 'auto', label: '✨ 跟随性格', sub: '自动匹配' },
        { id: 'default', label: '🎀 普通默认', sub: '清爽粉白' },
        { id: 'mesugaki', label: '🎮 雌小鬼', sub: '粉黑电玩' },
        { id: 'yandere', label: '🔒 病娇', sub: '深红暗夜' },
        { id: 'intimate_siren', label: '🕯️ 魅惑', sub: '暖灯暗红' },
        { id: 'tsundere', label: '☀️ 傲娇', sub: '明快晴日' },
        { id: 'scheming', label: '🕸️ 腹黑', sub: '暗银蛛丝' },
        { id: 'soft_sister', label: '🌤️ 温柔大姐姐', sub: '暖阳柔光' },
        { id: 'melancholy', label: '🌧️ 忧郁', sub: '阴雨窗边' },
        { id: 'maternal_mother', label: '🕯️ 母性', sub: '暖夜小灯' },
      ]
      var styleThemePanel = el('div', { className: 'xi-theme-wrap xi-style-theme-wrap' },
        el('button', {
          type: 'button',
          title: '自由切换界面主题（开启性格成长时也可随时手动选择，不影响人设）',
          'aria-expanded': styleThemeOpen[0],
          onClick: function () { playSfx('tab'); themeOpen[1](false); styleThemeOpen[1](!styleThemeOpen[0]) },
          style: {
            padding: '2px 7px', borderRadius: 99, cursor: 'pointer', fontSize: 10, fontWeight: 800,
            border: '1px solid ' + (hasSpecialTheme ? 'rgba(255,107,157,.6)' : 'rgba(167,139,250,.5)'),
            background: hasSpecialTheme ? 'rgba(255,107,157,.16)' : 'rgba(167,139,250,.14)',
            color: 'var(--xc4)',
          }
        }, '🎨 主题'),
        el('div', { className: 'xi-theme-pop' + (styleThemeOpen[0] ? ' open' : ''), role: 'dialog', 'aria-label': '自由切换主题', style: { width: 310 } },
          el('div', { className: 'xi-theme-title' }, '🎨 自由切换主题（不改变人设）'),
          el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6, marginTop: 6 } },
            STYLE_THEME_LIST.map(function (th) {
              var active = (th.id === 'auto' && customTheme[0] === 'auto') || (th.id !== 'auto' && customTheme[0] === th.id)
              return el('button', {
                key: th.id, type: 'button',
                onClick: function () { setCustomTheme(th.id); styleThemeOpen[1](false) },
                style: {
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1,
                  padding: '6px 9px', borderRadius: 11, fontSize: 11, fontWeight: 700, cursor: 'pointer', textAlign: 'left',
                  border: '1px solid ' + (active ? 'var(--pink,#f472b6)' : 'rgba(148,163,184,.32)'),
                  background: active ? 'rgba(244,114,182,.18)' : 'transparent',
                  color: 'inherit',
                }
              }, el('span', null, th.label), el('small', { style: { fontSize: 9.5, opacity: 0.72, fontWeight: 500 } }, th.sub))
            }))))

      function switchTab(id) {
        playSfx('tab')
        if (stageOnly[0]) stageOnly[1](false)
        if (id === tabState[0]) return
        tabState[1](id)
      }

      React.useEffect(function () {
        function onDown(ev) {
          var btn = ev.target && ev.target.closest && ev.target.closest('.xi-acg-shell button, .xi-modal-box button')
          if (!btn || btn.disabled) return
          playSfx('click')
          var r = btn.getBoundingClientRect()
          var size = Math.max(r.width, r.height) * 2
          var sp = document.createElement('span')
          sp.className = 'xi-ripple'
          sp.style.width = sp.style.height = size + 'px'
          sp.style.left = (ev.clientX - r.left - size / 2) + 'px'
          sp.style.top = (ev.clientY - r.top - size / 2) + 'px'
          btn.appendChild(sp)
          setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp) }, 560)
          var glyphs = ['🌸', '✦', '♥', '✧', '🫧']
          var cols = ['#ff6b9d', '#ff9ec6', '#4fb3e8', '#9b7be6', '#f5a623']
          for (var k = 0; k < 5; k++) {
            ;(function (idx) {
              var p = document.createElement('i')
              p.className = 'xi-burst-p'
              p.textContent = glyphs[idx]
              var ang = (Math.PI * 2 * idx) / 5 + (Math.random() - 0.5) * 0.4
              var dist = 24 + Math.random() * 26
              p.style.left = (ev.clientX - 7) + 'px'
              p.style.top = (ev.clientY - 7) + 'px'
              p.style.fontSize = (11 + Math.round(Math.random() * 4)) + 'px'
              p.style.color = cols[idx]
              p.style.setProperty('--bx', Math.round(Math.cos(ang) * dist) + 'px')
              p.style.setProperty('--by', Math.round(Math.sin(ang) * dist - 12) + 'px')
              p.style.setProperty('--br', Math.round((Math.random() - 0.5) * 220) + 'deg')
              document.body.appendChild(p)
              setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p) }, 700)
            })(k)
          }
        }
        document.addEventListener('pointerdown', onDown, true)
        return function () { document.removeEventListener('pointerdown', onDown, true) }
      }, [])

      React.useEffect(function () {
        var bar = document.querySelector('.xi-tabs')
        if (!bar) return
        var on = bar.querySelector('.xi-tab-btn.on')
        var ind = bar.querySelector('.xi-tab-ind')
        if (!on || !ind) return
        ind.style.width = on.offsetWidth + 'px'
        ind.style.height = on.offsetHeight + 'px'
        ind.style.transform = 'translate(' + on.offsetLeft + 'px,' + on.offsetTop + 'px)'
        ind.style.opacity = '1'
      })

      function newClientId(prefix) {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') return prefix + '-' + window.crypto.randomUUID()
        return prefix + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8)
      }

      async function openShopVisit(mode) {
        var m = mode === 'together' ? 'together' : 'solo'
        if (shopLock.current || confirmedVisit.current?.mode === m) return
        shopLock.current = true
        shopBusy[1](true)
        try {
          var old = confirmedVisit.current
          var vid = newClientId('visit-' + m)
          var result = await bodyAction('shop/visit', { action: 'open', mode: m, visitId: vid })
          if (!result || result.visit?.visitId !== vid) return
          confirmedVisit.current = { mode: m, visitId: vid }
          shopMode[1](m)
          shopVisitId[1](vid)
          if (old) await bodyAction('shop/visit', { action: 'cancel', visitId: old.visitId })
          return true
        } finally {
          shopLock.current = false
          shopBusy[1](false)
        }
      }

      async function closeShopModal() {
        if (shopLock.current) return
        var old = confirmedVisit.current
        confirmedVisit.current = null
        shopOpen[1](false)
        shopVisitId[1]('')
        if (old) await bodyAction('shop/visit', { action: 'cancel', visitId: old.visitId })
      }

      function clearDraft(instanceId) {
        sliderDrafts[1](function (prev) {
          if (!(instanceId in prev)) return prev
          var next = Object.assign({}, prev)
          delete next[instanceId]
          return next
        })
      }

      async function sendRemoteCommand(payload) {
        if (payload && payload.instanceId) {
          if (sliderTimers.current[payload.instanceId]) {
            clearTimeout(sliderTimers.current[payload.instanceId])
            delete sliderTimers.current[payload.instanceId]
          }
          delete sliderPending.current[payload.instanceId]
        }
        var cmd = Object.assign({ commandId: newClientId('rcmd') }, payload || {})
        remoteBusy[1](true)
        try {
          remoteErr[1]('')
          var r = await fetch('/body/remote/command', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(cmd),
          })
          var j = await r.json()
          if (!r.ok || !j.ok) {
            throw new Error(j.error || '遥控指令被拒绝')
          }
          if (cmd.instanceId) clearDraft(cmd.instanceId)
          await s.refresh()
        } catch (err) {
          if (cmd.instanceId) clearDraft(cmd.instanceId)
          remoteErr[1](String(err && err.message ? err.message : err))
          await s.refresh()
        } finally {
          remoteBusy[1](false)
        }
      }

      async function stopAllRemoteDevices() {
        Object.keys(sliderTimers.current).forEach(function (k) { clearTimeout(sliderTimers.current[k]); delete sliderTimers.current[k] })
        sliderPending.current = {}
        sliderDrafts[1]({})
        remoteBusy[1](true)
        try {
          remoteErr[1]('')
          var r = await fetch('/body/remote/stop-all', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ commandId: newClientId('rstopall') }),
          })
          var j = await r.json()
          if (!r.ok || !j.ok) throw new Error(j.error || '一键全停失败')
          await s.refresh()
        } catch (err) {
          remoteErr[1](String(err && err.message ? err.message : err))
        } finally {
          remoteBusy[1](false)
        }
      }

      function flushSliderLevel(instanceId) {
        if (sliderTimers.current[instanceId]) {
          clearTimeout(sliderTimers.current[instanceId])
          delete sliderTimers.current[instanceId]
        }
        var pending = sliderPending.current[instanceId]
        if (!pending) return
        delete sliderPending.current[instanceId]
        sendRemoteCommand({
          instanceId: pending.instanceId,
          catalogId: pending.catalogId,
          action: pending.level <= 0 ? 'stop' : 'set_level',
          level: pending.level,
          expectedRevision: pending.expectedRevision,
        })
      }

      function queueSliderLevel(dev, val) {
        var numVal = Math.max(0, Math.min(100, Math.round(Number(val) || 0)))
        sliderDrafts[1](function (prev) {
          var next = Object.assign({}, prev)
          next[dev.instanceId] = numVal
          return next
        })
        sliderPending.current[dev.instanceId] = {
          instanceId: dev.instanceId,
          catalogId: dev.catalogId,
          level: numVal,
          expectedRevision: dev.runtime ? dev.runtime.revision : undefined,
        }
        if (sliderTimers.current[dev.instanceId]) clearTimeout(sliderTimers.current[dev.instanceId])
        sliderTimers.current[dev.instanceId] = setTimeout(function () {
          flushSliderLevel(dev.instanceId)
        }, 220)
      }

      var d = s.data
      var activeTab = tabState[0];var publicFeatures=d&&d.publicProfile&&d.publicProfile.effectiveFeatures||{};var publicRoomOn=Boolean(d&&d.publicProfile&&((d.publicProfile.room&&d.publicProfile.room.enabled)||(d.publicProfile.world&&d.publicProfile.world.enabled)));var publicLocalOn=Boolean(d&&d.publicProfile&&d.publicProfile.local&&(d.publicProfile.local.life||d.publicProfile.local.experiences));function tabVisible(tb){if(tb.id==='body_equip')return publicFeatures.body!==false;if(tb.id==='public_room')return publicRoomOn;if(tb.id==='personality')return publicFeatures.growth!==false;if(tb.id==='growth_room')return publicFeatures.room!==false||publicLocalOn;if(tb.id==='remote')return publicFeatures.toys!==false&&publicFeatures.body!==false;if(tb.id==='growth_pref')return publicFeatures.stickers!==false;if(tb.id==='stats_diag')return publicFeatures.diagnostics===true;return true}if(!tabVisible({id:activeTab==='overview'?'body_equip':activeTab})){activeTab=publicFeatures.body!==false?'body_equip':publicRoomOn?'public_room':publicLocalOn?'growth_room':'records'}

      function bodyAction(route, input) {
        // Preserve the last edit even when several changes arrive before a response.
        if (route === 'preferences') {
          preferenceQueue.current = preferenceQueue.current.then(function () { return sendAction(route,input) })
          return preferenceQueue.current
        }
        return sendAction(route,input)
      }

      async function sendAction(route,input) {
        var shopWrite = route==='shop/buy'||route==='shop/use'||route==='items/reveal'
        if (shopWrite && shopLock.current) return
        if (route==='shop/buy' && (!confirmedVisit.current || confirmedVisit.current.visitId !== input.visitId || confirmedVisit.current.mode !== input.mode)) return
        // A lost purchase response can be retried after reopening the shop.
        // The server deduplicates by transaction, item and mode, not visit.
        var key=JSON.stringify([route,input.id||input.catalogId||input.positionId||input.kinkId||input.zoneId||input.activity,input.action,input.mode,route==='shop/buy'?null:input.visitId,input.method,input.text,route==='events/undo'?input.eventId:undefined])
        if(pendingActions.current[key])return
        pendingActions.current[key]=true
        if(shopWrite){shopLock.current=true;shopBusy[1](true)}
        try {
        if(route==='shop/buy'||route==='shop/use'){retryIds.current[key]=retryIds.current[key]||(window.crypto?.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random());input=Object.assign({},input,{transactionId:retryIds.current[key]})}
        if(route==='room-interact'){retryIds.current[key]=retryIds.current[key]||(window.crypto?.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random());input=Object.assign({},input,{interactionId:retryIds.current[key]})}
          actionError[1]('')
          actionNotice[1]('')
          var r = await fetch('/body/' + route, {
            signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(30000) : undefined,
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(input),
          })
          var j = await r.json()
          var received = true
          if (!r.ok || !j.ok) {
            if (route==='shop/buy' && ['SHOP_VISIT_NOT_FOUND','SHOP_VISIT_CANCELLED'].includes(j.code)) {
              confirmedVisit.current = null
              shopVisitId[1]('')
              throw new Error('商店会话已失效，请重新选择购买模式。')
            }
            throw new Error(j.error || '操作失败')
          }
          delete retryIds.current[key]
          if (j.qqInteraction || j.roomInteraction) {
            var q = j.qqInteraction || {}
            var rm = j.roomInteraction || {}
            var qMsg = q.delivered ? 'QQ 已发送实时互动' : (q.reason === 'cooldown' ? 'QQ 5分钟冷却中（已跳过刷屏）' : ('QQ 未触发：' + (q.error || q.reason || '离线')))
            var rMsg = rm.ok ? '房间已即时唤醒' : ('房间已进后台队列（' + (rm.error || rm.reason || '稍后触发') + '）')
            actionNotice[1](qMsg + ' · ' + rMsg)
          } else if (route === 'preferences') {
            if (input.intimacyTendency !== undefined) actionNotice[1]('已将淫乱值调整为 ' + Math.round(Number(input.intimacyTendency)) + ' / 100')
            else if (input.positionId || input.kinkId) actionNotice[1]('已更新偏好态度')
          } else if (route === 'settings') {
            actionNotice[1](input && input.reset === true ? '已恢复默认调参设置' : '实时调参设置已保存生效')
          }
          if (j.state && typeof s.applyState === 'function') s.applyState(j.state)
          else s.refresh()
          return j
        } catch (err) {
          var uncertain = !received && (route==='shop/buy'||route==='shop/use')
          actionError[1](uncertain ? '没有收到交易结果。请先核对余额和背包；在当前页面按原模式重试同一商品会沿用原交易号。' : String(err && err.message ? err.message : err))
        } finally {
          delete pendingActions.current[key]
          if(shopWrite){shopLock.current=false;shopBusy[1](false)}
        }
      }

      async function clearOral(action) {
        if(!window.confirm('确认已'+{swallow:'吞下',spit:'吐出',clean:'清理'}[action]+'当前口腔存留？确认后才会减少含精量。'))return
        var eventId=window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():'oral-clear-'+Date.now()+'-'+Math.random()
        await bodyAction('mouth/clear',{action:action,eventId:eventId})
      }

      async function milkInteraction(method) {
        var requestId=window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():'milk-'+Date.now()+'-'+Math.random()
        var result=await bodyAction('lactation/interaction',{action:'prepare',method:method,durationMin:10,requestId:requestId})
        if(!result||!result.request)return
        var label={hand:'帮__BODY_NAME__用手挤乳',feeding:'吸乳',express:'用挤奶器帮__BODY_NAME__排乳'}[method]
        if(window.confirm('确认'+label+'，按一次10分钟互动结算？\n取消不会扣乳。使用挤奶器会让她知道这件设备。'))await bodyAction('lactation/interaction',{action:'confirm',requestId:result.request.id})
        else await bodyAction('lactation/interaction',{action:'cancel',requestId:result.request.id})
      }

      async function toggleEquip(id, currentlyOn) {
        await bodyAction('equip', { id: id, equipped: !currentlyOn })
      }

      async function saveSettings() {
        if (!cfgDraft[0] || saving[0]) return
        saving[1](true)
        try {
          var res = await bodyAction('settings', cfgDraft[0])
          if (res && res.ok) cfgOpen[1](false)
        } finally {
          saving[1](false)
        }
      }

      async function resetBodySettings() {
        if (saving[0]) return
        if (!window.confirm('确认将增长速度、静止/休眠时段和自慰概率恢复为默认调参？')) return
        saving[1](true)
        try {
          var res = await bodyAction('settings', { reset: true })
          if (res && res.ok && res.state && res.state.settings) {
            cfgDraft[1](Object.assign({ sensitiveOverride: res.state.sensitiveOverride ?? null }, res.state.settings))
          }
        } finally {
          saving[1](false)
        }
      }

      if (!d) {
        return el('div', { className: 'xi-acg-shell', 'data-theme': theme, 'data-stage-only': stageOnly[0] ? '1' : undefined, 'data-yan-motion': motionMode[0], 'data-siren-motion': sirenMotion?'on':'off', 'data-tsun-motion':tsunMotion?'on':'off', 'data-schem-motion':schemMotion?'on':'off', 'data-soft-motion':softMotion?'on':'off', 'data-melan-motion':melanMotion?'on':'off', 'data-mat-motion':matMotion?'on':'off', 'data-we-surface-preserve': 'true' },
          
        el('style', null, CSS_TEXT + LAYOUT_CSS + YANDERE_CSS + SIREN_CSS + TSUNDERE_CSS + SCHEMING_CSS + SOFT_SISTER_CSS + MELANCHOLY_CSS + MATERNAL_CSS + EXTRA_THEME_TYPO_CSS + MESUGAKI_CSS + '.xi-acg-shell[data-xi-scene-plain]{background:transparent!important;box-shadow:none!important;border-radius:0!important;max-width:none!important;margin:0!important;min-height:100%!important}'),
          el(PersonaPreview,{revision:'state-unavailable'}),
          s.error ? el('p', { role: 'alert', style: { color: 'var(--xc0)' } }, '读不到身体数据：' + s.error)
            : el('p', { style: { opacity: 0.65 } }, '正在读取__BODY_NAME__的身体档案…'))
      }

      var meta = phaseMeta(d.phase)
      var body = d.body || {}
      var womb = body.womb || d.womb || {}
      var cunt = body.cunt || {}
      var mouth = body.mouth || {}
      var breasts = body.breasts || {}
      var butt = body.butt || {}
      var lactation = body.lactation || {}
      var milkBoost=Math.max(Date.parse((d.activeEffects||{}).milkTonicUntil||'')>Date.now()?1.5:1,Date.parse((d.activeEffects||{}).milkTeaUntil||'')>Date.now()?1.25:1)
      var milkRate=lactation.active?Math.min(18,Number(lactation.productionRate||6)*milkBoost):0
      var stats = d.stats || {}
      var heat = d.heat || {}
      var vitals = d.vitals || {}
      var rest = d.rest || {}
      var sessions = Array.isArray(d.sessions) ? d.sessions : []
      var candidates = Array.isArray(d.candidates) ? d.candidates : []
      var notes = Array.isArray(d.notes) ? d.notes : []
      var index = clamp(d.heatIndex || 0)

      var activeBuffs = (d.buffs && Array.isArray(d.buffs.all)) ? d.buffs.all : []
      var equipped = Array.isArray(d.equipment) ? d.equipment : []
      var catalog = Array.isArray(d.equipmentCatalog) ? d.equipmentCatalog : []
      var remoteInfo = d.remote && typeof d.remote === 'object' ? d.remote : { sleeping: Boolean(rest.sleeping), activeCount: 0, devices: [], recentSessions: [] }
      var remoteDevices = Array.isArray(remoteInfo.devices) ? remoteInfo.devices : []
      var activeRemoteCount = Number(remoteInfo.activeCount || 0)
      var posCatalog = Array.isArray(d.positionCatalog) ? d.positionCatalog : []
      var posFam = d.positionFamiliarity || {}
      var posPref = d.positionPreferences || {}
      var kinkCatalog = Array.isArray(d.kinkCatalog) ? d.kinkCatalog : []
      var kinkFam = d.kinkFamiliarity || {}
      var kinkPref = d.kinkPreferences || {}
      var zoneCatalog = Array.isArray(d.erogenousZonesCatalog) ? d.erogenousZonesCatalog : []
      var zoneMap = d.erogenousZones || {}
      var subTab = subTabState[0]
      var prefLabels = d.preferenceLabels || {
        untested: { label: '未尝试', color: 'var(--xc1)' },
        possible_like: {label:'可能喜欢 · 待确认',color:'#e0a21a'},
        neutral: { label: '一般适应', color: '#4fb3e8' },
        shy_like: { label: '喜欢但害羞', color: '#f2679f' },
        fond: { label: '偏爱', color: '#ff6b9d' },
        dislike: { label: '不太习惯', color: 'var(--xc2)' },
      }
      var tendency = clamp(d.lewdness ?? d.intimacyTendency ?? 25)
      var tStyle = d.intimacyStyle || { name: '含蓄羞涩', desc: '在亲密话题上容易害羞，不影响日常性格' }
      var curSettings = d.settings || {}

      var wombVol = Number(womb.cumVolume || 0)
      var wombCap = Math.max(1, Number(womb.capacity || 200))
      var wombRate = Math.max(0.1, Number(womb.absorbRate || 2.4))
      var wombWavePct = wombVol > 0 ? Math.max(22, Math.min(92, (wombVol / wombCap) * 100 + 16)) : 0

      var prefList = [
        { name: '小穴', count: stats.vaginal || 0, sens: Math.round(cunt.sensitivity || 0), bonus: Math.min(25, (stats.vaginal || 0) * 0.3) },
        { name: '口腔', count: stats.oral || 0, sens: Math.round(mouth.sensitivity || 0), bonus: Math.min(25, (stats.oral || 0) * 0.3) },
        { name: '胸部', count: stats.mammary || 0, sens: Math.round(breasts.sensitivity || 0), bonus: Math.min(25, (stats.mammary || 0) * 0.3) },
      ]
      var topPref = prefList.slice().sort(function (a, b) { return (b.count - a.count) || (b.sens - a.sens) })[0]

      var pts = sessions.slice(0, 8).reverse().map(function (it) {
        return clamp((Number(it.desireAfter || 0) * 0.62) + (Number(it.lonelinessAfter || 0) * 0.38))
      })
      pts.push(index)
      if (pts.length < 2) pts.unshift(Math.max(0, index - 12))
      var svgW = 320, svgH = 62
      var coords = pts.map(function (val, i) {
        var x = pts.length <= 1 ? svgW : (i / (pts.length - 1)) * svgW
        var y = svgH - (clamp(val) / 100) * (svgH - 12) - 6
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) }
      })
      var polyStr = coords.map(function (p) { return p.x + ',' + p.y }).join(' ')
      var areaStr = '0,' + svgH + ' ' + polyStr + ' ' + svgW + ',' + svgH
      var lastPt = coords[coords.length - 1]
      var dashOffset = (238.7 * (1 - index / 100)).toFixed(1)

      var dThreshold = tendency >= 70 ? 75 : 80
      var inAfterglow = d.afterglowUntil && new Date(d.afterglowUntil).getTime() > Date.now()
      var highFatigue = Number(vitals.fatigue || 0) >= 75

      // 组装时光记录统一流（发生时间排序，标注来源与确认状态）
      var timelineItems = []
      candidates.forEach(function (c) {
        timelineItems.push({
          id: 'cand-' + c.id,
          rawCandidate: c,
          time: c.occurredAt || c.createdAt,
          recordedAt: c.createdAt,
          title: c.source === 'simulation' ? '一条模拟候选事件等待核对' : '一条推测的私聊事件等待核对',
          tag: '待确认',
          tagColor: '#f5a623',
          sourceText: (c.source === 'simulation' ? '身体模拟' : '后台检测') + ' · 记录于 ' + timeHM(c.createdAt),
          sub: kindText(c.event && c.event.kinds) + (c.event && c.event.thought ? ' — ' + c.event.thought : ''),
        })
      })
      sessions.forEach(function (r, idx) {
        var isUndo = Array.isArray(r.kinds) && r.kinds.indexOf('correction') >= 0
        timelineItems.push({
          id: r.eventId || ('sess-' + idx),
          rawSession: r,
          isLatestSession: idx === 0 && !isUndo,
          time: r.occurredAt || r.at,
          recordedAt: r.recordedAt || r.at,
          title: isUndo ? '更正并撤销了一次记录' : r.oralClear && (!r.kinds || r.kinds.indexOf('oral-clear')>=0) ? '口腔清理' : (kindText(r.kinds) + '（强度 ' + (r.intensity || 3) + ' · 高潮 ' + (r.orgasms || 0) + ' 次）'),
          tag: isUndo ? '已更正' : '已记录',
          tagColor: isUndo ? '#4fb3e8' : '#3dbf8a',
          sourceText: (r.source === 'review-confirmed' ? '人工核对' : '身体系统') + ' · 入账于 ' + timeHM(r.recordedAt || r.at),
          sub: r.thought || '',
        })
      })
      notes.forEach(function (n, idx) {
        timelineItems.push({
          id: 'note-' + idx,
          time: n.at,
          recordedAt: n.at,
          title: n.text || '状态记录',
          tag: '状态变化',
          tagColor: '#9b7be6',
          sourceText: '身体系统 · 记录于 ' + timeHM(n.at),
          sub: '',
        })
      })
      if(d.timeline&&Array.isArray(d.timeline.items))timelineItems=[...new Map(d.timeline.items.concat(timelineArchive[0]).map(function(x){return [x.id,x]})).values()];
      timelineItems.sort(function (a, b) {
        return (Date.parse(b.time || 0) || 0) - (Date.parse(a.time || 0) || 0)
      })

      return el('div', { className: 'xi-acg-shell', 'data-xi-scene-root': (props && props.scene === false) ? undefined : '1',
      'data-xi-scene-plain': (props && props.scene === false) ? '1' : undefined, 'data-theme': theme, 'data-yan-motion': motionMode[0], 'data-siren-motion': sirenMotion?'on':'off', 'data-tsun-motion':tsunMotion?'on':'off', 'data-schem-motion':schemMotion?'on':'off', 'data-soft-motion':softMotion?'on':'off', 'data-melan-motion':melanMotion?'on':'off', 'data-mat-motion':matMotion?'on':'off', 'data-mesu-motion':mesuMotion?'on':'off','data-mesu-broken':activePhaseForLine==='heat'||activePhaseForLine==='overflow'?'1':'0','data-phase': activePhaseForLine, onClick:emitMesugakiClick, style:{'--siren-heat':SIREN_HEAT[activePhaseForLine]||.35,'--tsun-blush':(TSUN_PHASE_META[activePhaseForLine]||TSUN_PHASE_META.calm).blush,'--schem-dom':(SCHEM_PHASE_META[activePhaseForLine]||SCHEM_PHASE_META.calm).dom,'--soft-sweet':(SOFT_PHASE_META[activePhaseForLine]||SOFT_PHASE_META.calm).sweet}, 'data-we-surface-preserve': 'true' },
        
        el('style', null, CSS_TEXT + LAYOUT_CSS + YANDERE_CSS + SIREN_CSS + TSUNDERE_CSS + SCHEMING_CSS + SOFT_SISTER_CSS + MELANCHOLY_CSS + MATERNAL_CSS + EXTRA_THEME_TYPO_CSS + MESUGAKI_CSS + '.xi-acg-shell[data-xi-scene-plain]{background:transparent!important;box-shadow:none!important;border-radius:0!important;max-width:none!important;margin:0!important;min-height:100%!important}'),
        el('div', { className: 'xi-scene' }, el('span', { className: 'xi-day' }), el('span', { className: 'xi-sky' }), el('span', { className: 'xi-clouds' }), el('span', { className: 'xi-light' }), el('span', { className: 'xi-tint' }), isMesugaki ? el(MesugakiScene,{phase:activePhaseForLine,motion:mesuMotion,clicks:mesuClicks[0]}) : isMaternal ? el(MaternalScene,{motion:matMotion}) : isMelancholy ? el(MelancholyScene,{motion:melanMotion}) : isSoftSister ? el(SoftSisterScene,{motion:softMotion}) : isScheming ? el(SchemingScene,{motion:schemMotion}) : isTsundere ? el(TsundereScene) : isSiren ? el(SirenScene, { active: sirenMotion }) : isYandere ? el(YandereBgQuotes, { active: motionMode[0]==='on'||(motionMode[0]==='auto'&&!reducedMotion[0]) }) : el('div', { className: 'xi-yuzu-watermark' }, 'BODY · COMPANION', el('br'), 'SWEET NOTEBOOK'), el('canvas', { className: 'xi-canvas', ref: canvasRef })),

        isYandere?el('div',{className:'yan-vignette','aria-hidden':true}):isSiren?el(React.Fragment,null,el('div',{className:'siren-vignette','aria-hidden':true}),el('div',{className:'siren-dewdrops','aria-hidden':true},[8,24,42,68,86].map(function(x,i){return el('i',{key:i,className:'siren-dew',style:{left:x+'%','--ddur':(6.2+i*.75)+'s','--ddel':(-i*1.4)+'s'}})}))):null,
        isSiren?sirenParticles[0].map(function(p){return el('span',{key:p.id,className:'siren-click-heart','aria-hidden':true,style:{left:p.x,top:p.y,fontSize:14,'--tx':p.dx+'px','--ty':p.dy+'px','--tr':p.r},onAnimationEnd:function(){sirenParticles[1](function(old){return old.filter(function(x){return x.id!==p.id})})}},p.text)}):null,
        isTsundere?el('div',{className:'tsun-blush-edge','aria-hidden':true}):null,
        isTsundere?tsunPops[0].map(function(p){return el('span',{key:p.id,className:'tsun-click-pop','aria-hidden':true,style:{left:p.x,top:p.y,'--tr':p.rotate},onAnimationEnd:function(){tsunPops[1](function(old){return old.filter(function(x){return x.id!==p.id})})}},p.text)}):null,
        isScheming?el('div',{className:'schem-vignette','aria-hidden':true}):null,
        isScheming?schemClicks[0].map(function(q){return el(React.Fragment,{key:q.id},el('span',{className:'schem-click-ripple','aria-hidden':true,style:{left:q.x,top:q.y}}),el('span',{className:'schem-click-spark','aria-hidden':true,style:{left:q.x,top:q.y},onAnimationEnd:function(){schemClicks[1](function(old){return old.filter(function(x){return x.id!==q.id})})}},'✦'))}):null,
        isSoftSister?softClicks[0].map(function(q){return el('span',{key:q.id,className:'soft-click-candy','aria-hidden':true,style:{left:q.x,top:q.y,fontSize:16,'--tx':q.dx+'px','--ty':q.dy+'px','--tr':q.rotate+'deg'},onAnimationEnd:function(){softClicks[1](function(old){return old.filter(function(x){return x.id!==q.id})})}},q.text)}):null,
        isMelancholy?melanClicks[0].map(function(q){return el('span',{key:q.id,className:'melan-click-ripple','aria-hidden':true,style:{left:q.x,top:q.y},onAnimationEnd:function(){melanClicks[1](function(old){return old.filter(function(x){return x.id!==q.id})})}})}):null,
        isMaternal?matClicks[0].map(function(q){return el('span',{key:q.id,className:'lamp-click-ripple','aria-hidden':true,style:{left:q.x,top:q.y},onAnimationEnd:function(){matClicks[1](function(old){return old.filter(function(x){return x.id!==q.id})})}})}):null,
        lockNotice[0]&&hasSpecialTheme?el('div',{key:lockNotice[0].id,className:'xi-yan-toast',role:'status','aria-live':'polite'},expressiveText(lockNotice[0].text)):null,
        // 纯享舞台模式下的右上角悬浮展开按钮
        stageOnly[0] ? el('div', { style: { position: 'relative', zIndex: 8, display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 32, marginBottom: -24 } },
          el('button', {
            type: 'button',
            onClick: function () { playSfx('tab'); stageOnly[1](false) },
            style: { padding: '5px 14px', borderRadius: 99, cursor: 'pointer', fontSize: 12, fontWeight: 800, border: '1.5px solid #ff6b9d', background: 'linear-gradient(135deg,#ff8fb8,#ff6b9d)', color: '#fff', boxShadow: '0 4px 14px rgba(255,107,157,.4)' },
          }, '📂 展开 RPG 状态面板')) : null,

        el('div', { className: 'xi-acg-layout' + (stageOnly[0] ? ' is-stage-only' : '') },

          // ═══ 左侧 Galgame 舞台：无框全身/膝上大立绘 + ADV 台词对话窗 ═══════════════
          el('div', { className: 'xi-left-col' },
            isMesugaki?el(MesugakiPortraitFx):isMaternal?el(MaternalPortraitFx):isMelancholy?el(MelancholyPortraitFx):isSoftSister?el(SoftSisterPortraitFx):isScheming?el(SchemingPortraitFx):isTsundere?el(TsunderePortraitFx,{phase:activePhaseForLine}):isSiren?el(SirenPortraitFx):null,
            isSiren?sirenKiss('on-polaroid'):null,
            (function () {
              var shownPhaseId = previewPhase[0] || meta.id || 'calm'
              var shownMeta = phaseMeta(shownPhaseId)
              var shownUrl = isMesugaki?'/body/portrait/mesugaki/'+shownPhaseId+'.png?v=20261215-v1':isMaternal?'/body/portrait/maternal_mother/'+shownPhaseId+'.png?v=20261213-0351':isMelancholy?'/body/portrait/melancholy/'+shownPhaseId+'.png?v=20261213-v2-clean':isSoftSister?'/body/portrait/soft_sister/'+shownPhaseId+'.png?v=20261212-v2-clean':isScheming?'/body/portrait/scheming/'+shownPhaseId+'.png?v=20261212-v2-clean':isTsundere?'/body/portrait/tsundere/'+shownPhaseId+'.png?v=20261212-v3-clean':isSiren?'/body/portrait/intimate_siren/'+shownPhaseId+'.png?v=20261212-0235':isYandere?'/body/portrait/yandere/'+shownPhaseId+'.png?v=20261212-v3-clean':PORTRAIT_URLS[shownPhaseId] || PORTRAIT_URL
              var isPreview = Boolean(previewPhase[0] && previewPhase[0] !== meta.id)
              return el('div', { className: 'xi-portrait-slot' + (shownUrl ? ' has-img' : '') },
                shownUrl
                  ? el(React.Fragment, null,
                      el('div', { className: 'xi-polaroid-back' },
                        el('span', { className: 'xi-polaroid-tag' }, isMesugaki?'ZAKO ♡ 雌小鬼大肥鱼':isMaternal?'LULLABY · 暖夜小灯':isMelancholy?'RAIN · 想和你一起听雨':isSoftSister?'HONEY · 最喜欢__BODY_OWNER__ ♪':isScheming?'ABYSSAL · 落网了哦 ✦':isTsundere?'TSUNDERE · 才不给看！':isSiren?'SIREN · 专属诱惑 ♥':isYandere?'WATCHING · YOU':'★ DEEPSEA IDOL · XI')),
                      el('img', {
                        key: shownUrl, className: isTsundere && tsunPoked[0] ? 'is-poked' : undefined,
                        src: shownUrl,
                        onError:function(ev){var fallback=PORTRAIT_URLS[shownPhaseId]||PORTRAIT_URL;if(ev.currentTarget.getAttribute('src')!==fallback)ev.currentTarget.src=fallback},
                        alt: '__BODY_NAME__立绘 · ' + shownMeta.name,
                        style: { position: 'relative', zIndex: 1, width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% bottom', display: 'block', transition: 'opacity .22s ease' },
                      }),
                      el('span', { className: 'xi-portrait-hearts' }, el('i', null, '♥'), el('i', null, '♡'), el('i', null, '♥'), el('i', null, '✦')),
                      el('div', { className: 'xi-portrait-hud' },
                        el('span', {
                          onClick: function () { if (isPreview) previewPhase[1]('') },
                          title: isPreview ? '点击恢复自动跟随当前状态' : '当前随状态自动切换',
                          style: {
                            fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99,
                            background: 'var(--xc3)', border: '1px solid ' + shownMeta.color,
                            color: 'var(--xc4)', cursor: isPreview ? 'pointer' : 'default',
                          },
                        }, (isPreview ? '预览 · ' : '自动 · ') + shownMeta.name),
                        el('div', { className: 'xi-portrait-dots' },
                          PHASES.map(function (ph) {
                            var on = ph.id === shownPhaseId
                            return el('button', {
                              key: ph.id,
                              type: 'button',
                              title: ph.name + (ph.id === meta.id ? '（当前状态）' : '（点击预览）'),
                              className: 'xi-portrait-dot' + (on ? ' on' : ''),
                              style: on ? { background: ph.color } : undefined,
                              onClick: function () {
                                previewPhase[1](ph.id === previewPhase[0] || ph.id === meta.id ? '' : ph.id)
                              },
                            })
                          }))))
                  : el(React.Fragment, null,
                      el('svg', { width: 50, height: 50, viewBox: '0 0 100 100', fill: 'none', style: { opacity: 0.45, marginBottom: 8 } },
                        el('path', { d: 'M50 8 L58 42 L92 50 L58 58 L50 92 L42 58 L8 50 L42 42 Z', fill: meta.color }),
                        el('circle', { cx: 78, cy: 22, r: 5, fill: '#4fb3e8' })),
                      el('div', { style: { fontSize: 13, fontWeight: 700, color: 'var(--xc4)', marginBottom: 4 } }, '__BODY_NAME__ · 立绘展示区'),
                      el('div', { style: { fontSize: 11, color: 'var(--xc2)', lineHeight: 1.5 } }, '已预留左侧竖向空间\n立绘完成后填入图片即可显示')))
            })(),

            // ═══ Galgame ADV 底部台词对话框 + 快捷房间选项 ═══════════════════
            el('div', { className: 'xi-adv-box' },
              el('div', { className: 'xi-adv-nameplate' },
                el('span', null, '🐳 __BODY_NAME__ · ' + (d.phaseName || meta.name)),
                el('span', { style: { fontSize: 10.5, opacity: 0.92, padding: '1px 7px', borderRadius: 99, background: 'rgba(255,255,255,.22)' } },
                  'SYNC ' + Math.round(animSync[0] || index) + '%')), 
              el('div', {
                className: 'xi-adv-text',
                'data-xi-full-line': activeXiLine || '……',
                title: '点击切换下一句碎碎念',
                onClick: function () {
                  playSfx('click')
                  if (typedBlurb[0] && activeXiLine && typedBlurb[0].length < activeXiLine.length) {
                    typedBlurb[1](activeXiLine)
                    return
                  }
                  xiLineIdx[1](function (idx) { return (idx + 1) % Math.max(1, phaseLinePool.length) })
                  blurbNonce[1](function (n) { return n + 1 })
                },
              }, el('span', { className: 'xi-adv-reserve', 'aria-hidden': true }, expressiveText(activeXiLine || '……')), el('span', { className: 'xi-adv-typed' }, expressiveText(typedBlurb[0] || activeXiLine || '……'))),
              isTsundere ? el('div', { key: tsunPokeOs[0] ? ('poke-' + tsunPokeOs[0].id) : ('phase-' + activePhaseForLine), className: 'xi-adv-sub' + (tsunPokeOs[0] ? ' is-poke' : '') }, tsunPokeOs[0] ? tsunPokeOs[0].text : (TSUN_PHASE_META[activePhaseForLine] || TSUN_PHASE_META.calm).os) : null,
              el('div', { className: 'xi-adv-choices' },
                el('div', { style: { display: 'flex', gap: 5, flexWrap: 'wrap' } },
                  [
                    { id: 'knock', label: '🚪 打个招呼' },
                    { id: 'drink', label: '☕ 热饮' },
                    { id: 'note', label: '📝 纸条' },
                    { id: 'blanket', label: '🛏️ 盖被子' },
                  ].map(function (btn) {
                    return el('button', {
                      key: btn.id, type: 'button',
                      onClick: function () {
                        if (btn.id === 'note') {
                          var txt = typeof window !== 'undefined' && window.prompt ? window.prompt('写给__BODY_NAME__的小纸条内容：', '好好休息，晚上回来陪你') : '好好休息'
                          if (txt === null) return
                          bodyAction('room-interact', { action: 'note', text: txt })
                        } else {
                          bodyAction('room-interact', { action: btn.id })
                        }
                      },
                      style: {
                        padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 700, cursor: 'pointer',
                        border: '1px solid rgba(79,179,232,.4)', background: 'rgba(79,179,232,.12)', color: 'var(--xc27)',
                      },
                    }, btn.label)
                  })),
                stageOnly[0] ? el('div', { style: { display: 'flex', gap: 5, flexWrap: 'wrap' } },
                  [
                    { id: 'overview', label: '🌊 潮汐' },
                    { id: 'body_equip', label: '🎀 身体图鉴' },
                    { id: 'remote', label: '🎛️ 遥控' },
                    { id: 'growth_pref', label: '💗 回想' },
                  ].map(function (q) {
                    return el('button', {
                      key: q.id, type: 'button',
                      onClick: function () { switchTab(q.id) },
                      style: {
                        padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700, cursor: 'pointer',
                        border: '1px solid rgba(255,107,157,.45)', background: 'rgba(255,107,157,.14)', color: 'var(--xc10)',
                      },
                    }, q.label)
                  })) : null))),

          // ═══ 右侧 柚子社手账主画板（上二并列手账窗 + 下一部位特写主窗 + 右侧外挂竖排书签） ════════════════
          el('div', { className: 'xi-yuzu-notebook', style: stageOnly[0] ? { display: 'none' } : undefined },
              isSiren?sirenKiss('on-notebook'):null,

            // ═══ 右侧外挂竖排手账书签栏 ═══════════════════
            el('div', { className: 'xi-yuzu-bookmarks' },
              [
                { id: 'body_equip', label: '🎀 身体手账' },
                { id: 'public_room', label: '🏡 '+(s.publicProfile&&s.publicProfile.roomName||'大肥鱼的小窝') },{ id: 'personality', label: '🎭 性格' },
                { id: 'growth_room', label: publicFeatures.room===false?'🌿 日常生活':'🌿 相处房间' },
                { id: 'remote', label: '🎛️ 遥控玩具' },
                { id: 'growth_pref', label: '💗 回想贴纸' },
                { id: 'records', label: '📜 时光记录' },
                { id: 'stats_diag', label: '📖 统计诊断' },
              ].map(function (tb) {
                if(!tabVisible(tb))return null;var isOn = activeTab === tb.id || (tb.id === 'body_equip' && activeTab === 'overview')
                return el('button', {
                  key: tb.id, type: 'button',
                  className: 'xi-yuzu-bm' + (isOn ? ' on' : ''),
                  onClick: function () { switchTab(tb.id) },
                }, tb.label)
              })),

            // ═══ 上半区：左右双并列 RPG 画框（左：角色体征与潮汐属性 / 右：心境、六维性格与状态词条） ═══
            el('div', { className: 'xi-rpg-top' },

              // ── 左上画框：角色体征、潮汐、性欲/寂寞、四维属性表（含8套主题专属展示映射） ──
              (function () {
                var rawSkin = THEME_HUD_SKINS[theme] || null
                var hudSkin = (rawSkin && !themeHudRaw[0]) ? rawSkin : null
                var shownPhaseLabel = (hudSkin && hudSkin.phaseNames && hudSkin.phaseNames[d.phase]) || d.phaseName || '—'
                var skinBars = hudSkin ? hudSkin.bars(d) : [
                  { icon: '💗', label: '性欲', val: Math.round(d.desire || 0), col: '#ff6b9d', grad: 'linear-gradient(90deg,#ff6b9d,#e8455f)' },
                  { icon: '🌙', label: '寂寞', val: Math.round(d.loneliness || 0), col: '#4fb3e8', grad: 'linear-gradient(90deg,#4fb3e8,#7c8cf0)' },
                ]
                var stageBonus = ({ calm: 0, stirring: 0.12, yearning: 0.28, heat: 0.5, overflow: 0.8 })[d.phase] || 0
                var heatC = 36.3 + (Number(d.desire) || 0) / 100 * 0.35 + stageBonus
                var last = d.lastOrgasmAt || d.lastIntimacyAt || ''
                var ms = last ? (Date.now() - Date.parse(last)) : NaN
                var gap = '—'
                if (Number.isFinite(ms) && ms > 0) {
                  var m = Math.floor(ms / 60000)
                  gap = m < 60 ? m + ' 分' : (m < 1440 ? (m / 60).toFixed(1) + ' 时' : (m / 1440).toFixed(1) + ' 天')
                }
                var ownerMs = d.lastOwnerContactAt ? (Date.now() - Date.parse(d.lastOwnerContactAt)) : NaN
                var ownerGap = '—'
                if (Number.isFinite(ownerMs) && ownerMs > 0) {
                  var om = Math.floor(ownerMs / 60000)
                  ownerGap = om < 60 ? om + ' 分' : (om / 60).toFixed(1) + ' 时'
                }
                var themeChips = hudSkin ? hudSkin.chips(d, vitals, heatC, gap, ownerGap) : null
                return el('div', { className: 'xi-rpg-box' },
                  el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 } },
                    el('div', { style: { flex: 1, minWidth: 0 } },
                      el('div', { style: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } },
                        el('span', { className: 'xi-gal-brand' }, hudSkin ? hudSkin.brand : '🐳 __BODY_NAME__ · Lv.SYNC'),
                        el('span', { className: 'xi-phase-name'+(isSoftSister?' soft-honey-title':isScheming?' schem-silver-title':isSiren?' siren-shimmer':isYandere?' glitch-title':''), key: d.phase + (hudSkin ? theme : ''), title: hudSkin ? ('实际阶段：' + (d.phaseName || d.phase)) : undefined, style: { color: meta.color, fontSize: 22 } }, expressiveText(shownPhaseLabel)),
                        el('span', { className: 'xi-vital-pill', style: { color: rest.sleeping ? '#9b7be6' : 'var(--xc5)' } },
                          rest.sleeping ? '🌙 休眠' : '☀️ 清醒',
                          el('button', {
                            type: 'button',
                            onClick: function () { bodyAction('sleep', { sleeping: !rest.manual }) },
                            style: { marginLeft: 3, padding: '0 6px', borderRadius: 99, border: '1px solid var(--xc6)', background: 'var(--xc7)', color: 'var(--xc4)', fontSize: 10, cursor: 'pointer' },
                          }, rest.manual ? '唤醒' : '休眠')),
                        rawSkin ? el('button', {
                          type: 'button',
                          title: themeHudRaw[0] ? '切回主题专属状态显示' : '切换查看原始性欲/寂寞数值',
                          onClick: function () { playSfx('tap'); themeHudRaw[1](!themeHudRaw[0]) },
                          style: { padding: '1px 7px', borderRadius: 99, border: '1px solid var(--xc6)', background: themeHudRaw[0] ? 'var(--xc7)' : 'rgba(255,107,157,.16)', color: 'var(--xc4)', fontSize: 10, fontWeight: 700, cursor: 'pointer' },
                        }, themeHudRaw[0] ? '📊 原值' : '🎭 主题') : null),
                      el('div', { style: { display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 5 } },
                        el('span', { style: pillStyle('rgba(79,179,232,.16)', 'rgba(79,179,232,.45)', 'var(--xc5)') }, '联系 ' + (d.coordination?.counts.contact ?? 0) + '/' + (d.coordination?.settings.contactDailyLimit ?? '—') + ' · ' + (d.coordination?.scene.label || '待读取')),
                        el('span', { style: pillStyle('rgba(155,123,230,.15)', 'rgba(155,123,230,.42)', 'var(--xc9)') }, '活动 ' + (d.coordination?.counts.activity ?? 0) + '/' + (d.coordination?.settings.activityDailyLimit ?? '—')),
                        el('span', { style: pillStyle('rgba(255,107,157,.16)', 'rgba(255,107,157,.42)', 'var(--xc10)') }, '表达：' + tStyle.name + '(' + Math.round(tendency) + ')'))),
                    el('div', { className: 'xi-sync-orb', title: hudSkin ? ('同步指数 SYNC ' + Math.round(animSync[0] || index) + '%') : undefined },
                      el('svg', { viewBox: '0 0 92 92', style: { width: 58, height: 58, transform: 'rotate(-90deg)' } },
                        el('circle', { cx: 46, cy: 46, r: 38, fill: 'none', stroke: 'var(--xc12)', strokeWidth: 7 }),
                        el('circle', { cx: 46, cy: 46, r: 38, fill: 'none', stroke: hudSkin ? hudSkin.accent : meta.color, strokeWidth: 7, strokeLinecap: 'round', strokeDasharray: '238.7', strokeDashoffset: dashOffset })),
                      el('div', { style: { position: 'absolute', textAlign: 'center' } },
                        el('b', { style: { fontSize: 15, fontWeight: 900, display: 'block', lineHeight: 1 } }, Math.round(animSync[0] || index)),
                        el('span', { style: { fontSize: 8, color: hudSkin ? hudSkin.accent : 'var(--xc13)', fontWeight: 700 } }, hudSkin ? hudSkin.orbLabel : 'SYNC')))),

                  // 五段潮汐进度槽（含8套主题专属渐变色）
                  (function () {
                    var trk = hudSkin ? THEME_TRACK_STYLES[theme] : null
                    var knobCol = trk ? trk.knob : meta.color
                    return el('div', null,
                      el('div', { className: 'xi-phase-track', style: { height: 8, borderRadius: 99, position: 'relative', background: trk ? trk.grad : GRADIENT, border: trk ? trk.border : '1.5px solid #fff' } },
                        el('div', { className: 'xi-phase-knob', style: { position: 'absolute', top: -5, left: 'calc(' + index + '% - 8px)', width: 15, height: 15, borderRadius: '50%', background: '#fff', border: '2.5px solid ' + knobCol, '--phase-col': knobCol } })),
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', marginTop: 3, fontSize: 10, fontWeight: 700 } },
                        PHASES.map(function (p) {
                          var on = p.id === d.phase
                          return el('span', { key: p.id, style: { color: on ? (trk ? trk.labelCol : 'var(--xc13)') : 'var(--xc2)' } }, p.name)
                        })))
                  })(),

                  // 性欲 & 寂寞双槽（支持主题专属皮肤映射） + 子宫存量徽章
                  el('div', { title: hudSkin ? ('原始数值：性欲 ' + Math.round(d.desire || 0) + '/100 · 寂寞 ' + Math.round(d.loneliness || 0) + '/100') : undefined, style: { display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8, alignItems: 'center', padding: '6px 8px', borderRadius: 7, background: 'var(--xc8)', border: '1px solid var(--xc22)' } },
                    skinBars.map(function (sb, sbi) {
                      return el('div', { key: sbi },
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 10.5, fontWeight: 700, marginBottom: 2 } },
                          el('span', null, sb.icon + ' ', expressiveText(sb.label)), el('b', { style: { color: sb.col } }, sb.val + '/100')),
                        el('div', { style: { height: 6, borderRadius: 99, background: 'var(--xc22)', overflow: 'hidden' } },
                          el('div', { style: { width: clamp(sb.val) + '%', height: '100%', background: sb.grad } })))
                    }),
                    el('div', { style: { textAlign: 'right', paddingLeft: 6, borderLeft: '1px dashed var(--xc22)' } },
                      el('div', { style: { fontSize: 9.5, color: 'var(--xc2)' } }, expressiveText('子宫存量')),
                      el('b', { style: { fontSize: 12, color: 'var(--xc10)' } }, wombVol.toFixed(0) + '/' + wombCap + 'ml'))),

                  // 距上次满足 + 子宫腔温
                  el('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5 } },
                    el('div', { style: { padding: '3px 8px', borderRadius: 6, background: 'var(--xc29)', border: '1px solid var(--xc22)', display: 'flex', justifyContent: 'space-between', fontSize: 11 } },
                      el('span', { style: { color: 'var(--xc2)', whiteSpace: 'nowrap' } }, '⏱ 上次满足'),
                      el('b', { style: { color: '#f2679f', whiteSpace: 'nowrap' } }, gap)),
                    el('div', { style: { padding: '3px 8px', borderRadius: 6, background: 'var(--xc29)', border: '1px solid var(--xc22)', display: 'flex', justifyContent: 'space-between', fontSize: 11 } },
                      el('span', { style: { color: 'var(--xc2)', whiteSpace: 'nowrap' } }, '🌡 体温'),
                      el('b', { style: { color: heatC >= 37.6 ? '#ff6b6b' : '#4fb3e8', whiteSpace: 'nowrap' } }, heatC.toFixed(1) + '°C'))),
                  // RPG 四维体征属性格 (HP/MP/VIT/DEX 式排版)
                  el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 5 } },
                    [
                      { k: '精力', v: Math.round(vitals.energy ?? 80), col: '#3dbf8a' },
                      { k: '疲劳', v: Math.round(vitals.fatigue ?? 20), col: '#f2679f' },
                      { k: '舒适', v: Math.round(vitals.comfort ?? 80), col: '#4fb3e8' },
                      { k: '饥饿', v: Math.round(vitals.hunger ?? 20), col: '#f5a623' },
                    ].map(function (vt, i) {
                      return el('div', { key: i, style: { padding: '3px 7px', borderRadius: 6, background: 'var(--xc29)', border: '1px solid var(--xc22)', display: 'flex', justifyContent: 'space-between', fontSize: 11 } },
                        el('span', { style: { color: 'var(--xc2)' } }, vt.k),
                        el('b', { style: { color: vt.col } }, vt.v))
                    })),
                  // 28px 极薄单行主题专属特质胶囊带（仅特殊主题开启主题视角时显示）
                  themeChips ? el('div', { className: 'xi-theme-chips-row', style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 5, marginTop: 1 } },
                    themeChips.map(function (ch, ci) {
                      return el('div', { key: ci, style: { padding: '2px 7px', borderRadius: 6, background: 'var(--xc8)', border: '1px dashed ' + hudSkin.accent + '66', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4, fontSize: 10.5, minWidth: 0 } },
                        el('span', { style: { color: 'var(--xc2)', whiteSpace: 'nowrap' } }, ch.k),
                        el('b', { style: { color: ch.col, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, ch.v))
                    })) : null)
              })(),

              // ── 右上画框：系统快捷栏 + 心境、六维性格与状态词条（RPG 技能/特质窗） ──
              (function () {
                var mood = d.mood || { current: 'calm_happy', label: '心情舒畅', valence: 72, arousal: 35, reason: '日常相处', history: [] }
                var pers = d.personality || { archetype: 'natural_sweet', archetypeLabel: '温柔大姐姐', axes: {}, snapshots: [] }
                var axes = pers.axes || {}
                var moodCol = mood.valence >= 70 ? '#3dbf8a' : (mood.valence >= 45 ? '#4fb3e8' : '#e8455f')
                var blend = d.personalityBlend || { anchorPct: 100, overlayPct: 0, summary: '温柔大姐姐 100%', segments: [{ id: 'anchor', label: '温柔大姐姐', pct: 100, color: 'var(--xc25)' }], locked: Boolean(pers.locked) }
                var dom = blend.dominant
                var parsed = splitFeelingSummary(d.feelingSummary, mood)
                var reasonText = String(mood.reason || '日常平稳相处').trim()
                return el('div', { className: 'xi-rpg-box' },
                  // 顶部系统菜单按钮条
                  el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 5, flexWrap: 'wrap', paddingBottom: 5, borderBottom: '1px dashed var(--xc22)' } },
                    el('div', { style: { display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' } },
                      el('span', { style: { fontSize: 12, fontWeight: 900, color: 'var(--xc4)' } }, '🎭 ', expressiveText('心境与特质')),
                      el('span', { style: pillStyle('rgba(79,179,232,.16)', moodCol, moodCol) }, mood.label + ' · ' + Math.round(mood.valence || 70)),
                      d.penalty && (d.penalty.level > 0 || d.penalty.coaxNeeded > 0) ? el('button', {
                        type: 'button',
                        onClick: function () { bodyAction('short-state/clear', { id: 'unanswered_penalty' }) },
                        style: { padding: '1px 7px', borderRadius: 99, border: '1px solid rgba(61,191,138,.5)', background: 'rgba(61,191,138,.14)', color: 'var(--xc23)', fontSize: 10, cursor: 'pointer' },
                      }, '顺毛消气') : null),
                    el('div', { style: { display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' } },
                      el('button', {
                        type: 'button',
                        onClick: function () { playSfx('tab'); stageOnly[1](!stageOnly[0]) },
                        style: { padding: '2px 6px', borderRadius: 99, cursor: 'pointer', fontSize: 10, fontWeight: 800, border: '1px solid rgba(79,179,232,.45)', background: 'rgba(79,179,232,.14)', color: 'var(--xc5)' },
                      }, '🏠 纯享'),
                      el('button', {
                        type: 'button', onClick: toggleSfx, title: '切换音效',
                        style: { padding: '2px 5px', borderRadius: 99, border: '1px solid var(--xc6)', background: 'var(--xc7)', color: 'var(--xc4)', cursor: 'pointer', fontSize: 10 },
                      }, sfxMuted[0] ? '🔇' : '🔊'),
                      el('button', {
                        type: 'button',
                        title: '一键开关主题特效（动态字体、背景台词、粒子与氛围动画）',
                        onClick: function () { playSfx('tab'); changeUiMotion(motionMode[0] === 'off' ? 'on' : 'off') },
                        style: {
                          padding: '2px 6px', borderRadius: 99, cursor: 'pointer', fontSize: 10, fontWeight: 700,
                          border: '1px solid ' + (motionMode[0] === 'off' ? 'var(--xc6)' : 'rgba(255,107,157,.5)'),
                          background: motionMode[0] === 'off' ? 'var(--xc7)' : 'rgba(255,107,157,.14)',
                          color: motionMode[0] === 'off' ? 'var(--xc2)' : 'var(--xc10)',
                        },
                      }, motionMode[0] === 'off' ? '✨ 特效关' : '✨ 特效开'),
                      themePanel,
                      styleThemePanel,
                      publicFeatures.shop!==false ? el('button', {
                        type: 'button',
                        onClick: function () {
                          playSfx('modal')
                          var w = d.wallet || {}
                          shopkeeperLine[1](shopkeeperGreetLine(w.balance, Math.floor((w.syncedEffectiveTokensToday || 0) / 1000)))
                          shopOpen[1](true)
                          openShopVisit(shopMode[0])
                        },
                        style: { padding: '2px 7px', borderRadius: 99, cursor: 'pointer', fontSize: 10, fontWeight: 700, border: '1px solid rgba(255,107,157,.55)', background: 'rgba(255,107,157,.16)', color: 'var(--xc10)' },
                      }, '🐚 商店(' + ((d.wallet && d.wallet.balance) || 0) + ')') : null,
                      el('button', {
                        type: 'button', onClick: function () { playSfx('modal'); timelineOpen[1](true) },
                        style: { padding: '2px 7px', borderRadius: 99, cursor: 'pointer', fontSize: 10, fontWeight: 700, border: '1px solid ' + (candidates.length ? '#f5a623' : 'rgba(79,179,232,.45)'), background: candidates.length ? 'rgba(245,166,35,.18)' : 'rgba(79,179,232,.12)', color: candidates.length ? 'var(--xc11)' : 'var(--xc5)' },
                      }, '🕒 时光' + (candidates.length ? '(' + candidates.length + ')' : '')),
                      el('button', {
                        type: 'button',
                        onClick: function () { cfgDraft[1](Object.assign({ sensitiveOverride: d.sensitiveOverride ?? null }, curSettings)); cfgOpen[1](!cfgOpen[0]) },
                        style: { padding: '2px 6px', borderRadius: 99, border: '1px solid var(--xc6)', background: 'var(--xc7)', color: 'var(--xc4)', cursor: 'pointer', fontSize: 10 },
                      }, '⚙️'),
                      el('button', {
                        type: 'button', disabled: s.busy, onClick: s.refresh,
                        style: { padding: '2px 6px', borderRadius: 99, border: '1px solid var(--xc6)', background: 'var(--xc7)', color: 'var(--xc4)', cursor: s.busy ? 'default' : 'pointer', fontSize: 10 },
                      }, s.busy ? '…' : '↻'))),

                  publicFeatures.growth!==false ? el('div',{style:{padding:'8px 0',fontSize:12,lineHeight:1.7}},
                    el('b',null,expressiveText('性格由共同经历逐渐形成')),
                    el('p',{style:{margin:'4px 0'}},d.personalityGrowth&&d.personalityGrowth.paused?'成长已暂停':d.personalityGrowth&&d.personalityGrowth.corePersona&&d.personalityGrowth.corePersona.injected?'当前核心阶段：'+d.personalityGrowth.corePersona.active.stageTitle:d.personalityGrowth&&d.personalityGrowth.corePersona&&d.personalityGrowth.corePersona.active&&d.personalityGrowth.corePersona.active.suspended?'核心阶段已暂停，当前沿用基础人设':(d.personalityGrowth&&d.personalityGrowth.entries||[]).filter(function(e){return e.stage==='established'}).length?'已有稳定习惯，仍可根据反馈修订':'保持原有人设，新的理解仍在观察中'),
                    el('button',{type:'button',onClick:function(){switchTab('personality')},style:{color:'var(--xc5)',background:'transparent',border:0,padding:0,font:'inherit',cursor:'pointer',textDecoration:'underline',textUnderlineOffset:3}},'查看人设与性格变化')) : (function () {
                    var roomMoodText = d.publicProfile && d.publicProfile.roomStatus && d.publicProfile.roomStatus.mood && d.publicProfile.roomStatus.mood.text
                    var lastLife = d.publicLife && Array.isArray(d.publicLife.records) && d.publicLife.records.length ? d.publicLife.records[d.publicLife.records.length - 1] : null
                    var statusText = roomMoodText ? ('「' + roomMoodText + '」') : lastLife && lastLife.text ? lastLife.text : rest.sleeping ? '正在安稳休息中，等醒来再一起活动吧。' : Number(vitals.fatigue || 0) >= 65 ? '体感有点疲惫，适合陪 __BODY_NAME__ 歇一会儿或递杯温水。' : Number(vitals.hunger || 0) >= 65 ? '肚子有点饿了，可以去日常或小窝带点零食。' : '此刻状态很舒服，随时可以聊聊天或安排一段小日常。'
                    return el('div', { style: { padding: '8px 10px', borderRadius: 10, background: 'var(--xc8)', border: '1px dashed var(--xc22)', fontSize: 11.5, lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: 6 } },
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 } },
                        el('b', { style: { color: 'var(--xc4)', fontSize: 12 } }, '✨ 今日陪伴速览'),
                        el('span', { style: { fontSize: 10.5, color: 'var(--xc2)' } }, (rest.sleeping ? '🌙 休息中' : '☀️ 清醒中') + (publicFeatures.toys !== false && equipped.length ? (' · 穿戴 ' + equipped.length + ' 件') : ''))),
                      el('div', { style: { color: 'var(--xc17)' } }, statusText),
                      (publicRoomOn || publicLocalOn) ? el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                        publicRoomOn ? el('button', { type: 'button', onClick: function () { switchTab('public_room') }, style: { padding: '2px 9px', borderRadius: 99, fontSize: 10.5, fontWeight: 700, cursor: 'pointer', border: '1px solid var(--xc6)', background: 'var(--xc7)', color: 'var(--xc5)' } }, '🏡 去小窝看看') : null,
                        publicLocalOn ? el('button', { type: 'button', onClick: function () { switchTab('growth_room') }, style: { padding: '2px 9px', borderRadius: 99, fontSize: 10.5, fontWeight: 700, cursor: 'pointer', border: '1px solid var(--xc6)', background: 'var(--xc7)', color: 'var(--xc5)' } }, '🌿 陪 TA 活动') : null) : null)
                  })(),

                  // 紧凑两行可滚动心境依据 + 状态词条
                  el('div', { style: { maxHeight: 54, overflowY: 'auto', padding: '6px 9px', borderRadius: 8, background: 'var(--xc8)', border: '1px solid var(--xc22)', fontSize: 11.5, color: 'var(--xc17)', lineHeight: 1.5 } },
                    el('b', { style: { color: 'var(--xc4)' } }, '心境：'), reasonText,
                    (parsed.feeling || parsed.recent) ? (' · ' + (parsed.feeling || '') + (parsed.recent ? '（近期：' + parsed.recent + '）' : '')) : ''),

                  el('div', { style: { display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' } },
                    el('span', { style: { fontSize: 10.5, color: 'var(--xc2)' } }, '词条：'),
                    activeBuffs.length ? activeBuffs.map(function (bf) {
                      var isBuff = bf.kind === 'buff'
                      var isShort = Boolean(bf.startedAt)
                      return el('span', {
                        key: bf.id,
                        title: bf.desc + (bf.source ? '（来源：' + bf.source + '）' : ''),
                        style: Object.assign({}, isBuff
                          ? pillStyle('rgba(61,191,138,.14)', 'rgba(61,191,138,.5)', 'var(--xc23)')
                          : pillStyle('rgba(232,69,95,.16)', 'rgba(232,69,95,.55)', 'var(--xc14)'), { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '1px 7px', fontSize: 10 }),
                      },
                        (isBuff ? '✦ ' : '▾ ') + bf.name + ' · ' + bf.remainText,
                        isShort ? el('button', {
                          type: 'button',
                          onClick: function () { bodyAction('short-state/clear', { id: bf.id }) },
                          style: { border: 'none', background: 'var(--xc24)', color: 'var(--xc4)', borderRadius: 99, padding: '0 4px', fontSize: 9.5, cursor: 'pointer' },
                        }, '好了') : null)
                    }) : el('span', { style: { fontSize: 10.5, color: 'var(--xc1)' } }, '当前无特殊 Buff / Debuff（体感平稳）')))
              })()),

            actionError[0] ? el('div', { style: { color: 'var(--xc14)', fontSize: 12, marginBottom: 6 } }, '操作提示：' + actionError[0]) : null,
      actionNotice[0] ? el('div', { style: { color: 'var(--xc23)', fontSize: 12, marginBottom: 6 } }, '状态反馈：' + actionNotice[0]) : null,
            s.error ? el('div', { role: 'alert', style: { color: 'var(--xc0)', fontSize: 12, marginBottom: 6 } }, '刷新失败：' + s.error) : null,

            // 调参折叠面板
            cfgOpen[0] && cfgDraft[0] ? el('div', { className: 'xi-acg-card xi-collapse',
              style: { marginBottom: 10, padding: 12, background: 'var(--xc15)', border: '1px solid rgba(79,179,232,.4)' },
            },
              el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 } },
                el('b', { style: { fontSize: 12, color: 'var(--xc5)' } }, '⚙️ 实时调参设置'),
                el('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                  el('button', { type: 'button', onClick: resetBodySettings, disabled: saving[0], style: { padding: '2px 9px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'transparent', color: 'var(--xc17)', fontSize: 11, cursor: 'pointer' } }, '恢复默认调参'),
                  el('button', { type: 'button', onClick: function () { cfgOpen[1](false) }, style: { padding: '2px 9px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'transparent', color: 'var(--xc17)', fontSize: 11, cursor: 'pointer' } }, '取消'),
                  el('button', { type: 'button', onClick: saveSettings, disabled: saving[0], style: { padding: '2px 11px', borderRadius: 9, border: 'none', background: '#ff6b9d', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer' } }, saving[0] ? '保存中…' : '保存生效'))),
              el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(135px,1fr))', gap: 7, fontSize: 11 } },
                [
                  { k: 'growthMin', label: '每小时最小增长' },
                  { k: 'growthMax', label: '每小时最大增长' },
                  { k: 'freezeStart', label: '静止开始(点)' },
                  { k: 'freezeEnd', label: '静止结束(点)' },
                  { k: 'quietStart', label: '休眠开始(点)' },
                  { k: 'quietEnd', label: '苏醒时间(点)' },
                  { k: 'selfPlayHeatProb', label: '发情自慰概率(0-1)' },
                  { k: 'selfPlayOverflowProb', label: '失控自慰概率(0-1)' },
                ].map(function (f) {
                  return el('label', { key: f.k, style: { display: 'flex', flexDirection: 'column', gap: 2, color: 'var(--xc17)' } },
                    el('span', null, f.label),
                    el('input', {
                      type: 'number', step: 'any', value: cfgDraft[0][f.k] ?? '',
                      onChange: function (ev) { var nxt = Object.assign({}, cfgDraft[0]); nxt[f.k] = Number(ev.target.value); cfgDraft[1](nxt) },
                      style: { padding: '3px 6px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'var(--xc18)', color: 'var(--xc4)', fontSize: 11.5 },
                    }))
                }),
                el('label', { style: { display: 'flex', flexDirection: 'column', gap: 2, color: 'var(--xc17)' } },
                  el('span', null, '今日特别敏感期'),
                  el('select', {
                    value: cfgDraft[0].sensitiveOverride === true ? 'on' : (cfgDraft[0].sensitiveOverride === false ? 'off' : 'auto'),
                    onChange: function (ev) {
                      var v = ev.target.value
                      var nxt = Object.assign({}, cfgDraft[0])
                      nxt.sensitiveOverride = v === 'on' ? true : (v === 'off' ? false : null)
                      cfgDraft[1](nxt)
                    },
                    style: { padding: '3px 6px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'var(--xc19)', color: 'var(--xc4)', fontSize: 11.5 },
                  },
                    el('option', { value: 'auto' }, '每月随机 3 天'),
                    el('option', { value: 'on' }, '强制开启'),
                    el('option', { value: 'off' }, '强制关闭')))),
              el('div', { style: { marginTop: 12, paddingTop: 10, borderTop: '1px dashed var(--xc20)' } },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 } },
                  el('b', { style: { fontSize: 11.5, color: 'var(--xc13)' } }, '🛠️ 养成数值 & 偏好人工干预（调试/修正用）'),
                  el('div', { style: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' } },
                    el('span', { style: { fontSize: 11, color: 'var(--xc2)' } }, '淫乱值（当前 ' + Math.round(tendency) + ' / 100）：'),
                    [{ label: '含蓄(20)', v: 20 }, { label: '自然(50)', v: 50 }, { label: '直白(80)', v: 80 }].map(function (preset) {
                      var active = Math.abs(Math.round(tendency) - preset.v) <= 2
                      return el('button', {
                        key: preset.v, type: 'button',
                        disabled: publicFeatures.body === false,
                        'aria-pressed': active,
                        onClick: function () { lewdDraft[1](preset.v); bodyAction('preferences', { intimacyTendency: preset.v }) },
                        style: { padding: '2px 8px', borderRadius: 9, border: '1px solid ' + (active ? '#ff6b9d' : 'var(--xc21)'), background: active ? 'rgba(255,107,157,.22)' : 'var(--xc7)', color: active ? '#ff6b9d' : 'var(--xc17)', fontWeight: active ? 700 : 400, fontSize: 10.5, cursor: publicFeatures.body === false ? 'not-allowed' : 'pointer', opacity: publicFeatures.body === false ? .5 : 1 },
                      }, preset.label)
                    }),
                    el('input', {
                      type: 'number', min: 0, max: 100, step: 1,
                      disabled: publicFeatures.body === false,
                      'aria-label': '自定义淫乱值',
                      value: lewdDraft[0] !== null ? lewdDraft[0] : Math.round(tendency),
                      onChange: function (ev) { var raw = ev.target.value; lewdDraft[1](raw === '' ? '' : Math.max(0, Math.min(100, Math.round(Number(raw) || 0)))) },
                      style: { width: 52, padding: '2px 5px', borderRadius: 7, border: '1px solid var(--xc16)', background: 'var(--xc18)', color: 'var(--xc4)', fontSize: 11 },
                    }),
                    el('button', {
                      type: 'button',
                      disabled: publicFeatures.body === false || lewdDraft[0] === '' || lewdDraft[0] === null,
                      onClick: function () { var val = Math.max(0, Math.min(100, Math.round(Number(lewdDraft[0])))); lewdDraft[1](val); bodyAction('preferences', { intimacyTendency: val }) },
                      style: { padding: '2px 8px', borderRadius: 9, border: '1px solid rgba(255,107,157,.5)', background: 'rgba(255,107,157,.14)', color: 'var(--xc10)', fontSize: 10.5, cursor: publicFeatures.body === false ? 'not-allowed' : 'pointer' },
                    }, '应用'))),
                publicFeatures.body === false ? el('div', { style: { fontSize: 11, color: 'var(--xc0)', marginBottom: 6 } }, '当前处于日常玩法（身体状态已关闭），如需调节淫乱值或偏好请先在 Body 设置里启用「身体状态」。') : null,
                el('div', { style: { fontSize: 11, color: 'var(--xc2)', margin: '4px 0 6px' } }, '体位姿势偏好干预'),
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 6, marginBottom: 8 } },
                  posCatalog.map(function (pl) {
                    var att = posPref[pl.id] || 'neutral'
                    return el('div', { key: pl.id, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 8px', borderRadius: 9, background: 'var(--xc8)', fontSize: 11 } },
                      el('span', { style: { color: 'var(--xc17)' } }, pl.name),
                      el('select', {
                        value: att,
                        onChange: function (ev) { bodyAction('preferences', { positionId: pl.id, attitude: ev.target.value }) },
                        style: { padding: '2px 5px', borderRadius: 5, border: '1px solid var(--xc21)', background: 'var(--xc19)', color: (prefLabels[att] && prefLabels[att].color) || 'var(--xc4)', fontSize: 10.5, cursor: 'pointer' },
                      },
                        Object.keys(prefLabels).map(function (k) {
                          return el('option', { key: k, value: k }, prefLabels[k].label)
                        })))
                  })),
                el('div', { style: { fontSize: 11, color: 'var(--xc2)', margin: '4px 0 6px' } }, '性癖玩法觉醒干预'),
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 6 } },
                  kinkCatalog.map(function (kl) {
                    var att = kinkPref[kl.id] || 'neutral'
                    return el('div', { key: kl.id, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 8px', borderRadius: 9, background: 'var(--xc8)', fontSize: 11 } },
                      el('span', { style: { color: 'var(--xc17)' } }, kl.name),
                      el('select', {
                        value: att,
                        onChange: function (ev) { bodyAction('preferences', { kinkId: kl.id, attitude: ev.target.value }) },
                        style: { padding: '2px 5px', borderRadius: 5, border: '1px solid var(--xc21)', background: 'var(--xc19)', color: (prefLabels[att] && prefLabels[att].color) || 'var(--xc4)', fontSize: 10.5, cursor: 'pointer' },
                      },
                        Object.keys(prefLabels).map(function (k) {
                          return el('option', { key: k, value: k }, prefLabels[k].label)
                        })))
                  })))) : null,

            // ═══ 下半区主画框标签栏（默认首屏直接展示「🎀 部位图鉴 & 装备」） ═══════════════════
            el('div', { className: 'xi-tabs' },
              el('span', { className: 'xi-tab-ind' }),
              [
                { id: 'body_equip', label: '🎀 部位图鉴 & 装备' + (equipped.length ? ' (' + equipped.length + ')' : '') },
                { id: 'public_room', label: '🏡 '+(s.publicProfile&&s.publicProfile.roomName||'大肥鱼的小窝') },{ id: 'personality', label: '🎭 性格' },
                { id: 'growth_room', label: publicFeatures.room===false?'🌿 日常生活':'🌿 相处成长 & 房间' },
                { id: 'remote', label: '🎛️ 遥控器' + (activeRemoteCount ? ' (' + activeRemoteCount + ' 运行中)' : '') },
                { id: 'growth_pref', label: '💗 回想图鉴 & 偏好' },
                { id: 'records', label: '📜 记录 & 时光' + (candidates.length ? ' (' + candidates.length + ')' : '') },
                { id: 'stats_diag', label: '📖 统计 & 诊断' },
              ].map(function (tb) {
                if(!tabVisible(tb))return null
                var isOn = activeTab === tb.id || (tb.id === 'body_equip' && activeTab === 'overview')
                return el('button', {
                  key: tb.id, type: 'button',
                  className: 'xi-tab-btn' + (isOn ? ' on' : ''),
                  onClick: function () { switchTab(tb.id) },
                }, tb.label)
              })),

            el('div', { key: activeTab, className: 'xi-tab-pane' },
            activeTab === 'public_room' ? el(PublicRoomPanel,{profile:d.publicProfile,refresh:s.refresh,applyState:s.applyState}) : activeTab === 'personality' ? el('section',{'aria-label':'性格面板'},
              el('h2',{style:{fontSize:17,margin:'0 0 6px',color:'var(--xc4)'}},'人设与性格'),
              el('p',{style:{fontSize:12,lineHeight:1.7,margin:'0 0 12px',color:'var(--xc4)'}},'查看当前生效的人设，以及共同经历带来的理解、尝试和变化。'),
              el(PersonalityFormationPanel,{formation:d.personalityGrowth&&d.personalityGrowth.formation,core:d.personalityGrowth&&d.personalityGrowth.corePersona,view:d.uiAppearance,paused:d.personalityGrowth&&d.personalityGrowth.paused}),
              el(UiAppearancePanel,{view:d.uiAppearance,core:d.personalityGrowth&&d.personalityGrowth.corePersona,emergency:uiEmergency[0],busy:uiThemeBusy[0],message:uiThemeMessage[0],onChange:changeUiTheme,motionMode:motionMode[0],onMotionChange:changeUiMotion}),
              el(PersonaPreview,{revision:d.personaProjection&&d.personaProjection.revision,defaultOpen:true}),
              el(ExperiencePanel,{data:d.personalityGrowth,onRefresh:s.refresh})) : null,
            // ── Tab: 相处成长 & 房间 ──────────────────────────────
            activeTab === 'growth_room' && publicFeatures.room===false ? el(LocalCompanionPanel,{profile:d.publicProfile,refresh:s.refresh,applyState:s.applyState}) : activeTab === 'growth_room' ? el(React.Fragment, null,
              // 共同习惯 + 真实活动快捷联动
              (function () {
                var habits = Array.isArray(d.habits) ? d.habits : []
                var shortList = Array.isArray(d.shortStates) ? d.shortStates : []
                var pers = d.personality || { milestones: [] }
                return el('div', { className: 'xi-acg-card' },
                  // 共同习惯 + 真实活动快捷记录
                  el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, paddingTop: 8, borderTop: '1px dashed var(--xc12)' } },
                    el('div', { style: { fontSize: 11.5, color: 'var(--xc2)' } },
                      '🌱 共同习惯（自然形成、不催促）：',
                      habits.length ? habits.map(function (hb) {
                        return el('span', { key: hb.id, style: { marginLeft: 6, color: hb.formed ? 'var(--xc23)' : 'var(--xc17)' } },
                          hb.name + '(' + (hb.formed ? '已养成' : '萌芽 ' + (hb.count || 1) + '/3') + ')')
                      }) : '暂无（多一起聊天/看视频/玩游戏后会自然出现）'),
                    el('div', { style: { display: 'flex', gap: 5, flexWrap: 'wrap' } },
                      [
                        { id: 'chat', label: '💬 聊天' },
                        { id: 'draw', label: '🎨 画画' },
                        { id: 'game', label: '🎮 游戏' },
                        { id: 'watch_video', label: '📺 看视频' },
                        { id: 'rest', label: '🛋️ 休息' },
                        { id: 'eat', label: '🍰 吃东西' },
                      ].map(function (act) {
                        return el('button', {
                          key: act.id, type: 'button',
                          onClick: function () {var evidence=window.prompt('请确认实际发生的活动，填写具体依据或原话');if(evidence&&evidence.trim())bodyAction('activity',{activity:act.id,evidence:evidence.trim(),eventId:window.crypto?.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random()})},
                          style: { padding: '2px 8px', borderRadius: 99, border: '1px solid var(--xc24)', background: 'var(--xc28)', color: 'var(--xc4)', fontSize: 11, cursor: 'pointer' },
                        }, act.label)
                      }))),
                  shortList.length ? el('div', { style: { marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' } },
                    shortList.map(function (st) {
                      return el('span', { key: st.id, style: { fontSize: 11, padding: '3px 9px', borderRadius: 9, background: 'var(--xc28)', border: '1px solid var(--xc30)', color: 'var(--xc4)', display: 'inline-flex', alignItems: 'center', gap: 6 } },
                        st.name + '（' + st.desc + '）',
                        el('button', {
                          type: 'button',
                          onClick: function () { bodyAction('short-state/clear', { id: st.id }) },
                          style: { border: 'none', background: 'rgba(61,191,138,.2)', color: 'var(--xc23)', borderRadius: 9, padding: '1px 6px', fontSize: 10.5, cursor: 'pointer' },
                        }, '已经好了'))
                    })) : null)
                })(),
              el('details',{className:'xi-acg-card',style:{padding:12,fontSize:12}},el('summary',{style:{cursor:'pointer'}},'迁移前的成长记录'),el('p',null,'旧理解、关系数值及沉淀保留为历史；当前变化请查看上方经历成长。'),((d.growthNarrative||{}).interpretations||[]).slice(0,6).map(function(it){return el('p',{key:it.id},it.fact||it.reason,'；当时理解：',it.guess)}),((d.growthNarrative||{}).sediments||[]).map(function(sd){return el('p',{key:sd.id},sd.text)})),

              // 🚪 打个招呼 / 房间小交互（联动__BODY_NAME__的房间 life.json 与身体系统）
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '🚪 ', expressiveText('打个招呼 / 房间小交互')),
                  el('span', { style: { fontSize: 11, color: 'var(--xc2)' } },
                    d.roomSnapshot && d.roomSnapshot.nextAlarm ? ('下次房间闹钟：' + d.roomSnapshot.nextAlarm.timeText) : '房间实时联动中')),
                el('div', { style: { display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 8 } },
                  [
                    { id: 'knock', label: '🚪 打个招呼看一眼' },
                    { id: 'drink', label: '☕ 放杯热饮' },
                    { id: 'note', label: '📝 留张小纸条' },
                    { id: 'blanket', label: '🛏️ 替她盖被子' },
                  ].map(function (btn) {
                    return el('button', {
                      key: btn.id, type: 'button',
                      onClick: function () {
                        if (btn.id === 'note') {
                          var txt = typeof window !== 'undefined' && window.prompt ? window.prompt('写给__BODY_NAME__的小纸条内容：', '好好休息，晚上回来陪你') : '好好休息'
                          if (txt === null) return
                          bodyAction('room-interact', { action: 'note', text: txt })
                        } else {
                          bodyAction('room-interact', { action: btn.id })
                        }
                      },
                      style: {
                        padding: '4px 11px', borderRadius: 99, fontSize: 11.5, fontWeight: 700, cursor: 'pointer',
                        border: '1px solid rgba(79,179,232,.4)', background: 'rgba(79,179,232,.12)', color: 'var(--xc27)',
                      },
                    }, btn.label)
                  })),
                d.roomSnapshot && Array.isArray(d.roomSnapshot.ownerInteractions)
                  ? el('div', {style:{fontSize:11.5,color:'var(--xc17)',marginBottom:6}}, d.roomSnapshot.ownerInteractions.slice(0,3).map(function(it){return el('div',{key:it.id},'· '+it.label+(it.text?'：'+it.text:''))})) : null,
                d.roomSnapshot && Array.isArray(d.roomSnapshot.recentActivities) && d.roomSnapshot.recentActivities.length
                  ? el('div', { style: { fontSize: 11.5, color: 'var(--xc17)', paddingTop: 6, borderTop: '1px dashed var(--xc12)' } },
                      el('div', { style: { color: 'var(--xc2)', marginBottom: 3 } }, '房间最近动态（含日常与同步剧情）：'),
                      d.roomSnapshot.recentActivities.slice(0, 3).map(function (ra, ri) {
                        return el('div', { key: ri, style: { marginBottom: 2 } }, '· [' + ra.time + '] ' + ra.summary)
                      }))
                  : null),

              // 主动调度门控诊断 & 趋势图
              el('div', { className: 'xi-acg-card', style: { marginBottom: 0 } },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: 10 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '📡 ', expressiveText('主动调度门控优先级 & 热指数趋势')),
                  el('span', { style: { fontSize: 11.5, color: 'var(--xc2)' } }, 'P0休眠 → P2余韵/疲劳 → P3配额 → P4 阶段×情境')),
                el('div', { className: 'xi-diag-grid' },
                  [
                    { ok: !rest.sleeping, k: 'P0 作息门控', v: rest.sleeping ? '休眠阻断中' : '清醒放行' },
                    { ok: !inAfterglow && !highFatigue, k: 'P2 生理不应期', v: inAfterglow ? '余韵休息中' : (highFatigue ? '疲劳休息中' : '可产生候选') },
                    { ok: Boolean(d.reachContext && d.reachContext.eligible), k: 'P4 阶段×情境', v: (d.reachContext && d.reachContext.reason) || '未触发' },
                    { ok: index >= 42, k: '性欲 / 寂寞参考', v: Math.round(d.desire || 0) + ' / ' + Math.round(d.loneliness || 0) },
                  ].map(function (c, idx) {
                    return el('div', {
                      key: idx,
                      style: {
                        padding: '7px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600, display: 'flex', justifyContent: 'space-between',
                        background: c.ok ? 'rgba(61,191,138,.14)' : 'var(--xc28)',
                        border: '1px solid ' + (c.ok ? 'rgba(61,191,138,.55)' : 'var(--xc30)'),
                        color: c.ok ? 'var(--xc23)' : 'var(--xc2)',
                      },
                    }, el('span', null, c.k), el('b', null, c.v))
                  })),
                el('svg', { viewBox: '0 0 ' + svgW + ' ' + svgH, style: { width: '100%', height: svgH, display: 'block', overflow: 'visible' } },
                  el('polygon', { fill: 'rgba(255,107,157,.18)', points: areaStr }),
                  el('polyline', { fill: 'none', stroke: meta.color, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', points: polyStr }),
                  el('circle', { cx: lastPt.x, cy: lastPt.y, r: 4, fill: '#fff', stroke: meta.color, strokeWidth: 2.5 })))) : null,

            // ── 默认首屏主画框：部位图鉴 & 装备（左特写CG画框 + 右3x2六部位矩阵，完美对应RPG底窗） ──────────────
            publicFeatures.body!==false&&(activeTab === 'body_equip' || activeTab === 'overview') ? (function () {
              var organCards = [
                {
                  organKey: 'cunt',
                  icon: '❀',
                  stage: tightStage(cunt.tightness),
                  stageNames: ['很紧', '较紧', '较松', '很松'],
                  label: '小穴',
                  tag: tightText(cunt.tightness),
                  tagColor: '#ff6b9d',
                  bars: [
                    { k: '紧致度', v: Math.round(cunt.tightness || 0), max: 100, text: Math.round(cunt.tightness || 0) + ' · ' + tightText(cunt.tightness || 0), col: '#4fb3e8' },
                    { k: '湿润度', v: Math.round(cunt.wetness || 0), max: 100, text: Math.round(cunt.wetness || 0) + '% · ' + wetText(cunt.wetness || 0), col: '#f2679f' },
                    { k: '敏感度', v: Math.round(cunt.sensitivity || 0), max: 100, text: Math.round(cunt.sensitivity || 0) + ' / 100', col: '#ff7a93' },
                  ],
                },
                {
                  organKey: 'womb',
                  icon: '♡',
                  stage: wombVol >= 160 ? 3 : (wombVol >= 80 ? 2 : (wombVol > 0 ? 1 : 0)),
                  stageNames: ['空置 (0ml)', '少量注入', '半满充盈', '满溢充盈'],
                  label: '子宫（模拟存量）',
                  tag: wombVol > 0 ? ('吸收中 · 约 ' + (wombVol / wombRate).toFixed(1) + 'h') : '空置',
                  tagColor: '#f2679f',
                  bars: [
                    { k: '当前存量', v: Math.min(100, (wombVol / wombCap) * 100), max: 100, text: wombVol.toFixed(0) + ' / ' + wombCap + ' ml', col: 'var(--xc33)' },
                    { k: '自然吸收', v: Math.min(100, wombRate * 20), max: 100, text: wombRate + ' ml/h · ' + (d.lastCreampieAt ? '上次 ' + gapText(d.lastCreampieAt) : '暂无'), col: '#9b7be6' },
                  ],
                },
                {
                  organKey: 'mouth',
                  icon: '💋',
                  stage: (function () {
                    var mc = Number(mouth.cumVolume || 0)
                    if (mc >= 30) return 3
                    if (mc > 0) return 2
                    return Number(mouth.sensitivity || 0) >= 40 ? 1 : 0
                  })(),
                  stageNames: ['清爽平静', '微张敏感', '口内存留', '大量含精'],
                  label: '口腔',
                  tag: Number(mouth.cumVolume || 0) > 0 ? '口内存留' : '口腔清爽',
                  mouthCtrl: true,
                  tagColor: 'var(--xc5)',
                  bars: [
                    { k: '敏感度', v: Math.round(mouth.sensitivity || 0), max: 100, text: Math.round(mouth.sensitivity || 0) + ' / 100', col: '#4fb3e8' },
                    { k: '含精量', v: Number(mouth.cumVolume || 0) / Math.max(1, Number(mouth.capacity || 100)) * 100, max: 100, text: Number(mouth.cumVolume || 0).toFixed(1) + ' / ' + Number(mouth.capacity || 100) + ' ml', col: '#9b7be6' },
                  ],
                },
                {
                  organKey: 'breasts',
                  icon: '🎀',
                  stage: (function () {
                    var lacPct = lactation.active ? (Number(lactation.milkVolume || 0) / Math.max(1, Number(lactation.capacity || 120))) * 100 : 0
                    var sc = Math.max(Number(breasts.fullness || 0), lacPct, Number(breasts.sensitivity || 0) * 0.75)
                    return sc >= 80 ? 3 : (sc >= 55 ? 2 : (sc >= 25 ? 1 : 0))
                  })(),
                  stageNames: ['平缓放松', '微微涨挺', '涨奶敏感', '胀满溢乳'],
                  label: '胸部',
                  tag: equipped.indexOf('nipple_clamps') >= 0 ? '佩戴乳夹' : (equipped.indexOf('vib_pasties') >= 0 ? '贴着胸贴' : (Number(lactation.milkVolume || 0) >= Number(lactation.capacity || 120) ? '储乳已满' : (lactation.active ? '自然产乳' : '产乳暂停'))),
                  tagColor: '#ff6b9d',
                  bars: [
                    { k: '涨奶', v: Math.round(breasts.fullness || 0), max: 100, text: Math.round(breasts.fullness || 0) + ' / 100', col: '#f2679f' },
                    { k: '敏感值', v: Math.round(breasts.sensitivity || 0), max: 100, text: Math.round(breasts.sensitivity || 0) + ' / 100', col: '#ff6b9d' },
                  ],
                },
                {
                  organKey: 'butt',
                  icon: '🍑',
                  stage: (function () {
                    var eqSc = equipped.indexOf('inflatable_plug') >= 0 ? 75 : (equipped.indexOf('tail_plug') >= 0 ? 45 : 0)
                    var sc = Math.max(Number(butt.usage || 0), (Number(butt.sensitivity ?? 20) - 20) * 0.9, eqSc)
                    return sc >= 75 ? 3 : (sc >= 50 ? 2 : (sc >= 22 ? 1 : 0))
                  })(),
                  stageNames: ['紧致放松', '微红敏感', '充血微张', '熟稔敞开'],
                  label: '屁股',
                  tag: equipped.indexOf('inflatable_plug') >= 0 ? '充气塞膨胀中' : (equipped.indexOf('tail_plug') >= 0 ? '戴着尾巴塞' : (Number(butt.usage || 0) > 0 ? '近期有使用负荷' : '放松')),
                  tagColor: '#9b7be6',
                  bars: [
                    { k: '敏感值', v: Math.round(butt.sensitivity ?? 20), max: 100, text: Math.round(butt.sensitivity ?? 20) + ' / 100', col: '#9b7be6' },
                    { k: '使用程度', v: Number(butt.usage || 0), max: 100, text: Number(butt.usage || 0).toFixed(1) + ' / 100', col: '#e8455f' },
                  ],
                },
                {
                  label: '泌乳系统',
                  tag: lactation.active ? '泌乳中' : '未开启',
                  tagColor: lactation.active ? '#3dbf8a' : 'var(--xc2)',
                  lactationCtrl: true,
                  bars: [
                    { k: '当前储乳量', v: Math.min(100, (Number(lactation.milkVolume || 0) / Math.max(1, Number(lactation.capacity || 120))) * 100), max: 100, text: Number(lactation.milkVolume || 0).toFixed(1) + ' / ' + Number(lactation.capacity || 120) + ' ml', col: '#4fb3e8' },
                    { k: '产乳速率', v: lactation.active ? Math.min(100, Number(lactation.productionRate || 6) * 14) : 0, max: 100, text: milkRate.toFixed(1) + ' ml/h', col: '#3dbf8a' },
                  ],
                },
              ].filter(function (c) { return !c.lactationCtrl || publicFeatures.lactation !== false })
              var activeHudSkin = (!themeHudRaw[0] && THEME_HUD_SKINS[theme]) ? THEME_HUD_SKINS[theme] : null
              var organCtx = {
                phase: d.phase,
                wet: Math.round(cunt.wetness || 0),
                tight: Math.round(cunt.tightness || 0),
                wombVol: Math.round(wombVol || 0),
                milkVol: Math.round(Number(lactation.milkVolume || 0)),
                mouthCum: Number(mouth.cumVolume || 0) > 0 ? Number(mouth.cumVolume || 0).toFixed(0) : 0,
                buttUsage: Math.round(Number(butt.usage || 0)),
              }
              var fiveOrgans = organCards.filter(function (c) { return Boolean(c.organKey) })
              var activeOrgan = fiveOrgans.find(function (c) { return c.organKey === selectedOrgan[0] }) || fiveOrgans[0]
              var actAutoSt = typeof activeOrgan.stage === 'number' ? activeOrgan.stage : 0
              var actPvSt = activeOrgan.organKey !== 'cunt' && (activeOrgan.organKey in organPreview[0]) ? organPreview[0][activeOrgan.organKey] : null
              var actShownSt = actPvSt !== null ? actPvSt : actAutoSt
              var actImgUrl = '/body/organ/' + activeOrgan.organKey + '_stage' + actShownSt + '.png'
              var actBaseLabel = activeOrgan.stageNames ? activeOrgan.stageNames[actShownSt] : ''
              var actThemeLine = activeHudSkin ? getOrganThemeLine(theme, activeOrgan.organKey, actShownSt, organCtx) : ''
              var actStLabel = actThemeLine || actBaseLabel

              return el(React.Fragment, null,
                // ═══ 左右并列主图鉴画框：左侧 188x188 四阶段立绘大特写 + 右侧 3x2 六部位矩阵 ═══
                el('div', { className: 'xi-compendium-split', style: { marginBottom: 10 } },
                  // 左栏：当前选中部位大幅特写画框 + 四阶段切换
                  el('div', { className: 'xi-rpg-box', style: { alignItems: 'center', padding: '10px 12px' } },
                    el('div', { style: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                      el('b', { style: { fontSize: 12.5, color: 'var(--xc10)' } }, (activeOrgan.icon || '✦') + ' ' + activeOrgan.label.replace(/（.*）/, '')),
                      el('span', { style: { fontSize: 10, color: 'var(--xc2)', fontWeight: 700 } }, actStLabel)),
                    el('button', {
                      type: 'button',
                      className: 'xi-organ-cg-frame',
                      title: '点击放大鉴赏高清立绘',
                      onClick: function () {
                        playSfx('modal')
                        organZoom[1]({ title: activeOrgan.label + ' · ' + actStLabel + '（阶段 ' + (actShownSt + 1) + '/4）', url: actImgUrl, organKey: activeOrgan.organKey, stage: actShownSt, stageNames: activeOrgan.stageNames, label: activeOrgan.label })
                      },
                    },
                      el('img', { key: actImgUrl, src: actImgUrl, alt: activeOrgan.label + ' · ' + actStLabel }),
                      el('span', { className: 'xi-organ-cg-badge' }, (actPvSt !== null ? '预览 · ' : '实时 · ') + 'S' + (actShownSt + 1) + '/4 · 🔍')),
                    el('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, width: '100%' } },
                      [0, 1, 2, 3].map(function (stIdx) {
                        var isOn = stIdx === actShownSt
                        var isCur = stIdx === actAutoSt
                        return el('button', {
                          key: stIdx, type: 'button',
                          onClick: function () {
                            if (activeOrgan.organKey === 'cunt') {
                              organZoom[1]({ title: activeOrgan.label + ' · ' + activeOrgan.stageNames[stIdx] + '（预览）', url: '/body/organ/cunt_stage' + stIdx + '.png', organKey: 'cunt', stage: stIdx, stageNames: activeOrgan.stageNames, label: activeOrgan.label })
                              return
                            }
                            var nxt = Object.assign({}, organPreview[0])
                            if (stIdx === actAutoSt && actPvSt === null) return
                            if (stIdx === actAutoSt || actPvSt === stIdx) delete nxt[activeOrgan.organKey]
                            else nxt[activeOrgan.organKey] = stIdx
                            organPreview[1](nxt)
                          },
                          style: {
                            padding: '2px 5px', borderRadius: 5, fontSize: 10, fontWeight: 700, cursor: 'pointer',
                            border: '1px solid ' + (isOn ? '#ff6b9d' : (isCur ? 'rgba(79,179,232,.55)' : 'var(--xc24)')),
                            background: isOn ? 'rgba(255,107,157,.22)' : (isCur ? 'rgba(79,179,232,.12)' : 'var(--xc8)'),
                            color: isOn ? 'var(--xc10)' : 'var(--xc17)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                          },
                        }, 'S' + (stIdx + 1) + '·' + activeOrgan.stageNames[stIdx])
                      }))),

                  // 右栏：3x2 六部位与泌乳系统紧凑矩阵
                  el('div', { className: 'xi-grid-3' },
                    organCards.map(function (card, ci) {
                  var autoSt = typeof card.stage === 'number' ? card.stage : 0
                  var pvSt = card.organKey && card.organKey !== 'cunt' && (card.organKey in organPreview[0]) ? organPreview[0][card.organKey] : null
                  var shownSt = pvSt !== null ? pvSt : autoSt
                  var organImgUrl = card.organKey ? ('/body/organ/' + card.organKey + '_stage' + shownSt + '.png') : ''
                  var stLabel = card.stageNames ? card.stageNames[shownSt] : ''
                  var liveTag = (activeHudSkin && card.organKey) ? (getOrganThemeLine(theme, card.organKey, shownSt, organCtx) || card.tag) : card.tag
                  var isCardSel = Boolean(card.organKey && card.organKey === activeOrgan.organKey)
                  return el('div', {
                    key: ci,
                    className: 'xi-acg-card xi-organ-card' + (isCardSel ? ' is-selected' : ''),
                    'data-organ': String(ci),
                    onClick: card.organKey ? function () { selectedOrgan[1](card.organKey) } : undefined,
                    style: { marginBottom: 0, padding: '10px 12px', cursor: card.organKey ? 'pointer' : 'default' },
                  },
                    el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 } },
                      el('span', { style: { fontSize: 12.5, fontWeight: 800, color: 'var(--xc4)' } }, card.label.replace(/（.*）/, '')),
                      el('div', { style: { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 5 } }, card.mouthCtrl && Number(mouth.cumVolume || 0) > 0 ? ['swallow','spit','clean'].map(function(action){return el('button',{key:action,type:'button',onClick:function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();clearOral(action)},style:{padding:'3px 7px',fontSize:11,borderRadius:8,border:'1px solid var(--xc27)',background:'var(--xc8)',color:'var(--xc27)',cursor:'pointer'}},{swallow:'吞下',spit:'吐出',clean:'清理'}[action])}) : null, card.lactationCtrl ? el('button', { type: 'button', onClick: function () { bodyAction('lactation', { active: !lactation.active }) }, style: { padding: '2px 8px', borderRadius: 99, fontSize: 10.5, fontWeight: 700, cursor: 'pointer', border: '1px solid ' + (lactation.active ? '#3dbf8a' : '#ff6b9d'), background: lactation.active ? 'rgba(61,191,138,.16)' : 'rgba(255,107,157,.16)', color: lactation.active ? 'var(--xc23)' : 'var(--xc10)' } }, lactation.active ? '关闭' : '开启') : null, (card.lactationCtrl && Number(lactation.milkVolume || 0) > 0) ? ['hand','feeding','express'].map(function(method){var locked=method==='express'&&(d.unlockedItems||[]).indexOf('milk_pump')<0;return el('button',{key:method,type:'button',disabled:locked,title:locked?'先在商店购买挤奶器':'选择后确认一次10分钟互动',onClick:function(){milkInteraction(method)},style:{padding:'3px 7px',fontSize:11,borderRadius:8,cursor:locked?'not-allowed':'pointer',opacity:locked?.5:1,border:'1px solid var(--xc27)',background:'var(--xc8)',color:'var(--xc27)'}},{hand:'帮她手挤',feeding:'吸乳',express:'挤奶器'}[method])}) : null, el('span', { style: pillStyle('var(--xc7)', card.tagColor, card.tagColor) }, liveTag))),
                    el('div', { className: 'xi-organ-body' },
                      organImgUrl ? el('div', { className: 'xi-organ-thumb-wrap' },
                        el('button', {
                          type: 'button', className: 'xi-organ-thumb',
                          title: card.label + ' · 阶段 ' + (shownSt + 1) + '/4（' + stLabel + '），点击放大',
                          onClick: function (ev) {
                            if (ev && ev.stopPropagation) ev.stopPropagation()
                            selectedOrgan[1](card.organKey)
                            playSfx('modal')
                            organZoom[1]({ title: card.label + ' · ' + stLabel + '（阶段 ' + (shownSt + 1) + '/4）', url: organImgUrl, organKey: card.organKey, stage: shownSt, stageNames: card.stageNames, label: card.label })
                          },
                        }, el('img', { src: organImgUrl, alt: card.label + ' · ' + stLabel })),
                        el('div', { className: 'xi-organ-dots' },
                          [0, 1, 2, 3].map(function (stIdx) {
                            var isOn = stIdx === shownSt
                            return el('button', {
                              key: stIdx, type: 'button',
                              className: 'xi-organ-dot' + (isOn ? ' on' : ''),
                              title: '阶段 ' + (stIdx + 1) + '：' + (card.stageNames ? card.stageNames[stIdx] : '') + (stIdx === autoSt ? '（当前）' : ''),
                              onClick: function (ev) {
                                if (ev && ev.stopPropagation) ev.stopPropagation()
                                selectedOrgan[1](card.organKey)
                                if (card.organKey === 'cunt') {
                                  organZoom[1]({ title: card.label + ' · ' + card.stageNames[stIdx] + '（预览）', url: '/body/organ/cunt_stage' + stIdx + '.png', organKey: 'cunt', stage: stIdx, stageNames: card.stageNames, label: card.label })
                                  return
                                }
                                var nxt = Object.assign({}, organPreview[0])
                                if (stIdx === autoSt && pvSt === null) return
                                if (stIdx === autoSt || pvSt === stIdx) delete nxt[card.organKey]
                                else nxt[card.organKey] = stIdx
                                organPreview[1](nxt)
                              },
                            })
                          })),
                        el('span', { style: { fontSize: 10, color: pvSt !== null ? 'var(--pink)' : 'var(--xc2)', fontWeight: 700, whiteSpace: 'nowrap' } }, (pvSt !== null ? '预览·' : '') + stLabel)) : null,
                      el('div', { style: { flex: 1, minWidth: 0 } },
                        card.bars.map(function (b, bi) {
                          return el('div', { key: bi, style: { marginBottom: bi === card.bars.length - 1 ? 0 : 9 } },
                            el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 } },
                              el('span', { style: { color: 'var(--xc2)' } }, b.k),
                              el('b', { style: { color: 'var(--xc4)' } }, b.text)),
                            el('div', { style: { height: 6, borderRadius: 99, background: 'var(--xc22)', overflow: 'hidden' } },
                              el('div', { style: { width: clamp(b.v) + '%', height: '100%', background: b.col, transition: 'width .4s ease' } })))
                        }))))
                }))),
              (activeHudSkin && Array.isArray(activeHudSkin.logs) && activeHudSkin.logs.length) ? el('div', { className: 'xi-acg-card xi-theme-sidenotes', style: { marginBottom: 10, padding: '10px 12px', borderColor: activeHudSkin.accent + '66' } },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8 } },
                  el('span', { style: { fontSize: 12.5, fontWeight: 900, color: 'var(--xc4)' } }, '✨ ', expressiveText(activeHudSkin.logTitle)),
                  el('span', { style: { fontSize: 10, padding: '1px 7px', borderRadius: 99, background: 'var(--xc8)', border: '1px dashed var(--xc22)', color: 'var(--xc2)' } }, '外观氛围侧记 · 不写入记忆')),
                el('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
                  activeHudSkin.logs.map(function (lg, li) {
                    return el('div', { key: li, style: { padding: '6px 10px', borderRadius: 7, background: 'var(--xc8)', borderLeft: '3px solid ' + activeHudSkin.accent, fontSize: 11.5, lineHeight: 1.6, color: 'var(--xc17)' } },
                      el('b', { style: { color: activeHudSkin.accent2 || activeHudSkin.accent, marginRight: 6 } }, '[' + lg.t + ']'),
                      lg.text)
                  }))) : null,
              publicFeatures.toys!==false ? el('div', { className: 'xi-acg-card', style: { marginBottom: 0 } },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '🎀 随身装备（同部位互斥 · 休眠自动静默）'),
                  el('span', { style: { fontSize: 11.5, color: 'var(--xc2)' } }, equipped.length ? ('已佩戴 ' + equipped.length + ' 件') : '未佩戴')),
                el(LocalToyPanel,{data:d,onCommand:bodyAction}),
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(175px,1fr))', gap: 10 } },
                  catalog.filter(function (item) {
                    var unlockedList = Array.isArray(d.unlockedItems) ? d.unlockedItems : []
                    return item.free || unlockedList.indexOf(item.id) >= 0
                  }).map(function (item) {
                    var on = equipped.indexOf(item.id) >= 0
                    var canPulse = on && (item.id === 'vibrator' || item.id === 'butterfly' || item.id === 'vib_pasties')
                    var visInfo = d.shopAdmin && d.shopAdmin.itemsVisibility ? d.shopAdmin.itemsVisibility[item.id] : null
                    var isSecret = Boolean(visInfo && visInfo.visibility === 'owner_only' && !item.free)
                    return el('div', {
                      key: item.id,
                      style: {
                        padding: '10px 12px', borderRadius: '10px 14px 10px 14px',
                        background: on ? 'rgba(255,107,157,.16)' : 'var(--xc8)',
                        border: '1.5px solid ' + (on ? '#ff6b9d' : (isSecret ? 'rgba(245,166,35,.32)' : 'var(--xc30)')),
                        color: 'var(--xc4)', transition: 'all .18s',
                        display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 6,
                      },
                    },
                      el('button', {
                        type: 'button',
                        onClick: function () { toggleEquip(item.id, on) },
                        style: { textAlign: 'left', background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0, width: '100%' },
                      },
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 700 } },
                          el('span', null, item.name + ' · ' + item.slot),
                          el('span', { style: { fontSize: 10.5, padding: '1px 7px', borderRadius: 99, background: on ? '#ff6b9d' : 'var(--xc30)', color: '#fff' } }, on ? '佩戴中' : '未佩戴')),
                        el('div', { style: { fontSize: 11, color: on ? 'var(--xc10)' : 'var(--xc2)', marginTop: 4 } }, item.effect)),
                      el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' } },
                        !item.free ? el('span', {
                          style: {
                            fontSize: 10, padding: '1px 7px', borderRadius: 99,
                            background: isSecret ? 'rgba(245,166,35,.14)' : 'rgba(61,191,138,.14)',
                            border: '1px solid ' + (isSecret ? 'rgba(245,166,35,.4)' : 'rgba(61,191,138,.4)'),
                            color: isSecret ? 'var(--xc11)' : 'var(--xc23)',
                          },
                        }, isSecret ? '🕶️ 私藏（__BODY_NAME__不知）' : '👁️ __BODY_NAME__已知') : null,
                        isSecret ? el('button', {
                          type: 'button',
                          onClick: function () { bodyAction('items/reveal', { catalogId: item.id, instanceId: visInfo && visInfo.instanceId, eventId: newClientId('reveal') }) },
                          style: { padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(79,179,232,.5)', background: 'rgba(79,179,232,.16)', color: 'var(--xc27)', fontSize: 10.5, fontWeight: 700, cursor: 'pointer' },
                        }, '🎁 展示给__BODY_NAME__') : null,
                        canPulse ? el('button', {
                          type: 'button',
                          onClick: function () { bodyAction('pulse', { id: item.id }) },
                          style: { padding: '2px 8px', borderRadius: 99, border: '1px solid #f2679f', background: 'rgba(255,107,157,.22)', color: 'var(--xc10)', fontSize: 10.5, fontWeight: 700, cursor: 'pointer' },
                        }, '⚡ 轻震') : null,
                        canPulse ? el('button', {
                          type: 'button',
                          onClick: function () { tabState[1]('remote') },
                          style: { padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(79,179,232,.5)', background: 'rgba(79,179,232,.16)', color: 'var(--xc27)', fontSize: 10.5, fontWeight: 700, cursor: 'pointer' },
                        }, '🎛️ 遥控') : null))
                  }))) : null)
            })() : null,

            // ── Tab: 🎛️ 独立无线玩具遥控器（软件运行态真实控制） ───────────
            activeTab === 'remote' ? el(React.Fragment, null,
              el(EdgingAndToyEggPanel, {
                data: d,
                remoteDevices: remoteDevices,
                themeKey: isMesugaki ? 'mesugaki' : isMaternal ? 'maternal_mother' : isMelancholy ? 'melancholy' : isSoftSister ? 'soft_sister' : isScheming ? 'scheming' : isTsundere ? 'tsundere' : isSiren ? 'siren' : isYandere ? 'yandere' : 'default',
                expressiveText: expressiveText,
                playSfx: playSfx,
                sleeping: Boolean(remoteInfo.sleeping),
                applyState: s.applyState,
                onRefresh: s.refresh,
              }),
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 } },
                  el('div', null,
                    el('div', { style: { fontSize: 14, fontWeight: 800, color: 'var(--xc4)' } }, '🎛️ 无线玩具遥控台'),
                    el('div', { style: { fontSize: 11.5, color: 'var(--xc2)', marginTop: 2 } },
                      '当前软件控制状态：' + (remoteInfo.sleeping ? '休眠自动停机中' : (activeRemoteCount > 0 ? activeRemoteCount + ' 台无线设备运行中' : '全部已停机'))
                      + ' · 说明：遥控只提交设备运行态与时间段结算，不虚构__BODY_NAME__的对话或反应')),
                  el('button', {
                    type: 'button',
                    disabled: remoteBusy[0],
                    onClick: stopAllRemoteDevices,
                    style: {
                      padding: '6px 14px', borderRadius: 99, cursor: remoteBusy[0] ? 'default' : 'pointer',
                      border: '1.5px solid #e8455f',
                      background: activeRemoteCount > 0 ? 'rgba(232,69,95,.28)' : 'rgba(232,69,95,.12)',
                      color: 'var(--xc14)', fontSize: 12, fontWeight: 800,
                    },
                  }, '⛔ 一键全部停机')),
                remoteErr[0] ? el('div', {
                  role: 'alert',
                  style: { padding: '8px 11px', borderRadius: 12, background: 'rgba(232,69,95,.16)', border: '1px solid rgba(232,69,95,.5)', color: 'var(--xc14)', fontSize: 12, marginBottom: 10 },
                }, '遥控未执行：' + remoteErr[0]) : null,
                remoteInfo.sleeping ? el('div', {
                  style: { padding: '8px 11px', borderRadius: 12, background: 'rgba(155,123,230,.15)', border: '1px solid rgba(155,123,230,.45)', color: 'var(--xc9)', fontSize: 12, marginBottom: 10 },
                }, '🌙 当前处于休眠时段/手动休眠中：所有无线设备已安全停机，醒来前不会自动或远程启动。') : null,

                // 无线支持型号卡片
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(265px,1fr))', gap: 12 } },
                  remoteDevices.filter(function (dev) { return dev.wireless }).map(function (dev) {
                    var rt = dev.runtime || {}
                    var running = Boolean(rt.enabled)
                    var draftActive = (dev.instanceId in sliderDrafts[0])
                    var sliderVal = draftActive ? sliderDrafts[0][dev.instanceId] : Number(rt.level || 0)
                    var remainSec = Math.ceil(Number(rt.remainingMs || 0) / 1000)
                    var remainLabel = remainSec > 0 ? (Math.floor(remainSec / 60) + '分' + (remainSec % 60) + '秒') : '—'
                    var canOperate = Boolean(dev.controllable && !remoteBusy[0])
                    var modeLabels = { constant: '持续', pulse: '脉冲', wave: '波浪' }
                    return el('div', {
                      key: dev.instanceId,
                      className: 'xi-dev-card' + (running ? ' is-running' : ''),
                      style: {
                        padding: '12px 14px', borderRadius: 16,
                        background: running ? 'rgba(255,107,157,.14)' : 'var(--xc8)',
                        border: '1.5px solid ' + (running ? '#f2679f' : 'var(--xc30)'),
                        display: 'flex', flexDirection: 'column', gap: 9,
                      },
                    },
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 } },
                        el('div', null,
                          el('b', { style: { fontSize: 13.5, color: 'var(--xc4)' } }, dev.name), running ? el('span', { className: 'xi-eq' }, el('i'), el('i'), el('i'), el('i')) : null,
                          el('span', { style: { fontSize: 11, color: 'var(--xc2)', marginLeft: 6 } }, dev.slot)),
                        el('span', {
                          style: pillStyle(
                            running ? 'rgba(61,191,138,.2)' : (dev.controllable ? 'rgba(79,179,232,.14)' : 'var(--xc34)'),
                            running ? '#3dbf8a' : (dev.controllable ? '#4fb3e8' : 'var(--xc1)'),
                            running ? 'var(--xc23)' : (dev.controllable ? 'var(--xc27)' : 'var(--xc17)')
                          ),
                        }, running ? ('运行中 ' + Math.round(rt.level || 0) + '%') : (dev.controllable ? '待机就绪' : (dev.owned ? (dev.equipped ? '休眠停机' : '未佩戴') : '未解锁')))),

                      dev.disabledReason ? el('div', {
                        style: { fontSize: 11.5, color: 'var(--xc14)', padding: '5px 8px', borderRadius: 9, background: 'rgba(232,69,95,.10)', border: '1px solid rgba(232,69,95,.26)' },
                      }, '不可遥控原因：' + dev.disabledReason) : null,

                      // 强度滑条（防抖合并，松手保留最终指令）
                      el('div', null,
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 } },
                          el('span', { style: { color: 'var(--xc17)' } }, '震动强度' + (draftActive ? '（调节中待提交）' : '')),
                          el('b', { style: { color: running ? 'var(--xc13)' : 'var(--xc2)' } }, sliderVal + '%')),
                        el('input', {
                          type: 'range', min: 0, max: 100, step: 5,
                          disabled: !canOperate,
                          value: sliderVal,
                          onChange: function (ev) { queueSliderLevel(dev, ev.target.value) },
                          onMouseUp: function () { flushSliderLevel(dev.instanceId) },
                          onTouchEnd: function () { flushSliderLevel(dev.instanceId) },
                          onBlur: function () { flushSliderLevel(dev.instanceId) },
                          style: { width: '100%', cursor: canOperate ? 'pointer' : 'not-allowed', accentColor: '#f2679f' },
                        }),
                        el('div', { style: { display: 'flex', gap: 5, marginTop: 6, flexWrap: 'wrap' } },
                          [
                            { label: '停机', lv: 0 },
                            { label: '轻震 25%', lv: 25 },
                            { label: '中震 55%', lv: 55 },
                            { label: '强震 85%', lv: 85 },
                          ].map(function (p) {
                            var activeBtn = (p.lv === 0 && !running) || (running && Math.abs((rt.level || 0) - p.lv) <= 4 && p.lv > 0)
                            return el('button', {
                              key: p.lv, type: 'button',
                              disabled: p.lv === 0 ? (!running || remoteBusy[0]) : !canOperate,
                              onClick: function () {
                                sendRemoteCommand({
                                  instanceId: dev.instanceId, catalogId: dev.catalogId,
                                  action: p.lv === 0 ? 'stop' : (running ? 'set_level' : 'start'),
                                  level: p.lv, expectedRevision: rt.revision,
                                })
                              },
                              style: {
                                padding: '3px 8px', borderRadius: 9, fontSize: 11, fontWeight: 700,
                                cursor: (p.lv === 0 ? running : canOperate) ? 'pointer' : 'not-allowed',
                                border: '1px solid ' + (activeBtn ? '#f2679f' : 'var(--xc24)'),
                                background: activeBtn ? 'rgba(255,107,157,.26)' : 'var(--xc28)',
                                color: activeBtn ? '#fff' : 'var(--xc17)',
                              },
                            }, p.label)
                          }))),

                      // 模式与定时
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' } },
                        el('div', { style: { display: 'flex', gap: 4 } },
                          ((dev.capabilities && dev.capabilities.modes) || ['constant', 'pulse', 'wave']).map(function (m) {
                            var onMode = (rt.mode || 'constant') === m
                            return el('button', {
                              key: m, type: 'button', disabled: !canOperate,
                              onClick: function () {
                                sendRemoteCommand({
                                  instanceId: dev.instanceId, catalogId: dev.catalogId,
                                  action: running ? 'set_mode' : 'start',
                                  mode: m, level: running ? rt.level : 35, expectedRevision: rt.revision,
                                })
                              },
                              style: {
                                padding: '2px 8px', borderRadius: 99, fontSize: 10.5, fontWeight: 700,
                                cursor: canOperate ? 'pointer' : 'not-allowed',
                                border: '1px solid ' + (onMode ? '#4fb3e8' : 'var(--xc24)'),
                                background: onMode ? 'rgba(79,179,232,.2)' : 'transparent',
                                color: onMode ? 'var(--xc27)' : 'var(--xc2)',
                              },
                            }, modeLabels[m] || m)
                          })),
                        el('div', { style: { display: 'flex', gap: 4 } },
                          [5, 10, 20, 30].map(function (min) {
                            return el('button', {
                              key: min, type: 'button', disabled: !canOperate,
                              onClick: function () {
                                sendRemoteCommand({
                                  instanceId: dev.instanceId, catalogId: dev.catalogId,
                                  action: running ? 'set_level' : 'start',
                                  level: running ? rt.level : 35,
                                  durationMs: min * 60000,
                                  expectedRevision: rt.revision,
                                })
                              },
                              style: {
                                padding: '2px 6px', borderRadius: 9, fontSize: 10,
                                cursor: canOperate ? 'pointer' : 'not-allowed',
                                border: '1px solid var(--xc24)', background: 'var(--xc8)', color: 'var(--xc17)',
                              },
                            }, min + 'm')
                          }))),

                      // 状态栏 + 单台轻震/停止
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'var(--xc2)', paddingTop: 6, borderTop: '1px solid var(--xc22)' } },
                        el('span', null, '定时剩余 ' + remainLabel + ' · v' + (rt.revision || 0)),
                        el('div', { style: { display: 'flex', gap: 6 } },
                          el('button', {
                            type: 'button', disabled: !canOperate,
                            onClick: function () { sendRemoteCommand({ instanceId: dev.instanceId, catalogId: dev.catalogId, action: 'pulse', expectedRevision: rt.revision }) },
                            style: { padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(255,107,157,.5)', background: 'rgba(255,107,157,.18)', color: 'var(--xc10)', fontSize: 11, cursor: canOperate ? 'pointer' : 'not-allowed' },
                          }, '⚡ 轻震'),
                          running ? el('button', {
                            type: 'button', disabled: remoteBusy[0],
                            onClick: function () { sendRemoteCommand({ instanceId: dev.instanceId, catalogId: dev.catalogId, action: 'stop', expectedRevision: rt.revision }) },
                            style: { padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(232,69,95,.6)', background: 'rgba(232,69,95,.2)', color: 'var(--xc14)', fontSize: 11, fontWeight: 700, cursor: 'pointer' },
                          }, '⏹️ 停止') : null)))
                  }))),

              // 非无线设备明确说明（本地型号 / 非遥控佩戴品 / 暂不支持扩展型）
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { fontSize: 13, fontWeight: 800, marginBottom: 8 } }, '🔒 已解锁但不支持无线遥控的装备说明'),
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 8 } },
                  remoteDevices.filter(function (dev) { return !dev.wireless && dev.owned }).map(function (dev) {
                    return el('div', {
                      key: dev.instanceId,
                      style: { padding: '8px 10px', borderRadius: 12, background: 'var(--xc29)', border: '1px solid var(--xc31)', fontSize: 11.5 },
                    },
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--xc4)' } },
                        el('span', null, dev.name + ' · ' + dev.slot),
                        el('span', { style: { fontSize: 10.5, color: dev.equipped ? 'var(--xc13)' : 'var(--xc2)' } }, dev.equipped ? '佩戴中' : '未佩戴')),
                      el('div', { style: { color: 'var(--xc2)', marginTop: 3 } }, dev.disabledReason || '不支持无线遥控'))
                  }))),

              // 最近运行会话汇总
              el('div', { className: 'xi-acg-card', style: { marginBottom: 0 } },
                el('div', { style: { fontSize: 13, fontWeight: 800, marginBottom: 8 } }, '📊 最近遥控会话摘要'),
                (Array.isArray(remoteInfo.recentSessions) && remoteInfo.recentSessions.length) ? el('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
                  remoteInfo.recentSessions.slice(0, 8).map(function (sess) {
                    var eqItem = catalog.find(function (x) { return x.id === sess.catalogId })
                    var sec = Math.round(Number(sess.durationMs || 0) / 1000)
                    var reasonMap = { manual: '手动停止', stop_all: '一键全停', timer: '定时结束', unequip: '摘下自动停机', slot_swap: '同部位更换停机', sleep: '休眠自动停机', restart: '重启停机', pulse: '远程轻震', level_zero: '强度归零' }
                    return el('div', { key: sess.sessionId, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5, padding: '6px 10px', borderRadius: 9, background: 'var(--xc8)' } },
                      el('span', { style: { color: 'var(--xc4)' } },
                        (eqItem ? eqItem.name : sess.catalogId) + ' · ' + (sess.status === 'active' ? '运行中' : (reasonMap[sess.endReason] || sess.endReason || '已结束'))),
                      el('span', { style: { color: 'var(--xc2)' } },
                        sec + 's · 峰值 ' + Math.round(sess.peakLevel || 0) + '% · ' + timeHM(sess.endedAt || sess.startedAt)))
                  })) : el('div', { style: { fontSize: 12, color: 'var(--xc1)' } }, '暂无遥控运行记录'))
            ) : null,

            // ── Tab 3: 经验 & 性癖偏好（纯养成视图，无直接改值作弊按钮） ──────────
            activeTab === 'growth_pref' ? el(React.Fragment, null,
              // 亲密表达倾向独立卡片（纯养成展示）
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '💬 ', expressiveText('淫乱值：' + tStyle.name + '（' + Math.round(tendency) + ' / 100）')),
                  el('span', { style: pillStyle('rgba(255,107,157,.16)', 'rgba(255,107,157,.42)', 'var(--xc10)') },
                    tendency < 35 ? '阶段 I · 含蓄期' : (tendency < 70 ? '阶段 II · 撒娇期' : '阶段 III · 坦率期'))),
                el('div', { style: { fontSize: 12, color: 'var(--xc17)', marginBottom: 8 } }, tStyle.desc + '（自主执行的自慰 +0.5，已确认双人亲密 +3～5，每日最多 +10；长期无亲密缓慢回落）'),
                el('div', { style: { height: 8, borderRadius: 99, background: 'var(--xc22)', overflow: 'hidden' } },
                  el('div', { style: { width: tendency + '%', height: '100%', background: 'linear-gradient(90deg,#4fb3e8,#ff6b9d,#9b7be6)', transition: 'width .4s ease' } }))),

              // 部位敏感度养成
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: 10 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '🌸 ', expressiveText('部位敏感度经验加成')),
                  el('span', { style: { fontSize: 11.5, color: 'var(--xc2)' } }, topPref && topPref.count > 0 ? ('最高开发：' + topPref.name) : '尚无记录')),
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 } },
                  prefList.map(function (item, idx) {
                    return el('div', { key: idx, style: { padding: '9px 11px', borderRadius: 12, background: 'var(--xc8)', border: '1px solid var(--xc12)' } },
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 12 } },
                        el('span', null, item.name),
                        el('span', { style: { color: '#ff6b9d' } }, '+' + item.bonus.toFixed(1))),
                      el('div', { style: { fontSize: 11, color: 'var(--xc2)', marginTop: 3 } }, '敏感 ' + item.sens + ' · 体验 ' + item.count + ' 次'))
                  }))),

              // 三轨独立养成档案：Galgame 回想模式格子墙（体位姿势 8 · 性癖觉醒 10 · 人鱼敏感带 4）
              (function () {
                var posUnlocked = posCatalog.filter(function (p) { return Number(posFam[p.id] || 0) > 0 }).length
                var kinkUnlocked = kinkCatalog.filter(function (k) { return Number(kinkFam[k.id] || 0) > 0 }).length
                var zoneUnlocked = zoneCatalog.filter(function (z) { var zv = zoneMap[z.id] || {}; return Number(zv.touches || 0) > 0 || Number(zv.sensitivity || 24) >= 40 }).length
                return el('div', { className: 'xi-acg-card', style: { marginBottom: 0 } },
                  el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 } },
                    el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
                      [
                        { id: 'positions', label: '🎬 体位回想 (' + posUnlocked + '/' + posCatalog.length + ')' },
                        { id: 'kinks', label: '✦ 性癖图鉴 (' + kinkUnlocked + '/' + kinkCatalog.length + ')' },
                        { id: 'zones', label: '🧜‍♀️ 敏感带弱点 (' + zoneUnlocked + '/' + zoneCatalog.length + ')' },
                      ].map(function (st) {
                        var on = subTab === st.id
                        return el('button', {
                          key: st.id, type: 'button',
                          onClick: function () { playSfx('tab'); subTabState[1](st.id) },
                          style: {
                            padding: '4px 11px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                            background: on ? '#ff6b9d' : 'var(--xc7)',
                            border: '1px solid ' + (on ? '#ff6b9d' : 'var(--xc24)'),
                            color: on ? '#fff' : 'var(--xc17)',
                          },
                        }, expressiveText(st.label))
                      })),
                    el('span', { style: { fontSize: 11, color: 'var(--xc2)' } }, 'Galgame 回想图鉴 · 随真实互动点亮收集')),

                  subTab === 'positions' ? el('div', { className: 'xi-grid-2' },
                    posCatalog.map(function (pl, idx) {
                      var cnt = Number(posFam[pl.id] || 0)
                      var unlocked = cnt > 0
                      var att = posPref[pl.id] || 'neutral'
                      var pInfo = prefLabels[att] || { label: att, color: 'var(--xc2)' }
                      var famPct = Math.min(100, cnt * 12.5)
                      var noStr = 'No.' + (idx < 9 ? '0' + (idx + 1) : (idx + 1))
                      return el('div', { key: pl.id, className: 'xi-rec-card ' + (unlocked ? 'is-unlocked' : 'is-locked') },
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
                          el('div', { style: { fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center' } },
                            el('span', { className: 'xi-rec-no' }, noStr),
                            expressiveText(pl.name), ' · ',
                            el('span', { style: { fontSize: 11, color: unlocked ? 'var(--xc5)' : 'var(--xc2)', marginLeft: 4 } },
                              (unlocked ? '✦ ' : '🔒 ') + famWord(cnt) + ' (' + cnt + '次)')),
                          el('span', { style: pillStyle('var(--xc7)', pInfo.color, pInfo.color) }, pInfo.label)),
                        el('div', { style: { fontSize: 10.5, color: 'var(--xc10)', marginTop: 3 } }, pl.focus || ''),
                        el('div', { style: { fontSize: 11, color: 'var(--xc2)', marginTop: 2, marginBottom: 6 } }, pl.desc),
                        el('div', { style: { height: 5, borderRadius: 99, background: 'var(--xc18)', overflow: 'hidden' } },
                          el('div', { style: { width: famPct + '%', height: '100%', background: pInfo.color, transition: 'width .4s ease' } })))
                    })) : null,

                  subTab === 'kinks' ? el('div', { className: 'xi-grid-2' },
                    kinkCatalog.map(function (kl, idx) {
                      var cnt = Number(kinkFam[kl.id] || 0)
                      var unlocked = cnt > 0
                      var att = kinkPref[kl.id] || 'neutral'
                      var pInfo = prefLabels[att] || { label: att, color: 'var(--xc2)' }
                      var famPct = Math.min(100, cnt * 12.5)
                      var noStr = 'No.' + (idx < 9 ? '0' + (idx + 1) : (idx + 1))
                      return el('div', { key: kl.id, className: 'xi-rec-card ' + (unlocked ? 'is-unlocked' : 'is-locked') },
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
                          el('div', { style: { fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center' } },
                            el('span', { className: 'xi-rec-no' }, noStr),
                            expressiveText(kl.name), ' · ',
                            el('span', { style: { fontSize: 11, color: unlocked ? '#9b7be6' : 'var(--xc2)', marginLeft: 4 } },
                              (unlocked ? '✦ ' : '🔒 ') + kl.tag + ' (' + cnt + '次)')),
                          el('span', { style: pillStyle('var(--xc7)', pInfo.color, pInfo.color) }, pInfo.label)),
                        el('div', { style: { fontSize: 11, color: 'var(--xc2)', marginTop: 3, marginBottom: 6 } }, kl.desc),
                        el('div', { style: { height: 5, borderRadius: 99, background: 'var(--xc18)', overflow: 'hidden' } },
                          el('div', { style: { width: famPct + '%', height: '100%', background: pInfo.color, transition: 'width .4s ease' } })))
                    })) : null,

                  subTab === 'zones' ? el('div', { className: 'xi-grid-2' },
                    zoneCatalog.map(function (z, idx) {
                      var zv = zoneMap[z.id] || { sensitivity: 24, touches: 0 }
                      var sens = Math.round(zv.sensitivity || 24)
                      var tch = Number(zv.touches || 0)
                      var lv = (tch <= 0 && sens < 40) ? '未开发' : ((sens >= 72 || tch >= 8) ? '致命弱点' : ((sens >= 48 || tch >= 3) ? '敏感' : '初觉'))
                      var unlocked = lv !== '未开发'
                      var lvCol = lv === '致命弱点' ? '#e8455f' : (lv === '敏感' ? '#ff6b9d' : (lv === '初觉' ? '#4fb3e8' : 'var(--xc1)'))
                      var noStr = 'No.0' + (idx + 1)
                      return el('div', { key: z.id, className: 'xi-rec-card ' + (unlocked ? 'is-unlocked' : 'is-locked') },
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
                          el('div', { style: { fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center' } },
                            el('span', { className: 'xi-rec-no' }, noStr),
                            z.name + ' · ',
                            el('span', { style: { fontSize: 11, color: 'var(--xc5)', marginLeft: 4 } }, z.tag)),
                          el('span', { style: pillStyle('var(--xc7)', lvCol, lvCol) }, (unlocked ? '✦ ' : '🔒 ') + lv + ' · ' + sens)),
                        el('div', { style: { fontSize: 11, color: 'var(--xc2)', marginTop: 3, marginBottom: 6 } }, z.desc + '（触碰 ' + tch + ' 次）'),
                        el('div', { style: { height: 5, borderRadius: 99, background: 'var(--xc18)', overflow: 'hidden' } },
                          el('div', { style: { width: clamp(sens) + '%', height: '100%', background: lvCol, transition: 'width .4s ease' } })))
                    })) : null)
              })()) : null,

            // ── Tab 5: 记录 & 时光（做爱点位详情 + 可追溯活动流水 + 统一时光记录） ───────────────
            activeTab === 'records' ? el(React.Fragment, null,
              // 可追溯活动与状态变化流水（支持纠正“没发生”与“已经好了”）
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '🧾 可追溯活动与状态记录（含依据、起止时间与纠偏）'),
                  el('span', { style: { fontSize: 11.5, color: 'var(--xc2)' } }, '可撤销误判或提前结束状态')),
                Array.isArray(d.activityLog) && d.activityLog.length
                  ? d.activityLog.slice(0, 8).map(function (al) {
                      return el('div', { key: al.id, style: { padding: '8px 11px', borderRadius: 12, marginBottom: 6, background: 'var(--xc8)', border: '1px solid var(--xc31)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 } },
                        el('div', { style: { minWidth: 0, flex: 1 } },
                          el('div', { style: { fontSize: 12.5, fontWeight: 700, color: al.status === 'undone' ? 'var(--xc1)' : 'var(--xc4)', textDecoration: al.status === 'undone' ? 'line-through' : 'none' } },
                            al.label + ' · ' + timeHM(al.at) + (al.endedAt ? ' → ' + timeHM(al.endedAt) : '')),
                          el('div', { style: { fontSize: 11, color: 'var(--xc2)', marginTop: 2 } }, '依据：' + (al.evidence || '真实互动'))),
                        al.status !== 'undone' ? el('button', {
                          type: 'button',
                          onClick: function () { bodyAction('activity/undo', { id: al.id }) },
                          style: { padding: '3px 9px', borderRadius: 9, border: '1px solid rgba(232,69,95,.45)', background: 'rgba(232,69,95,.12)', color: 'var(--xc14)', fontSize: 11, cursor: 'pointer', flexShrink: 0 },
                        }, '没发生(撤销)') : el('span', { style: { fontSize: 11, color: 'var(--xc1)' } }, '已撤销'))
                    })
                  : el('div', { style: { color: 'var(--xc1)', fontSize: 12 } }, '暂无活动记录。')),
              // 上半区：亲密做爱详细点位记录
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
                  el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '💗 亲密详细点位记录（仅已确认事实）'),
                  el('span', { style: { fontSize: 11.5, color: 'var(--xc2)' } }, '记录体位、性癖、触碰敏感带与感想')),
                sessions.filter(function (r) { return !Array.isArray(r.kinds) || r.kinds.indexOf('correction') < 0 }).length
                  ? sessions.filter(function (r) { return !Array.isArray(r.kinds) || r.kinds.indexOf('correction') < 0 }).slice(0, 4).map(function (it, idx) {
                      var isSelf = Array.isArray(it.kinds) && it.kinds.indexOf('selfplay') >= 0
                      var posNames = (it.positions || []).map(function (pid) {
                        var f = posCatalog.find(function (x) { return x.id === pid })
                        return f ? f.name : pid
                      })
                      var kinkNames = (it.kinks || []).map(function (kid) {
                        var f = kinkCatalog.find(function (x) { return x.id === kid })
                        return f ? f.name : kid
                      })
                      var zoneNames = (it.zones || []).map(function (zid) {
                        var f = zoneCatalog.find(function (x) { return x.id === zid })
                        return f ? f.name : zid
                      })
                      return el('div', {
                        key: it.eventId || idx,
                        style: {
                          padding: '10px 12px', borderRadius: 12, marginBottom: idx === 3 ? 0 : 8,
                          background: 'var(--xc8)', borderLeft: '3.5px solid ' + (isSelf ? '#4fb3e8' : '#ff6b9d'),
                        },
                      },
                        el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, gap: 8 } },
                          el('span', null, kindText(it.kinds) + ' · 强度 ' + (it.intensity || 0) + ' · ' + (it.durationMin || 20) + ' 分钟' + (it.orgasms ? ' · 高潮 ' + it.orgasms + ' 次' : '') + (it.creampieMl ? ' · 内射 ' + it.creampieMl + ' ml' : '')),
                          el('span', { style: { color: 'var(--xc2)', fontWeight: 400, fontSize: 11 } }, gapText(it.occurredAt || it.at))),
                        (posNames.length || kinkNames.length || zoneNames.length) ? el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 } },
                          posNames.map(function (n, pi) { return el('span', { key: 'p' + pi, style: pillStyle('rgba(79,179,232,.14)', 'rgba(79,179,232,.4)', 'var(--xc5)') }, '体位：' + n) }),
                          kinkNames.map(function (n, ki) { return el('span', { key: 'k' + ki, style: pillStyle('rgba(155,123,230,.14)', 'rgba(155,123,230,.4)', 'var(--xc9)') }, '性癖：' + n) }),
                          zoneNames.map(function (n, zi) { return el('span', { key: 'z' + zi, style: pillStyle('rgba(255,107,157,.14)', 'rgba(255,107,157,.4)', 'var(--xc10)') }, '部位：' + n) })) : null,
                        it.thought ? el('div', { style: { fontSize: 12, color: 'var(--xc4)', marginTop: 5 } }, '“' + it.thought + '”') : null)
                    })
                  : el('div', { style: { fontSize: 12, color: 'var(--xc2)' } }, '还没有已确认的亲密记录。')),

              // 下半区：内嵌时光记录时间轴（对应截图 2 样式）
              el('div', { className: 'xi-acg-card', style: { marginBottom: 0 } },
                el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 } },
                  el('span', { style: { fontSize: 14, fontWeight: 800 } }, '🕒 时光记录'),
                  el('button', {
                    type: 'button', onClick: function () { timelineOpen[1](true) },
                    style: { background: 'transparent', border: 'none', color: 'var(--xc5)', fontSize: 12, cursor: 'pointer', fontWeight: 700 },
                  }, '查看全部 ↗')),
                timelineItems.length ? timelineItems.slice(0, 5).map(function (it) {
                  return el('div', { key: it.id, style: { display: 'flex', gap: 12, paddingBottom: 12 } },
                    el('div', { style: { width: 42, fontSize: 11.5, color: 'var(--xc2)', paddingTop: 2, flexShrink: 0 } }, timeHM(it.time)),
                    el('div', { style: { width: 8, height: 8, borderRadius: '50%', background: it.tagColor, marginTop: 6, flexShrink: 0, boxShadow: '0 0 8px ' + it.tagColor } }),
                    el('div', { style: { flex: 1, minWidth: 0, borderBottom: '1px solid var(--xc7)', paddingBottom: 10 } },
                      el('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                        el('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--xc4)' } }, it.title),
                        el('span', { style: { fontSize: 10.5, padding: '1px 6px', borderRadius: 5, border: '1px solid ' + it.tagColor, color: it.tagColor } }, it.tag)),
                      el('div', { style: { fontSize: 11, color: 'var(--xc1)', marginTop: 2 } }, it.sourceText)))
                }) : el('div', { style: { fontSize: 12, color: 'var(--xc1)' } }, '暂无时光记录。'),
                el('div', { style: { fontSize: 11, color: 'var(--xc1)', marginTop: 4 } }, '按发生时间排列 · 真实数据 · QQ仅含桥接保留窗口'))) : null,

            // ── Tab 4: 统计 & 诊断 ──────────────────────────────
            activeTab === 'stats_diag' ? el(React.Fragment, null,
              el(ReflectionDiagnostics,{data:d.reflectionDiagnostics}),
              el('div', { className: 'xi-acg-card' },
                el('div', { style: { fontSize: 13.5, fontWeight: 800, marginBottom: 10 } }, '📖 人生累计统计（仅统计已确认事实）'),
                el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 8 } },
                  [['亲密总次数', (stats.sessions || 0) + ' 次'], ['阴道', (stats.vaginal || 0) + ' 次'], ['肛交', (stats.anal || 0) + ' 次'], ['口交', (stats.oral || 0) + ' 次'], ['乳交', (stats.mammary || 0) + ' 次'], ['腔内射精', (stats.creampie || 0) + ' 次'], ['累计液体', (stats.wombTotalMl || 0).toFixed(0) + ' ml'], ['她高潮', (stats.orgasms || 0) + ' 次'], ['独自解决', (stats.selfPlay || 0) + ' 次'], ['累计时长', (stats.totalMinutes || 0) + ' 分钟']].map(function (p, i) {
                    return el('div', { key: i, style: { display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--xc17)', background: 'var(--xc8)', padding: '7px 10px', borderRadius: 12 } },
                      el('span', { style: { color: 'var(--xc2)' } }, p[0]), el('b', null, String(p[1])))
                  }))),
              (function () {
                var traces = Array.isArray(d.callTraces) ? d.callTraces : []
                var decs = Array.isArray(d.appraisalDecisions) ? d.appraisalDecisions : []
                var wakeCount = traces.filter(function (t) { return t.modelCalled }).length
                var reuseCount = traces.filter(function (t) { return t.kind === 'reused_wait' }).length
                var toolCount = traces.reduce(function (acc, t) { return acc + Number(t.toolRoundTrips || 0) }, 0)
                return el('div', { className: 'xi-acg-card', style: { marginBottom: 0 } },
                  el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 } },
                    el('span', { style: { fontSize: 13.5, fontWeight: 800 } }, '🔧 决策复用与系统运行诊断'),
                    el('a', { href: '/body/linkage/', target: '_blank', rel: 'noopener', style: { color: 'var(--xc35)', fontSize: 12 } }, '打开统一联动诊断 →')),
                  el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 8, marginBottom: 10 } },
                    [
                      { k: '近期模型唤醒', v: wakeCount + ' 次' },
                      { k: '复用跳过(省流)', v: reuseCount + ' 次' },
                      { k: '工具往返', v: toolCount + ' 次' },
                      { k: '最近跳过原因', v: (d.diagnostics && d.diagnostics.lastSkipReason) || '无' },
                    ].map(function (st, si) {
                      return el('div', { key: si, style: { padding: '6px 9px', borderRadius: 9, background: 'var(--xc8)', display: 'flex', justifyContent: 'space-between', fontSize: 11.5 } },
                        el('span', { style: { color: 'var(--xc2)' } }, st.k),
                        el('b', { style: { color: 'var(--xc4)' } }, st.v))
                    })),
                  decs.length ? el('div', { style: { marginBottom: 10 } },
                    el('div', { style: { fontSize: 11.5, color: 'var(--xc2)', marginBottom: 4 } }, '最近决策（含触发事件、状态版本与有效期）：'),
                    decs.slice(0, 4).map(function (dc) {
                      return el('div', { key: dc.decisionId, style: { fontSize: 11, color: 'var(--xc17)', padding: '5px 8px', borderRadius: 9, background: 'var(--xc29)', marginBottom: 4 } },
                        dc.decisionId + ' · 动作=' + (dc.proposedAction && dc.proposedAction.type) + ' · 状态版本 v' + (dc.basedOnStateRevision ?? 0) + ' · 触发=' + ((dc.triggerEventIds && dc.triggerEventIds.join(',')) || '阶段变化') + ' · 截止 ' + timeHM(dc.expiresAt))
                    })) : null,
                  (function () {
                    var sNow = d.settings || {}
                    var rv = reviewDraft[0] || {
                      qqReviewMode: sNow.qqReviewMode || 'auto',
                      qqScanIntervalMin: Number(sNow.qqScanIntervalMin) || 10,
                      qqAfterglowBlockMin: Number.isFinite(Number(sNow.qqAfterglowBlockMin)) ? Number(sNow.qqAfterglowBlockMin) : 60,
                    }
                    var setRv = function (patch) { reviewDraft[1](Object.assign({}, rv, patch)) }
                    return el('div', { style: { marginBottom: 12, padding: '10px 12px', borderRadius: 12, border: '1px solid rgba(79,179,232,.28)', background: 'var(--xc36)' } },
                      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 } },
                        el('span', { style: { fontSize: 12.5, fontWeight: 800, color: 'var(--xc5)' } }, '🛡️ 后台漏记检测与自动审核控制'),
                        el('span', { style: { fontSize: 11, color: 'var(--xc2)' } },
                          '当前：' + (rv.qqReviewMode === 'auto' ? '自动审核入账' : rv.qqReviewMode === 'manual' ? '仅生成待核对' : '已关闭扫描') +
                          (d.diagnostics && d.diagnostics.lastAutoCommitAt ? ' · 上次自动入账 ' + timeHM(d.diagnostics.lastAutoCommitAt) : ''))),
                      el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 } },
                        [
                          { id: 'auto', label: '自动审核入账' },
                          { id: 'manual', label: '仅生成待核对' },
                          { id: 'off', label: '关闭后台扫描' },
                        ].map(function (opt) {
                          var on = rv.qqReviewMode === opt.id
                          return el('button', {
                            key: opt.id, type: 'button',
                            onClick: function () { setRv({ qqReviewMode: opt.id }) },
                            style: {
                              padding: '4px 10px', borderRadius: 9, fontSize: 11.5, cursor: 'pointer',
                              border: '1px solid ' + (on ? '#4fb3e8' : 'var(--xc24)'),
                              background: on ? 'rgba(79,179,232,.22)' : 'var(--xc8)',
                              color: on ? 'var(--xc27)' : 'var(--xc17)', fontWeight: on ? 700 : 400,
                            },
                          }, opt.label)
                        })),
                      el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 8, marginBottom: 8, fontSize: 11.5, color: 'var(--xc17)' } },
                        el('label', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, background: 'var(--xc29)', padding: '5px 8px', borderRadius: 9 } },
                          el('span', null, '扫描间隔(分钟)'),
                          el('input', {
                            type: 'number', min: 1, max: 60, value: rv.qqScanIntervalMin,
                            onChange: function (e) { setRv({ qqScanIntervalMin: Math.max(1, Math.min(60, Number(e.target.value) || 10)) }) },
                            style: { width: 58, padding: '2px 6px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'var(--xc37)', color: 'var(--xc4)', fontSize: 11.5 },
                          })),
                        el('label', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, background: 'var(--xc29)', padding: '5px 8px', borderRadius: 9 } },
                          el('span', null, '余韵屏蔽(分钟)'),
                          el('input', {
                            type: 'number', min: 0, max: 180, value: rv.qqAfterglowBlockMin,
                            onChange: function (e) { setRv({ qqAfterglowBlockMin: Math.max(0, Math.min(180, Number(e.target.value) || 0)) }) },
                            style: { width: 58, padding: '2px 6px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'var(--xc37)', color: 'var(--xc4)', fontSize: 11.5 },
                          }))),
                      el('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                        el('button', {
                          type: 'button',
                          onClick: async function () {
                            var saved = await bodyAction('settings', {
                              qqReviewMode: rv.qqReviewMode,
                              qqScanIntervalMin: Number(rv.qqScanIntervalMin) || 10,
                              qqAfterglowBlockMin: Number(rv.qqAfterglowBlockMin) || 0,
                            })
                            if (saved && saved.ok) reviewDraft[1](null)
                          },
                          style: { padding: '4px 12px', borderRadius: 9, border: '1px solid #3dbf8a', background: 'rgba(61,191,138,.18)', color: 'var(--xc23)', fontSize: 11.5, fontWeight: 700, cursor: 'pointer' },
                        }, '保存自动审核设置'),
                        candidates.length ? el('button', {
                          type: 'button',
                          onClick: function () { bodyAction('events/clear-pending', {}) },
                          style: { padding: '4px 10px', borderRadius: 9, border: '1px solid rgba(245,166,35,.45)', background: 'rgba(245,166,35,.14)', color: 'var(--xc11)', fontSize: 11.5, cursor: 'pointer' },
                        }, '清空待核对 (' + candidates.length + ')') : null,
                        el('span', { style: { fontSize: 11, color: 'var(--xc2)' } }, '自动审核仅对实质性亲密/自慰生效，过滤纯前戏与余韵。')))
                  })(),
                  traces.length ? el('div', { style: { marginBottom: 10 } },
                    el('div', { style: { fontSize: 11.5, color: 'var(--xc2)', marginBottom: 4 } }, '调用轨迹：'),
                    traces.slice(0, 5).map(function (tr, ti) {
                      return el('div', { key: ti, style: { fontSize: 11, color: tr.modelCalled ? 'var(--xc10)' : 'var(--xc23)', marginBottom: 2 } },
                        '· ' + timeHM(tr.at) + ' [' + tr.kind + '] ' + (tr.modelCalled ? ('调用模型(' + tr.inputChars + '字)') : '0调用复用') + ' — ' + (tr.reason || ''))
                    })) : null,
                  el('details', { style: { fontSize: 11.5, color: 'var(--xc2)' } },
                    el('summary', { style: { cursor: 'pointer', color: 'var(--xc17)' } }, '查看原始运行诊断字段'),
                    el('pre', { style: { fontSize: 11, color: 'var(--xc2)', whiteSpace: 'pre-wrap', background: 'var(--xc38)', padding: 10, borderRadius: 12, marginTop: 6 } },
                      JSON.stringify(d.diagnostics || {}, null, 2))))
              })()) : null))),

        // ═══ 「时光记录」独立弹窗（对应截图交互：核对候选、撤销回滚、来源区分） ═══
        timelineOpen[0] ? el('div', { className: 'xi-modal-mask', onClick: function () { animClose(function () { timelineOpen[1](false) }) } },
          el('div', { className: 'xi-modal-box', onClick: function (ev) { ev.stopPropagation() } },
            el('div', { style: { padding: '14px 18px', borderBottom: '1px solid var(--xc30)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
              el('strong', { style: { fontSize: 16, letterSpacing: .5 } }, '时光记录'),
              el('button', {
                type: 'button', onClick: function () { animClose(function () { timelineOpen[1](false) }) },
                style: { padding: '4px 11px', borderRadius: 9, border: '1px solid var(--xc39)', background: 'transparent', color: 'var(--xc4)', cursor: 'pointer', fontSize: 12 },
              }, '关闭 ×')),
            el('div', { style: { padding: '14px 18px', overflowY: 'auto', flex: 1 } },
              timelineItems.length ? timelineItems.map(function (it) {
                return el('div', { key: it.id, style: { display: 'flex', gap: 14, paddingBottom: 16, position: 'relative' } },
                  el('div', { style: { width: 44, fontSize: 12, color: 'var(--xc2)', paddingTop: 2, flexShrink: 0 } }, timeHM(it.time)),
                  el('div', { style: { width: 10, height: 10, borderRadius: '50%', background: it.tagColor, marginTop: 6, flexShrink: 0, boxShadow: '0 0 8px ' + it.tagColor } }),
                  el('div', { style: { flex: 1, minWidth: 0, borderBottom: '1px solid var(--xc7)', paddingBottom: 12 } },
                    el('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                      el('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--xc4)' } }, it.title),
                      el('span', { style: { fontSize: 11, padding: '1px 7px', borderRadius: 9, border: '1px solid ' + it.tagColor, color: it.tagColor } }, it.tag)),
                    el('div', { style: { fontSize: 11.5, color: 'var(--xc1)', marginTop: 3 } }, it.sourceText),
                    it.sub ? el('div', { style: { fontSize: 12, color: 'var(--xc17)', marginTop: 4 } }, it.sub) : null,

                    // 待确认候选操作按钮
                    it.rawCandidate ? el('div', { style: { display: 'flex', gap: 8, marginTop: 8 } },
                      el('button', {
                        type: 'button',
                        onClick: function () {
                          var raw = window.prompt('核对实际事件参数（确认后才计入统计与经验）：', JSON.stringify(it.rawCandidate.event || { kinds: ['vaginal'], intensity: 3, orgasms: 1 }))
                          if (raw) {
                            try { bodyAction('events/review', { id: it.rawCandidate.id, action: 'confirm', event: JSON.parse(raw) }) }
                            catch (err) { actionError[1]('JSON 格式错误') }
                          }
                        },
                        style: { padding: '3px 10px', borderRadius: 9, border: '1px solid #3dbf8a', background: 'rgba(61,191,138,.15)', color: 'var(--xc23)', fontSize: 11.5, cursor: 'pointer' },
                      }, '核对并确认'),
                      el('button', {
                        type: 'button',
                        onClick: function () { bodyAction('events/review', { id: it.rawCandidate.id, action: 'reject' }) },
                        style: { padding: '3px 10px', borderRadius: 9, border: '1px solid var(--xc16)', background: 'transparent', color: 'var(--xc2)', fontSize: 11.5, cursor: 'pointer' },
                      }, '忽略候选')) : null,

                    // 最新一条已确认记录支持撤销并回滚数值
                    it.isLatestSession && it.rawSession && it.rawSession.eventId ? el('div', { style: { marginTop: 6 } },
                      el('button', {
                        type: 'button',
                        onClick: function () { bodyAction('events/undo', { eventId: it.rawSession.eventId }) },
                        style: { padding: '2px 9px', borderRadius: 9, border: '1px solid rgba(232,69,95,.45)', background: 'rgba(232,69,95,.12)', color: 'var(--xc14)', fontSize: 11, cursor: 'pointer' },
                      }, '撤销此记录并回滚数值')) : null))
              }) : el('div', { style: { color: 'var(--xc1)', fontSize: 12.5 } }, '暂无时光记录。')),
            el('div', { style: { padding: '9px 18px', borderTop: '1px solid var(--xc22)', fontSize: 11, color: 'var(--xc1)' } },
              timelineMore[0]?el('button',{type:'button',style:{background:'transparent',border:'1px solid var(--xc1)',color:'var(--xc17)',padding:'5px 10px',borderRadius:6,marginRight:10},onClick:async function(){try{var start=(d.timeline?.items?.length||0)+timelineArchive[0].length;var response=await fetch('/body/timeline?offset='+start+'&limit=100');if(!response.ok)throw Error('历史读取失败');var page=await response.json();timelineArchive[1](timelineArchive[0].concat(page.items||[]));timelineMore[1](Boolean(page.hasMore))}catch(error){actionError[1](String(error.message||error))}}},'加载更早记录'):null,
              '待确认不代表真实经历；偏好假设不等于喜欢。'))) : null,

        // ═══ 「深海小铺」独立弹窗（无__BODY_NAME__立绘，右侧为 OC 老板娘立绘预留位 + 动态碎碎念气泡） ═══
        shopOpen[0] ? (function () {
          var wallet = d.wallet || { balance: 0, earnedTotal: 0, spentTotal: 0, syncedEffectiveTokensToday: 0 }
          var unlockedList = Array.isArray(d.unlockedItems) ? d.unlockedItems : []
          var inv = d.inventory && typeof d.inventory === 'object' ? d.inventory : {}
          var shopAdmin = d.shopAdmin && typeof d.shopAdmin === 'object' ? d.shopAdmin : { itemsVisibility: {}, consumableStock: {}, unrevealedGifts: [] }
          var itemsVis = shopAdmin.itemsVisibility || {}
          var stockMap = shopAdmin.consumableStock || {}
          var unrevealedGifts = Array.isArray(shopAdmin.unrevealedGifts) ? shopAdmin.unrevealedGifts : []
          var curShopMode = shopMode[0] === 'together' ? 'together' : 'solo'
          var shopList = Array.isArray(d.shopCatalog) ? d.shopCatalog : []
          var curCat = shopTab[0]
          var filtered = shopList.filter(function (it) {
            if (curCat === 'all') return true
            if (curCat === 'bag') {
              var hasUnlock = it.kind === 'unlock' && unlockedList.indexOf(it.id) >= 0
              var hasCons = it.kind === 'consumable' && Number(inv[it.id] || 0) > 0
              var hasPrivGift = it.kind === 'gift' && unrevealedGifts.some(function (g) { return g.itemId === it.id })
              return hasUnlock || hasCons || hasPrivGift
            }
            return it.category === curCat
          })
          var activeItem = selectedShopItem[0] ? (filtered.find(function (x) { return x.id === selectedShopItem[0].id }) || filtered[0] || null) : (filtered[0] || null)
          var activeOwned = activeItem && activeItem.kind === 'unlock' && unlockedList.indexOf(activeItem.id) >= 0
          var activeQty = activeItem && activeItem.kind === 'consumable' ? Number(inv[activeItem.id] || 0) : 0
          var activeVis = activeItem ? itemsVis[activeItem.id] : null
          var activeStock = activeItem ? stockMap[activeItem.id] : null
          var activeUnrevealedGiftCount = activeItem && activeItem.kind === 'gift'
            ? unrevealedGifts.filter(function (g) { return g.itemId === activeItem.id }).length
            : 0
          var activeCanReveal = Boolean(
            (activeOwned && activeVis && activeVis.visibility === 'owner_only')
            || (activeItem && activeItem.kind === 'consumable' && activeStock && Number(activeStock.ownerOnly || 0) > 0)
            || activeUnrevealedGiftCount > 0
          )
          var cats = [
            { id: 'all', label: '全部' },
            { id: '泌乳用品', label: '泌乳用品' },
            { id: '进阶玩具', label: '进阶玩具' },
            { id: '催情道具', label: '催情道具' },
            { id: '恢复道具', label: '恢复道具' },
            { id: '礼物', label: '礼物' },
            { id: 'bag', label: '我的背包' },
          ]
          return el('div', {
            className: 'xi-modal-mask',
            style: { padding: '104px 18px 18px', alignItems: 'flex-start', overflowY: 'auto', zIndex: 2000 },
            onClick: function () { if (!shopLock.current) closeShopModal() },
          },
            el('div', {
              className: 'xi-modal-box',
              style: { width: 'min(1000px, 96vw)', height: 'min(700px, calc(100vh - 124px))', maxHeight: 'calc(100vh - 124px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', margin: '0 auto' },
              onClick: function (ev) { ev.stopPropagation() },
            },
              el('div', { style: { flexShrink: 0, padding: '10px 18px', borderBottom: '1px solid var(--xc30)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
                el('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' } },
                  el('strong', { style: { fontSize: 16, letterSpacing: .5 } }, '🐚 深海小铺'),
                  el('span', { style: pillStyle('rgba(255,107,157,.16)', 'rgba(255,107,157,.45)', 'var(--xc10)') }, '余额：' + (wallet.balance || 0) + ' 鲸元券'),
                  el('div', { style: { display: 'inline-flex', gap: 4, padding: 3, borderRadius: 99, background: 'var(--xc7)', border: '1px solid var(--xc30)' } },
                    el('button', {
                      type: 'button',
                      disabled: shopBusy[0],
                      onClick: async function () {
                        if (!await openShopVisit('solo')) return
                        shopkeeperLine[1]('切到【独自悄悄买】啦～嘿嘿，背着__BODY_NAME__偷买违禁品是吧？放心，先锁进你的秘密暗格，老娘替你守口如瓶♪')
                      },
                      style: {
                        padding: '3px 10px', borderRadius: 99, border: 'none', fontSize: 11.5, fontWeight: 700, cursor: 'pointer',
                        background: curShopMode === 'solo' ? 'rgba(245,166,35,.25)' : 'transparent',
                        color: curShopMode === 'solo' ? 'var(--xc11)' : 'var(--xc2)',
                      },
                    }, '🕶️ 独自购买（保密）'),
                    el('button', {
                      type: 'button',
                      disabled: shopBusy[0],
                      onClick: async function () {
                        if (!await openShopVisit('together')) return
                        shopkeeperLine[1]('切到【带__BODY_NAME__一起逛】啦～哟，胆子挺肥嘛，当着她面挑这些好东西，买完我可就同步记进时光本里让她瞧见咯♪')
                      },
                      style: {
                        padding: '3px 10px', borderRadius: 99, border: 'none', fontSize: 11.5, fontWeight: 700, cursor: 'pointer',
                        background: curShopMode === 'together' ? 'rgba(61,191,138,.26)' : 'transparent',
                        color: curShopMode === 'together' ? 'var(--xc23)' : 'var(--xc2)',
                      },
                    }, '🫶 带__BODY_NAME__一起逛'))),
                el('button', {
                  type: 'button', disabled: shopBusy[0], onClick: function () { if (!shopLock.current) closeShopModal() },
                  style: { padding: '4px 11px', borderRadius: 9, border: '1px solid var(--xc39)', background: 'transparent', color: 'var(--xc4)', cursor: 'pointer', fontSize: 12 },
                }, '关闭 ×')),
              actionError[0] ? el('div',{role:'alert',style:{padding:'8px 18px',background:'#581e30',color:'#fff'}},actionError[0]) : null,
              shopBusy[0] ? el('div',{role:'status',style:{padding:'6px 18px'}},'正在处理…') : null,
              el('div', {
                style: {
                  flexShrink: 0, padding: '6px 18px', fontSize: 11.5,
                  background: curShopMode === 'together' ? 'rgba(61,191,138,.10)' : 'rgba(245,166,35,.10)',
                  borderBottom: '1px solid var(--xc22)',
                  color: curShopMode === 'together' ? 'var(--xc23)' : 'var(--xc11)',
                },
              }, curShopMode === 'together'
                ? '当前模式：带__BODY_NAME__一起逛（本次成交会进入__BODY_NAME__可知列表、记忆与房间队列；取消离开不产生购买事实）'
                : '当前模式：独自悄悄购买（成交仅进入你的私藏管理库存，不入__BODY_NAME__记忆/对话/房间，之后可按件主动展示给她）'),
              el('div', { style: { display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' } },
                // 上半区：老板娘正面柜台 + 背后商品陈列横幅（左下角台词 + 右下角钱包）
                el('div', {
                  style: {
                    position: 'relative', flexShrink: 0, width: '100%', height: 'clamp(175px, 24vh, 230px)',
                    backgroundImage: 'linear-gradient(to bottom, rgba(16,10,16,.06) 0%, rgba(16,10,16,.28) 100%), url(' + SHOP_HEADER_URL + ')',
                    backgroundSize: 'cover', backgroundPosition: 'center 22%',
                    borderBottom: '1px solid rgba(255,190,130,.28)',
                    overflow: 'hidden',
                  },
                },
                  el('div', {
                    title: '点击切换老板娘下一句碎碎念',
                    onClick: function () {
                      playSfx('click')
                      if (typedShopLine[0] && rawShopLine && typedShopLine[0].length < rawShopLine.length) {
                        typedShopLine[1](rawShopLine)
                        return
                      }
                      var nextIdx = (shopLineIdx[0] + 1) % SHOPKEEPER_LINES.length
                      if (SHOPKEEPER_LINES[nextIdx] === shopkeeperLine[0]) nextIdx = (nextIdx + 1) % SHOPKEEPER_LINES.length
                      shopLineIdx[1](nextIdx)
                      shopkeeperLine[1](SHOPKEEPER_LINES[nextIdx])
                      shopLineNonce[1](function (n) { return n + 1 })
                    },
                    style: {
                      position: 'absolute', left: 14, bottom: 10, maxWidth: '42%', minWidth: 220,
                      padding: '13px 14px 9px', borderRadius: '14px 14px 14px 6px',
                      background: 'rgba(20, 13, 22, 0.88)', backdropFilter: 'blur(8px)',
                      border: '2px solid rgba(255, 165, 195, .62)',
                      outline: '1px dashed rgba(255, 165, 195, .36)', outlineOffset: '-5px',
                      color: '#fff4f8', fontSize: 12, fontWeight: 700, lineHeight: 1.5,
                      boxShadow: '0 8px 22px rgba(0,0,0,.48)', cursor: 'pointer', userSelect: 'none',
                    },
                  },
                    el('div', {
                      style: {
                        position: 'absolute', top: -11, left: 12,
                        padding: '1px 13px 2px 10px',
                        background: 'linear-gradient(135deg,#ff5d9e,#f5a623)',
                        color: '#fff', fontSize: 11, fontWeight: 900, letterSpacing: '.08em',
                        clipPath: 'polygon(0 0,100% 0,92% 100%,0% 100%)',
                        boxShadow: '0 3px 8px rgba(255,93,158,.4)',
                      },
                    }, '🧋 店长 · 老板娘'),
                    el('span', { style: { color: '#ff8fb8', fontWeight: 900 } }, '「'),
                    typedShopLine[0] || rawShopLine,
                    el('span', { style: { color: '#ff8fb8', fontWeight: 900, marginLeft: 3, animation: 'xiBlink 1.1s ease-in-out infinite', display: 'inline-block' } }, '」 ▼')),
                  el('button', {
                    type: 'button',
                    onClick: function () {
                      var k = Math.round(((wallet.syncedEffectiveTokensToday || 0) / 1000) * 10) / 10
                      shopkeeperLine[1]('你现在钱包里有 ' + (wallet.balance || 0) + ' 张鲸元券哦！' + (wallet.usageEstimated ? 'DSH总Token按10%折算；与QQ账本取较大值避免重复。' : '') + '今日已计入 ' + k + 'K 有效 Token，累计共攒了 ' + (wallet.earnedTotal || 0) + ' 张、花掉了 ' + (wallet.spentTotal || 0) + ' 张～')
                    },
                    style: {
                      position: 'absolute', right: 14, bottom: 12,
                      padding: '6px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                      border: '1px solid rgba(245,166,35,.65)',
                      background: 'rgba(24, 16, 18, 0.84)', backdropFilter: 'blur(6px)',
                      color: '#ffd98e', boxShadow: '0 4px 14px rgba(0,0,0,.4)',
                    },
                  }, '💰 查询钱包')),
                // 下半区：配套暗调木质底图 + 纯文字商品标签区 + 详情购买卡
                el('div', {
                  style: {
                    display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minHeight: 0, overflow: 'hidden',
                    padding: '12px 18px 14px',
                    backgroundImage: 'linear-gradient(rgba(18, 12, 16, 0.56), rgba(14, 9, 14, 0.72)), url(' + SHOP_BOTTOM_BG_URL + ')',
                    backgroundSize: 'cover', backgroundPosition: 'center bottom',
                  },
                },
                  el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', flexShrink: 0 } },
                    cats.map(function (c) {
                      var on = curCat === c.id
                      return el('button', {
                        key: c.id, type: 'button',
                        onClick: function () { selectedShopItem[1](null); shopTab[1](c.id) },
                        style: {
                          padding: '5px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                          border: '1px solid ' + (on ? '#ff6b9d' : 'rgba(255,210,170,.28)'),
                          background: on ? 'rgba(255,107,157,.28)' : 'rgba(22,15,22,.74)',
                          color: on ? '#fff' : '#f4dde6',
                        },
                      }, c.label)
                    })),
                  el('div', { style: { flex: 1, minHeight: 150, overflowY: 'auto', paddingRight: 4 } },
                    el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: 8, gridAutoRows: 'minmax(58px, auto)', alignContent: 'start' } },
                      filtered.length ? filtered.map(function (it) {
                        var isSel = activeItem && activeItem.id === it.id
                        var owned = it.kind === 'unlock' && unlockedList.indexOf(it.id) >= 0
                        var qty = it.kind === 'consumable' ? Number(inv[it.id] || 0) : 0
                        var cardVis = itemsVis[it.id]
                        var privGiftCnt = it.kind === 'gift' ? unrevealedGifts.filter(function (g) { return g.itemId === it.id }).length : 0
                        var cardStock = stockMap[it.id]
                        var badgeNode = owned
                          ? el('span', { style: { fontSize: 10, padding: '1px 6px', borderRadius: 99, flexShrink: 0, background: (cardVis && cardVis.visibility === 'owner_only') ? 'rgba(245,166,35,.22)' : 'rgba(61,191,138,.22)', color: (cardVis && cardVis.visibility === 'owner_only') ? 'var(--xc11)' : 'var(--xc23)' } }, (cardVis && cardVis.visibility === 'owner_only') ? '私藏' : '已公开')
                          : (privGiftCnt > 0
                            ? el('span', { style: { fontSize: 10, padding: '1px 6px', borderRadius: 99, flexShrink: 0, background: 'rgba(245,166,35,.22)', color: 'var(--xc11)' } }, '私藏🎁x' + privGiftCnt)
                            : (qty > 0
                              ? el('span', { style: { fontSize: 10, padding: '1px 6px', borderRadius: 99, flexShrink: 0, background: (cardStock && cardStock.ownerOnly > 0 && !cardStock.shared) ? 'rgba(245,166,35,.22)' : 'rgba(79,179,232,.22)', color: (cardStock && cardStock.ownerOnly > 0 && !cardStock.shared) ? 'var(--xc11)' : 'var(--xc5)' } }, ((cardStock && cardStock.ownerOnly > 0 && !cardStock.shared) ? '私藏x' : 'x') + qty)
                              : null))
                        return el('button', {
                          key: it.id, type: 'button',
                          className: 'xi-shop-item' + (isSel ? ' is-sel' : ''),
                          onClick: function () {
                            selectedShopItem[1](it)
                            shopkeeperLine[1](shopkeeperInspectLine(it))
                          },
                          style: {
                            textAlign: 'left', padding: '9px 12px', borderRadius: 12, cursor: 'pointer',
                            minHeight: 58, height: 'auto', boxSizing: 'border-box',
                            background: isSel ? 'rgba(255,107,157,.24)' : 'rgba(20, 13, 20, 0.78)',
                            backdropFilter: 'blur(4px)',
                            border: '1.5px solid ' + (isSel ? '#ff6b9d' : 'rgba(255,205,165,.22)'),
                            color: '#fff5f8', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 5,
                          },
                        },
                          el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, width: '100%' } },
                            el('span', { style: { fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 } }, it.name),
                            badgeNode),
                          el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#d8bcc8', width: '100%' } },
                            el('span', null, it.category),
                            el('span', { style: { color: '#ffbfd6', fontWeight: 700 } }, '🐚 ' + it.price)))
                      }) : el('div', { style: { color: 'var(--xc1)', fontSize: 12, padding: 12 } }, '当前分类下暂无商品。'))),
                  // 选中商品详情与购买/使用栏
                  activeItem ? el('div', { style: { flexShrink: 0, padding: '11px 14px', borderRadius: 16, background: 'rgba(18, 12, 18, 0.86)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,190,145,.28)' } },
                    el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 } },
                      el('strong', { style: { fontSize: 13.5, color: 'var(--xc4)' } }, activeItem.name + ' · ' + activeItem.category),
                      el('span', { style: { fontSize: 12.5, fontWeight: 800, color: 'var(--xc10)' } }, '🐚 ' + activeItem.price + ' 鲸元券')),
                    el('div', { style: { fontSize: 12, color: 'var(--xc17)', marginBottom: 4 } }, activeItem.desc),
                    el('div', { style: { fontSize: 11.5, color: 'var(--xc5)', marginBottom: 8 } }, '作用：' + activeItem.effect),
                    el('div', { style: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' } },
                      el('button', {
                        type: 'button',
                        disabled: activeOwned || shopBusy[0] || !shopVisitId[0],
                        onClick: async function () {
                          if (activeOwned) return
                          if ((wallet.balance || 0) < activeItem.price) {
                            shopkeeperLine[1]('啧，穷鬼客官还差 ' + (activeItem.price - (wallet.balance || 0)) + ' 张鲸元券呢！老娘这儿可不赊账，快滚回去多陪__BODY_NAME__聊聊天挣点券再来～')
                            return
                          }
                          var result=await bodyAction('shop/buy', { id: activeItem.id, mode: curShopMode, visitId: shopVisitId[0] || undefined });if(!result||!result.ok){shopkeeperLine[1]('请查看上方的交易提示。');return}
                          if(result.duplicate){shopkeeperLine[1]('上次购买已经成功，这次没有重复扣券。');return}
                          shopkeeperLine[1](curShopMode === 'together'
                            ? '承惠承惠！「' + activeItem.name + '」已经当面打包交给你们啦——瞧__BODY_NAME__那表情，今晚你俩怕是又要折腾到后半夜咯♪'
                            : '成交！「' + activeItem.name + '」已经悄悄塞进你的秘密暗格啦，__BODY_NAME__现在还蒙在鼓里呢，打算什么时候拿出来吓她一跳呀？嘿嘿～')
                        },
                        style: {
                          padding: '5px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: activeOwned ? 'not-allowed' : 'pointer',
                          border: '1px solid ' + (activeOwned ? 'var(--xc20)' : '#ff6b9d'),
                          background: activeOwned ? 'var(--xc7)' : 'linear-gradient(120deg,#ff6b9d,#7c8cf0)',
                          color: activeOwned ? 'var(--xc1)' : '#fff',
                        },
                      }, activeOwned ? '已永久解锁' : (curShopMode === 'together' ? (activeItem.kind === 'gift' ? '🎁 一起买并送给__BODY_NAME__' : '🫶 一起买下') : '🕶️ 独自购买（保密）')),
                      activeCanReveal ? el('button', {
                        type: 'button',
                        disabled: shopBusy[0],
                        onClick: async function () {
                          if (!await bodyAction('items/reveal', {
                            catalogId: activeItem.id,
                            instanceId: activeVis ? activeVis.instanceId : undefined,
                            eventId: newClientId('reveal'),
                          })) return
                          shopkeeperLine[1]('哟，终于舍得把私藏的「' + activeItem.name + '」亮出来给__BODY_NAME__看啦？放心，暗格里剩下的宝贝老娘继续替你藏得死死的～')
                        },
                        style: {
                          padding: '5px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                          border: '1px solid #f5a623', background: 'rgba(245,166,35,.18)', color: 'var(--xc11)',
                        },
                      }, '🎁 拿出这一件展示给__BODY_NAME__') : null,
                      activeItem.kind === 'consumable' && activeQty > 0 ? el('button', {
                        type: 'button',
                        disabled: shopBusy[0],
                        onClick: async function () {
                          var result=await bodyAction('shop/use', { id: activeItem.id });if(!result||!result.ok){shopkeeperLine[1]('请查看上方的交易提示。');return}
                          if(result.duplicate){shopkeeperLine[1]('上次已使用成功，这次没有重复消耗。');return}
                          shopkeeperLine[1]('「' + activeItem.name + '」已经给__BODY_NAME__用上啦！快回去瞧瞧她的脸色和呼吸变化——玩得开心点，别忘了下次再来照顾生意哦♪')
                        },
                        style: {
                          padding: '5px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                          border: '1px solid #4fb3e8', background: 'rgba(79,179,232,.18)', color: 'var(--xc27)',
                        },
                      }, '✨ 使用 (库存 ' + activeQty + ')') : null)) : null))))
        })() : null,

        // ═══ 器官立绘放大预览弹窗 ═════════════════════════════════════
        organZoom[0] ? el('div', { className: 'xi-modal-mask', onClick: function () { organZoom[1](null) } },
          el('div', { className: 'xi-modal-box', style: { maxWidth: 460 }, onClick: function (ev) { ev.stopPropagation() } },
            el('div', { style: { padding: '12px 16px', borderBottom: '1px solid var(--xc12)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
              el('strong', { style: { fontSize: 15 } }, organZoom[0].title),
              el('button', { type: 'button', onClick: function () { organZoom[1](null) }, style: { padding: '4px 10px', borderRadius: 8, border: '1px solid var(--xc24)', background: 'transparent', color: 'var(--xc4)', cursor: 'pointer' } }, '关闭 ×')),
            el('div', { style: { padding: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 } },
              el('img', { src: organZoom[0].url, alt: organZoom[0].title, style: { width: '100%', maxHeight: '62vh', objectFit: 'contain', borderRadius: 14 } }),
              organZoom[0].stageNames ? el('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' } },
                [0, 1, 2, 3].map(function (stIdx) {
                  var on = stIdx === organZoom[0].stage
                  return el('button', {
                    key: stIdx, type: 'button',
                    onClick: function () {
                      var ok = organZoom[0].organKey, sn = organZoom[0].stageNames, lb = organZoom[0].label || ok
                      organZoom[1]({ title: lb + ' · ' + sn[stIdx] + '（阶段 ' + (stIdx + 1) + '/4）', url: '/body/organ/' + ok + '_stage' + stIdx + '.png', organKey: ok, stage: stIdx, stageNames: sn, label: lb })
                    },
                    style: { padding: '4px 10px', borderRadius: 99, fontSize: 11.5, fontWeight: 700, cursor: 'pointer', border: '1px solid ' + (on ? '#ff6b9d' : 'var(--xc24)'), background: on ? 'rgba(255,107,157,.2)' : 'var(--xc8)', color: on ? '#ff6b9d' : 'var(--xc4)' },
                  }, '阶段 ' + (stIdx + 1) + ' · ' + organZoom[0].stageNames[stIdx])
                })) : null))) : null)
    }

    return {
      name: 'dsh-body',
      inject: ['slots'],
      apply: function (ctx) {
        try {
          if (!ctx || !ctx.slots) return
          try {
            ctx.slots.inject('sidebar.panellist', function () {
              try {
                ctx.slots.register(
                  { name: 'sidebar.panellist', id: 'body-page', order: 58, label: function () { return 'Body' } },
                  XiBodyPanelIcon
                )
              } catch (err) { void err }
            })
          } catch (err) { void err }
          try {
            ctx.slots.inject('main', function () {
              try {
                ctx.slots.register({ name: 'main', key: 'body-page' }, XiBodyPage)
              } catch (err) { void err }
            })
          } catch (err) { void err }

          ctx.slots.inject('settings.section',function(){return ctx.slots.register({name:'settings.section',id:'body-companion',order:25,group:'integration',label:function(){return 'Body设置'}},BodySettingsPage)})
        } catch (err) { void err }
      },
    }
  },
})
