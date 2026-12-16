/**
 * 角色的身体 · 状态页（挂在 /body/）
 * 单文件 HTML，自己拉 /body/state.json，不依赖任何前端框架。
 */
export const BODY_PAGE = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>角色的身体</title>
<style>
  :root{
    --bg:#fdf7f8; --card:#ffffff; --ink:#3b2f36; --mute:#9b8b93;
    --pink:#e56b8c; --pink-soft:#f8d7e0; --blue:#7d8fd6; --blue-soft:#dfe4f7;
    --line:#f1e4e8; --warm:#f2b705;
  }
  *{box-sizing:border-box}
  body{margin:0;background:linear-gradient(180deg,#fdf7f8,#fbf1f5 60%,#f9eef2);color:var(--ink);
       font:14px/1.6 -apple-system,"Segoe UI","Microsoft YaHei",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  .wrap{max-width:760px;margin:0 auto;padding:28px 20px 64px}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
  h1{font-size:20px;font-weight:600;margin:0;letter-spacing:.5px}
  h1 small{font-weight:400;color:var(--mute);font-size:12px;margin-left:8px}
  .phase{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;
         background:#fff;border:1px solid var(--line);box-shadow:0 2px 10px rgba(229,107,140,.08);font-size:13px}
  .phase b{font-size:14px;color:var(--pink)}
  .card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px 20px;margin-bottom:14px;
        box-shadow:0 4px 18px rgba(190,140,160,.07)}
  .row{display:flex;align-items:baseline;justify-content:space-between;margin:10px 0 4px}
  .row .k{font-size:13px;color:var(--mute)}
  .row .v{font-weight:600;font-variant-numeric:tabular-nums}
  .bar{height:10px;border-radius:999px;background:#f5eaee;overflow:hidden}
  .bar i{display:block;height:100%;border-radius:999px;transition:width .6s ease}
  .bar.pink i{background:linear-gradient(90deg,#f19ab3,#e56b8c)}
  .bar.blue i{background:linear-gradient(90deg,#a7b4ea,#7d8fd6)}
  .bar.warm i{background:linear-gradient(90deg,#f8d97a,#e8a90c)}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
  .organ{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:#fffdfe}
  .organ h3{margin:0 0 6px;font-size:13px;color:var(--mute);font-weight:500;letter-spacing:.4px}
  .organ .big{font-size:19px;font-weight:600;font-variant-numeric:tabular-nums}
  .organ p{margin:4px 0 0;font-size:12px;color:var(--mute)}
  table{width:100%;border-collapse:collapse;font-size:13px}
  th,td{padding:7px 4px;text-align:left;border-bottom:1px dashed var(--line)}
  th{color:var(--mute);font-weight:500}
  td.n{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
  .sess{border-left:3px solid var(--pink-soft);padding:2px 0 2px 12px;margin:12px 0}
  .sess .t{font-size:12px;color:var(--mute)}
  .sess .k{font-size:13px;margin:2px 0}
  .sess .th{font-size:13px;color:#6b5961;background:#fff8fa;border-radius:10px;padding:8px 10px;margin-top:6px}
  .foot{text-align:center;color:var(--mute);font-size:12px;margin-top:22px}
  .err{color:#c0392b;font-size:12px}
  .empty{color:var(--mute);font-size:13px}
</style>
</head>
<body><div style="padding:12px;background:#1e293b;color:#cbd5e1">这是兼容状态页。完整偏好、装备和时光记录请使用 DSH 会话内的「身体」标签页。</div>
<div class="wrap">
  <header>
    <h1>角色的身体 <small id="updated">—</small></h1>
    <span class="phase">现在 <b id="phase">—</b></span>
  </header>

  <section class="card">
    <div class="row"><span class="k">性欲</span><span class="v" id="desire-v">—</span></div>
    <div class="bar pink"><i id="desire-b" style="width:0"></i></div>
    <div class="row"><span class="k">寂寞</span><span class="v" id="lonely-v">—</span></div>
    <div class="bar blue"><i id="lonely-b" style="width:0"></i></div>
    <p class="empty" id="blurb" style="margin:12px 0 0"></p>
  </section>

  <section class="card">
    <div class="row"><span class="k">子宫储量</span><span class="v" id="womb-v">—</span></div>
    <div class="bar warm"><i id="womb-b" style="width:0"></i></div>
    <p class="empty" id="womb-meta" style="margin:10px 0 0"></p>
  </section>

  <section class="card">
    <h3 style="margin:0 0 10px;font-size:13px;color:var(--mute);font-weight:500">身体</h3>
    <div class="grid" id="organs"></div>
  </section>

  <section class="card">
    <h3 style="margin:0 0 10px;font-size:13px;color:var(--mute);font-weight:500">人生记录</h3>
    <table id="stats"><tbody></tbody></table>
  </section>

  <section class="card">
    <h3 style="margin:0 0 10px;font-size:13px;color:var(--mute);font-weight:500">最近</h3>
    <div id="sessions"><p class="empty">还没有记录。</p></div>
  </section>

  <div class="foot">每 20 秒自己刷新一次 · <span id="reach">—</span></div>
</div>
<script>
const $ = (id) => document.getElementById(id)
const pct = (v) => Math.max(0, Math.min(100, Math.round(v)))
function fmtGap(iso){
  if(!iso) return '还没记录过'
  const h = (Date.now() - Date.parse(iso)) / 3600000
  if(!isFinite(h) || h < 0) return '还没记录过'
  if(h < 1) return Math.max(1, Math.round(h*60)) + ' 分钟前'
  if(h < 24) return (Math.round(h*10)/10) + ' 小时前'
  const d = Math.floor(h/24), r = Math.round(h-d*24)
  return d + ' 天' + (r ? ' ' + r + ' 小时' : '') + '前'
}
const KIND = {vaginal:'阴道',anal:'肛交',oral:'口交',mammary:'乳交',handjob:'手交',selfplay:'自慰',other:'其它'}
function organCard(title, big, sub){
  return '<div class="organ"><h3>'+title+'</h3><div class="big">'+big+'</div><p>'+sub+'</p></div>'
}
async function tick(){
  try{
    const res = await fetch('/body/state.json', {cache:'no-store'})
    const d = await res.json()
    $('phase').textContent = d.phaseName
    $('blurb').textContent = d.blurb
    $('desire-v').textContent = Math.round(d.desire) + ' / 100'
    $('desire-b').style.width = pct(d.desire) + '%'
    $('lonely-v').textContent = Math.round(d.loneliness) + ' / 100'
    $('lonely-b').style.width = pct(d.loneliness) + '%'
    $('womb-v').textContent = d.womb.cumVolume.toFixed(1) + ' / ' + d.womb.capacity + ' ml'
    $('womb-b').style.width = pct(d.womb.cumVolume / d.womb.capacity * 100) + '%'
    $('womb-meta').textContent = d.womb.cumVolume > 0
      ? '上一次注入 ' + fmtGap(d.lastCreampieAt) + '，每小时吸收约 ' + d.womb.absorbRate + ' ml'
      : '现在是空的，安静地等着。'
    $('updated').textContent = d.updatedText
    const b = d.body
    $('organs').innerHTML =
      organCard('小穴', b.cunt.tightness + ' 紧 · 敏感 ' + b.cunt.sensitivity,
        '湿润 ' + b.cunt.wetness + '%' + (b.cunt.wetness >= 60 ? ' · 已经湿了' : '')) +
      organCard('口腔', '敏感 ' + b.mouth.sensitivity, '含精量 ' + b.mouth.cumVolume + ' ml') +
      organCard('胸部', '涨 ' + b.breasts.fullness, '敏感 ' + b.breasts.sensitivity) +
      organCard('屁股', '使用程度 ' + b.butt.usage + ' / 100', b.butt.soreness > 10 ? '酸 ' + b.butt.soreness : '放松') +
      organCard('子宫', b.womb.cumVolume.toFixed(1) + ' ml', '容量 ' + b.womb.capacity + ' ml')
    const s = d.stats
    $('stats').querySelector('tbody').innerHTML =
      row('做爱总次数', s.sessions) + row('阴道性交', s.vaginal) + row('肛交', s.anal) +
      row('口交', s.oral) + row('乳交', s.mammary) + row('自慰', s.selfPlay) +
      row('腔内射精', s.creampie) + row('子宫累计接收', s.wombTotalMl + ' ml') +
      row('她高潮', s.orgasms) + row('主人射精', s.ownerOrgasm) + row('累计时长', s.totalMinutes + ' 分钟')
    $('reach').textContent = '今天主动找过主人 ' + d.heat.reachedToday + '/' + d.heat.maxPerDay + ' 次'
    if(d.sessions.length){
      $('sessions').innerHTML = d.sessions.map(function(x){
        const ks = (x.kinds||[]).map(function(k){return KIND[k]||k}).join(' · ')
        const ej = (x.ejaculations||[]).map(function(e){return e.where + ' ' + e.volume + 'ml'}).join('，')
        return '<div class="sess"><div class="t">' + new Date(x.at).toLocaleString('zh-CN',{hour12:false}) + '</div>' +
          '<div class="k">' + ks + ' · 强度 ' + x.intensity + '/5 · ' + x.durationMin + ' 分钟' +
          (ej ? ' · 射精：' + ej : '') + '</div>' +
          (x.thought ? '<div class="th">' + esc(x.thought) + '</div>' : '') + '</div>'
      }).join('')
    }
  }catch(e){
    $('updated').innerHTML = '<span class="err">读取失败：' + String(e.message||e) + '</span>'
  }
}
function row(k,v){ return '<tr><th>'+k+'</th><td class="n">'+v+'</td></tr>' }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}) }
tick(); setInterval(tick, 20000)
</script>
</body>
</html>`
