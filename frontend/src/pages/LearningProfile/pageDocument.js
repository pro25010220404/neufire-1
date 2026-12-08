export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · 学习画像</title>
<script src="_vendor/vue.global.prod.js"></script>
<style>
  :root{
    --paper:#f4e8d2; --paper-2:#ead9bc; --paper-3:#fdf7e9;
    --ink:#2b2a4a; --ink-2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --coral:#b23a33; --coral-2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --latin:'Segoe UI','Inter',sans-serif; --hand:'Segoe Print','Comic Sans MS',cursive;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
    --line:#2b2a4a;
    --sage:#8fa57a; --sage-l:#dce7d3;
    --clay:#b23a33; --clay-l:#f4dfd2;
    --sky-l:#d9e4ea;
    --sun-l:#fbefcf;
    --lilac-l:#e5ddef;
    --shade:#e7d6bc;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{min-height:100%}
  body{font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;color:var(--ink);
    background:radial-gradient(900px 560px at 80% -8%,#fbf3e2 0%,rgba(251,243,226,0) 60%),#f4e8d2;
    min-height:100vh;-webkit-font-smoothing:antialiased}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  svg{display:block}
  [v-cloak]{display:none!important}

  /* ===== 与其他页面一致的深色页眉 ===== */
  .app-header{position:relative;z-index:60;height:54px;display:flex;align-items:center;gap:20px;padding:0 20px;background:var(--ink);color:#fff8e9;box-shadow:0 1px 0 rgba(0,0,0,.18)}
  .app-header .brand{display:flex;align-items:center;gap:8px;flex-shrink:0}
  .app-header .logo{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#f2a17a,#e27448);border:1.5px solid rgba(255,255,255,.75);color:#fff;font-family:var(--latin);font-weight:800;font-size:15px;transform:rotate(-3deg);box-shadow:none}
  .app-header .brand b{font-family:var(--latin);font-size:16px;font-weight:800;letter-spacing:-.3px;color:#fff8e9}
  .app-header .brand .tag{font-family:var(--latin);font-size:6px;font-weight:700;letter-spacing:.8px;color:#ffebc7;background:rgba(255,250,240,.13);border:1px solid rgba(255,250,240,.28);border-radius:999px;padding:2px 6px}
  .app-header .app-nav{display:flex;align-items:center;justify-content:center;gap:26px;flex:1}
  .app-header .app-nav a{position:relative;font-size:11.5px;color:rgba(255,248,233,.7);padding:6px 1px;text-decoration:none;white-space:nowrap}
  .app-header .app-nav a:hover{color:#fff}
  .app-header .app-nav a.active{color:#fff;font-weight:700}
  .app-header .app-nav a.active::after{content:"";position:absolute;left:50%;bottom:-2px;width:4px;height:4px;border-radius:50%;background:var(--mustard);transform:translateX(-50%)}
  .app-header .header-right{display:flex;align-items:center;gap:7px;flex-shrink:0}
  .app-header .week-chip{font-family:var(--latin);font-size:7px;font-weight:700;letter-spacing:.5px;color:#ffebc7;background:rgba(255,250,240,.12);border:1px solid rgba(255,250,240,.25);border-radius:999px;padding:4px 8px;white-space:nowrap}
  .app-header .round-btn{width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:rgba(255,248,233,.92);color:var(--ink);border:1px solid rgba(255,255,255,.4);position:relative;box-shadow:0 3px 9px rgba(10,10,40,.18)}
  .app-header .ico{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
  .app-header .round-btn .dot{position:absolute;top:6px;right:6px;width:5px;height:5px;border-radius:50%;background:var(--coral);border:1px solid var(--paper)}
  .app-header .user-chip{display:flex;align-items:center;gap:6px;background:rgba(255,248,233,.95);color:var(--ink);border-radius:999px;padding:3px 9px 3px 3px}
  .app-header .user-avatar{width:24px;height:24px;border-radius:50%;background:linear-gradient(145deg,#f2a17a,#d45a55);display:grid;place-items:center;color:#fff;font-size:10px;font-weight:800}
  .app-header .user-meta b{display:block;font-size:9px;font-weight:800;line-height:1.2}
  .app-header .user-meta small{display:block;font-size:6px;color:var(--muted);line-height:1.2;white-space:nowrap}

  /* ===== 页面容器 ===== */
  .profile-shell{min-height:calc(100vh - 54px);padding:18px 20px 30px;overflow-x:hidden}
  .profile-page{position:relative;max-width:1360px;margin:0 auto;padding:16px 16px 22px;border-radius:20px;border:1.6px solid var(--ink);
    background-color:var(--paper);background-image:
      linear-gradient(rgba(43,42,74,.05) 1px,transparent 1px),
      linear-gradient(90deg,rgba(43,42,74,.05) 1px,transparent 1px);
    background-size:20px 20px;box-shadow:6px 7px 0 rgba(43,42,74,.12),0 18px 34px rgba(58,40,20,.12)}

  /* 顶部三角彩旗 */
  .pf-bunting{display:flex;gap:6px;margin:0 0 14px;padding-top:7px;border-top:2px dashed rgba(43,42,74,.4)}
  .pf-bunting i{width:13px;height:17px;clip-path:polygon(0 0,100% 0,50% 100%);filter:drop-shadow(1px 0 0 var(--ink)) drop-shadow(-1px 0 0 var(--ink)) drop-shadow(0 1px 0 var(--ink))}
  .pf-bunting i:nth-child(6n+1){background:#f0a06a}
  .pf-bunting i:nth-child(6n+2){background:#8fc7e8}
  .pf-bunting i:nth-child(6n+3){background:#a9c6a4}
  .pf-bunting i:nth-child(6n+4){background:#e9b84b}
  .pf-bunting i:nth-child(6n+5){background:#c9b3e6}
  .pf-bunting i:nth-child(6n){background:#e2836f}

  /* 页头 */
  .pf-head{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:14px}
  .pf-eyebrow{margin:0 0 6px;font-family:var(--latin);font-size:10px;letter-spacing:2.4px;font-weight:800;color:var(--coral)}
  .pf-head h1{position:relative;z-index:0;display:inline-block;font-family:var(--kai);font-size:28px;font-weight:800;letter-spacing:.04em;margin:0 0 6px;color:var(--ink)}
  .pf-head h1::after{content:"";position:absolute;left:0;right:-8px;bottom:0;height:7px;border-radius:99px;background:var(--mustard);opacity:.75;transform:rotate(-1.2deg);z-index:-1}
  .pf-head .sub{margin:0;font-size:12.5px;color:var(--muted)}
  .pf-stamp{font-family:var(--hand);font-size:10px;color:var(--coral-2);border:1.4px dashed rgba(178,58,51,.45);border-radius:8px;padding:5px 10px;transform:rotate(2deg);background:rgba(253,247,233,.5)}

  /* 两栏 */
  .pf-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
  .pf-panel{display:flex;flex-direction:column;gap:12px;padding:12px;border-radius:22px;background:var(--paper-2);box-shadow:0 10px 24px rgba(58,40,20,.1)}

  /* 卡片 */
  .pf-card{background:linear-gradient(175deg,#fffaf0,#fbf3e2);border:1.6px solid var(--ink);border-radius:16px;padding:14px;box-shadow:4px 4px 0 var(--shade),0 8px 18px rgba(58,40,20,.08)}
  .pf-card-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:10px}
  .pf-card-head h3{font-family:var(--kai);font-size:16px;font-weight:800;letter-spacing:.04em;color:var(--ink)}
  .pf-card-head h3::after{content:"";display:block;width:26px;height:3px;margin-top:4px;border-radius:2px;background:var(--mustard)}
  .pf-card-head span{font-family:var(--latin);font-size:9.5px;color:var(--faint)}
  .pf-card-head span b{color:var(--coral-2)}

  /* 课程筛选 */
  .pf-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
  .pf-tabs-sm{margin-bottom:6px}
  .pf-tab{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1.5px solid var(--ink);background:var(--paper-3);color:var(--ink-2);font-size:10.5px;box-shadow:2px 2px 0 rgba(43,42,74,.13);transition:transform .12s,box-shadow .12s,background .12s}
  .pf-tab::before{content:"";width:6px;height:6px;border-radius:50%;background:#d3c1a4}
  .pf-tab:hover{transform:translateY(-1px);box-shadow:2px 3px 0 rgba(43,42,74,.17)}
  .pf-tab.active{background:linear-gradient(135deg,#f6d58a,var(--mustard));color:var(--ink);font-weight:800}
  .pf-tab.active::before{background:var(--coral)}

  /* 学习特征 */
  .pf-feature-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .pf-feature{display:flex;gap:9px;align-items:flex-start;padding:9px;border:1.5px solid rgba(43,42,74,.55);border-radius:13px;background:rgba(253,247,233,.75);box-shadow:2px 2px 0 rgba(43,42,74,.08)}
  .pf-f-ico{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:15px;flex:none;border:1.5px solid var(--ink)}
  .pf-f-ico.o{background:var(--clay-l)}
  .pf-f-ico.b{background:var(--sky-l)}
  .pf-f-ico.g{background:var(--sage-l)}
  .pf-f-ico.p{background:var(--lilac-l)}
  .pf-feature b{display:block;font-size:12px;color:var(--ink)}
  .pf-feature p{margin:2px 0 0;font-size:10.5px;color:var(--muted);line-height:1.55}

  .pf-note{margin:10px 0 0;padding:10px 12px;border-radius:11px;border:1.5px dashed #b9945a;background:var(--sun-l);font-size:11px;line-height:1.7;color:#6e5a44}
  .pf-note b{color:var(--coral-2)}

  /* 知识点掌握度 */
  .pf-mastery{display:flex;align-items:center;gap:12px;flex-wrap:wrap;width:100%;justify-content:center}
  .pf-radar{width:232px;flex:none}
  .pf-radar svg{display:block;width:100%;height:auto}
  .pf-legend{list-style:none;margin:0;padding:0;flex:1;min-width:150px;display:grid;gap:6px}
  .pf-legend li{display:flex;align-items:center;gap:6px;font-size:10.5px;color:var(--muted)}
  .pf-legend li i{width:7px;height:7px;border-radius:50%;background:var(--sage);border:1px solid var(--ink);flex:none}
  .pf-legend li span{flex:1;color:var(--ink-2)}
  .pf-legend li b{font-family:var(--latin);color:#4f6a43}

  /* 徽章墙 */
  .pf-badge-wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px}
  .pf-badge{position:relative;padding:7px 4px 8px;border-radius:13px;border:1.5px solid rgba(43,42,74,.6);background:rgba(253,247,233,.8);text-align:center;box-shadow:2px 2px 0 rgba(43,42,74,.1);transition:transform .16s,box-shadow .16s}
  .pf-badge:hover{transform:translateY(-2px) rotate(-1.5deg);box-shadow:5px 7px 0 rgba(43,42,74,.15)}
  .pf-badge b{display:block;font-size:10px;color:var(--ink)}
  .pf-badge>span{display:block;font-family:var(--latin);font-size:8.5px;color:var(--faint);margin-top:2px}
  .pf-medal{position:relative;width:54px;height:54px;margin:0 auto 5px;border-radius:14px;overflow:hidden;background:var(--paper-3);border:1.5px solid var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.12)}
  .pf-medal img{display:block;width:100%;height:100%;object-fit:cover}
  .pf-badge:not(.locked):hover .pf-medal{border-color:var(--coral-2);box-shadow:3px 3px 0 rgba(43,42,74,.18)}
  .pf-badge.locked{background:#f2e9da;border-color:#8c7a66}
  .pf-badge.locked .pf-medal{border-color:#8c7a66;box-shadow:none}
  .pf-badge.locked .pf-medal img{filter:grayscale(1);opacity:.35}
  .pf-badge.locked .pf-medal::after{content:"🔒";position:absolute;inset:0;display:grid;place-items:center;font-size:16px;background:rgba(253,247,233,.32)}
  .pf-badge.locked b,.pf-badge.locked>span{color:#ad9c87}

  /* 徽章弹窗 */
  .pf-modal-mask{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:24px;background:rgba(43,42,74,.42);backdrop-filter:blur(3px)}
  .pf-modal{position:relative;width:min(360px,92vw);padding:20px 20px 18px;border-radius:18px;border:1.8px solid var(--ink);background:linear-gradient(175deg,#fffaf0,#f7ecd6);box-shadow:8px 9px 0 rgba(43,42,74,.22),0 26px 50px rgba(40,30,20,.28);text-align:center}
  .pf-modal::before{content:"";position:absolute;top:-8px;left:50%;width:82px;height:16px;transform:translateX(-50%) rotate(-2deg);background:rgba(223,166,62,.5);border:1px solid rgba(43,42,74,.2);border-radius:2px}
  .pf-modal-medal{width:72px;height:72px;margin:4px auto 10px;border-radius:16px;overflow:hidden;border:1.6px solid var(--ink);box-shadow:3px 3px 0 rgba(43,42,74,.14);background:var(--paper-3)}
  .pf-modal-medal img{display:block;width:100%;height:100%;object-fit:cover}
  .pf-modal.locked .pf-modal-medal img{filter:grayscale(1);opacity:.4}
  .pf-modal h4{font-family:var(--kai);font-size:18px;font-weight:800;color:var(--ink);margin-bottom:5px}
  .pf-modal p{font-size:11.5px;line-height:1.7;color:var(--muted)}
  .pf-modal-note{margin:10px 0 0;padding:8px 12px;border-radius:10px;background:var(--sun-l);border:1.5px dashed #b9945a;font-size:11px;color:#6e5a44}
  .pf-modal-close{position:absolute;top:8px;right:10px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:15px;line-height:1;color:var(--ink-2);background:rgba(43,42,74,.06);border:1px solid rgba(43,42,74,.2)}
  .pf-modal-close:hover{background:rgba(43,42,74,.14)}
  .modal-enter-active,.modal-leave-active{transition:opacity .18s ease}
  .modal-enter-from,.modal-leave-to{opacity:0}

  @media (max-width:1180px){
    .pf-layout{grid-template-columns:1fr}
  }
  @media (max-width:1040px){
    .app-header .app-nav{display:none}
  }
  @media (max-width:700px){
    .profile-shell{padding:12px 10px 22px}
    .pf-feature-grid{grid-template-columns:1fr}
    .pf-head h1{font-size:23px}
    .pf-stamp{display:none}
  }
</style>
<link rel="stylesheet" href="assets/nav-shell.css">
</head>
<body>
<svg style="position:absolute;width:0;height:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 10a6 6 0 10-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10zM10 20a2 2 0 004 0"/></symbol>
</svg>

<header class="app-header">
  <div class="brand"><div class="logo">N</div><b>NeuMeta</b><span class="tag">WITH LUCKY</span></div>
  <nav class="app-nav">
    <a href="neufire-lucky-infinite-route.html">旅行地图</a>
    <a href="neufire-learning-dungeon.html">学习副本</a>
    <a href="neufire-buddy-space.html">同航伙伴</a>
    <a class="active" href="#">学习画像</a>
    <a href="neufire-message-center.html">消息中心</a>
    <a href="neufire-assistant.html">AI助手</a>
    <a href="neufire-profile-center.html">个人中心</a>
  </nav>
  <div class="header-right">
    <span class="week-chip">第 10 周 · 周五</span>
    <button class="round-btn" title="搜索"><svg class="ico"><use href="#i-search"/></svg></button>
    <button class="round-btn" title="消息中心" onclick="location.href='neufire-message-center.html'"><svg class="ico"><use href="#i-bell"/></svg><span class="dot"></span></button>
    <div class="user-chip"><div class="user-avatar">王</div><div class="user-meta"><b>王小雨</b><small>数据结构 2401 班</small></div></div>
  </div>
</header>

<div id="app" v-cloak>
<main class="profile-shell">
  <div class="profile-page">
    <div class="pf-bunting" aria-hidden="true">
      <i v-for="n in 12" :key="'flag'+n"></i>
    </div>

    <header class="pf-head">
      <div>
        <p class="pf-eyebrow">LEARNING PROFILE · MOCHI ACADEMY</p>
        <h1>学习画像</h1>
        <p class="sub">课程完成、掌握情况与学习特征，一页看懂本学期的你。</p>
      </div>
      <span class="pf-stamp">第 10 周 · 本学期第 68 天</span>
    </header>

    <div class="pf-layout">
      <section class="pf-panel">
        <section class="pf-card">
          <div class="pf-card-head">
            <h3>学习特征</h3>
            <span>基于近 30 天学习行为</span>
          </div>
          <div class="pf-feature-grid">
            <article class="pf-feature" v-for="f in features" :key="f.title">
              <span class="pf-f-ico" :class="f.tone">{{ f.emoji }}</span>
              <div><b>{{ f.title }}</b><p>{{ f.text }}</p></div>
            </article>
          </div>
          <p class="pf-note"><b>AI 观察</b>　最近三周任务平均得分 87 分，比学期初提升 9 分；图论与实验设计是当前短板，建议把实验设计拆成两次小任务提交。</p>
        </section>

        <section class="pf-card">
          <div class="pf-card-head">
            <h3>知识点掌握度</h3>
            <span>近 30 天 · {{ currentMastery.length }} 个维度</span>
          </div>
          <div class="pf-tabs pf-tabs-sm">
            <button v-for="name in tabNames" :key="'m-'+name" class="pf-tab"
              :class="{active:profileCourse===name}" @click="profileCourse=name">{{ tabLabel(name) }}</button>
          </div>
          <div class="pf-mastery">
            <div class="pf-radar" v-html="radarSvg(currentMastery)"></div>
            <ul class="pf-legend">
              <li v-for="item in currentMastery" :key="'leg-'+item[0]">
                <i></i><span>{{ item[0] }}</span><b>{{ item[1] }}%</b>
              </li>
            </ul>
          </div>
          <p class="pf-note"><b>掌握小结</b>　优势维度：{{ bestDim }}；待加强：{{ weakDim }}。</p>
        </section>
      </section>

      <section class="pf-panel">
        <section class="pf-card">
          <div class="pf-card-head">
            <h3>成长徽章墙</h3>
            <span>已点亮 <b>{{ badges.filter(b=>!b.locked).length }}</b> / {{ badges.length }}</span>
          </div>
          <div class="pf-badge-wall">
            <button v-for="b in badges" :key="b.name" class="pf-badge" :class="{locked:b.locked}" @click="openBadge(b)">
              <span class="pf-medal"><img :src="b.img" :alt="b.name" loading="lazy"></span>
              <b>{{ b.name }}</b><span>{{ b.locked ? '尚未解锁' : b.date+' 点亮' }}</span>
            </button>
          </div>
        </section>
      </section>
    </div>
  </div>
</main>

<transition name="modal">
  <div class="pf-modal-mask" v-if="modalBadge" @click.self="modalBadge=null">
    <div class="pf-modal" :class="{locked:modalBadge.locked}">
      <button class="pf-modal-close" title="关闭" @click="modalBadge=null">×</button>
      <div class="pf-modal-medal"><img :src="modalBadge.img" :alt="modalBadge.name"></div>
      <h4>{{ modalBadge.name }}</h4>
      <p>{{ modalBadge.desc }}。</p>
      <p class="pf-modal-note">{{ modalBadge.locked ? '继续完成学习任务即可解锁' : modalBadge.date+' 点亮' }}</p>
    </div>
  </div>
</transition>
</div>

<script>
const COURSE_STATS = [
  { name:'数据结构', avg:86, tasks:'8/9', mastery:82 },
  { name:'学术英语', avg:88, tasks:'6/6', mastery:90 },
  { name:'研究方法', avg:84, tasks:'5/6', mastery:76 },
  { name:'人工智能导论', avg:91, tasks:'4/4', mastery:94 }
];

const ALL_MASTERY = [
  ['链表与树',82],['图与最短路径',68],['文献阅读',90],
  ['实验设计',76],['学术写作',72],['代码实现',85]
];

const MASTERY_BY_COURSE = {
  '全部课程': ALL_MASTERY,
  '数据结构': [['链表与树',82],['图与最短路径',68],['排序与查找',88],['复杂度分析',80],['代码实现',85],['算法设计',78]],
  '学术英语': [['学术阅读',90],['学术写作',72],['听力理解',85],['口语表达',78],['词汇语法',88],['论文表达',74]],
  '研究方法': [['文献综述',84],['实验设计',76],['数据分析',80],['学术规范',86],['结果表达',74],['研究设计',82]],
  '人工智能导论': [['机器学习',90],['神经网络',86],['数据预处理',82],['模型评估',88],['伦理安全',92],['项目实践',80]]
};

const SHORT = {
  '链表与树':'链表树','图与最短路径':'图论','文献阅读':'文献','实验设计':'实验',
  '学术写作':'写作','代码实现':'代码','排序与查找':'排序','复杂度分析':'复杂度',
  '算法设计':'算法','学术阅读':'阅读','听力理解':'听力','口语表达':'口语',
  '词汇语法':'词汇','论文表达':'论文','文献综述':'综述','数据分析':'分析',
  '学术规范':'规范','结果表达':'表达','研究设计':'设计','机器学习':'ML',
  '神经网络':'神经网','数据预处理':'预处理','模型评估':'评估','伦理安全':'伦理',
  '项目实践':'实践'
};

const TAB_LABEL = { '全部课程':'全部', '人工智能导论':'人工智能' };

const FEATURES = [
  { emoji:'🌙', tone:'o', title:'专注高峰', text:'19:00 – 22:00 效率最高，适合攻克难题' },
  { emoji:'🎨', tone:'b', title:'学习风格', text:'视觉 + 动手实践型，偏好图解与代码实操' },
  { emoji:'🌱', tone:'g', title:'学习节奏', text:'稳定推进，日均专注 2.4 小时' },
  { emoji:'🔁', tone:'p', title:'复习习惯', text:'每周日晚回顾错题，平均 1 次 / 周' }
];

const BADGES = [
  { name:'连续 7 天', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/streak.png', desc:'连续 7 天完成每日学习打卡', date:'11-28' },
  { name:'首战告捷', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/first-win.png', desc:'完成第一个课程任务并提交', date:'11-06' },
  { name:'文献猎手', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/reader.png', desc:'累计完成 10 篇文献精读', date:'11-20' },
  { name:'算法新星', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/algo-star.png', desc:'数据结构课程掌握度达到 80%', date:'11-15' },
  { name:'百题斩', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/hundred.png', desc:'累计完成 100 道练习题', date:'11-26' },
  { name:'早鸟学习者', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/early-bird.png', desc:'连续 5 天在 8 点前开始学习', date:'11-18' },
  { name:'稳步成长', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/growth.png', desc:'本月任务得分较上月提升 5 分', date:'11-30' },
  { name:'课程通关', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/course-clear.png', desc:'人工智能导论全部任务完成', date:'12-01' },
  { name:'终极冒险家', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/ultimate.png', desc:'完成当天全部课程并领取终极宝箱', date:'', locked:true },
  { name:'全勤之星', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/perfect.png', desc:'连续 30 天完成每日学习打卡', date:'', locked:true },
  { name:'夜读猫头鹰', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/night-owl.png', desc:'在 23 点后完成 10 次学习', date:'', locked:true },
  { name:'知识大师', img:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/master.png', desc:'全部课程掌握度达到 95% 以上', date:'', locked:true }
];

Vue.createApp({
  data(){
    return {
      profileCourse:'全部课程',
      features:FEATURES,
      badges:BADGES,
      modalBadge:null
    };
  },
  computed:{
    tabNames(){ return ['全部课程', ...COURSE_STATS.map(c=>c.name)] },
    currentMastery(){ return MASTERY_BY_COURSE[this.profileCourse] || ALL_MASTERY },
    bestDim(){
      const sorted=[...this.currentMastery].sort((a,b)=>b[1]-a[1]);
      return \`\${sorted[0][0]} \${sorted[0][1]}%\`;
    },
    weakDim(){
      const sorted=[...this.currentMastery].sort((a,b)=>b[1]-a[1]);
      return sorted.slice(-2).map(([name,value])=>\`\${name} \${value}%\`).join('、');
    }
  },
  methods:{
    tabLabel(name){ return TAB_LABEL[name] || name },
    openBadge(b){ this.modalBadge=b },
    radarSvg(items){
      const n=items.length, cx=105, cy=100, R=58;
      const ang=i=>-Math.PI/2+(i*2*Math.PI)/n;
      const pt=(i,k)=>[cx+Math.cos(ang(i))*R*k, cy+Math.sin(ang(i))*R*k];
      const poly=k=>items.map((_,i)=>pt(i,k).map(v=>v.toFixed(1)).join(',')).join(' ');
      const grid=[0.33,0.66,1].map(k=>\`<polygon points="\${poly(k)}" fill="none" stroke="#dccbaa" stroke-width="1"/>\`).join('');
      const axes=items.map((_,i)=>{
        const [x,y]=pt(i,1);
        return \`<line x1="\${cx}" y1="\${cy}" x2="\${x.toFixed(1)}" y2="\${y.toFixed(1)}" stroke="#e6d7ba" stroke-width="1"/>\`;
      }).join('');
      const data=items.map((it,i)=>pt(i,Math.max(it[1],8)/100).map(v=>v.toFixed(1)).join(',')).join(' ');
      const dots=items.map((it,i)=>{
        const [x,y]=pt(i,it[1]/100);
        return \`<circle cx="\${x.toFixed(1)}" cy="\${y.toFixed(1)}" r="3" fill="#fffcf3" stroke="#2b2a4a" stroke-width="1.6"/>\`;
      }).join('');
      const labels=items.map((it,i)=>{
        const [x,y]=pt(i,1.3);
        const anchor=Math.abs(x-cx)<8?'middle':(x>cx?'start':'end');
        return \`<text x="\${x.toFixed(1)}" y="\${(y+3).toFixed(1)}" text-anchor="\${anchor}" font-size="8.5" fill="#7c7460">\${SHORT[it[0]]||it[0]}</text>\`;
      }).join('');
      return \`<svg viewBox="-10 0 230 200" role="img" aria-label="知识点掌握度雷达图">
        \${grid}\${axes}
        <polygon points="\${data}" fill="rgba(143,165,122,.42)" stroke="#2b2a4a" stroke-width="2" stroke-linejoin="round"/>
        \${dots}\${labels}
      </svg>\`;
    }
  }
}).mount('#app');
</script>
<script src="assets/nav-shell.js" defer></script>
</body>
</html>
`;
