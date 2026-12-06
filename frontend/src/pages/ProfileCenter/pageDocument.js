export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · 个人中心</title>
<script src="_vendor/vue.global.prod.js"></script>
<link rel="stylesheet" href="assets/nav-shell.css">
<style>
  :root{
    --paper:#f6ecd8; --paper-2:#efdfc2; --paper-3:#fdf7e9;
    --ink:#2b2a4a; --ink-2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --coral:#b23a33; --coral-2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --latin:'Segoe UI','Inter',sans-serif;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
    --radius:12px;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{min-height:100%}
  body{font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;color:var(--ink);background:#e3e9dd;-webkit-font-smoothing:antialiased}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  a{color:inherit}
  [v-cloak]{display:none!important}

  /* ---------- header ---------- */
  .app-header{position:sticky;top:0;z-index:60;height:54px;display:flex;align-items:center;gap:20px;padding:0 20px;background:var(--ink);color:#fff8e9;box-shadow:0 1px 0 rgba(0,0,0,.18)}
  .brand{display:flex;align-items:center;gap:8px;flex-shrink:0}
  .logo{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#f2a17a,#e27448);border:1.5px solid rgba(255,255,255,.75);color:#fff;font-family:var(--latin);font-weight:800;font-size:15px;transform:rotate(-3deg)}
  .brand b{font-family:var(--latin);font-size:16px;font-weight:800;letter-spacing:-.3px}
  .brand .tag{font-family:var(--latin);font-size:6px;font-weight:700;letter-spacing:.8px;color:#ffebc7;background:rgba(255,250,240,.13);border:1px solid rgba(255,250,240,.28);border-radius:999px;padding:2px 6px}
  .app-nav{display:flex;align-items:center;justify-content:center;gap:22px;flex:1}
  .app-nav a{position:relative;font-size:11px;color:rgba(255,248,233,.7);padding:6px 1px;text-decoration:none;white-space:nowrap}
  .app-nav a:hover{color:#fff}
  .app-nav a.active{color:#fff;font-weight:700}
  .app-nav a.active::after{content:"";position:absolute;left:50%;bottom:-2px;width:4px;height:4px;border-radius:50%;background:var(--mustard);transform:translateX(-50%)}
  .header-right{display:flex;align-items:center;gap:7px;flex-shrink:0}
  .week-chip{font-family:var(--latin);font-size:7px;font-weight:700;letter-spacing:.5px;color:#ffebc7;background:rgba(255,250,240,.12);border:1px solid rgba(255,250,240,.25);border-radius:999px;padding:4px 8px;white-space:nowrap}
  .round-btn{width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:rgba(255,248,233,.92);color:var(--ink);border:1px solid rgba(255,255,255,.4);position:relative;box-shadow:0 3px 9px rgba(10,10,40,.18)}
  .ico{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
  .user-chip{display:flex;align-items:center;gap:6px;background:rgba(255,248,233,.95);color:var(--ink);border-radius:999px;padding:3px 9px 3px 3px}
  .user-avatar{width:24px;height:24px;border-radius:50%;background:linear-gradient(145deg,#f2a17a,#d45a55);display:grid;place-items:center;color:#fff;font-size:10px;font-weight:800}
  .user-meta b{display:block;font-size:9px;font-weight:800;line-height:1.2}
  .user-meta small{display:block;font-size:6px;color:var(--muted);line-height:1.2;white-space:nowrap}
  @media (max-width:900px){.app-nav{display:none}}

  /* ---------- page ---------- */
  .pc-wrap{max-width:none;margin:0 auto;height:calc(100vh - 54px);overflow:auto;display:flex;flex-direction:column;padding:14px 18px 16px;
    background:
      radial-gradient(900px 600px at 16% 6%,#fbf7e9 0%,rgba(251,247,233,0) 58%),
      radial-gradient(820px 560px at 86% 84%,#f2f5e8 0%,rgba(242,245,232,0) 56%),
      linear-gradient(180deg,#e9efe2 0%,#dfe8dd 100%);
  }
  .pc-sec-title{font-family:var(--kai);font-size:17px;font-weight:800;display:flex;align-items:center;gap:7px;margin:0 0 10px}
  .pc-sec-title::before{content:"";width:4px;height:16px;border-radius:2px;background:var(--mustard);display:inline-block}
  .gcard{background:linear-gradient(175deg,#fdf7e9,#f6ecd6);border:1.5px solid var(--ink);border-radius:var(--radius);box-shadow:4px 5px 0 rgba(43,42,74,.13)}
  .sub{font-size:8.5px;color:var(--faint)}

  /* hero */
  .pc-hero{display:flex;align-items:center;gap:20px;padding:18px 20px;margin-bottom:14px;flex-wrap:wrap}
  .pc-avatar{width:76px;height:76px;border-radius:22px;background:linear-gradient(150deg,#f4a67c,#d4504c);border:2px solid var(--ink);display:grid;place-items:center;color:#fff;font-family:var(--kai);font-size:34px;font-weight:800;box-shadow:3px 4px 0 rgba(43,42,74,.16);flex:0 0 auto}
  .pc-id{flex:1;min-width:220px}
  .pc-name{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
  .pc-name b{font-family:var(--kai);font-size:25px;font-weight:800}
  .pc-lv{font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:.5px;color:#8a6420;background:#f8ecc9;border:1px solid #dcbf82;border-radius:999px;padding:3px 9px}
  .pc-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
  .pc-tag{font-size:8px;font-weight:800;color:var(--ink-2);background:rgba(255,250,240,.85);border:1px solid rgba(43,42,74,.22);border-radius:999px;padding:2px 8px}
  .pc-tag.hot{color:var(--coral-2);border-color:rgba(178,58,51,.4);background:rgba(178,58,51,.08)}
  .pc-meta{font-size:9px;color:var(--muted);margin-top:8px;line-height:1.7}
  .pc-stats{display:flex;gap:8px;flex-wrap:wrap}
  .pc-stat{min-width:80px;text-align:center;padding:9px 12px;border:1.4px solid rgba(43,42,74,.2);border-radius:10px;background:rgba(255,250,240,.7)}
  .pc-stat b{display:block;font-family:var(--latin);font-size:19px;font-weight:900;color:var(--ink)}
  .pc-stat small{font-size:8px;color:var(--muted)}
  .pc-hero-acts{display:flex;flex-direction:column;gap:7px;flex:0 0 auto}
  .btn-main{height:32px;padding:0 16px;border-radius:8px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#FFF9E8,#F1CF83);font-size:10px;font-weight:900;color:var(--ink);box-shadow:2px 3px 0 rgba(43,42,74,.16)}
  .btn-ghost{height:32px;padding:0 16px;border-radius:8px;border:1.5px solid rgba(43,42,74,.3);background:rgba(255,250,240,.8);font-size:10px;font-weight:800;color:var(--ink-2);text-decoration:none;display:grid;place-items:center}
  .btn-ghost:hover{background:#fbe8bf}

  /* layout */
  .pc-grid{display:grid;grid-template-columns:300px 1fr;gap:14px;align-items:stretch;flex:1 1 auto;min-height:0}
  .pc-side{display:flex;flex-direction:column;gap:14px;min-height:0}
  .pc-main{display:flex;flex-direction:column;gap:14px;min-height:0}

  /* course list */
  .pc-courses{padding:14px 14px 10px;display:flex;flex-direction:column;min-height:0;flex:1 1 auto;overflow:auto}
  .pc-course{display:flex;align-items:center;gap:9px;padding:8px 6px;border-bottom:1px dashed rgba(43,42,74,.12)}
  .pc-course:last-child{border-bottom:none}
  .pc-course i{width:9px;height:9px;border-radius:3px;flex:0 0 auto;border:1px solid rgba(43,42,74,.3)}
  .pc-course-main{flex:1;min-width:0}
  .pc-course-main b{display:block;font-size:10.5px;font-weight:800}
  .pc-course-main small{display:block;font-size:7.5px;color:var(--muted);margin-top:1px}
  .pc-course-bar{width:62px;flex:0 0 auto}
  .pc-course-bar em{display:block;font-style:normal;font-family:var(--latin);font-size:7px;font-weight:800;color:var(--coral-2);text-align:right;margin-bottom:2px}
  .pc-course-bar span{display:block;height:5px;border-radius:99px;background:rgba(43,42,74,.1);overflow:hidden}
  .pc-course-bar span i{display:block;height:100%;border-radius:99px;border:none}

  /* settings */
  .pc-set{padding:14px}
  .pc-switch-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 2px;border-bottom:1px dashed rgba(43,42,74,.12)}
  .pc-switch-row:last-of-type{border-bottom:none}
  .pc-switch-row b{font-size:10px;font-weight:700}
  .pc-switch-row small{display:block;font-size:7.5px;color:var(--faint);margin-top:1px}
  .pc-switch{width:34px;height:19px;border-radius:99px;background:rgba(43,42,74,.16);border:1px solid rgba(43,42,74,.2);position:relative;flex:0 0 auto;transition:.18s}
  .pc-switch::after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#fffdf4;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:.18s}
  .pc-switch.on{background:#6f8f5f;border-color:#5a7a4b}
  .pc-switch.on::after{left:17px}
  .pc-set-btns{display:flex;gap:7px;margin-top:11px;flex-wrap:wrap}
  .pc-set-btns button,.pc-set-btns a{flex:1;min-width:96px;height:30px;border-radius:7px;border:1.4px solid rgba(43,42,74,.26);background:rgba(255,250,240,.8);font-size:9px;font-weight:800;color:var(--ink-2);display:grid;place-items:center;text-decoration:none}
  .pc-set-btns button:hover,.pc-set-btns a:hover{background:#fbe8bf}
  .pc-set-btns .danger{color:var(--coral-2);border-color:rgba(178,58,51,.4);background:rgba(178,58,51,.07)}

  /* timetable */
  .pc-tt{padding:14px 16px 16px;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
  .pc-tt-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:11px}
  .pc-tt-title{font-family:var(--kai);font-size:17px;font-weight:800;display:flex;align-items:center;gap:7px}
  .pc-tt-title::before{content:"";width:4px;height:16px;border-radius:2px;background:var(--mustard)}
  .pc-week-nav{display:flex;align-items:center;gap:5px;margin-left:auto}
  .pc-week-nav button{width:26px;height:26px;border-radius:7px;border:1.4px solid rgba(43,42,74,.26);background:rgba(255,250,240,.8);font-size:11px;font-weight:900;color:var(--ink-2);line-height:1}
  .pc-week-nav button:hover{background:#fbe8bf}
  .pc-week-label{font-family:var(--latin);font-size:8.5px;font-weight:800;color:var(--ink-2);background:rgba(223,166,62,.16);border:1px solid rgba(223,166,62,.5);border-radius:999px;padding:4px 10px;white-space:nowrap}
  .pc-week-today{margin-left:auto;font-size:8px;font-weight:800;color:var(--muted)}
  .pc-tt-scroll{overflow:auto;flex:1 1 auto;min-height:0}
  .pc-tt-grid{display:grid;grid-template-columns:66px repeat(7,minmax(96px,1fr));grid-template-rows:auto repeat(4,1fr);gap:5px;min-width:790px;height:100%;min-height:300px}
  .pc-tt-corner{font-size:7.5px;color:var(--faint);display:grid;place-items:center;font-weight:800;letter-spacing:.5px}
  .pc-day{text-align:center;padding:6px 4px;border-radius:8px;border:1.4px solid rgba(43,42,74,.14);background:rgba(255,250,240,.55)}
  .pc-day b{display:block;font-size:9.5px;font-weight:800;color:var(--ink-2)}
  .pc-day small{display:block;font-size:7px;color:var(--faint);margin-top:1px}
  .pc-day.today{background:var(--ink);border-color:var(--ink);color:#fff8e9}
  .pc-day.today b{color:#fff8e9}
  .pc-day.today small{color:#ffebc7}
  .pc-slot{display:flex;flex-direction:column;justify-content:center;gap:1px;padding:2px 4px;border-radius:7px;background:rgba(255,250,240,.5);border:1px dashed rgba(43,42,74,.14)}
  .pc-slot b{font-size:8px;font-weight:800;color:var(--ink-2)}
  .pc-slot small{font-size:6.5px;color:var(--faint);font-family:var(--latin)}
  .pc-cell{min-height:0;border-radius:8px;padding:3px}
  .pc-cell.empty{border:1px dashed rgba(43,42,74,.12);background:rgba(255,250,240,.35)}
  .pc-cls{height:100%;border-radius:8px;padding:6px 7px;border:1.4px solid rgba(43,42,74,.4);color:#fff8e9;display:flex;flex-direction:column;justify-content:center;gap:2px;box-shadow:1.5px 2px 0 rgba(43,42,74,.14);cursor:default}
  .pc-cls b{font-size:9.5px;font-weight:800;line-height:1.25}
  .pc-cls small{font-size:7px;opacity:.9;line-height:1.3}
  .pc-cls.quiet{color:var(--ink-2);background:rgba(255,250,240,.85)!important;border-style:dashed}

  /* goals + timeline */
  .pc-right-bottom{display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:0 0 auto}
  .pc-goal{padding:14px}
  .pc-goal-row{margin-bottom:10px}
  .pc-goal-row:last-child{margin-bottom:0}
  .pc-goal-row header{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px}
  .pc-goal-row b{font-size:9.5px;font-weight:800}
  .pc-goal-row em{font-style:normal;font-family:var(--latin);font-size:8px;font-weight:800;color:var(--coral-2)}
  .pc-goal-row span{display:block;height:7px;border-radius:99px;background:rgba(43,42,74,.1);overflow:hidden}
  .pc-goal-row span i{display:block;height:100%;border-radius:99px}
  .pc-feed{padding:14px}
  .pc-feed-item{display:flex;gap:9px;padding:7px 0;border-bottom:1px dashed rgba(43,42,74,.12)}
  .pc-feed-item:last-child{border-bottom:none}
  .pc-feed-dot{width:8px;height:8px;border-radius:50%;background:var(--mustard);border:1px solid rgba(43,42,74,.35);margin-top:4px;flex:0 0 auto}
  .pc-feed-item b{display:block;font-size:9.5px;font-weight:700;line-height:1.45}
  .pc-feed-item small{display:block;font-size:7px;color:var(--faint);margin-top:1px}

  .pc-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:90;padding:9px 16px;border-radius:10px;background:rgba(43,42,74,.94);color:#fff8e9;font-size:10px;font-weight:700;box-shadow:0 14px 30px rgba(20,20,50,.3);animation:pop .2s ease-out}
  @keyframes pop{from{opacity:0;transform:translate(-50%,6px)}to{opacity:1;transform:translate(-50%,0)}}

  @media (max-width:1080px){
    .pc-grid{grid-template-columns:1fr}
    .pc-courses{flex:0 0 auto}
    .pc-tt{min-height:440px}
    .pc-right-bottom{grid-template-columns:1fr}
  }
  @media (max-width:620px){
    .pc-wrap{padding:12px 12px 26px}
    .pc-hero{padding:14px}
    .pc-stats{width:100%}
    .pc-stat{flex:1}
  }
</style>
</head>
<body>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 10a6 6 0 10-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10zM10 20a2 2 0 004 0"/></symbol>
</svg>

<header class="app-header">
  <div class="brand"><div class="logo">N</div><b>NeuMeta</b><span class="tag">WITH LUCKY</span></div>
  <nav class="app-nav">
    <a href="neufire-lucky-infinite-route.html">放学地图</a>
    <a href="neufire-learning-dungeon.html">学习副本</a>
    <a href="neufire-buddy-space.html">我的搭子</a>
    <a href="neufire-learning-profile.html">学习画像</a>
    <a href="neufire-message-center.html">消息中心</a>
    <a href="neufire-assistant.html">AI助手</a>
    <a class="active" href="neufire-profile-center.html">个人中心</a>
  </nav>
  <div class="header-right">
    <span class="week-chip">第 10 周 · 周四</span>
    <button class="round-btn" title="消息中心" onclick="location.href='neufire-message-center.html'"><svg class="ico"><use href="#i-bell"/></svg></button>
    <div class="user-chip"><div class="user-avatar">王</div><div class="user-meta"><b>王小雨</b><small>数据结构 2401 班</small></div></div>
  </div>
</header>

<main class="pc-wrap" id="app" v-cloak>

  <!-- hero -->
  <section class="gcard pc-hero">
    <div class="pc-avatar">王</div>
    <div class="pc-id">
      <div class="pc-name">
        <b>王小雨</b>
        <span class="pc-lv">LV.12 · 学习者</span>
      </div>
      <div class="pc-tags">
        <span class="pc-tag hot">🔥 连续打卡 7 天</span>
        <span class="pc-tag">数据结构 2401 班</span>
        <span class="pc-tag">2024 级</span>
        <span class="pc-tag">学号 2024310102</span>
      </div>
      <div class="pc-meta">专业：计算机科学与技术 · 本学期 6 门课 · 已解锁 12 座学习岛屿</div>
    </div>
    <div class="pc-stats">
      <div class="pc-stat"><b>{{ stats.points }}</b><small>学识</small></div>
      <div class="pc-stat"><b>{{ stats.done }}</b><small>完成任务</small></div>
      <div class="pc-stat"><b>{{ stats.badges }}</b><small>获得徽章</small></div>
      <div class="pc-stat"><b>{{ stats.days }}</b><small>连续打卡</small></div>
    </div>
    <div class="pc-hero-acts">
      <a class="btn-main" href="neufire-learning-dungeon.html" style="display:grid;place-items:center;text-decoration:none">去学习</a>
      <button class="btn-ghost" @click="toast('资料编辑为演示样式')">编辑资料</button>
    </div>
  </section>

  <div class="pc-grid">
    <!-- left column -->
    <aside class="pc-side">
      <section class="gcard pc-courses" style="margin-bottom:0">
        <h2 class="pc-sec-title">我的课程</h2>
        <div class="pc-course" v-for="c in courses" :key="c.id">
          <i :style="{background:c.color}"></i>
          <div class="pc-course-main">
            <b>{{ c.name }}</b>
            <small>{{ c.teacher }} · {{ c.schedule }}</small>
          </div>
          <div class="pc-course-bar">
            <em>{{ c.progress }}%</em>
            <span><i :style="{width:c.progress+'%',background:c.color}"></i></span>
          </div>
        </div>
      </section>

      <section class="gcard pc-set">
        <h2 class="pc-sec-title">账号与设置</h2>
        <div class="pc-switch-row" v-for="s in settings" :key="s.key">
          <div>
            <b>{{ s.label }}</b>
            <small>{{ s.note }}</small>
          </div>
          <button class="pc-switch" :class="{on:s.on}" @click="toggle(s)" :aria-label="s.label"></button>
        </div>
        <div class="pc-set-btns">
          <button @click="toast('修改密码为演示样式')">修改密码</button>
          <button class="danger" @click="toast('退出登录为演示样式')">退出登录</button>
        </div>
      </section>
    </aside>

    <!-- right column -->
    <div class="pc-main">
      <section class="gcard pc-tt">
        <div class="pc-tt-head">
          <div class="pc-tt-title">个人课表</div>
          <span class="pc-week-today">今天 · 周四 · 第 {{ weekOffset===0 ? 10 : 10+weekOffset }} 周</span>
          <div class="pc-week-nav">
            <button @click="shiftWeek(-1)" aria-label="上一周">‹</button>
            <span class="pc-week-label">{{ weekLabel }}</span>
            <button @click="shiftWeek(1)" aria-label="下一周">›</button>
          </div>
        </div>

        <div class="pc-tt-scroll">
          <div class="pc-tt-grid">
            <div class="pc-tt-corner">节次</div>
            <div class="pc-day" v-for="d in days" :key="d.name" :class="{today:d.today && weekOffset===0}">
              <b>{{ d.name }}</b>
              <small>{{ d.date }}</small>
            </div>

            <template v-for="(s,si) in slots" :key="s.name">
              <div class="pc-slot">
                <b>{{ s.name }}</b>
                <small>{{ s.time }}</small>
              </div>
              <div class="pc-cell" v-for="d in 7" :key="si+'-'+d" :class="{empty:!lessonAt(d-1,si)}">
                <div v-if="lessonAt(d-1,si)" class="pc-cls" :class="{quiet:lessonAt(d-1,si).quiet}"
                     :style="{background:lessonAt(d-1,si).color}">
                  <b>{{ lessonAt(d-1,si).name }}</b>
                  <small>{{ lessonAt(d-1,si).teacher }} · {{ lessonAt(d-1,si).room }}</small>
                </div>
              </div>
            </template>
          </div>
        </div>
      </section>

      <div class="pc-right-bottom">
        <section class="gcard pc-goal">
          <h2 class="pc-sec-title">本周目标</h2>
          <div class="pc-goal-row" v-for="g in goals" :key="g.label">
            <header><b>{{ g.label }}</b><em>{{ g.now }} / {{ g.total }}</em></header>
            <span><i :style="{width:Math.min(100,g.now/g.total*100)+'%',background:g.color}"></i></span>
          </div>
        </section>

        <section class="gcard pc-feed">
          <h2 class="pc-sec-title">最近动态</h2>
          <div class="pc-feed-item" v-for="(f,i) in feed" :key="i">
            <span class="pc-feed-dot"></span>
            <div>
              <b>{{ f.text }}</b>
              <small>{{ f.time }}</small>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>

  <div class="pc-toast" v-if="toastMsg">{{ toastMsg }}</div>
</main>

<script src="assets/nav-shell.js" defer></script>
<script>
const { createApp } = Vue;

createApp({
  data(){
    return {
      toastMsg:'',
      weekOffset:0,
      stats:{ points:'2,380', done:42, badges:9, days:7 },
      days:[
        {name:'周一',date:'12.01'},{name:'周二',date:'12.02'},{name:'周三',date:'12.03'},
        {name:'周四',date:'12.04',today:true},{name:'周五',date:'12.05'},{name:'周六',date:'12.06'},{name:'周日',date:'12.07'}
      ],
      slots:[
        {name:'1-2 节',time:'08:00-09:35'},
        {name:'3-4 节',time:'10:00-11:35'},
        {name:'5-6 节',time:'14:00-15:35'},
        {name:'7-8 节',time:'16:00-17:35'}
      ],
      lessons:[
        {day:0,slot:0,name:'数据结构',teacher:'李老师',room:'A302',color:'#b23a33'},
        {day:0,slot:1,name:'高等数学',teacher:'赵老师',room:'B201',color:'#6f8f5f'},
        {day:1,slot:1,name:'算法设计',teacher:'徐老师',room:'A305',color:'#4f7d8c'},
        {day:1,slot:2,name:'大学英语',teacher:'Amy',room:'C102',color:'#c4704f'},
        {day:1,slot:3,name:'软件工程',teacher:'吴老师',room:'A210',color:'#9a6b4f'},
        {day:2,slot:0,name:'大学物理',teacher:'郭老师',room:'B305',color:'#4d6a8a'},
        {day:2,slot:1,name:'操作系统',teacher:'秦老师',room:'A401',color:'#6b7f4a'},
        {day:3,slot:0,name:'概率论',teacher:'孙老师',room:'B108',color:'#7b6a8f'},
        {day:3,slot:2,name:'数据库系统',teacher:'周老师',room:'A402',color:'#dfa63e'},
        {day:3,slot:3,name:'毛概',teacher:'郑老师',room:'C201',color:'#8f6a9e'},
        {day:4,slot:0,name:'计算机网络',teacher:'何老师',room:'A306',color:'#5d8a7a'},
        {day:4,slot:3,name:'体育',teacher:'马老师',room:'体育馆',color:'#a8752e'},
        {day:5,slot:1,name:'自习 · 图书馆',teacher:'自由安排',room:'3F 自习区',color:'#e8dcc4',quiet:true}
      ],
      courses:[
        {id:'ds',name:'数据结构',teacher:'李老师',schedule:'周一 1-2 节',progress:72,color:'#b23a33'},
        {id:'os',name:'操作系统',teacher:'秦老师',schedule:'周三 3-4 节',progress:48,color:'#6b7f4a'},
        {id:'db',name:'数据库系统',teacher:'周老师',schedule:'周四 5-6 节',progress:36,color:'#dfa63e'},
        {id:'algo',name:'算法设计',teacher:'徐老师',schedule:'周二 3-4 节',progress:64,color:'#4f7d8c'},
        {id:'net',name:'计算机网络',teacher:'何老师',schedule:'周五 1-2 节',progress:30,color:'#5d8a7a'},
        {id:'eng',name:'大学英语',teacher:'Amy',schedule:'周二 5-6 节',progress:80,color:'#c4704f'}
      ],
      settings:[
        {key:'msg',label:'消息通知',note:'任务、奖励与系统公告',on:true},
        {key:'daily',label:'每日学习提醒',note:'每天 19:30 提醒今天还没完成的事',on:true},
        {key:'course',label:'课程提醒',note:'上课前 15 分钟提醒',on:false},
        {key:'weekly',label:'学习周报',note:'每周日晚推送本周学习报告',on:true}
      ],
      goals:[
        {label:'本周完成任务',now:4,total:6,color:'#b23a33'},
        {label:'累计学习时长（小时）',now:9,total:12,color:'#4f7d8c'},
        {label:'连续打卡天数',now:7,total:10,color:'#6f8f5f'}
      ],
      feed:[
        {text:'完成「第三章 图 · 课后习题」，获得 +10 学识',time:'今天 16:42'},
        {text:'连续打卡第 7 天，解锁「早起鸟」徽章',time:'今天 08:12'},
        {text:'在「数据结构」副本解锁第 3 个章节',time:'昨天 21:05'},
        {text:'与小石的好感度提升到 Lv.4',time:'昨天 19:30'},
        {text:'收到「课程提醒」：周四 14:00 数据库系统',time:'周三 13:45'}
      ]
    };
  },
  computed:{
    weekLabel(){
      const n=10+this.weekOffset;
      return n===10?'第 10 周 · 本周':('第 '+n+' 周');
    }
  },
  methods:{
    lessonAt(day,slot){
      return this.lessons.find(l=>l.day===day&&l.slot===slot)||null;
    },
    shiftWeek(d){
      if(this.weekOffset+d<-4||this.weekOffset+d>8)return;
      this.weekOffset+=d;
      this.toast(d>0?'已切换到下一周（演示）':'已切换到上一周（演示）');
    },
    toggle(s){
      s.on=!s.on;
      this.toast(s.label+(s.on?'已开启':'已关闭'));
    },
    toast(msg){
      this.toastMsg=msg;
      clearTimeout(this._t);
      this._t=setTimeout(()=>{this.toastMsg='';},1800);
    }
  }
}).mount('#app');
</script>
</body>
</html>
`;
