export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Lucky 的放学地图绘本 · 翻翻乐</title>
<style>
  :root{
    --paper:#f6ecd8; --paper2:#efdfc2; --paper3:#fdf7e9;
    --ink:#2b2a4a; --ink2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --coral:#b23a33; --coral2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --latin:'Segoe UI','Inter',sans-serif;
    --hand:'Segoe Print','Bradley Hand','Comic Sans MS',cursive;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
    --dur:.9s;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{
    font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;
    color:var(--ink); overflow:hidden; -webkit-font-smoothing:antialiased;
    background:
      radial-gradient(closest-side at 50% 38%, #f0e5d0 0%, #e3d3b8 55%, #cdb896 100%);
    user-select:none;
  }
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}

  /* ── top chip ── */
  .topbar{position:fixed;top:16px;left:0;right:0;display:flex;justify-content:center;z-index:60;pointer-events:none}
  .chip{
    display:flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;
    background:rgba(43,42,74,.9);color:#fff8e9;border:1px solid rgba(255,255,255,.18);
    font-family:var(--latin);font-size:11px;font-weight:800;letter-spacing:.6px;
    box-shadow:0 6px 18px rgba(30,20,40,.28);
  }
  .chip i{width:7px;height:7px;border-radius:50%;background:var(--mustard)}
  .backlink{
    position:fixed;top:16px;left:16px;z-index:60;pointer-events:auto;text-decoration:none;
    font-size:12px;font-weight:700;color:var(--ink);background:rgba(253,247,233,.85);
    border:1.5px solid rgba(43,42,74,.28);border-radius:999px;padding:7px 12px;
    box-shadow:0 4px 12px rgba(60,40,20,.14);
  }
  .backlink:hover{background:#fff6df}

  /* ── stage ── */
  .stage{
    position:fixed;inset:0;display:grid;place-items:center;
    perspective:2600px;perspective-origin:50% 42%;
  }
  .desk-shadow{
    position:absolute;left:50%;top:50%;width:70%;height:38%;
    transform:translate(-50%,64%) rotateX(72deg);
    background:radial-gradient(closest-side, rgba(40,28,16,.42), rgba(40,28,16,0) 72%);
    filter:blur(6px);pointer-events:none;
  }

  .book{
    --bookW:min(94vw, 1160px, calc((100vh - 150px) * 1.9));
    position:relative;
    width:var(--bookW);
    height:calc(var(--bookW) / 1.9);
    transform-style:preserve-3d;
    transform:rotateX(7deg);
  }
  /* page edge stack (thickness) */
  .book::before{
    content:"";position:absolute;right:-7px;top:6px;bottom:-4px;width:14px;border-radius:0 5px 5px 0;
    background:repeating-linear-gradient(90deg,#e7d6b8 0 2px,#d8c5a3 2px 3px);
    transform:translateZ(-1px);box-shadow:2px 2px 6px rgba(60,40,20,.25);
  }
  /* faint spine crease */
  .book::after{
    content:"";position:absolute;left:50%;top:0;width:36px;height:100%;
    transform:translateX(-50%);pointer-events:none;z-index:3000;
    background:linear-gradient(90deg, rgba(60,40,20,0), rgba(60,40,20,.16) 42%, rgba(60,40,20,.16) 58%, rgba(60,40,20,0));
    opacity:.7;
  }

  /* base left page (intro) */
  .base-left{
    position:absolute;left:0;top:0;width:50%;height:100%;z-index:0;
    border-radius:10px 0 0 10px;overflow:hidden;
  }

  .leaf{
    position:absolute;left:50%;top:0;width:50%;height:100%;
    transform-origin:left center;transform-style:preserve-3d;
    transition:transform var(--dur) cubic-bezier(.45,.05,.2,1);
    will-change:transform;
  }
  .leaf.turned{transform:rotateY(-180deg)}

  .face{
    position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;
    overflow:hidden;border-radius:0 10px 10px 0;
    background:var(--paper3);
    box-shadow:0 10px 24px rgba(50,32,14,.22);
  }
  .face.back{transform:rotateY(180deg);border-radius:10px 0 0 10px}
  .face.front{box-shadow:inset 14px 0 20px -14px rgba(60,40,20,.35), 0 10px 24px rgba(50,32,14,.2)}
  .face.back{box-shadow:inset -14px 0 20px -14px rgba(60,40,20,.35), 0 10px 24px rgba(50,32,14,.2)}

  /* paper texture on pages */
  .page{position:absolute;inset:0;background:var(--paper3);overflow:hidden}
  .page::before{
    content:"";position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E");
  }

  /* ── map page (right) ── */
  .map-page{display:flex;flex-direction:column;justify-content:center;padding:5% 7%;gap:3.4%}
  .map-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex:0 0 auto}
  .map-journal{position:relative;transform:rotate(-1.3deg);flex:0 0 auto}
  .map-img{
    width:100%;display:block;border-radius:3px;background:#fff;
    border:6px solid #fffdf6;box-shadow:0 12px 24px rgba(60,40,20,.28);
  }
  .tape{position:absolute;width:20%;height:22px;background:rgba(223,166,62,.5);
    border:1px dashed rgba(120,90,30,.4);box-shadow:0 1px 2px rgba(0,0,0,.08)}
  .tape.tl{left:8%;top:-11px;transform:rotate(-7deg)}
  .tape.tr{right:8%;top:-11px;transform:rotate(6deg)}
  .map-info{line-height:1.05;flex:0 0 auto}
  .wk-text{font-family:var(--latin);font-size:clamp(10px,1.6vh,13px);font-weight:800;letter-spacing:2px;color:var(--coral);white-space:nowrap}
  .map-info .cn{font-family:var(--kai);font-size:clamp(20px,4.2vh,42px);font-weight:700;color:var(--ink);margin-top:2px}
  .map-info .en{font-family:var(--latin);font-size:clamp(10px,1.5vh,13px);font-weight:800;letter-spacing:3px;color:var(--ink2);margin-top:3px}
  .map-info .sub{font-size:clamp(10px,1.5vh,13px);color:var(--muted);margin-top:6px}
  .stamp{
    transform:rotate(-10deg);flex:0 0 auto;
    width:clamp(44px,6.6vh,66px);height:clamp(44px,6.6vh,66px);border-radius:50%;
    border:2.5px solid rgba(178,58,51,.7);color:rgba(178,58,51,.8);
    display:grid;place-items:center;text-align:center;font-family:var(--kai);
    font-size:clamp(10px,1.5vh,13px);font-weight:700;line-height:1.05;
    box-shadow:inset 0 0 0 3px rgba(178,58,51,.12);
  }
  .stamp b{font-family:var(--latin);font-size:clamp(12px,1.9vh,16px)}

  /* ── note page (left) ── */
  .note-page{padding:6% 8%;display:flex;flex-direction:column;
    background:
      repeating-linear-gradient(transparent 0 calc(3.4vh - 1px), rgba(43,42,74,.07) calc(3.4vh - 1px) 3.4vh),
      var(--paper3);
  }
  .note-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex:0 0 auto}
  .note-wk{font-family:var(--latin);font-size:12px;font-weight:800;letter-spacing:2px;color:var(--coral)}
  .note-city{font-family:var(--kai);font-size:clamp(28px,7vh,72px);font-weight:700;color:var(--ink);margin-top:6px;line-height:1}
  .note-en{font-family:var(--latin);font-size:clamp(10px,1.5vh,13px);font-weight:800;letter-spacing:2.5px;color:var(--ink2);margin-top:8px}
  .note-hand{font-family:var(--hand);font-size:clamp(13px,2.1vh,19px);color:var(--ink2);line-height:1.75;margin-top:auto;margin-bottom:auto}
  .note-sub{font-size:clamp(11px,1.6vh,14px);color:var(--muted)}
  .note-rule{height:1.5px;background:rgba(43,42,74,.18);margin:14px 0 10px;border-radius:2px}
  .postmark{transform:rotate(9deg);opacity:.55;color:var(--coral);flex:0 0 auto;width:clamp(46px,8.5vh,92px);height:clamp(46px,8.5vh,92px)}

  /* ── intro page ── */
  .intro-page{
    display:flex;flex-direction:column;justify-content:center;padding:9% 9%;gap:14px;
    background:
      radial-gradient(closest-side at 30% 20%, rgba(223,166,62,.16), transparent 70%),
      var(--paper3);
  }
  .intro-kicker{font-family:var(--latin);font-size:11px;font-weight:800;letter-spacing:2.5px;color:var(--coral)}
  .intro-title{font-family:var(--kai);font-size:clamp(28px,7.4vh,74px);font-weight:700;line-height:1.05;color:var(--ink)}
  .intro-line{width:64px;height:3px;background:var(--mustard);border-radius:3px;margin:2px 0}
  .intro-sub{font-size:clamp(12px,1.8vh,16px);color:var(--muted)}
  .intro-hint{font-family:var(--hand);font-size:clamp(12px,1.8vh,16px);color:var(--ink2);margin-top:8px}

  /* ── back cover (last note back) ── */
  .backcover{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;
    background:linear-gradient(160deg,#2b2a4a,#3a3862);color:#fff8e9}
  .backcover .bc-en{font-family:var(--latin);font-size:12px;letter-spacing:3px;font-weight:800;color:#ffebc7}
  .backcover .bc-cn{font-family:var(--kai);font-size:clamp(30px,5vh,50px);font-weight:700}
  .backcover .bc-s{font-size:11px;color:rgba(255,248,233,.7);letter-spacing:1px}

  /* ── HUD ── */
  .hud{position:fixed;left:0;right:0;bottom:20px;display:flex;align-items:center;justify-content:center;gap:16px;z-index:60}
  .navbtn{
    width:46px;height:46px;border-radius:50%;display:grid;place-items:center;
    background:rgba(253,247,233,.92);border:1.5px solid rgba(43,42,74,.25);
    color:var(--ink);box-shadow:0 6px 16px rgba(40,28,16,.2);transition:.15s;
  }
  .navbtn:hover{background:#fff6df;transform:translateY(-1px)}
  .navbtn:disabled{opacity:.35;cursor:default;transform:none}
  .navbtn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
  .counter{
    font-family:var(--latin);font-size:12px;font-weight:800;letter-spacing:1px;color:var(--ink2);
    background:rgba(253,247,233,.75);border:1px solid rgba(43,42,74,.16);border-radius:999px;
    padding:7px 14px;min-width:112px;text-align:center;
  }
  .counter b{color:var(--coral)}

  @media (max-width:560px){
    .map-page{padding:5% 6%}
    .book{--bookW:min(96vw, calc((100vh - 132px) * 1.62));height:calc(var(--bookW)/1.62)}
    .backlink{font-size:11px;padding:6px 10px}
  }
  .noanim .leaf{transition:none!important}
  @media (prefers-reduced-motion:reduce){ .leaf{transition-duration:.001s} }
</style>
</head>
<body>

<a class="backlink" href="neufire-lucky-infinite-route.html" title="返回放学地图">← 放学地图</a>
<div class="topbar"><div class="chip"><i></i>LUCKY'S AFTER SCHOOL ATLAS · 翻翻乐</div></div>

<div class="stage">
  <div class="desk-shadow"></div>
  <div class="book" id="book"></div>
</div>

<div class="hud">
  <button class="navbtn" id="prev" aria-label="上一页">
    <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>
  </button>
  <div class="counter" id="counter">— / —</div>
  <button class="navbtn" id="next" aria-label="下一页">
    <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
  </button>
</div>

<script>
/* ───────────────────────── 数据：一学期 16 个打卡地图 ───────────────────────── */
const MAPS = [
  { cn:'修仙',   city:'修仙界', en:'IMMORTAL REALM', country:'云海',      sub:'山门与丹霞',       src:'assets/maps/修仙.png',
    note:'云海之上，山门初开，丹霞把天都染成了赤金。' },
  { cn:'魔法',   city:'魔法界', en:'ARCANE REALM',   country:'星界',      sub:'法师与浮空城',     src:'assets/maps/魔法.png',
    note:'浮空城的钟声里，藏着一条会发光的咒语。' },
  { cn:'首尔',   city:'首尔',   en:'SEOUL',          country:'KOREA',     sub:'古宫与汉江',       src:'assets/maps/首尔.png',
    note:'从景福宫的石墙，一路走到汉江的风里。' },
  { cn:'雅典',   city:'雅典',   en:'ATHENS',         country:'GREECE',    sub:'卫城与爱琴海',     src:'assets/maps/雅典.png',
    note:'卫城的石柱把影子拉得很长，爱琴海蓝得发亮。' },
  { cn:'巴黎',   city:'巴黎',   en:'PARIS',          country:'FRANCE',    sub:'塞纳河与左岸手账', src:'assets/maps/巴黎.jpg',
    note:'塞纳河边吹风，左岸的咖啡馆把这页手账写满了。' },
  { cn:'川西',   city:'川西',   en:'WEST SICHUAN',   country:'CHINA',     sub:'雪山海子与彩林',   src:'assets/maps/川西.jpg',
    note:'雪山、海子和彩林，一路都是明信片。' },
  { cn:'伦敦',   city:'伦敦',   en:'LONDON',         country:'UK',        sub:'红色巴士与泰晤士河', src:'assets/maps/伦敦.jpg',
    note:'红色巴士驶过泰晤士河，雾气里都是故事。' },
  { cn:'悉尼',   city:'悉尼',   en:'SYDNEY',         country:'AUSTRALIA', sub:'歌剧院与海港风',   src:'assets/maps/悉尼.jpg',
    note:'歌剧院的白色贝壳，和海港咸咸的风。' },
  { cn:'冰岛',   city:'冰岛',   en:'ICELAND',        country:'ICELAND',   sub:'冰湖与极光',       src:'assets/maps/冰岛.jpg',
    note:'冰川与极光之间，世界安静得只剩心跳。' },
  { cn:'旧金山', city:'旧金山', en:'SAN FRANCISCO',  country:'USA',       sub:'金门大桥与叮叮车', src:'assets/maps/旧金山.jpg',
    note:'金门大桥的红，叮叮车摇过整条街。' },
  { cn:'青岛',   city:'青岛',   en:'QINGDAO',        country:'CHINA',     sub:'红瓦绿树与海风',   src:'assets/maps/青岛.jpg',
    note:'红瓦绿树，啤酒泡沫和海风一起上桌。' },
  { cn:'威海',   city:'威海',   en:'WEIHAI',         country:'CHINA',     sub:'雪后灯塔与海',     src:'assets/maps/威海.jpg',
    note:'雪落灯塔，海面白得像一张没写完的信纸。' },
  { cn:'夏威夷', city:'夏威夷', en:'HAWAII',         country:'USA',       sub:'威基基落日与海湾', src:'assets/maps/夏威夷.jpg',
    note:'威基基的落日，把海浪染成了橘子汽水。' },
  { cn:'游乐园', city:'游乐园', en:'AMUSEMENT PARK', country:'DREAMLAND', sub:'城堡、木马与烟花', src:'assets/maps/游乐园.jpg',
    note:'旋转木马转啊转，烟花在城堡上开成了花。' },
  { cn:'维也纳', city:'维也纳', en:'VIENNA',         country:'AUSTRIA',   sub:'夜色、马车与圆舞曲', src:'assets/maps/维也纳.jpg',
    note:'夜色的马车，载着圆舞曲慢慢地走。' },
  { cn:'佛罗伦萨', city:'佛罗伦萨', en:'FLORENCE',  country:'ITALY',     sub:'红顶、钟楼与落日', src:'assets/maps/佛罗伦萨.jpg',
    note:'红顶钟楼在落日里，像一幅文艺复兴的画。' },
];

const N = MAPS.length;
const pad = n => String(n).padStart(2,'0');
const book = document.getElementById('book');
const counterEl = document.getElementById('counter');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

/* ───────────────────────── 生成页面 ───────────────────────── */
function introHTML(){
  return \`<div class="page intro-page">
    <div class="intro-kicker">LUCKY'S AFTER SCHOOL ATLAS</div>
    <div class="intro-title">放学<br>地图绘本</div>
    <div class="intro-line"></div>
    <div class="intro-sub">一学期 · \${N} 座城市 · 翻翻乐</div>
    <div class="intro-hint">点击右侧翻页，慢慢翻 ✈︎</div>
  </div>\`;
}
function postmarkSVG(m){
  return \`<svg class="postmark" width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/>
    <text x="50" y="47" text-anchor="middle" font-family="KaiTi,serif" font-size="15" fill="currentColor">\${m.cn}</text>
    <text x="50" y="63" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="7" letter-spacing="1.5" fill="currentColor">\${m.en}</text>
  </svg>\`;
}
function mapPageHTML(m, i){
  return \`<div class="page map-page">
    <div class="map-top">
      <div class="wk-text">WEEK \${pad(i+1)} · 打卡</div>
      <div class="stamp">打卡<br><b>\${pad(i+1)}</b></div>
    </div>
    <div class="map-journal">
      <span class="tape tl"></span><span class="tape tr"></span>
      <img class="map-img" src="\${m.src}" alt="\${m.city} 打卡地图">
    </div>
    <div class="map-info">
      <div class="cn">\${m.cn}</div>
      <div class="en">\${m.en}</div>
      <div class="sub">\${m.country} · \${m.sub}</div>
    </div>
  </div>\`;
}
function notePageHTML(m, i){
  return \`<div class="page note-page">
    <div class="note-top">
      <div class="note-wk">WEEK \${pad(i+1)} · NOTE</div>
      \${postmarkSVG(m)}
    </div>
    <div class="note-city">\${m.cn}</div>
    <div class="note-en">\${m.en} · \${m.country}</div>
    <div class="note-rule"></div>
    <div class="note-hand">\${m.note}</div>
    <div class="note-sub">\${m.sub}</div>
  </div>\`;
}
function backCoverHTML(){
  return \`<div class="page backcover">
    <div class="bc-cn">放学地图绘本</div>
    <div class="bc-en">THE SEMESTER IS A JOURNEY</div>
    <div class="bc-s">— \${N} 座城市，慢慢翻完 —</div>
  </div>\`;
}

const el = html => { const d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstChild; };

/* base left intro page */
book.appendChild(el(\`<div class="base-left">\${introHTML()}</div>\`));

/* sheets: front = 地图页(i)，back = 下一座城市的笔记页(i+1) */
const sheets = [];
for(let i=0;i<N;i++){
  const m = MAPS[i];
  const nextM = MAPS[i+1];
  const front = mapPageHTML(m, i);
  const back = nextM ? notePageHTML(nextM, i+1) : backCoverHTML();
  const s = el(\`<div class="leaf"><div class="face front">\${front}</div><div class="face back">\${back}</div></div>\`);
  book.appendChild(s);
  sheets.push(s);
}

/* ───────────────────────── 翻页逻辑 ───────────────────────── */
let cur = 0;          // 当前右页 = 第 cur 张 sheet
let flipping = false;
const DUR = 900;

function layout(){
  sheets.forEach((s,i)=>{
    if(i < cur){ s.classList.add('turned'); s.style.zIndex = i+1; }
    else{ s.classList.remove('turned'); s.style.zIndex = 1000 + (N - i); }
  });
  counterEl.innerHTML = \`<b>\${pad(cur+1)}</b> / \${pad(N)} · \${MAPS[cur].cn}\`;
  prevBtn.disabled = cur <= 0;
  nextBtn.disabled = cur >= N-1;
}

function next(){
  if(flipping || cur >= N-1) return;
  flipping = true;
  const s = sheets[cur];
  s.style.zIndex = 5000;
  s.classList.add('turned');
  setTimeout(()=>{ cur++; layout(); flipping = false; }, DUR);
}
function prev(){
  if(flipping || cur <= 0) return;
  flipping = true;
  cur--;
  const s = sheets[cur];
  s.style.zIndex = 5000;
  s.classList.remove('turned');
  setTimeout(()=>{ layout(); flipping = false; }, DUR);
}

nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

/* 点击左右半边 / 轻触 */
let downX=0, downY=0, downT=0;
book.addEventListener('pointerdown', e => { downX=e.clientX; downY=e.clientY; downT=Date.now(); });
book.addEventListener('pointerup', e => {
  const dx=e.clientX-downX, dy=e.clientY-downY, dt=Date.now()-downT;
  if(Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)){ dx < 0 ? next() : prev(); return; }
  if(Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 420){
    const r = book.getBoundingClientRect();
    (e.clientX > r.left + r.width/2) ? next() : prev();
  }
});

window.addEventListener('keydown', e => {
  if(['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)){ e.preventDefault(); next(); }
  else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){ e.preventDefault(); prev(); }
});

/* 支持 ?p=页码 直接跳页（便于分享/预览） */
const pm = (location.search.match(/[?&]p=(\\d+)/) || [])[1];
if(pm){
  cur = Math.max(0, Math.min(N-1, parseInt(pm,10) - 1));
  document.body.classList.add('noanim');
  layout();
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('noanim')));
}else{
  layout();
}
</script>
</body>
</html>
`;
