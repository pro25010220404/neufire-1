export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · 学习副本</title>
<script src="_vendor/vue.global.prod.js"></script>
<style>
  :root{
    --paper:#f6ecd8; --paper-2:#efdfc2; --paper-3:#fdf7e9;
    --ink:#2b2a4a; --ink-2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --coral:#b23a33; --coral-2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --latin:'Segoe UI','Inter',sans-serif;
    --hand:'Segoe Print','Bradley Hand','Comic Sans MS',cursive;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;color:var(--ink);background:#e3e9dd;overflow:hidden;-webkit-font-smoothing:antialiased}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  [v-cloak]{display:none!important}

  /* ---------- header (same as the other pages) ---------- */
  .app-header{position:relative;z-index:60;height:54px;display:flex;align-items:center;gap:20px;padding:0 20px;background:var(--ink);color:#fff8e9;box-shadow:0 1px 0 rgba(0,0,0,.18)}
  .brand{display:flex;align-items:center;gap:8px;flex-shrink:0}
  .logo{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#f2a17a,#e27448);border:1.5px solid rgba(255,255,255,.75);color:#fff;font-family:var(--latin);font-weight:800;font-size:15px;transform:rotate(-3deg)}
  .brand b{font-family:var(--latin);font-size:16px;font-weight:800;letter-spacing:-.3px}
  .brand .tag{font-family:var(--latin);font-size:6px;font-weight:700;letter-spacing:.8px;color:#ffebc7;background:rgba(255,250,240,.13);border:1px solid rgba(255,250,240,.28);border-radius:999px;padding:2px 6px}
  .app-nav{display:flex;align-items:center;justify-content:center;gap:26px;flex:1}
  .app-nav a{position:relative;font-size:11.5px;color:rgba(255,248,233,.7);padding:6px 1px;text-decoration:none;white-space:nowrap}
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

  /* ---------- sea / viewport ---------- */
  .map-shell{position:relative;height:calc(100vh - 54px);overflow:hidden;
    background:
      radial-gradient(900px 600px at 20% 14%,#fbf7e9 0%,rgba(251,247,233,0) 62%),
      radial-gradient(820px 540px at 80% 82%,#f2f5e8 0%,rgba(242,245,232,0) 58%),
      linear-gradient(180deg,#e9efe2 0%,#dfe8dd 100%);
  }
  .sea-pattern{position:absolute;inset:0;pointer-events:none;opacity:.55;background-image:radial-gradient(rgba(84,108,90,.20) 1px,transparent 1.25px);background-size:26px 26px}
  .map-shell::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.13;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
  .cloud{position:absolute;border-radius:50%;filter:blur(20px);background:rgba(255,253,244,.55);pointer-events:none}
  .cloud.c1{width:300px;height:96px;left:4%;top:12%;animation:drift 46s ease-in-out infinite}
  .cloud.c2{width:220px;height:76px;right:8%;bottom:20%;animation:drift 58s ease-in-out infinite reverse}
  @keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(46px)}}

<<<<<<< Updated upstream
  .map-viewport{position:absolute;inset:0;z-index:2;overflow:hidden;cursor:grab;touch-action:none;user-select:none}
  .map-viewport:active{cursor:grabbing}
  .map-world{position:absolute;left:0;top:0;width:2700px;height:2100px;transform-origin:0 0;will-change:transform;transition:transform .7s cubic-bezier(.5,0,.2,1)}
  .map-world.dragging{transition:none}
  .sea-deco{position:absolute;inset:0;width:2700px;height:2100px;overflow:visible;z-index:0;pointer-events:none}
  .route-svg{position:absolute;inset:0;width:2700px;height:2100px;overflow:visible;z-index:1;pointer-events:none}
  .route-svg path{fill:none;stroke-width:2.6;stroke-linecap:round;stroke-dasharray:1 11;opacity:.55;animation:dashMove 5s linear infinite;filter:drop-shadow(0 1px 1px rgba(43,42,74,.16))}
  @keyframes dashMove{to{stroke-dashoffset:-48}}

  /* ---------- island ---------- */
  .island{position:absolute;transform:translate(-50%,-50%);z-index:6;transition:transform .18s ease,opacity .35s ease;cursor:pointer}
  .island:hover{transform:translate(-50%,-50%) scale(1.025)}
  .island-float{position:relative;width:100%;height:100%;animation:islandFloat 6.5s ease-in-out infinite}
  @keyframes islandFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .island-float svg,.island-img{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 12px 16px rgba(43,42,74,.13));transition:filter .2s ease}
  .island-img{object-fit:contain;pointer-events:none;user-select:none;-webkit-user-drag:none}
  .island.selected .island-float svg,.island.selected .island-img{filter:drop-shadow(0 12px 16px rgba(43,42,74,.13)) drop-shadow(0 0 14px rgba(223,166,62,.55))}
  .island-tag{position:absolute;left:50%;top:2%;transform:translateX(-50%) rotate(2deg);background:var(--ink);color:#fff8e9;border:1.5px solid rgba(255,255,255,.4);border-radius:999px;padding:3px 9px;font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:.5px;white-space:nowrap;box-shadow:1.5px 2px 0 rgba(43,42,74,.18);z-index:6;pointer-events:none}
  .island-sign{position:absolute;left:50%;bottom:-1%;transform:translateX(-50%) rotate(-1.6deg);background:linear-gradient(175deg,#fdf7e9,#f0e2c6);border:2px solid var(--ink);border-radius:6px;padding:4px 11px 5px;text-align:center;box-shadow:2.5px 3px 0 rgba(43,42,74,.18);white-space:nowrap;z-index:6;pointer-events:none;transition:transform .18s ease,box-shadow .18s ease}
  .island:hover .island-sign{transform:translateX(-50%) rotate(-.5deg) translateY(-2px);box-shadow:3px 4px 0 rgba(43,42,74,.2)}
=======
  /* minimal chrome */
  .back-link{position:absolute;z-index:70;left:14px;top:12px;display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:99px;color:#effcff;font-size:12px;font-weight:700;letter-spacing:.4px;text-decoration:none;background:rgba(9,52,80,.28);border:1px solid rgba(233,254,255,.35);backdrop-filter:blur(6px);transition:background .15s ease,transform .15s ease}
  .back-link:hover{background:rgba(9,52,80,.48);transform:translateX(-2px)}
  .hud-hint{position:absolute;z-index:70;right:16px;top:14px;font-size:10px;font-weight:700;letter-spacing:1px;color:rgba(239,252,255,.7);background:rgba(9,52,80,.22);border:1px solid rgba(233,254,255,.22);border-radius:99px;padding:5px 11px;pointer-events:none;backdrop-filter:blur(5px)}

  /* ---------- 个人中心入口：船长日志木牌 ---------- */
  .captain-log{position:absolute;z-index:46;top:12px;right:16px;display:flex;align-items:center;gap:9px;padding:6px 16px 7px 9px;
    border:2px solid var(--ink);border-radius:10px 5px 11px 6px;
    background:
      repeating-linear-gradient(180deg,rgba(20,59,82,.05) 0 1px,transparent 1px 7px),
      linear-gradient(160deg,#fdfbf1,#eee3c8);
    box-shadow:2.5px 3px 0 rgba(7,43,66,.28);
    color:var(--ink);text-decoration:none;transform:rotate(-1.2deg);
    transition:transform .16s ease,box-shadow .16s ease,background .16s ease}
  .captain-log::before{content:"";position:absolute;top:-6px;left:50%;width:28px;height:11px;transform:translateX(-50%) rotate(-4deg);
    background:rgba(240,179,74,.6);border:1px solid rgba(20,59,82,.2);border-radius:1px}
  .captain-log:hover{transform:rotate(0) translateY(-1px);box-shadow:3px 5px 0 rgba(7,43,66,.3);background:linear-gradient(160deg,#fffdf6,#f5e9cd)}
  .cl-compass{width:34px;height:34px;flex:0 0 auto;display:grid;place-items:center;border:1.6px solid var(--ink);border-radius:50%;
    background:radial-gradient(circle at 34% 28%,#fffdf6,#ecdcb4);box-shadow:inset 0 0 0 2px rgba(253,251,241,.9)}
  .cl-compass svg{width:24px;height:24px;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .captain-log:hover .cl-compass svg{transform:rotate(38deg)}
  .cl-text small{display:block;font-family:var(--latin);font-size:6.5px;font-weight:800;letter-spacing:1.5px;line-height:1.2;color:#c2503a}
  .cl-text b{display:block;font-family:var(--kai);font-size:15.5px;font-weight:800;letter-spacing:.8px;line-height:1.15;white-space:nowrap;color:var(--ink)}
  .cl-seal{position:absolute;top:-8px;right:-8px;width:19px;height:19px;display:grid;place-items:center;border:1.4px solid #6f201c;border-radius:50%;
    background:radial-gradient(circle at 34% 28%,#c9483f,#8f2c27);color:#ffe9c9;font-family:var(--kai);font-size:9px;font-weight:800;
    box-shadow:1px 2px 0 rgba(7,43,66,.25);transform:rotate(9deg)}

  /* ---------- viewport + world ---------- */
  .map-viewport{position:absolute;inset:0;z-index:4;overflow:hidden;cursor:grab;touch-action:none;user-select:none}
  .map-world{position:absolute;left:0;top:0;width:11733px;height:1100px;transform-origin:0 0;will-change:transform;transition:transform .7s cubic-bezier(.5,0,.2,1)}
  .map-world.dragging{transition:none}

  /* flowing water layers — transform-only, seamless tiling */
  .sea-flow{position:absolute;top:-440px;left:-140px;right:-140px;bottom:-440px;overflow:hidden;pointer-events:none;z-index:0}
  .sea-flow i{position:absolute;left:0;top:0;display:block;background-repeat:repeat;will-change:transform}
  .sea-flow.f1 i{width:calc(100% + 640px);height:100%;background-size:320px 180px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180' viewBox='0 0 320 180'%3E%3Cg fill='none' stroke='%23ffffff' stroke-linecap='round'%3E%3Cpath d='M0 62q20-18 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0' stroke-width='3' opacity='.55'/%3E%3Cpath d='M0 146q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0' stroke-width='2.2' opacity='.34'/%3E%3C/g%3E%3C/svg%3E");opacity:.42;animation:seaFlowX 104s linear infinite}
  .sea-flow.f2 i{width:calc(100% + 480px);height:100%;background-size:240px 120px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120' viewBox='0 0 240 120'%3E%3Cg fill='none' stroke='%23f4fffb' stroke-linecap='round'%3E%3Cpath d='M14 40q12-9 24 0t24 0' stroke-width='2' opacity='.7'/%3E%3Cpath d='M132 84q12-9 24 0t24 0' stroke-width='1.7' opacity='.5'/%3E%3Ccircle cx='86' cy='98' r='1.6' fill='%23ffffff' stroke='none' opacity='.55'/%3E%3Ccircle cx='196' cy='26' r='1.4' fill='%23ffffff' stroke='none' opacity='.5'/%3E%3C/g%3E%3C/svg%3E");opacity:.5;animation:seaFlowX2 76s linear infinite}
  .sea-flow.f3 i{width:100%;height:calc(100% + 520px);background-size:480px 260px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='260' viewBox='0 0 480 260'%3E%3Cg fill='%23ffffff' opacity='.13'%3E%3Cpath d='M0 70q120-46 240 0t240 0v46q-120 40-240 0T0 116z'/%3E%3Cpath d='M0 190q120-38 240 0t240 0v38q-120 34-240 0T0 228z' opacity='.7'/%3E%3C/g%3E%3C/svg%3E");opacity:.55;animation:seaFlowY 118s linear infinite}
  @keyframes seaFlowX{from{transform:translate3d(0,0,0)}to{transform:translate3d(-320px,0,0)}}
  @keyframes seaFlowX2{from{transform:translate3d(-240px,0,0)}to{transform:translate3d(0,0,0)}}
  @keyframes seaFlowY{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-260px,0)}}

  .sea-glint{position:absolute;inset:0;z-index:0;pointer-events:none;mix-blend-mode:screen;opacity:.42;
    background:
      radial-gradient(420px 180px at 24% 30%,rgba(255,255,255,.3),transparent 70%),
      radial-gradient(520px 220px at 72% 62%,rgba(255,255,255,.22),transparent 72%),
      radial-gradient(300px 140px at 52% 15%,rgba(255,255,255,.2),transparent 70%);
    animation:seaGlint 9s ease-in-out infinite alternate}
  @keyframes seaGlint{from{opacity:.18}to{opacity:.42}}

  .sea-deco{position:absolute;inset:0;width:2600px;height:1500px;overflow:visible;z-index:1;pointer-events:none}
  .coast-left{position:absolute;z-index:1;pointer-events:none;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 10px 18px rgba(20,80,80,.14))}
  /* 全景底图：整张长图铺满世界，左右拖动探索 */
  .pano-bg{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;object-fit:fill;pointer-events:none;user-select:none;-webkit-user-drag:none}
  .sea-flow,.sea-glint,.sea-deco,.coast-left{display:none}
  .map-world.dragging{cursor:grabbing;transition:none}
  .map-world.has-focus .coast-left{opacity:.55}
  .route-svg{position:absolute;inset:0;width:2600px;height:1500px;overflow:visible;z-index:2;pointer-events:none}
  .route-svg path{fill:none;stroke:#ffffff;stroke-width:4.2;stroke-linecap:round;stroke-dasharray:1 16;opacity:.85;animation:routeFlow 4.4s linear infinite;filter:drop-shadow(0 2px 2px rgba(7,43,66,.28))}
  @keyframes routeFlow{to{stroke-dashoffset:-68}}

  /* ---------- clouds (3 depth layers) ---------- */
  .cloud-bank{position:absolute;inset:0;z-index:3;pointer-events:none;will-change:transform;
    transform:translate3d(calc(var(--mx,0)*8px*var(--pf,1)),calc(var(--my,0)*6px*var(--pf,1)),0)}
  .cloud-drift{position:absolute;left:-360px;animation:cloudX linear infinite;will-change:transform}
  @keyframes cloudX{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(100vw + 720px),0,0)}}
  .cloud-bob{animation:cloudBob ease-in-out infinite;will-change:transform}
  @keyframes cloudBob{0%,100%{transform:translate3d(0,-4px,0)}50%{transform:translate3d(0,5px,0)}}
  .cloud-scale{transform-origin:50% 60%}
  .cloud-svg{display:block;filter:drop-shadow(0 8px 14px rgba(10,58,88,.16))}

  /* ---------- island ---------- */
  .island{position:absolute;transform:translate(-50%,-50%);z-index:6;transition:transform .18s ease,opacity .35s ease;cursor:pointer}
  .island:hover{transform:translate(-50%,-50%) scale(1.03)}
  .island.decor{pointer-events:none;cursor:default;z-index:5}
  .island.sat .island-tag{font-size:7px;padding:2px 7px}
  .island.sat .island-sign{padding:3px 8px 4px}
  .island.sat .island-sign b{font-size:11.5px}
  .island.sat .island-sign small{font-size:6px}
  .island.sat .island-sign span{font-size:5.5px;letter-spacing:.6px}
  .island.big .island-tag{font-size:8px;padding:3px 9px}
  .island.big .island-sign{padding:4px 11px 5px}
  .island.big .island-sign b{font-size:14px}
  .island.big .island-sign small{font-size:6.5px}
  .island.big .island-sign span{font-size:6px;letter-spacing:1px}
  .island-float{position:relative;width:100%;height:100%;animation:islandFloat 5.2s ease-in-out infinite;will-change:transform}
  @keyframes islandFloat{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-5px,0)}}
  .island-aura{position:absolute;left:-10%;bottom:-3%;width:120%;height:30%;z-index:0;pointer-events:none;transform:scaleY(.5);transform-origin:50% 50%}
  .island-aura::before,.island-aura::after{content:"";position:absolute;inset:0;border-radius:50%;border:2.2px solid rgba(255,255,255,.6);box-shadow:0 0 18px rgba(230,252,255,.5),inset 0 0 20px rgba(160,225,235,.25);animation:waterRipple 6s ease-out infinite}
  .island-aura::after{animation-delay:3s;border-color:rgba(210,245,250,.42)}
  @keyframes waterRipple{0%{transform:scale(.55);opacity:0}16%{opacity:.75}70%{opacity:.28}100%{transform:scale(1.2);opacity:0}}

  /* ---------- 第三单位之后的海雾（SVG 湍流雾，由淡到浓分两层） ---------- */
  .fog-bank{position:absolute;top:0;height:100%;pointer-events:none;overflow:hidden}
  .fog-back{left:6700px;width:5033px;z-index:3}
  .fog-front{left:8700px;width:3033px;z-index:7}
  .fog-bank svg{display:block;width:100%;height:100%}
  .fog-bank .fog-drift{animation:fogDriftX 30s ease-in-out infinite alternate;will-change:transform}
  .fog-front .fog-drift{animation-duration:38s;animation-direction:alternate-reverse}
  @keyframes fogDriftX{from{transform:translateX(-34px)}to{transform:translateX(34px)}}
  .island-shadow{position:absolute;left:18%;right:18%;bottom:1%;height:9%;z-index:0;pointer-events:none;border-radius:50%;background:radial-gradient(ellipse at 50% 50%,rgba(7,52,70,.3),rgba(7,52,70,0) 72%);filter:blur(7px);animation:shadowPulse 5.2s ease-in-out infinite;will-change:transform,opacity}
  @keyframes shadowPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(.93);opacity:.55}}
  .island-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;overflow:visible;pointer-events:none;user-select:none;-webkit-user-drag:none;z-index:2;filter:drop-shadow(0 8px 12px rgba(9,48,72,.18));transition:filter .2s ease}
  .island.selected .island-img{filter:drop-shadow(0 8px 12px rgba(9,48,72,.18)) drop-shadow(0 0 16px rgba(255,232,160,.8))}
  .island-tag{position:absolute;left:50%;top:2%;transform:translateX(-50%) rotate(2deg);background:var(--ink);color:#f2fdff;border:1.5px solid rgba(255,255,255,.55);border-radius:999px;padding:3px 9px;font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:.5px;white-space:nowrap;box-shadow:1.5px 2px 0 rgba(7,43,66,.25);z-index:6;pointer-events:none}
  .island-sign{position:absolute;left:50%;bottom:-1%;transform:translateX(-50%) rotate(-1.6deg);background:linear-gradient(175deg,rgba(252,255,255,.97),rgba(227,243,249,.95));border:2px solid rgba(18,74,104,.88);border-radius:7px;padding:4px 11px 5px;text-align:center;box-shadow:2.5px 3px 0 rgba(9,50,76,.22);white-space:nowrap;z-index:6;pointer-events:none;backdrop-filter:blur(3px);transition:transform .18s ease,box-shadow .18s ease}
  .island:hover .island-sign{transform:translateX(-50%) rotate(-.5deg) translateY(-2px);box-shadow:3px 4px 0 rgba(9,50,76,.26)}
>>>>>>> Stashed changes
  .island-sign span{display:block;font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:1px;color:var(--coral);line-height:1.2}
  .island-sign b{display:block;font-family:var(--kai);font-size:14px;line-height:1.25;letter-spacing:.3px}
  .island-sign small{display:block;font-size:6.5px;color:var(--muted);line-height:1.3;letter-spacing:.2px}
<<<<<<< Updated upstream
  .island.selected .island-sign{box-shadow:3px 4px 0 rgba(43,42,74,.2),0 0 0 4px rgba(223,166,62,.34)}
  .home-cat{position:absolute;left:50%;top:64%;width:25%;transform:translate(-50%,-68%);pointer-events:none;z-index:4;filter:drop-shadow(0 4px 4px rgba(43,42,74,.18))}
  .home.island .island-sign b{font-size:15px}

=======
  .island.selected .island-sign{box-shadow:3px 4px 0 rgba(9,50,76,.26),0 0 0 4px rgba(240,179,74,.42)}
  .home-cat{position:absolute;left:27%;top:80%;width:15%;transform:translate(-50%,-50%);pointer-events:none;z-index:4;filter:drop-shadow(0 4px 4px rgba(9,48,72,.2))}
  .home.island .island-sign b{font-size:15px}

  /* ---------- boat / raft dock ---------- */
  .boat{position:absolute;z-index:5;transform:translate(-50%,-50%);pointer-events:none;width:132px;height:132px;display:none}
  .boat-bob{width:100%;height:100%;animation:boatBob 4.6s ease-in-out infinite;will-change:transform}
  .boat-bob svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 8px 10px rgba(7,42,66,.28))}
  @keyframes boatBob{0%,100%{transform:translate3d(0,0,0) rotate(-2deg)}50%{transform:translate3d(0,-6px,0) rotate(2deg)}}
  .boat-tag{position:absolute;left:50%;bottom:-2%;transform:translateX(-50%);background:rgba(9,52,80,.72);color:#effcff;font-size:8px;font-weight:800;letter-spacing:1px;border:1px solid rgba(255,255,255,.4);border-radius:99px;padding:2px 7px;white-space:nowrap}

>>>>>>> Stashed changes
  /* focus mode: dim the rest of the sea */
  .map-world.has-focus .island:not(.focused){opacity:0;pointer-events:none}
  .map-world.has-focus .island:not(.focused) .island-tag,
  .map-world.has-focus .island:not(.focused) .island-sign{opacity:0}
  .map-world.has-focus .route-svg{opacity:.05}
  .map-world.has-focus .sea-deco{opacity:.6}
  .island-sign,.island-tag{transition:opacity .3s ease}
  .island.focused .island-sign,.island.focused .island-tag{opacity:0}

  /* task route inside a focused island（更接近休闲游戏关卡地图的粗路径 + 关卡圆点） */
  .island-route{position:absolute;inset:0;width:100%;height:100%;z-index:3;overflow:visible;pointer-events:none}
  .island-route .route-edge{fill:none;stroke:#2b2a4a;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;opacity:.16}
  .island-route .route-cream{fill:none;stroke:#fdf3d8;stroke-width:5.2;stroke-linecap:round;stroke-linejoin:round;opacity:.95}
  .island-route .route-dash{fill:none;stroke:#b08a52;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:2 7;opacity:.7}
  .route-stop{position:absolute;z-index:8;width:15px;height:15px;transform:translate(-50%,-50%);border-radius:50%;border:1.6px solid var(--stop,#b23a33);background:#fdf7e9;color:var(--stop,#b23a33);display:grid;place-items:center;font-family:var(--latin);font-size:8px;font-weight:800;box-shadow:1.5px 2px 0 rgba(43,42,74,.18);transition:transform .15s,box-shadow .15s;animation:stopIn .45s ease both}
  .route-stop.done{background:var(--stop,#6f8f5f);border-color:var(--stop,#6f8f5f);color:#fff8e9}
  .route-stop.active{transform:translate(-50%,-50%) scale(1.2);box-shadow:0 0 0 5px rgba(223,166,62,.42),1.5px 2px 0 rgba(43,42,74,.18)}
  .route-stop svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
  @keyframes stopIn{from{opacity:0;transform:translate(-50%,-50%) scale(.6)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
  .rs-label{position:absolute;top:50%;transform:translateY(-50%);width:106px;background:rgba(253,247,233,.97);border:1.5px solid rgba(43,42,74,.55);border-radius:5px;padding:3px 6px;font-size:7px;line-height:1.25;color:var(--ink);box-shadow:1.5px 2px 0 rgba(43,42,74,.12);text-align:left;pointer-events:none}
  .route-stop.side-right .rs-label{left:calc(100% + 7px)}
  .route-stop.side-left .rs-label{right:calc(100% + 7px);text-align:right}
  .rs-label b{display:block;font-size:7.5px;font-weight:800;line-height:1.3}
  .rs-label small{display:block;font-size:6px;color:var(--muted);margin-top:1px}
  .rs-label{opacity:0;visibility:hidden;transition:opacity .15s ease}
  .route-stop:hover .rs-label,.route-stop.active .rs-label{opacity:1;visibility:visible}
  .island.dense .route-stop{width:14px;height:14px;font-size:7px;border-width:1.4px}
  .island-route.dense .route-edge{stroke-width:6}
  .island-route.dense .route-cream{stroke-width:4.4}
  .island-route.dense .route-dash{stroke-width:1.35;stroke-dasharray:2 6}

  .chapter-node{position:absolute;z-index:8;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;border:2.4px solid #fdf7e9;background:var(--c,#b23a33);color:#fff8e9;display:grid;place-items:center;font-family:var(--latin);font-size:11px;font-weight:800;box-shadow:0 3px 0 rgba(43,42,74,.3),0 0 0 1.5px var(--c,#b23a33);transition:transform .15s,box-shadow .15s;animation:stopIn .45s ease both;cursor:pointer}
  .chapter-node::after{content:"";position:absolute;inset:3px;border-radius:50%;border:1.2px dashed rgba(255,248,233,.55);pointer-events:none}
  .chapter-node:hover{transform:translate(-50%,-50%) scale(1.12)}
  .chapter-node.done{background:var(--c,#6f8f5f);color:#fff8e9}
  .chapter-node.active{transform:translate(-50%,-50%) scale(1.2);box-shadow:0 0 0 6px rgba(223,166,62,.4),0 3px 0 rgba(43,42,74,.3)}
  .chapter-node svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .cn-tag{position:absolute;top:50%;transform:translateY(-50%) rotate(-1.2deg);display:flex;align-items:center;gap:5px;background:#fffdf4;border:1.6px solid rgba(43,42,74,.55);border-radius:7px;padding:3px 7px;white-space:nowrap;box-shadow:2px 2.5px 0 rgba(43,42,74,.16);pointer-events:none}
  .chapter-node.side-r .cn-tag{left:calc(100% + 8px)}
  .chapter-node.side-l .cn-tag{right:calc(100% + 8px)}
  .cn-tag b{font-family:var(--kai);font-size:8.5px;font-weight:700;color:var(--ink)}
  .cn-tag small{font-family:var(--latin);font-size:7px;font-weight:800;color:var(--muted)}
  .cn-tag .pending{color:#9b8f7c;font-weight:700}
  .cn-now{font-style:normal;font-family:var(--latin);font-size:5.5px;font-weight:800;color:#8a6420;background:#f6e9c8;border:1px solid #d9bf88;border-radius:99px;padding:1px 4px}
  .chapter-node.current:not(.active){animation:levelBob 2.2s ease-in-out infinite}
  @keyframes levelBob{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.08)}}
  .chapter-node.empty{background:#fdf7e9;color:#9b8f7c;border-style:dashed;border-color:#b8a888;box-shadow:0 2px 0 rgba(43,42,74,.15);opacity:.85}
  .chapter-node.empty::after{border-color:rgba(43,42,74,.2)}

  .chapter-pop{width:356px;max-height:calc(100% - 140px);overflow:auto}
  .task-desc{display:block;font-size:7px;line-height:1.45;color:#6b5e4a;margin-top:2px}
  .phase-empty{margin-top:9px;padding:12px 10px;border:1.5px dashed rgba(43,42,74,.3);border-radius:8px;text-align:center;background:rgba(255,250,240,.5)}
  .phase-empty b{display:block;font-family:var(--kai);font-size:12px;color:var(--ink)}
  .phase-empty small{display:block;font-size:7.5px;color:var(--muted);margin-top:3px}
  .add-task-btn{width:100%;margin-top:10px;height:32px;border-radius:7px;border:1.5px dashed rgba(43,42,74,.4);background:rgba(255,250,240,.55);font-size:8.5px;font-weight:800;color:var(--ink-2)}
  .add-task-btn:hover{background:#fff6df}

  /* ---------- entrance gate ---------- */
  .gate{position:fixed;inset:0;z-index:200;display:grid;place-items:center;cursor:pointer;overflow:hidden;
    background:
      radial-gradient(760px 560px at 50% 38%,#fbf6e6 0%,rgba(251,246,230,0) 70%),
      radial-gradient(rgba(84,108,90,.16) 1px,transparent 1.3px) 0 0/26px 26px,
      linear-gradient(180deg,#efe8d4 0%,#e3e9dd 100%)}
  .gate-card{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:18px;padding:10px 20px;text-align:center}
  .gate-box{background:linear-gradient(175deg,#fdf7e9,#f1e3c9);border-radius:10px;box-shadow:4px 5px 0 rgba(43,42,74,.12),0 18px 36px rgba(58,40,20,.14);padding:10px 18px;opacity:0;animation:gateIn .62s cubic-bezier(.2,.9,.3,1.18) both}
  .gate-welcome{font-family:var(--kai);font-size:16px;font-weight:700;letter-spacing:2px;animation-delay:.2s}
  .gate-chapter{font-family:var(--kai);font-size:24px;font-weight:700;letter-spacing:2px;padding:8px 24px;color:var(--ink);animation-delay:.62s}
  .gate-title{display:flex;gap:8px;margin-top:4px}
  .gate-char{font-family:var(--kai);font-size:clamp(52px,9vw,96px);font-weight:700;line-height:1.1;color:var(--coral-2);text-shadow:4px 5px 0 rgba(43,42,74,.12);opacity:0;animation:gatePop .7s cubic-bezier(.2,1.35,.35,1) both}
  .gate-hint{font-family:var(--latin);font-size:9px;letter-spacing:2px;color:var(--faint);opacity:0;animation:gateFade .6s ease 1.9s both}
  @keyframes gateIn{from{opacity:0;transform:translateY(26px) scale(.82)}to{opacity:1;transform:translateY(0) scale(1)}}
  @keyframes gatePop{0%{opacity:0;transform:translateY(46px) scale(.45) rotate(-10deg)}55%{opacity:1;transform:translateY(-14px) scale(1.14) rotate(4deg)}80%{transform:translateY(3px) scale(.97) rotate(-1deg)}100%{opacity:1;transform:translateY(0) scale(1) rotate(0)}}
  @keyframes gateFade{from{opacity:0}to{opacity:.85}}
  .gate-fade-leave-active{transition:opacity .6s ease}
  .gate-fade-leave-to{opacity:0}


  /* ---------- course / home card ---------- */
  /* chapter legend in focus */
  .chapter-card{position:absolute;z-index:36;left:16px;top:16px;width:176px;padding:10px 12px 9px;background:linear-gradient(175deg,#fdf7e9,#f1e3c9);border:2px solid var(--ink);border-radius:9px;box-shadow:5px 6px 0 rgba(43,42,74,.16),0 12px 24px rgba(58,40,20,.12);transform:rotate(-.6deg)}
  .cc-kicker{font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:1.2px;color:var(--coral)}
  .cc-row{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px dashed rgba(43,42,74,.12)}
  .cc-row:last-child{border-bottom:0}
  .cc-dot{width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(43,42,74,.45);flex:0 0 auto}
  .cc-row b{flex:1;font-family:var(--kai);font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cc-row small{font-family:var(--latin);font-size:7px;font-weight:800;color:var(--muted)}

  .d-card{position:absolute;z-index:44;right:22px;top:76px;width:368px;max-height:calc(100% - 196px);overflow:auto;background:linear-gradient(175deg,#fdf7e9,#f3e5cb);border:2px solid var(--ink);border-radius:11px;box-shadow:7px 8px 0 rgba(43,42,74,.16),0 22px 44px rgba(58,40,20,.2);padding:16px 17px 15px;transform:rotate(.35deg)}
  .d-card::-webkit-scrollbar{width:6px}
  .d-card::-webkit-scrollbar-thumb{background:#d6c3a0;border-radius:99px}
  .dc-close{position:absolute;right:9px;top:9px;width:24px;height:24px;border-radius:50%;border:1.5px solid rgba(43,42,74,.3);display:grid;place-items:center;background:rgba(255,250,240,.7);font-size:14px;line-height:1;color:var(--ink-2)}
  .dc-kicker-row{display:flex;align-items:center;gap:6px}
  .dc-dot{width:9px;height:9px;border-radius:3px;border:1.5px solid var(--ink);transform:rotate(-8deg);flex:0 0 auto}
  .dc-kicker{font-family:var(--latin);font-size:6.5px;font-weight:800;letter-spacing:1.3px;color:var(--coral)}
  .dc-count{margin-left:auto;font-family:var(--latin);font-size:8px;font-weight:800;color:var(--ink-2);background:rgba(223,166,62,.18);border:1px solid rgba(43,42,74,.18);border-radius:999px;padding:2px 7px}
  .dc-title{font-family:var(--kai);font-size:26px;font-weight:700;line-height:1.15;margin:6px 0 2px;letter-spacing:.2px}
  .dc-meta{font-size:8.5px;color:var(--muted);letter-spacing:.3px}
  .dc-bar{height:7px;border-radius:99px;background:#e4d3b4;border:1px solid rgba(43,42,74,.18);overflow:hidden;margin-top:11px}
  .dc-bar i{display:block;height:100%;border-radius:99px;transition:width .4s ease}
  .dc-sec{display:flex;justify-content:space-between;align-items:baseline;margin-top:13px;padding-top:10px;border-top:1.5px dashed rgba(43,42,74,.18)}
  .dc-sec h3{font-family:var(--kai);font-size:15px;font-weight:700}
  .dc-sec b{font-family:var(--latin);font-size:8px;color:var(--coral)}
  .dc-task{display:flex;gap:9px;align-items:flex-start;padding:7px 5px;margin:0 -5px;border-bottom:1px dashed rgba(43,42,74,.10);cursor:pointer;border-radius:7px;transition:background .15s}
  .dc-task:hover{background:rgba(223,166,62,.14)}
  .dc-task:focus-visible{outline:2px solid var(--coral);outline-offset:-2px}
  .dc-task-go{flex:0 0 auto;align-self:center;font-size:7px;font-weight:800;color:var(--faint);white-space:nowrap}
  .dc-task:hover .dc-task-go{color:var(--coral-2)}
  .dc-task:last-of-type{border-bottom:0}
  .dc-check{width:19px;height:19px;border-radius:50%;border:1.5px solid rgba(43,42,74,.28);background:rgba(255,250,240,.75);color:#fff;display:grid;place-items:center;flex:0 0 auto;margin-top:1px;transition:.15s}
  .dc-check:hover{border-color:var(--olive)}
  .dc-check.on{background:var(--olive);border-color:var(--olive)}
  .dc-check svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .dc-task-main b{display:block;font-size:9.5px;font-weight:700;color:#4c3e2c;line-height:1.35}
  .dc-task-main small{display:block;font-size:7px;color:var(--muted);margin-top:1px}
  .dc-task-main.done b{text-decoration:line-through;color:#9b8f7c}
  .dc-filters{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}
  .dc-filter{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:99px;border:1.4px solid rgba(43,42,74,.28);background:rgba(255,250,240,.7);font-size:8px;font-weight:800;color:var(--ink-2);transition:.15s}
  .dc-filter span{font-family:var(--latin);font-size:7px;color:var(--muted)}
  .dc-filter:hover{border-color:var(--ink)}
  .dc-filter.on{background:var(--ink);border-color:var(--ink);color:#fff8e9}
  .dc-filter.on span{color:#f3d79a}
  .dc-group-head{display:flex;align-items:center;gap:6px;margin:11px 0 1px;font-size:8px;font-weight:800;color:var(--ink-2)}
  .dc-group-head i{flex:1;border-top:1.4px dashed rgba(43,42,74,.18)}
  .dc-group-head small{font-family:var(--latin);font-size:6.5px;font-weight:700;color:var(--faint);letter-spacing:.2px}
  .dc-reward{display:inline-block;margin-top:3px;font-size:6.8px;font-weight:800;color:#8a6420;background:#f8ecc9;border:1px solid #dcbf82;border-radius:99px;padding:1px 6px;white-space:nowrap}
  .dc-reward.got{color:#4d6a41;background:rgba(111,143,95,.16);border-color:rgba(111,143,95,.45)}
  .dc-empty{margin-top:10px;padding:14px 8px;border:1.4px dashed rgba(43,42,74,.22);border-radius:8px;text-align:center;font-size:8.5px;color:var(--muted)}
  .dc-pass{margin-top:11px;padding:8px 10px;background:rgba(111,143,95,.15);border:1.5px dashed rgba(111,143,95,.55);border-radius:7px;font-size:9px;font-weight:800;color:#4d6a41;text-align:center}
  .dc-foot{margin-top:10px;font-size:7.5px;color:var(--muted);line-height:1.5;text-align:center}

  .task-pop{position:absolute;z-index:46;right:22px;top:76px;width:312px;background:linear-gradient(175deg,#fdf7e9,#f3e5cb);border:2px solid var(--ink);border-radius:11px;box-shadow:7px 8px 0 rgba(43,42,74,.16),0 22px 44px rgba(58,40,20,.2);padding:15px 16px;transform:rotate(.3deg)}
  .tp-kicker{font-family:var(--latin);font-size:6.5px;font-weight:800;letter-spacing:1.3px;color:var(--coral)}
  .tp-title{font-family:var(--kai);font-size:22px;font-weight:700;line-height:1.25;margin:6px 0 3px}
  .tp-type{font-size:7.5px;font-weight:800;color:var(--coral-2);background:rgba(178,58,51,.08);border:1px solid rgba(178,58,51,.35);border-radius:4px;padding:2px 6px}
  .tp-est{font-size:7.5px;font-weight:800;color:#6d6652;background:rgba(43,42,74,.06);border:1px solid rgba(43,42,74,.2);border-radius:4px;padding:2px 6px}
  .tp-due{display:inline-block;font-size:8px;font-weight:800;color:var(--coral-2);background:rgba(178,58,51,.08);border:1px dashed rgba(178,58,51,.4);border-radius:4px;padding:3px 7px}
  .tp-nav{display:flex;justify-content:space-between;align-items:center;margin-top:11px;font-size:8px;color:var(--muted);font-family:var(--latin);font-weight:700}
  .tp-nav button{height:26px;padding:0 10px;border-radius:6px;border:1.5px solid rgba(43,42,74,.25);background:rgba(255,250,240,.7);font-size:8px;font-weight:800;color:var(--ink-2)}
  .tp-nav button:disabled{opacity:.35;cursor:default}

  .warm{margin:11px 0 0;padding:11px 12px 10px;background:rgba(223,166,62,.11);border-left:3px solid rgba(178,58,51,.4);font-family:var(--kai);font-size:14px;line-height:1.65;color:#4c3e2c}
  .home-lucky{display:flex;align-items:center;gap:10px;margin-top:11px}
  .home-lucky img{width:54px;height:auto;filter:drop-shadow(0 4px 4px rgba(43,42,74,.16))}
  .home-lucky b{display:block;font-family:var(--kai);font-size:18px;line-height:1.2}
  .home-lucky small{display:block;font-size:8px;color:var(--muted);margin-top:1px}
  .home-points{margin-left:auto;font-family:var(--latin);font-size:9px;font-weight:800;color:#8a6420;background:#f6e9c8;border:1px solid #d9bf88;border-radius:999px;padding:3px 8px;white-space:nowrap}
  .checkin-btn{width:100%;margin-top:12px;height:42px;border-radius:9px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#FFF9E8,#F1CF83);color:var(--ink);font-size:11px;font-weight:900;box-shadow:3px 4px 0 rgba(43,42,74,.16);transition:.15s}
  .checkin-btn:hover:not(:disabled){transform:translateY(-1px)}
  .checkin-btn:disabled{opacity:.55;cursor:default;box-shadow:2px 2px 0 rgba(43,42,74,.1)}
  .home-links{margin-top:10px;text-align:center;font-size:8px;color:var(--muted)}
  .home-links a{color:var(--coral-2);font-weight:800;text-decoration:none;border-bottom:1px dashed rgba(178,58,51,.5)}

  /* ---------- dock ---------- */
  .island-dock{position:absolute;z-index:42;left:50%;bottom:14px;transform:translateX(-50%) rotate(-.2deg);width:min(1120px,calc(100vw - 32px));display:flex;align-items:center;gap:12px;background:linear-gradient(175deg,#fdf7e9,#f1e3c9);border:2px solid var(--ink);border-radius:10px;padding:8px 12px;box-shadow:5px 6px 0 rgba(43,42,74,.16),0 16px 30px rgba(58,40,20,.14)}
  .island-dock:before,.island-dock:after{content:"";position:absolute;top:-8px;width:70px;height:16px;background:rgba(232,206,150,.72);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3)}
  .island-dock:before{left:30px;transform:rotate(-3deg)}
  .island-dock:after{right:30px;transform:rotate(2deg)}
  .dock-info{flex-shrink:0;line-height:1.25;padding-right:10px;border-right:1.5px dashed rgba(43,42,74,.18)}
  .dock-info .k{display:block;font-family:var(--latin);font-size:5.8px;font-weight:800;letter-spacing:1.2px;color:var(--coral)}
  .dock-info b{display:block;font-family:var(--kai);font-size:12px;letter-spacing:.3px;white-space:nowrap}
  .dock-info small{display:block;font-size:7px;color:var(--muted);white-space:nowrap}
  .dock-chips{flex:1;display:flex;align-items:center;gap:5px;overflow-x:auto;padding:2px 0;scrollbar-width:none}
  .dock-chips::-webkit-scrollbar{display:none}
  .chip{flex-shrink:0;display:flex;align-items:center;gap:5px;height:27px;padding:0 9px;border-radius:999px;border:1.5px solid rgba(43,42,74,.22);background:rgba(255,250,240,.7);font-size:8.5px;font-weight:700;color:var(--ink-2);transition:.15s;white-space:nowrap}
  .chip:hover{background:#fff6df;border-color:rgba(43,42,74,.45)}
  .chip.active{background:var(--ink);border-color:var(--ink);color:#fff8e9;box-shadow:1.5px 2px 0 rgba(43,42,74,.22)}
  .chip .cdot{width:8px;height:8px;border-radius:2.5px;border:1.2px solid rgba(43,42,74,.55);flex:0 0 auto;transform:rotate(-8deg)}
  .chip.active .cdot{border-color:rgba(255,255,255,.6)}
  .chip em{font-style:normal;font-family:var(--latin);font-size:6.5px;font-weight:800;opacity:.65}
  .dock-tools{flex-shrink:0;display:flex;align-items:center;gap:4px;padding-left:10px;border-left:1.5px dashed rgba(43,42,74,.18)}
  .demo-label{font-family:var(--latin);font-size:5.8px;font-weight:800;letter-spacing:1px;color:var(--muted)}
  .demo-btn{height:24px;padding:0 8px;border-radius:6px;border:1.5px solid rgba(43,42,74,.22);background:rgba(255,250,240,.7);font-size:7.5px;font-weight:800;color:var(--ink-2)}
  .demo-btn.active{background:var(--mustard);border-color:var(--ink);color:var(--ink);box-shadow:1.5px 1.5px 0 rgba(43,42,74,.18)}
  .fit-btn{height:24px;padding:0 9px;border-radius:6px;border:1.5px solid var(--ink);background:var(--paper-3);font-size:7.5px;font-weight:800;color:var(--ink-2);box-shadow:1.5px 1.5px 0 rgba(43,42,74,.14)}
  .fit-btn:hover{background:#fff6df}

  .dock-back{flex-shrink:0;height:30px;padding:0 11px;border-radius:7px;border:1.5px solid var(--ink);background:var(--paper-3);font-size:8.5px;font-weight:800;color:var(--ink-2);box-shadow:1.5px 2px 0 rgba(43,42,74,.14)}
  .dock-back:hover{background:#fff6df}
  .dock-focus-info{display:flex;align-items:center;gap:8px;min-width:0}
  .dock-focus-info .cdot{width:10px;height:10px;border-radius:3px;border:1.5px solid var(--ink);transform:rotate(-8deg);flex:0 0 auto}
  .dock-focus-info b{font-family:var(--kai);font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dock-focus-info small{font-size:7px;color:var(--muted);white-space:nowrap}
  .dock-flex{flex:1}
  .dock-progress{font-family:var(--latin);font-size:8px;font-weight:800;color:var(--ink-2);background:rgba(223,166,62,.18);border:1px solid rgba(43,42,74,.18);border-radius:999px;padding:3px 8px;white-space:nowrap}

  .map-note{position:absolute;z-index:34;right:18px;bottom:96px;font-family:var(--latin);font-size:6px;letter-spacing:1.4px;color:#6f6450;opacity:.72;pointer-events:none;text-align:right;line-height:1.7}
  .map-note b{letter-spacing:1.5px;color:var(--ink-2)}

  .toast{position:fixed;z-index:90;left:50%;bottom:110px;transform:translateX(-50%) translateY(10px);background:rgba(43,42,74,.94);color:#fff8e9;border-radius:10px;padding:9px 16px;font-size:11px;font-weight:700;box-shadow:0 12px 30px rgba(10,10,40,.3);opacity:0;pointer-events:none;transition:.25s;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
  .toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
  .toast b{color:var(--mustard)}

  .pop-enter-active,.pop-leave-active{transition:opacity .22s ease,transform .22s ease}
  .pop-enter-from,.pop-leave-to{opacity:0;transform:rotate(.35deg) translateY(8px)}

  /* entering-island loading screen */
  .enter-mask{position:fixed;inset:0;z-index:88;display:grid;place-items:center;background:rgba(30,29,58,.8);backdrop-filter:blur(6px);animation:maskIn .18s ease}
  .enter-card{width:330px;padding:20px 24px 22px;background:linear-gradient(175deg,#fdf7e9,#f0e1c5);border:2px solid var(--ink);border-radius:14px;box-shadow:0 26px 60px rgba(8,8,30,.45);text-align:center;transform:rotate(-.4deg);animation:enterCard .35s cubic-bezier(.2,.8,.3,1.1)}
  .enter-kicker{font-family:var(--latin);font-size:6.5px;font-weight:800;letter-spacing:1.6px;color:var(--coral)}
  .enter-title{font-family:var(--kai);font-size:25px;font-weight:700;margin:5px 0 2px}
  .enter-sub{font-size:8px;color:var(--muted)}
  .enter-island{width:126px;height:126px;margin:8px auto 2px;animation:enterBob 1.6s ease-in-out infinite}
  .enter-island svg,.enter-island img{width:100%;height:100%;object-fit:contain;overflow:visible;filter:drop-shadow(0 12px 16px rgba(43,42,74,.18))}
  .enter-bar{height:6px;border-radius:99px;background:#e4d3b4;border:1px solid rgba(43,42,74,.18);overflow:hidden;margin-top:10px}
  .enter-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#dfa63e,#b23a33);animation:enterFill .95s ease forwards}
  .enter-text{font-family:var(--latin);font-size:6.5px;letter-spacing:1.4px;color:var(--muted);margin-top:7px}
  @keyframes enterFill{to{width:100%}}
  @keyframes enterCard{from{opacity:0;transform:rotate(-.4deg) translateY(12px) scale(.96)}to{opacity:1;transform:rotate(-.4deg) translateY(0) scale(1)}}
  @keyframes enterBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  @keyframes maskIn{from{opacity:0}to{opacity:1}}

  @media (max-width:1080px){
    .app-nav{display:none}
    .chapter-card{width:154px}
    .d-card,.task-pop{width:340px;right:14px}
    .island-dock{width:calc(100vw - 20px);gap:8px}
    .dock-info{display:none}
    .dock-tools{padding-left:8px}
  }
  @media (max-width:760px){
    .chapter-card{display:none}
    .d-card{left:10px;right:10px;top:auto;bottom:118px;width:auto;max-height:48vh}
    .task-pop{left:10px;right:10px;top:auto;bottom:118px;width:auto}
    .dock-focus-info small{display:none}
    .island-dock{bottom:10px;padding:7px 9px}
    .dock-tools .demo-label{display:none}
    .map-note{display:none}
    .toast{bottom:100px}
    .island-sign{padding:3px 8px 4px}
    .island-sign b{font-size:12px}
    .island-sign small{display:none}
<<<<<<< Updated upstream
=======
    .back-link{font-size:11px;padding:5px 9px}
    .captain-log{top:10px;right:10px;gap:6px;padding:4px 10px 5px 6px}
    .captain-log::before{display:none}
    .cl-compass{width:26px;height:26px}
    .cl-compass svg{width:18px;height:18px}
    .cl-text small{display:none}
    .cl-text b{font-size:13px}
  }

  /* respect reduced-motion preferences */
  @media (prefers-reduced-motion: reduce){
    .island-float,.island-aura,.island-aura::before,.island-aura::after,.island-shadow,.sea-flow i,.sea-glint,
    .cloud-drift,.cloud-bob,.route-svg path,.boat-bob,.gull-anim,
    .chapter-node.current,.enter-island,.enter-bar i{animation:none!important}
    .route-svg path{stroke-dashoffset:0}
    .cloud-bank{transform:none}
>>>>>>> Stashed changes
  }
</style>
<link rel="stylesheet" href="assets/nav-shell.css">
</head>
<body>

<svg style="position:absolute;width:0;height:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 10a6 6 0 10-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10zM10 20a2 2 0 004 0"/></symbol>
</svg>

<header class="app-header">
  <div class="brand"><div class="logo">N</div><b>NeuMeta</b><span class="tag">WITH LUCKY</span></div>
  <nav class="app-nav">
    <a href="neufire-lucky-infinite-route.html">放学地图</a>
    <a class="active" href="neufire-learning-dungeon.html">学习副本</a>
    <a href="neufire-buddy-space.html">我的搭子</a>
    <a href="neufire-learning-profile.html">学习画像</a>
    <a href="neufire-message-center.html">消息中心</a>
    <a href="neufire-assistant.html">AI助手</a>
    <a href="neufire-profile-center.html">个人中心</a>
  </nav>
  <div class="header-right">
    <span class="week-chip">第 10 周 · 周四</span>
    <button class="round-btn" title="搜索"><svg class="ico"><use href="#i-search"/></svg></button>
    <button class="round-btn" title="消息中心" onclick="location.href='neufire-message-center.html'"><svg class="ico"><use href="#i-bell"/></svg></button>
    <div class="user-chip"><div class="user-avatar">王</div><div class="user-meta"><b>王小雨</b><small>数据结构 2401 班</small></div></div>
  </div>
</header>

<main id="app" class="map-shell" v-cloak>
  <div class="sea-pattern"></div>
  <div class="cloud c1"></div>
  <div class="cloud c2"></div>

  <div class="map-viewport" ref="viewport"
       @pointerdown="startDrag" @pointermove="onDrag" @pointerup="endDrag" @pointercancel="endDrag"
       @wheel.prevent="onWheel">
    <div class="map-world" :class="{dragging,'has-focus':!!focusId}" :style="{transform:worldTransform}">
<<<<<<< Updated upstream
      <svg class="sea-deco" viewBox="0 0 2700 2100" aria-hidden="true">
        <defs>
          <pattern id="wavePat" width="112" height="56" patternUnits="userSpaceOnUse">
            <path d="M8 36 q12 -9 24 0 t24 0 t24 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="2700" height="2100" fill="url(#wavePat)" opacity=".34"/>
        <g opacity=".8">
          <g transform="translate(352,438)">
            <ellipse cx="0" cy="11" rx="42" ry="14" fill="#c9d3c0"/>
            <ellipse cx="0" cy="4" rx="29" ry="10" fill="#aebca0" stroke="#2b2a4a" stroke-width="1.3"/>
            <path d="M-7 2 l3 -13 3 13" fill="#6f8f5f" stroke="#2b2a4a" stroke-width="1"/>
            <ellipse cx="19" cy="10" rx="6" ry="4" fill="#d6cfba" stroke="#2b2a4a" stroke-width="1"/>
          </g>
          <g transform="translate(2252,476)">
            <ellipse cx="0" cy="11" rx="38" ry="13" fill="#c9d3c0"/>
            <ellipse cx="0" cy="4" rx="26" ry="9" fill="#aebca0" stroke="#2b2a4a" stroke-width="1.3"/>
            <ellipse cx="-15" cy="9" rx="6" ry="4" fill="#d6cfba" stroke="#2b2a4a" stroke-width="1"/>
          </g>
          <g transform="translate(336,1518)">
            <ellipse cx="0" cy="11" rx="36" ry="12" fill="#c9d3c0"/>
            <ellipse cx="0" cy="4" rx="24" ry="9" fill="#aebca0" stroke="#2b2a4a" stroke-width="1.3"/>
            <path d="M4 3 l3 -12 3 12" fill="#6f8f5f" stroke="#2b2a4a" stroke-width="1"/>
          </g>
          <g transform="translate(2268,1454)">
            <ellipse cx="0" cy="11" rx="44" ry="14" fill="#c9d3c0"/>
            <ellipse cx="0" cy="4" rx="31" ry="10" fill="#aebca0" stroke="#2b2a4a" stroke-width="1.3"/>
            <ellipse cx="17" cy="10" rx="7" ry="4.5" fill="#d6cfba" stroke="#2b2a4a" stroke-width="1"/>
            <path d="M-16 2 l3 -13 3 13" fill="#6f8f5f" stroke="#2b2a4a" stroke-width="1"/>
          </g>
        </g>
        <g transform="translate(2288,1606)" opacity=".32" fill="none" stroke="#2b2a4a" stroke-width="1.4">
          <circle r="46"/>
          <circle r="30" stroke-dasharray="2 6"/>
          <path d="M0 -58 L8 -9 0 0 -8 -9 Z" fill="#2b2a4a" stroke="none"/>
          <path d="M0 58 L8 9 0 0 -8 9 Z" fill="#2b2a4a" stroke="none" opacity=".45"/>
          <path d="M-58 0 L-9 8 0 0 -9 -8 Z" fill="#2b2a4a" stroke="none" opacity=".45"/>
          <path d="M58 0 L9 8 0 0 9 -8 Z" fill="#2b2a4a" stroke="none" opacity=".45"/>
          <text x="0" y="-68" text-anchor="middle" font-family="Segoe UI" font-size="15" font-weight="800" fill="#2b2a4a" stroke="none">N</text>
        </g>
      </svg>
      <svg class="route-svg" viewBox="0 0 2700 2100" aria-hidden="true">
        <path v-for="r in routes" :key="r.id" :d="r.d" :style="{stroke:r.color}"/>
      </svg>
=======

      <img class="pano-bg" :src="panoSrc" alt="">

      <svg class="sea-deco" viewBox="0 0 2600 1500" aria-hidden="true" v-html="seaDecor"></svg>
      <svg class="route-svg" viewBox="0 0 2600 1500" aria-hidden="true">
        <path v-if="routeD" :d="routeD"/>
      </svg>

      <!-- 第三单位之后的海雾：后层遮住地图，前层让更远的岛屿渐没入雾 -->
      <div class="fog-bank fog-back" aria-hidden="true">
        <svg viewBox="0 0 5033 1100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fogBackRamp" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#eef5f6" stop-opacity="0"/>
              <stop offset=".14" stop-color="#eef5f6" stop-opacity=".3"/>
              <stop offset=".38" stop-color="#eef5f6" stop-opacity=".6"/>
              <stop offset=".66" stop-color="#eef5f6" stop-opacity=".84"/>
              <stop offset="1" stop-color="#eef5f6" stop-opacity=".97"/>
            </linearGradient>
            <filter id="fogBackPuff" x="-30%" y="-50%" width="160%" height="200%">
              <feTurbulence type="fractalNoise" baseFrequency="0.0016 0.0045" numOctaves="3" seed="8" result="fogNoise"/>
              <feDisplacementMap in="SourceGraphic" in2="fogNoise" scale="80" xChannelSelector="R" yChannelSelector="G"/>
              <feGaussianBlur stdDeviation="16"/>
            </filter>
          </defs>
          <rect width="5033" height="1100" fill="url(#fogBackRamp)"/>
          <g class="fog-drift" filter="url(#fogBackPuff)">
            <ellipse cx="600" cy="700" rx="820" ry="230" fill="#f2f8f9" opacity=".5"/>
            <ellipse cx="1800" cy="420" rx="1000" ry="260" fill="#f2f8f9" opacity=".55"/>
            <ellipse cx="3000" cy="760" rx="1150" ry="300" fill="#f4f9fa" opacity=".65"/>
            <ellipse cx="4200" cy="480" rx="1200" ry="320" fill="#f5fafb" opacity=".75"/>
            <ellipse cx="4600" cy="960" rx="900" ry="220" fill="#f5fafb" opacity=".6"/>
          </g>
        </svg>
      </div>
      <div class="fog-bank fog-front" aria-hidden="true">
        <svg viewBox="0 0 3033 1100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fogFrontRamp" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#eef5f6" stop-opacity="0"/>
              <stop offset=".22" stop-color="#eef5f6" stop-opacity=".32"/>
              <stop offset=".55" stop-color="#eef5f6" stop-opacity=".66"/>
              <stop offset="1" stop-color="#eff6f7" stop-opacity=".93"/>
            </linearGradient>
            <filter id="fogFrontPuff" x="-30%" y="-50%" width="160%" height="200%">
              <feTurbulence type="fractalNoise" baseFrequency="0.0014 0.004" numOctaves="3" seed="21" result="fogNoise2"/>
              <feDisplacementMap in="SourceGraphic" in2="fogNoise2" scale="90" xChannelSelector="R" yChannelSelector="G"/>
              <feGaussianBlur stdDeviation="18"/>
            </filter>
          </defs>
          <rect width="3033" height="1100" fill="url(#fogFrontRamp)"/>
          <g class="fog-drift" filter="url(#fogFrontPuff)">
            <ellipse cx="500" cy="520" rx="900" ry="300" fill="#f3f9fa" opacity=".55"/>
            <ellipse cx="1600" cy="760" rx="1000" ry="320" fill="#f4fafb" opacity=".7"/>
            <ellipse cx="2600" cy="420" rx="900" ry="300" fill="#f5fbfc" opacity=".8"/>
          </g>
        </svg>
      </div>

      <!-- 左侧海岸贴图（图像一左半部分） -->
      <img class="coast-left" :src="coastLeft.src" alt=""
           :style="{left:coastLeft.x+'px',top:coastLeft.y+'px',width:coastLeft.w+'px',height:coastLeft.h+'px'}">

      <!-- sailboat / raft dock -->
      <div class="boat" :style="{left:boat.x+'px',top:boat.y+'px'}">
        <div class="boat-bob">
          <svg viewBox="0 0 120 110" aria-hidden="true">
            <ellipse cx="60" cy="90" rx="34" ry="8" fill="#0b4666" opacity=".26"/>
            <path d="M26 76 Q60 96 94 76 L84 92 Q60 104 36 92 Z" fill="#b07a45" stroke="#6d4526" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M34 77 H88" stroke="#f0dfae" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M60 78 V28" stroke="#6d4526" stroke-width="3.4" stroke-linecap="round"/>
            <path d="M63 34 L94 73 H63 Z" fill="#fbfeff" stroke="#124a68" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M57 42 L32 73 H57 Z" fill="#dcf3fa" stroke="#124a68" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M60 28 L74 21 L67 35 Z" fill="#e2553f" stroke="#8f2f24" stroke-width="1.4" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="boat-tag">码头 · 出发</div>
      </div>
>>>>>>> Stashed changes

      <!-- 装饰海岛：同一组 7 座岛沿海面重复两组 -->
      <div v-for="(d,i) in decor" :key="'decor'+i" class="island decor" aria-hidden="true" :style="pos(d)">
        <div class="island-float" :style="{animationDelay:(-(i*1.13)).toFixed(2)+'s'}">
          <div class="island-shadow" :style="{animationDelay:(-(i*1.13)).toFixed(2)+'s'}"></div>
          <img class="island-img" :src="d.art.src" alt="">
        </div>
      </div>

      <!-- home island -->
      <div class="island home" :class="{selected:selected==='home'}" data-island="home" :style="pos(home)">
        <div class="island-float" style="animation-delay:-1.2s">
<<<<<<< Updated upstream
=======
          <div class="island-shadow" style="animation-delay:-1.2s"></div>
          <div class="island-aura" style="animation-delay:-1.2s"></div>
>>>>>>> Stashed changes
          <img class="island-img" :src="home.art.src" alt="">
          <img class="home-cat" src="assets/lucky-sticker.png" alt="Lucky">
          <div class="island-tag" :style="{background:homeChecked?'#6f8f5f':'#b23a33'}">
            {{ homeChecked ? '✓ 今日已打卡' : '✦ 今日待打卡' }}
          </div>
          <div class="island-sign">
            <span>MY BASE · 本岛</span><b>Lucky 的小岛</b><small>主线 · 每日打卡</small>
          </div>
        </div>
      </div>

      <!-- course islands -->
      <div v-for="(o,i) in islands" :key="o.course.id" class="island sat"
           :class="{selected:selected===o.course.id, focused:focusId===o.course.id, many:o.course.tasks.length>4, dense:o.course.tasks.length>8, big:o.r>150}"
           :data-island="o.course.id" :style="pos(o)">
        <div class="island-float" :style="{animationDelay:(-(i*1.37)).toFixed(2)+'s'}">
<<<<<<< Updated upstream
          <img class="island-img" :src="focusId===o.course.id ? o.art.route.src : o.art.src" alt="">
=======
          <div class="island-shadow" :style="{animationDelay:(-(i*1.37)).toFixed(2)+'s'}"></div>
          <div class="island-aura" :style="{animationDelay:(-(i*1.37)).toFixed(2)+'s'}"></div>
          <img class="island-img" :src="o.art.src" alt="">
>>>>>>> Stashed changes
          <div class="island-tag" :style="{background:o.course.color}">
            {{ courseDone(o.course) }}/{{ o.course.tasks.length }} 任务
          </div>

          <template v-if="focusId===o.course.id">
            <button v-for="(g,k) in o.chapterNodes" :key="'cn'+g.stage" class="chapter-node"
                    :class="[g.side==='left'?'side-l':'side-r', activeChapterName===g.stage?'active':'', g.current?'current':'', phaseTotal(o.course,g.stage)===0?'empty':'', phaseTotal(o.course,g.stage)>0&&phaseDone(o.course,g.stage)===phaseTotal(o.course,g.stage)?'done':'']"
                    :style="{left:g.left+'%',top:g.top+'%','--c':g.color}"
                    :data-course="o.course.id" :data-stage="g.stage" :title="g.short">
              <svg v-if="phaseTotal(o.course,g.stage)>0&&phaseDone(o.course,g.stage)===phaseTotal(o.course,g.stage)" viewBox="0 0 24 24"><use href="#i-check"/></svg>
              <template v-else>{{ k+1 }}</template>
              <span class="cn-tag">
                <b>{{ g.short }}</b>
                <small v-if="phaseTotal(o.course,g.stage)>0">{{ phaseDone(o.course,g.stage) }}/{{ phaseTotal(o.course,g.stage) }}</small>
                <i v-if="g.current" class="cn-now">当前</i>
              </span>
            </button>
          </template>

          <div class="island-sign">
            <span>COURSE · 副本</span><b>{{ o.course.name }}</b>
            <small>{{ o.course.tasks.length }} 个任务 · 点击进入</small>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- course card -->
  <transition name="pop">
    <section class="d-card" v-if="cardOpen && selectedCourse" :key="selectedCourse.id">
      <button class="dc-close" @click="cardOpen=false" aria-label="关闭">×</button>
      <div class="dc-kicker-row">
        <span class="dc-dot" :style="{background:selectedCourse.color}"></span>
        <span class="dc-kicker">COURSE INSTANCE · 副本</span>
        <span class="dc-count">{{ courseDone(selectedCourse) }}/{{ selectedCourse.tasks.length }}</span>
      </div>
      <h2 class="dc-title">{{ selectedCourse.name }}</h2>
      <div class="dc-meta">{{ selectedCourse.schedule }} · {{ selectedCourse.teacher }}</div>
      <div class="dc-bar"><i :style="{width:progressOf(selectedCourse)+'%',background:selectedCourse.color}"></i></div>

      <div class="dc-sec"><h3>任务清单</h3><b>{{ courseDone(selectedCourse) }} / {{ selectedCourse.tasks.length }}</b></div>
      <div class="dc-filters">
        <button v-for="f in taskFilters" :key="f.id" class="dc-filter" :class="{on:taskFilter===f.id}" @click="taskFilter=f.id">
          {{ f.label }}<span>{{ taskFilterCount(f.id) }}</span>
        </button>
      </div>
      <template v-for="g in taskGroups">
        <div class="dc-group-head" v-if="g.tasks.length">
          <span>{{ g.label }}</span><i></i><small>{{ g.note }}</small>
        </div>
        <div class="dc-task" v-for="t in g.tasks" :key="t.id" role="button" tabindex="0"
             @click="openTask(selectedCourse.id,t.id)" @keyup.enter="openTask(selectedCourse.id,t.id)">
          <button class="dc-check" :class="{on:t.done}" @click.stop="toggleTask(selectedCourse,t)" :aria-label="t.done?'标记未完成':'标记完成'">
            <svg viewBox="0 0 24 24"><use href="#i-check"/></svg>
          </button>
          <div class="dc-task-main" :class="{done:t.done}">
            <b>{{ t.title }}</b>
            <small>截止 {{ t.due }} · 预计 {{ t.est }}</small>
            <span class="dc-reward" :class="{got:t.done}">{{ t.done ? '✓ 已获得 +10 学识' : '完成可得 +10 学识' }}</span>
          </div>
          <span class="dc-task-go" aria-hidden="true">详情 ›</span>
        </div>
      </template>
      <div class="dc-empty" v-if="!selectedTasks.length">这个分类里暂时没有任务</div>
      <div class="dc-pass" v-if="progressOf(selectedCourse)===100">🎉 副本通关 · 这门课圆满了</div>
      <div class="dc-foot">{{ courseDone(selectedCourse) }} 项已完成 · 已获得 {{ courseEarned(selectedCourse) }} 学识 · 还剩 {{ selectedCourse.tasks.length-courseDone(selectedCourse) }} 项可拿奖励</div>
    </section>
  </transition>

  <!-- home card -->
  <transition name="pop">
    <section class="d-card home-card" v-if="cardOpen && selected==='home'" key="home">
      <button class="dc-close" @click="cardOpen=false" aria-label="关闭">×</button>
      <div class="dc-kicker">DAILY BASE · 本岛</div>
      <h2 class="dc-title">Lucky 的小岛</h2>
      <div class="dc-meta">不管这学期几门课，这里永远亮着灯</div>
      <div class="home-lucky">
        <img src="assets/lucky-sticker.png" alt="Lucky">
        <div><b>Lucky</b><small>{{ petMood }}</small></div>
        <span class="home-points">✦ {{ points }} 学识</span>
      </div>
      <p class="warm">“{{ quote }}”</p>
      <button class="checkin-btn" :disabled="homeChecked" @click="homeCheckIn">
        {{ homeChecked ? '✓ 今天已经打过卡了' : '在小岛打卡 · +20 学识' }}
      </button>
      <div class="home-links">去 <a href="neufire-lucky-infinite-route.html">放学地图</a> 走走 · 看看 <a href="neufire-buddy-space.html">我的搭子</a></div>
    </section>
  </transition>

  <!-- chapter popover -->
  <transition name="pop">
    <section class="task-pop chapter-pop" v-if="activeChapter">
      <button class="dc-close" @click="activeChapterName=''" aria-label="关闭">×</button>
      <div class="tp-kicker">{{ activeChapter.course.name }} · CHAPTER {{ activeChapter.index+1 }}/{{ activeChapter.total }}</div>
      <h2 class="tp-title">{{ activeChapter.group.label }}</h2>
      <div class="dc-meta">{{ activeChapter.course.teacher }} 布置<template v-if="activeChapter.group.total"> · {{ activeChapter.group.done }}/{{ activeChapter.group.total }} 已完成</template><template v-else> · 老师还没布置任务</template></div>
      <div class="dc-bar"><i :style="{width:(activeChapter.group.total?activeChapter.group.done/activeChapter.group.total*100:0)+'%',background:activeChapter.group.color}"></i></div>

      <div class="dc-sec"><h3>本章任务</h3><b>{{ activeChapter.group.done }} / {{ activeChapter.group.total }}</b></div>
      <div class="dc-task" v-for="t in activeChapter.tasks" :key="t.id" role="button" tabindex="0"
           @click="openTask(activeChapter.course.id,t.id)" @keyup.enter="openTask(activeChapter.course.id,t.id)">
        <button class="dc-check" :class="{on:t.done}" @click.stop="toggleTask(activeChapter.course,t)" :aria-label="t.done?'标记未完成':'标记完成'">
          <svg viewBox="0 0 24 24"><use href="#i-check"/></svg>
        </button>
        <div class="dc-task-main" :class="{done:t.done}">
          <b>{{ t.title }}</b>
          <small>{{ t.type }} · 截止 {{ t.due }} · 预计 {{ t.est }}</small>
          <span class="dc-reward" :class="{got:t.done}">{{ t.done ? '✓ 已获得 +10 学识' : '完成可得 +10 学识' }}</span>
        </div>
        <span class="dc-task-go" aria-hidden="true">详情 ›</span>
      </div>

      <div class="phase-empty" v-if="activeChapter.tasks.length===0">
        <b>{{ activeChapter.group.current ? '这一章暂时没有任务' : '老师还没布置这一章的任务' }}</b>
        <small>任务会随着老师布置自动出现在这里</small>
      </div>

      <button class="add-task-btn" @click="addDemoTask">＋ 模拟老师刚布置一个任务</button>

      <div class="tp-nav">
        <button :disabled="activeChapter.index<=0" @click="goChapter(-1)">← 上一章</button>
        <span>CHAPTER {{ activeChapter.index+1 }} / {{ activeChapter.total }}</span>
        <button :disabled="activeChapter.index>=activeChapter.total-1" @click="goChapter(1)">下一章 →</button>
      </div>
    </section>
  </transition>

  <div class="map-note" v-show="!focusId"><b>THE SEMESTER SEA</b><br>ONE COURSE · ONE ISLAND</div>

  <!-- dock -->

  <!-- dock -->
  <section class="island-dock">
    <template v-if="!focusId">
      <div class="dock-info">
        <span class="k">SEMESTER SEA</span>
        <b>{{ courses.length }} 座课程岛</b>
        <small>已完成 {{ totalDone }}/{{ totalTasks }}</small>
      </div>
      <div class="dock-chips">
        <button class="chip" :class="{active:selected==='home'}" @click="selectChip('home')">
          <span class="cdot" style="background:#dfa63e"></span>本岛
        </button>
        <button v-for="c in courses" :key="c.id" class="chip" :class="{active:selected===c.id}" @click="selectChip(c.id)">
          <span class="cdot" :style="{background:c.color}"></span>{{ c.name }}
          <em>{{ courseDone(c) }}/{{ c.tasks.length }}</em>
        </button>
      </div>
      <div class="dock-tools">
        <span class="demo-label">学期</span>
        <button class="demo-btn" :class="{active:semester===1}" @click="setSemester(1)">大一上</button>
        <button class="demo-btn" :class="{active:semester===2}" @click="setSemester(2)">大一下</button>
        <button class="fit-btn" @click="applyFit()">全图</button>
      </div>
    </template>
    <template v-else-if="focusCourse">
      <button class="dock-back" @click="exitFocus">← 返回群岛</button>
      <div class="dock-focus-info">
        <span class="cdot" :style="{background:focusCourse.color}"></span>
        <b>{{ focusCourse.name }}</b>
        <small>{{ focusChapters.length }} 个章节 · {{ focusCourse.tasks.length }} 个任务 · 点章节看任务</small>
      </div>
      <div class="dock-flex"></div>
      <span class="dock-progress">{{ courseDone(focusCourse) }}/{{ focusCourse.tasks.length }} 任务</span>
      <button class="fit-btn" @click="openCourseCard">任务清单</button>
    </template>
  </section>

  <div class="enter-mask" v-if="enter">
    <div class="enter-card">
      <div class="enter-kicker">ENTERING DUNGEON</div>
      <h2 class="enter-title">{{ enter.name }}</h2>
      <div class="enter-sub">{{ enter.count }} 个任务 · 正在登岛</div>
      <div class="enter-island"><img :src="enter.art.src" alt=""></div>
      <div class="enter-bar"><i></i></div>
      <div class="enter-text">LOADING ISLAND...</div>
    </div>
  </div>

  <div class="toast" :class="{show:!!toast}">{{ toast }}</div>

  <!-- full-screen entrance -->
  <transition name="gate-fade" appear>
    <div class="gate" v-if="gateShow" @click="closeGate">
      <div class="gate-card">
        <div class="gate-box gate-welcome">欢迎进入学习副本</div>
        <div class="gate-box gate-chapter">{{ semesterInfo.chapter }}·{{ semesterInfo.term }}</div>
        <div class="gate-title">
          <span v-for="(ch,i) in gateChars" :key="i" class="gate-char" :style="{animationDelay:(.95+i*.13).toFixed(2)+'s'}">{{ ch }}</span>
        </div>
        <div class="gate-hint">点击任意处进入</div>
      </div>
    </div>
  </transition>
</main>

<script>
const {createApp} = Vue;

<<<<<<< Updated upstream
const WORLD_W=2700, WORLD_H=2100;
=======
const WORLD_W=11733, WORLD_H=1100;
const PANO_SRC='assets/dungeon/panorama.png';
const BOAT={x:Math.round(WORLD_W*.1696),y:Math.round(WORLD_H*.668)};
>>>>>>> Stashed changes
const LS_KEY='lucky-checkin-cafe-v1';
const DU_KEY='lucky-dungeon-v2';

const COLORS=['#b23a33','#6f8f5f','#dfa63e','#4f7d8c','#8f6a9e','#c4704f','#5d8a7a','#a8752e','#7b6a8f','#4d6a8a','#9a6b4f','#6b7f4a'];
const CHAPTER_COLORS=['#b23a33','#c98a2e','#4f7d8c','#7b6a8f','#6f8f5f','#c4704f'];

const QUOTES=[
  '别急着变厉害，先把今天的小事做完。',
  '一门课一座岛，慢慢走，岛会亮起来。',
  '今天的风很轻，适合把一件事做完。',
  '把任务一个一个划掉，海面就会安静下来。',
  '学不动的时候，就去小岛坐一会儿。',
  '你已经比开学的自己多会了一点。',
  '路标不会催你，但它一直亮着。',
  '今天也谢谢你，没有放弃。',
  '一门一岛，一岛一世界。',
  '愿你这学期的每座岛，都有人和你一起上。',
  '不用一次登顶，先走到岛边就好。',
  '把该做的做了，剩下的交给晚风。'
];

const KINDS=[
  {type:'随堂',name:'随堂测',est:'课堂 15 分钟'},
  {type:'作业',name:'课后习题',est:'约 40 分钟'},
  {type:'实验',name:'实验报告',est:'约 1 小时'},
  {type:'测试',name:'阶段小测',est:'约 45 分钟'}
];
const DAYS=['周一','周三','周五','周日'];
const CURRENT_WEEK=10;
const PHASES=[
  {short:'待布置',label:'老师布置 · 第一批'},
  {short:'待布置',label:'老师布置 · 第二批'},
  {short:'待布置',label:'老师布置 · 第三批'},
  {short:'待布置',label:'老师布置 · 第四批'}
];
function phaseOfWeek(w){
  if(!Number.isFinite(w))return Math.min(3,Math.floor((CURRENT_WEEK-1)/4));
  return Math.max(0,Math.min(3,Math.floor((w-1)/4)));
}
function genTasks(prefix,chapters){
  /* 老师只会陆续布置：已讲完的章节各 2 个任务，当前章节 2 个，未讲到的章节留白（待布置） */
  const rnd=mulberry32(hashStr(prefix+'-plan'));
  const off=Math.floor(rnd()*KINDS.length);
  const curPhase=phaseOfWeek(CURRENT_WEEK);
  const out=[];
  chapters.forEach(function(ch,ci){
    if(ci>curPhase)return;
    for(let j=0;j<2;j++){
      const idx=out.length;
      const kind=KINDS[(idx+off)%KINDS.length];
      const week=Math.min(CURRENT_WEEK,ci*4+2+j);
      out.push({
        id:prefix+'-'+(idx+1),
        title:ch+' · '+kind.name,
        stage:ch,
        type:kind.type,
        est:kind.est,
        week:week,
        due:DAYS[(idx+off)%4]+' 23:59 前',
        desc:'完成「'+ch+'」的'+kind.name+'，按老师要求提交。'
      });
    }
  });
  return out;
}
const BASE6=[
  {id:'ds',name:'数据结构',color:COLORS[0],schedule:'周一 1-2 节',teacher:'李老师',biome:'forest',
    tasks:genTasks('ds',['第一章 线性表','第二章 树','第三章 图','第四章 查找与排序'])},
  {id:'os',name:'操作系统',color:COLORS[1],schedule:'周三 3-4 节',teacher:'秦老师',biome:'village',
    tasks:genTasks('os',['第二章 进程','第三章 内存','第四章 文件','第五章 并发与设备'])},
  {id:'db',name:'数据库系统',color:COLORS[2],schedule:'周四 5-6 节',teacher:'周老师',biome:'rocky',
    tasks:genTasks('db',['第三章 查询','第四章 索引','第五章 事务','第六章 恢复'])},
  {id:'algo',name:'算法设计',color:COLORS[3],schedule:'周二 3-4 节',teacher:'徐老师',biome:'garden',
    tasks:genTasks('algo',['第一章 算法基础','第二章 排序与选择','第三章 动态规划','第四章 图算法'])},
  {id:'net',name:'计算机网络',color:COLORS[4],schedule:'周五 1-2 节',teacher:'何老师',biome:'lake',
    tasks:genTasks('net',['网络层','传输层','应用层','网络安全'])},
  {id:'eng',name:'大学英语',color:COLORS[5],schedule:'周二 5-6 节',teacher:'Amy',biome:'sport',
    tasks:genTasks('eng',['Unit 3','Unit 4','Unit 5','Unit 6'])}
];

const EXTRA6=[
  {id:'prob',name:'概率论',color:COLORS[6],schedule:'周四 1-2 节',teacher:'孙老师',biome:'rocky',
    tasks:genTasks('prob',['第三章 随机变量','第四章 数字特征','第五章 大数定律','第六章 参数估计'])},
  {id:'pe',name:'体育',color:COLORS[7],schedule:'周五 7-8 节',teacher:'马老师',biome:'sport',
    tasks:genTasks('pe',['体能','球类','田径','体测'])},
  {id:'math',name:'高等数学',color:COLORS[8],schedule:'周一 3-4 节',teacher:'赵老师',biome:'forest',
    tasks:genTasks('math',['第一章 极限','第二章 导数','第三章 积分','第四章 微分方程','第五章 级数'])},
  {id:'phys',name:'大学物理',color:COLORS[9],schedule:'周三 1-2 节',teacher:'郭老师',biome:'lake',
    tasks:genTasks('phys',['第一章 力学','第二章 振动与波','第三章 电磁学','第四章 光学'])},
  {id:'se',name:'软件工程',color:COLORS[10],schedule:'周二 7-8 节',teacher:'吴老师',biome:'village',
    tasks:genTasks('se',['第二章 需求','第三章 设计','第四章 编码','第五章 测试'])},
  {id:'pol',name:'毛概',color:COLORS[11],schedule:'周四 7-8 节',teacher:'郑老师',biome:'garden',
    tasks:genTasks('pol',['第一章','第二章','第三章','复习'])}
];

const SEMESTERS=[
  {id:1,term:'大一上',chapter:'第一章',title:'初出茅庐',courses:BASE6},
  {id:2,term:'大一下',chapter:'第二章',title:'渐入佳境',courses:EXTRA6}
];

<<<<<<< Updated upstream
/* ---------- island artwork (transparent PNG) ---------- */
const HOME_ART={src:'assets/island/clean/home.png',w:775,h:745};
const ISLAND_ART=[
  {src:'assets/island/clean/code.png',w:815,h:520,
   route:{src:'assets/rout-map/clean/route-code.png',w:523,h:393,pts:[[28,58],[46,42],[68,29],[81,70]]}},
  {src:'assets/island/clean/art.png',w:820,h:641,
   route:{src:'assets/rout-map/clean/route-art.png',w:446,h:424,pts:[[23,85],[48,57],[66,25],[82,54]]}},
  {src:'assets/island/clean/city.png',w:729,h:694,
   route:{src:'assets/rout-map/clean/route-city.png',w:645,h:423,pts:[[34,70],[43,52],[57,32],[64,72]]}},
  {src:'assets/island/clean/campus.png',w:735,h:545,
   route:{src:'assets/rout-map/clean/route-campus.png',w:591,h:395,pts:[[20,56],[45,31],[72,45],[70,72]]}},
  {src:'assets/island/clean/mountain.png',w:773,h:654,
   route:{src:'assets/rout-map/clean/route-mountain.png',w:489,h:394,pts:[[27,51],[47,36],[69,25],[82,71]]}},
  {src:'assets/island/clean/ruins.png',w:781,h:566,
   route:{src:'assets/rout-map/clean/route-ruins.png',w:572,h:403,pts:[[33,52],[42,36],[62,24],[77,72]]}},
  {src:'assets/island/clean/observatory.png',w:775,h:588,
   route:{src:'assets/rout-map/clean/route-observatory.png',w:529,h:407,pts:[[26,59],[46,48],[70,32],[66,76]]}}
=======
/* ---------- island artwork（桌面岛屿素材，抠白底后转 WebP） ---------- */
const ART_BASE='assets/dungeon/islands/';
const HOME_ART={src:ART_BASE+'base.webp',w:720,h:483,pts:[[26,60],[44,46],[62,30],[80,56]]};
/* 左侧海岸贴图（从 sea-town 抠出的图像一左半部分） */
const COAST_LEFT={src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/island/coast-left.png',x:-20,y:-30,w:933,h:1560};
const ISLAND_ART=[
  {src:ART_BASE+'ds.webp',w:720,h:547,pts:[[28,60],[46,44],[63,30],[80,58]]},
  {src:ART_BASE+'os.webp',w:720,h:554,pts:[[25,62],[43,48],[61,33],[79,60]]},
  {src:ART_BASE+'db.webp',w:720,h:611,pts:[[27,61],[45,47],[63,32],[81,59]]},
  {src:ART_BASE+'algo.webp',w:720,h:628,pts:[[26,60],[44,45],[62,31],[80,57]]},
  {src:ART_BASE+'net.webp',w:720,h:755,pts:[[28,62],[46,47],[64,32],[81,60]]},
  {src:ART_BASE+'eng.webp',w:720,h:592,pts:[[25,61],[43,46],[61,31],[79,58]]}
>>>>>>> Stashed changes
];

/* ---------- tiny helpers ---------- */
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function smoothClosed(pts){
  const n=pts.length;let d='M'+pts[0][0].toFixed(1)+','+pts[0][1].toFixed(1);
  for(let i=0;i<n;i++){
    const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
    const c1x=p1[0]+(p2[0]-p0[0])/6,c1y=p1[1]+(p2[1]-p0[1])/6;
    const c2x=p2[0]-(p3[0]-p1[0])/6,c2y=p2[1]-(p3[1]-p1[1])/6;
    d+='C'+c1x.toFixed(1)+','+c1y.toFixed(1)+' '+c2x.toFixed(1)+','+c2y.toFixed(1)+' '+p2[0].toFixed(1)+','+p2[1].toFixed(1);
  }
  return d+'Z';
}
function blobPath(seed,cx,cy,rx,ry,amp,pts){
  pts=pts||10;
  const rnd=mulberry32(hashStr(seed));const arr=[];
  for(let i=0;i<pts;i++){
    const a=i/pts*Math.PI*2;const j=1+(rnd()-0.5)*amp*2;
    arr.push([cx+Math.cos(a)*rx*j,cy+Math.sin(a)*ry*j]);
  }
  return smoothClosed(arr);
}
function treeSvg(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<ellipse cx="0" cy="13" rx="9" ry="3" fill="#2b2a4a" opacity=".12"/>'
    +'<rect x="-2.2" y="-2" width="4.4" height="14" rx="1.8" fill="#7a5433" stroke="#2b2a4a" stroke-width="1.1"/>'
    +'<circle cx="-5" cy="-7" r="8" fill="#6f8f5f" stroke="#2b2a4a" stroke-width="1.3"/>'
    +'<circle cx="5.5" cy="-6" r="8.5" fill="#789866" stroke="#2b2a4a" stroke-width="1.3"/>'
    +'<circle cx="0" cy="-13" r="9" fill="#82a06f" stroke="#2b2a4a" stroke-width="1.3"/>'
    +'</g>';
}
const BIOMES={
  forest:{grass:'#8fa778',inner:'#a6bb8a',hill:'#7c9664'},
  garden:{grass:'#9bb07f',inner:'#b2c294',hill:'#88a06c'},
  rocky:{grass:'#a2a97e',inner:'#b8bd92',hill:'#8f986e'},
  lake:{grass:'#94aa80',inner:'#abc097',hill:'#809a6d'},
  village:{grass:'#9aad7d',inner:'#b1c193',hill:'#879d6b'},
  sport:{grass:'#97ab76',inner:'#aec08c',hill:'#839a63'}
};
function hutSvg(x,y,s,accent){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<ellipse cx="0" cy="9" rx="11" ry="3.5" fill="#2b2a4a" opacity=".12"/>'
    +'<rect x="-8" y="-1" width="16" height="11" rx="1.5" fill="#f5e8ca" stroke="#2b2a4a" stroke-width="1.4"/>'
    +'<path d="M-10.5 0 L0 -10.5 10.5 0 Z" fill="'+accent+'" stroke="#2b2a4a" stroke-width="1.4" stroke-linejoin="round"/>'
    +'<rect x="-2.4" y="3.5" width="4.8" height="6.5" fill="#8a6a45" stroke="#2b2a4a" stroke-width="1"/>'
    +'</g>';
}
function rockSvg(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<ellipse cx="0" cy="5" rx="11" ry="4" fill="#2b2a4a" opacity=".10"/>'
    +'<path d="M-10 4 Q-12 -2 -5 -5 Q2 -9 8 -3 Q12 2 8 5 Z" fill="#cfc7b1" stroke="#2b2a4a" stroke-width="1.3" stroke-linejoin="round"/>'
    +'</g>';
}
function flowersSvg(rnd,accent,count){
  let out='';
  const palette=[accent,'#dfa63e','#f0e3c6'];
  for(let i=0;i<count;i++){
    const a=rnd()*Math.PI*2,rr=18+rnd()*28;
    const x=100+Math.cos(a)*rr,y=108+Math.sin(a)*rr*.66;
    out+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="2.1" fill="'+palette[i%palette.length]+'" opacity=".85"/>';
  }
  return out;
}
function tuftsSvg(rnd,count){
  let out='';
  for(let i=0;i<count;i++){
    const x=34+rnd()*132,y=58+rnd()*92;
    out+='<path d="M'+x.toFixed(1)+' '+y.toFixed(1)+' q2 -4 4 0 M'+(x+4).toFixed(1)+' '+y.toFixed(1)+' q2 -3 3 0" fill="none" stroke="#6f8259" stroke-width="1" stroke-linecap="round" opacity=".6"/>';
  }
  return out;
}
function bushSvg(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<circle cx="-5" cy="0" r="5" fill="#7a9163" stroke="#2b2a4a" stroke-width="1"/>'
    +'<circle cx="4" cy="-1" r="5.5" fill="#84a06c" stroke="#2b2a4a" stroke-width="1"/>'
    +'<circle cx="0" cy="-5" r="5" fill="#8ca975" stroke="#2b2a4a" stroke-width="1"/>'
    +'</g>';
}
function fruitTreeSvg(x,y,s,accent){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<ellipse cx="0" cy="13" rx="9" ry="3" fill="#2b2a4a" opacity=".12"/>'
    +'<rect x="-2" y="-2" width="4" height="14" rx="1.6" fill="#7a5433" stroke="#2b2a4a" stroke-width="1.1"/>'
    +'<circle cx="-5" cy="-6" r="8" fill="#6f8f5f" stroke="#2b2a4a" stroke-width="1.2"/>'
    +'<circle cx="5" cy="-5" r="8" fill="#789866" stroke="#2b2a4a" stroke-width="1.2"/>'
    +'<circle cx="0" cy="-12" r="8.5" fill="#82a06f" stroke="#2b2a4a" stroke-width="1.2"/>'
    +'<circle cx="-6" cy="-6" r="1.7" fill="#e08a3e"/><circle cx="5" cy="-9" r="1.7" fill="#e08a3e"/><circle cx="1" cy="-13" r="1.7" fill="#e08a3e"/>'
    +'</g>';
}
function cloudSvg(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<path d="M-12 2 Q-14 -5 -6 -6 Q-5 -12 2 -11 Q8 -14 11 -7 Q18 -7 16 1 Q13 6 6 5 L-7 5 Q-12 5 -12 2 Z" fill="#fdfaf0" stroke="#2b2a4a" stroke-width="1.2" stroke-linejoin="round"/>'
    +'</g>';
}
function boatSvg(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<path d="M-11 0 L11 0 L7 6 L-7 6 Z" fill="#f1e2c2" stroke="#2b2a4a" stroke-width="1.2" stroke-linejoin="round"/>'
    +'<path d="M0 -15 L0 -1 M0 -15 L9 -3 L0 -1" fill="#fffdf4" stroke="#2b2a4a" stroke-width="1.1" stroke-linejoin="round"/>'
    +'<path d="M-15 9 q15 4 30 0" fill="none" stroke="#4f7d8c" stroke-width="1.1" opacity=".6" stroke-linecap="round"/>'
    +'</g>';
}
function lighthouseSvg(x,y,s,accent){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<path d="M-6 16 L-4 -10 L4 -10 L6 16 Z" fill="#fdf7e9" stroke="#2b2a4a" stroke-width="1.3" stroke-linejoin="round"/>'
    +'<path d="M-5 5 L5 5 M-4.5 -1 L4.5 -1" stroke="'+accent+'" stroke-width="2.4"/>'
    +'<rect x="-4.5" y="-15" width="9" height="5" rx="1.5" fill="#f3d98a" stroke="#2b2a4a" stroke-width="1.2"/>'
    +'<path d="M-5.5 -15 L0 -20 L5.5 -15 Z" fill="'+accent+'" stroke="#2b2a4a" stroke-width="1.2" stroke-linejoin="round"/>'
    +'<path d="M-8 -12 L-11 -14 M8 -12 L11 -14" stroke="#e0b45a" stroke-width="1.4" stroke-linecap="round"/>'
    +'</g>';
}
function windmillSvg(x,y,s,accent){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<path d="M-7 14 L-4 -8 L4 -8 L7 14 Z" fill="#f5e8ca" stroke="#2b2a4a" stroke-width="1.4" stroke-linejoin="round"/>'
    +'<path d="M-3 2 L3 2" stroke="'+accent+'" stroke-width="2.2"/>'
    +'<circle cx="0" cy="-10" r="2.4" fill="#2b2a4a"/>'
    +'<path d="M0 -10 L0 -24 M0 -10 L13 -15 M0 -10 L0 4 M0 -10 L-13 -15" stroke="#2b2a4a" stroke-width="1.5" stroke-linecap="round"/>'
    +'</g>';
}
function mountainSvg(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
    +'<path d="M-26 20 Q-19 3 -11 -12 Q-5 -24 0 -24 Q7 -23 12 -11 Q20 4 25 20 Z" fill="#7e9169" stroke="#2b2a4a" stroke-width="2" stroke-linejoin="round"/>'
    +'<path d="M-9 -8 Q-4 -22 0 -24 Q5 -22 9 -8 Q4 -4 0 -8 Q-4 -4 -9 -8 Z" fill="#fdf7e9" stroke="#2b2a4a" stroke-width="1.2" stroke-linejoin="round"/>'
    +'<path d="M-16 12 q9 -4 19 -1 M-8 17 q9 -3 17 -1" fill="none" stroke="#6d8057" stroke-width="1" stroke-linecap="round" opacity=".6"/>'
    +'</g>';
}
function fenceSvg(x,y,w){
  let s='';
  for(let i=0;i<=4;i++){
    s+='<rect x="'+(x+i*w/4).toFixed(1)+'" y="'+y+'" width="2" height="8" fill="#8a6a45" stroke="#2b2a4a" stroke-width="1"/>';
  }
  return s+'<path d="M'+x+' '+(y+3)+' H'+(x+w)+' M'+x+' '+(y+7)+' H'+(x+w)+'" stroke="#8a6a45" stroke-width="1.6" stroke-linecap="round"/>';
}
function labelSvg(x,y,text){
  const w=text.length*7+10;
  return '<g transform="translate('+x+','+y+') rotate(-1.5)">'
    +'<rect x="'+(-w/2).toFixed(1)+'" y="-8.5" width="'+w+'" height="14" rx="4" fill="#fffdf4" stroke="#2b2a4a" stroke-width="1.2"/>'
    +'<text x="0" y="2.2" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="7" font-weight="700" fill="#2b2a4a">'+text+'</text>'
    +'</g>';
}
function trackSvg(){
  return '<ellipse cx="136" cy="132" rx="26" ry="13" fill="#d59a7f" stroke="#2b2a4a" stroke-width="1.8"/>'
    +'<ellipse cx="136" cy="132" rx="17" ry="7.5" fill="#8fa778" stroke="#2b2a4a" stroke-width="1.2"/>'
    +'<ellipse cx="136" cy="132" rx="22" ry="10.5" fill="none" stroke="#fdf7e9" stroke-width="1.1" stroke-dasharray="3 4" opacity=".85"/>';
}
function pondSvg(x,y,rx,ry){
  return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#a9c9c4" stroke="#2b2a4a" stroke-width="1.6"/>'
    +'<ellipse cx="'+(x+4)+'" cy="'+(y-3)+'" rx="'+(rx*.52).toFixed(1)+'" ry="'+(ry*.4).toFixed(1)+'" fill="#c6e0da" opacity=".85"/>';
}

const LABELS={
  forest:[['后山',56,43],['林间',172,146]],
  village:[['村口',34,80],['风车坡',162,56]],
  rocky:[['灯塔',151,57],['礁石滩',170,146]],
  garden:[['橘园',34,116],['花田',168,126]],
  lake:[['湖心',136,112],['小码头',74,142]],
  sport:[['操场',136,132],['看台',162,118]]
};
function islandSvg(seed,accent,biome,detail){
  const pal=BIOMES[biome]||BIOMES.forest;
  const foam=blobPath(seed+'-f',100,112,98,86,.10,14);
  const sand=blobPath(seed+'-a',100,110,95,82,.13,14);
  const grass=blobPath(seed+'-b',100,104,92,78,.15,14);
  const meadow=blobPath(seed+'-m',89,93,64,46,.15);
  const hill=blobPath(seed+'-h',75,79,36,22,.18);
  const rnd=mulberry32(hashStr(seed+'-deco'));
  let contours='';
  if(!detail){
    contours='<path d="M74 88 q16 -8 32 -3" fill="none" stroke="'+pal.hill+'" stroke-width="1.4" stroke-linecap="round" opacity=".45"/>'
      +'<path d="M82 78 q14 -6 28 -2" fill="none" stroke="'+pal.hill+'" stroke-width="1.1" stroke-linecap="round" opacity=".3"/>';
  }
  let deco='';
  if(detail){
    deco+='<path d="M120 34 q4 -4 8 0 q4 -4 8 0 M100 26 q3 -3 6 0 q3 -3 6 0" fill="none" stroke="#2b2a4a" stroke-width="1.1" stroke-linecap="round" opacity=".6"/>';
    deco+=rockSvg(58,140,.8)+rockSvg(148,134,.7)+flowersSvg(rnd,accent,6);
    deco+=tuftsSvg(rnd,10)+bushSvg(62,86,.75)+bushSvg(130,136,.75)+bushSvg(76,72,.7)+bushSvg(148,116,.72);
    deco+=treeSvg(44,112,.75)+treeSvg(154,104,.75)+treeSvg(64,132,.7)+treeSvg(140,128,.7);
    deco+='<g transform="translate(192,18)"><ellipse cx="0" cy="4" rx="9" ry="4.5" fill="#ecd9ae" stroke="#2b2a4a" stroke-width="1.2"/><ellipse cx="0" cy="0" rx="6" ry="3.2" fill="#95a97a" stroke="#2b2a4a" stroke-width="1.1"/>'+treeSvg(0,-1,.42)+'</g>';
    deco+=boatSvg(8,184,.65);
    if(biome==='forest'){
      deco+='<path d="M60 92 C68 104 84 108 90 120 C96 132 110 136 126 140" fill="none" stroke="#2b2a4a" stroke-width="4.4" stroke-linecap="round" opacity=".2"/>'
        +'<path d="M60 92 C68 104 84 108 90 120 C96 132 110 136 126 140" fill="none" stroke="#bcdcd6" stroke-width="3" stroke-linecap="round"/>';
      deco+=mountainSvg(64,78,.95)+cloudSvg(88,57,.8);
      deco+=treeSvg(84,96,.9)+treeSvg(84,136,.85)+treeSvg(132,108,.9);
      deco+=hutSvg(124,116,.72,accent);
      deco+='<path d="M132 104 q3 -4 0 -8" fill="none" stroke="#cfc7b1" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>';
    }else if(biome==='village'){
      deco+=hutSvg(76,118,1.0,accent)+hutSvg(124,108,.85,accent);
      deco+=windmillSvg(146,100,.85,accent);
      deco+=fenceSvg(62,132,30);
      deco+=treeSvg(84,92,.9)+fruitTreeSvg(56,120,.9,accent);
    }else if(biome==='rocky'){
      deco+=lighthouseSvg(150,88,1.0,accent);
      deco+=rockSvg(72,126,1.25)+rockSvg(78,140,1.0)+rockSvg(132,122,.95)+rockSvg(54,112,.8);
      deco+=treeSvg(84,100,.85);
      deco+='<path d="M60 146 l4 6 M86 154 l4 6 M116 154 l3 5" stroke="#5f5544" stroke-width="1.3" stroke-linecap="round"/>';
    }else if(biome==='garden'){
      deco+=fruitTreeSvg(62,124,1.0,accent)+fruitTreeSvg(84,132,.9,accent)+fruitTreeSvg(138,116,.95,accent);
      if(seed!=='home')deco+=hutSvg(124,112,.8,accent);
      deco+=flowersSvg(rnd,accent,8);
      deco+=fenceSvg(120,142,30);
    }else if(biome==='lake'){
      deco+='<path d="M58 94 C66 106 84 108 90 118" fill="none" stroke="#2b2a4a" stroke-width="4.2" stroke-linecap="round" opacity=".2"/>'
        +'<path d="M58 94 C66 106 84 108 90 118" fill="none" stroke="#bcdcd6" stroke-width="2.8" stroke-linecap="round"/>';
      deco+=pondSvg(136,132,24,13);
      deco+='<path d="M118 143 h18" stroke="#8a6a45" stroke-width="3.2" stroke-linecap="round"/>'
        +'<path d="M122 139 v8 M132 139 v8" stroke="#6b4a2f" stroke-width="1.5"/>';
      deco+=boatSvg(140,130,.55);
      deco+=treeSvg(70,96,.9)+treeSvg(136,102,.9)+treeSvg(84,116,.8);
    }else if(biome==='sport'){
      deco+=trackSvg();
      deco+='<g transform="translate(152,98)"><rect x="-1" y="-14" width="2.2" height="20" fill="#8a6a45" stroke="#2b2a4a" stroke-width="1"/><path d="M1.2 -14 L14 -10 1.2 -6 Z" fill="'+accent+'" stroke="#2b2a4a" stroke-width="1" stroke-linejoin="round"/></g>';
      deco+='<g transform="translate(162,146)"><rect x="-12" y="-2" width="24" height="6" rx="1.5" fill="#d9cba6" stroke="#2b2a4a" stroke-width="1.3"/><path d="M-12 -2 L-7 -8 L17 -8 L24 -2" fill="#cfc1a0" stroke="#2b2a4a" stroke-width="1.3" stroke-linejoin="round"/></g>';
      deco+=treeSvg(72,100,.9)+treeSvg(60,124,.8);
    }
    if(seed!=='home'&&LABELS[biome]){
      LABELS[biome].forEach(function(l){deco+=labelSvg(l[1],l[2],l[0]);});
    }
  }
  return '<ellipse cx="100" cy="182" rx="70" ry="10" fill="#2b2a4a" opacity=".10"/>'
    +'<path d="'+foam+'" fill="#fcf7e8" opacity=".85"/>'
    +'<path d="'+sand+'" fill="#ecd9ae" stroke="#2b2a4a" stroke-width="2.4" stroke-linejoin="round"/>'
    +'<path d="'+grass+'" fill="#7d7158" transform="translate(2.5,5)"/>'
    +'<path d="'+grass+'" fill="'+pal.grass+'" stroke="#2b2a4a" stroke-width="2.2" stroke-linejoin="round"/>'
    +'<path d="'+meadow+'" fill="'+pal.hill+'" opacity=".45"/>'
    +'<path d="'+hill+'" fill="'+pal.hill+'" opacity=".6"/>'
    +'<path d="M20 58 q6 -4 12 0 q6 4 12 0" fill="none" stroke="#7fa8b0" stroke-width="1.2" stroke-linecap="round" opacity=".45"/>'
    +'<path d="M158 168 q6 -4 12 0 q6 4 12 0" fill="none" stroke="#7fa8b0" stroke-width="1.1" stroke-linecap="round" opacity=".4"/>'
    +contours+deco;
}
function todayKey(){
  const d=new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function dayOfYear(){
  const d=new Date(),s=new Date(d.getFullYear(),0,0);
  return Math.floor((d-s)/86400000);
}

/* ---------- task route (200x200 island space) ---------- */
const ROUTE_SHORT=[[43,154],[64,143],[54,126],[78,116],[73,95],[99,86],[120,75],[144,60]];
const ROUTE_LONG=[
  [40,148],[66,146],[92,149],[118,145],[140,138],[150,128],[144,120],
  [124,116],[98,119],[72,115],[50,110],[41,101],[47,91],
  [62,88],[88,90],[112,84],[134,78],[146,68],[142,64]
];
/* four broad hand-drawn bends, long enough for 16-20 task stops */
const ROUTE_DENSE=[
  [38,160],[72,156],[108,160],[142,152],[158,140],
  [154,127],[128,120],[96,125],[64,119],[45,110],
  [40,97],[62,90],[96,95],[130,89],[154,81],
  [158,69],[140,61],[112,66],[82,61],[56,53],[40,47]
];
function routePathD(pts){
  let d='M'+pts[0][0]+','+pts[0][1];
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    const c1x=p1[0]+(p2[0]-p0[0])/6,c1y=p1[1]+(p2[1]-p0[1])/6;
    const c2x=p2[0]-(p3[0]-p1[0])/6,c2y=p2[1]-(p3[1]-p1[1])/6;
    d+='C'+c1x.toFixed(1)+','+c1y.toFixed(1)+' '+c2x.toFixed(1)+','+c2y.toFixed(1)+' '+p2[0]+','+p2[1];
  }
  return d;
}
const SHORT_D=routePathD(ROUTE_SHORT);
const LONG_D=routePathD(ROUTE_LONG);
const DENSE_D=routePathD(ROUTE_DENSE);
const ROUTE_CENTER=[[100,164],[108,150],[98,136],[106,122],[96,108],[104,94],[96,80],[102,66],[100,54]];
const CENTER_D=routePathD(ROUTE_CENTER);
function stageShort(s){
  const m=s.match(/^(第[一二三四五六七八九十]+章)/);
  if(m)return m[1];
  const u=s.match(/^(Unit \\d+)/);
  if(u)return u[1];
  return s;
}
function sampleRoute(pts,count,t0,t1){
  const segs=[];let total=0;
  for(let i=0;i<pts.length-1;i++){
    const dx=pts[i+1][0]-pts[i][0],dy=pts[i+1][1]-pts[i][1];
    const l=Math.hypot(dx,dy);segs.push({a:pts[i],b:pts[i+1],l:l});total+=l;
  }
  const out=[];
  for(let k=0;k<count;k++){
    const t=count===1?0.5:t0+(k/(count-1))*(t1-t0);
    let d=t*total,seg=segs[segs.length-1];
    for(let i=0;i<segs.length;i++){if(d<=segs[i].l){seg=segs[i];break;}d-=segs[i].l;}
    const r=seg.l?Math.min(1,d/seg.l):0;
    const x=seg.a[0]+(seg.b[0]-seg.a[0])*r;
    const y=seg.a[1]+(seg.b[1]-seg.a[1])*r;
    out.push({left:x/2,top:y/2,side:(x<100?'right':'left')});
  }
  return out;
}

createApp({
  data(){
    let dun={},shared={};
    try{dun=JSON.parse(localStorage.getItem(DU_KEY)||'{}')||{}}catch(e){dun={}}
    try{shared=JSON.parse(localStorage.getItem(LS_KEY)||'{}')||{}}catch(e){shared={}}
    const points=Number.isFinite(shared.points)?shared.points:236;
    const pet=shared.pet&&typeof shared.pet==='object'
      ? {food:shared.pet.food??2,mood:shared.pet.mood??72}
      : {food:2,mood:72};
    return {
      semester: (dun.semester===2||dun.dataset===12)?2:1,
<<<<<<< Updated upstream
      courses:[], islands:[], routes:[],
      home:{id:'home',x:WORLD_W/2,y:WORLD_H/2,r:230,art:HOME_ART},
=======
      courses:[], islands:[], decor:[], routeD:'',
      home:{id:'home',x:Math.round(WORLD_W*.233),y:Math.round(WORLD_H*.5),r:180,art:HOME_ART},
      panoSrc:PANO_SRC,
      coastLeft:COAST_LEFT,
      boat:{x:BOAT.x,y:BOAT.y},
      seaDecor:buildSeaDecor(), cloudBanks:CLOUD_BANKS, dockOpen:false,
>>>>>>> Stashed changes
      selected:'home', cardOpen:false, focusId:'', activeTaskId:'', activeChapterName:'', enter:null,
      gateShow:true,
      taskFilter:'all',
      taskFilters:[{id:'all',label:'全部'},{id:'todo',label:'未完成'},{id:'done',label:'已完成'}],
      cam:{s:.5,tx:0,ty:0}, fitS:.5,
      dragging:false, dragStart:null, moved:0, pressTarget:null,
      points, pet,
      savedTasks:dun.tasks||{},
      extras:dun.extras||{},
      rewarded:dun.rewarded||{},
      homeCheckin:dun.homeCheckin||'',
      todayKey:todayKey(),
      quote:QUOTES[dayOfYear()%QUOTES.length],
      toast:''
    };
  },
  computed:{
    worldTransform(){const c=this.cam;return 'translate3d('+c.tx+'px,'+c.ty+'px,0) scale('+c.s+')';},
    selectedCourse(){return this.courses.find(c=>c.id===this.selected)||null;},
    focusCourse(){return this.courses.find(c=>c.id===this.focusId)||null;},
    semesterInfo(){return SEMESTERS[this.semester-1];},
    gateChars(){return this.semesterInfo.title.split('');},
    selectedTasks(){
      const c=this.selectedCourse;
      if(!c)return [];
      let arr=c.tasks.slice();
      if(this.taskFilter==='todo')arr=arr.filter(t=>!t.done);
      if(this.taskFilter==='done')arr=arr.filter(t=>t.done);
      if(this.taskFilter==='done')arr.sort((a,b)=>(b.week||0)-(a.week||0));
      else arr.sort((a,b)=>(a.week||0)-(b.week||0));
      return arr;
    },
    taskGroups(){
      const c=this.selectedCourse;
      if(!c)return [];
      if(this.taskFilter==='todo')return [{label:'待完成',note:'按截止时间从近到远',tasks:this.selectedTasks}];
      if(this.taskFilter==='done')return [{label:'已完成',note:'最近截止在前',tasks:this.selectedTasks}];
      const todo=c.tasks.filter(t=>!t.done).sort((a,b)=>(a.week||0)-(b.week||0));
      const done=c.tasks.filter(t=>t.done).sort((a,b)=>(b.week||0)-(a.week||0));
      return [
        {label:'待完成',note:'按截止时间从近到远',tasks:todo},
        {label:'已完成',note:'最近截止在前',tasks:done}
      ].filter(g=>g.tasks.length);
    },
    focusChapters(){
      const c=this.focusCourse;
      if(!c)return [];
      const current=Math.floor((CURRENT_WEEK-1)/4);
      return PHASES.map((p,i)=>{
        const tasks=c.tasks.filter(t=>phaseOfWeek(t.week)===i);
        return {name:'p'+i,short:this.phaseShort(c,i),label:this.phaseLabel(c,i),color:CHAPTER_COLORS[i%CHAPTER_COLORS.length],tasks:tasks,done:tasks.filter(t=>t.done).length,total:tasks.length,current:i===current};
      });
    },
    activeChapter(){
      const c=this.focusCourse;
      const name=this.activeChapterName;
      if(!c||!name)return null;
      const list=this.focusChapters;
      const idx=list.findIndex(g=>g.name===name);
      if(idx<0)return null;
      return {course:c,group:list[idx],index:idx,total:list.length,tasks:list[idx].tasks.slice().sort((a,b)=>(a.week||0)-(b.week||0))};
    },
    homeChecked(){return this.homeCheckin===this.todayKey;},
    totalTasks(){return this.courses.reduce((n,c)=>n+c.tasks.length,0);},
    totalDone(){return this.courses.reduce((n,c)=>n+this.courseDone(c),0);},
    petMood(){return this.pet.mood>=80?'今天心情超好':this.pet.mood>=50?'暖乎乎地跟着你':'有点饿了，想吃饭团';}
  },
  created(){
    this.buildCourses();
    this.layoutIslands();
    this.applyFit(false);
  },
  mounted(){
    this._gateT=setTimeout(()=>{this.gateShow=false;},4000);
    window.addEventListener('resize',()=>{
      if(this.focusId)this.focusIsland(this.focusId,true);
      else this.applyFit(false);
    });
    const back=new URLSearchParams(location.search).get('course');
    if(back && this.courses.some(c=>c.id===back)){
      this.$nextTick(()=>this.focusIsland(back,true));
    }
    window.addEventListener('keydown',(e)=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        if(this.focusId||this.cardOpen||this.activeChapterName)return;
        this.cam.tx+=(e.key==='ArrowLeft'?160:-160);
        this.clampCam();
        return;
      }
      if(e.key!=='Escape')return;
      if(this.enter)this.cancelEnter();
      else if(this.activeChapterName)this.activeChapterName='';
      else if(this.focusId)this.exitFocus();
      else this.cardOpen=false;
    });
  },
  methods:{
    hash(s){return hashStr(s)/4294967295;},
    buildCourses(){
      const raw=SEMESTERS[this.semester-1].courses;
      this.courses=raw.map(c=>{
        const base=c.tasks.map(t=>({id:t.id,title:t.title,stage:t.stage,type:t.type,est:t.est,week:t.week,due:t.due,desc:t.desc,done:!!this.savedTasks[t.id]}));
        const extra=(this.extras[c.id]||[]).map(t=>({id:t.id,title:t.title,stage:t.stage,type:t.type,est:t.est,week:t.week,due:t.due,desc:t.desc,done:!!this.savedTasks[t.id]}));
        return {id:c.id,name:c.name,color:c.color,schedule:c.schedule,teacher:c.teacher,biome:c.biome,tasks:base.concat(extra)};
      });
    },
    layoutIslands(){
<<<<<<< Updated upstream
      const cx=WORLD_W/2, cy=WORLD_H/2;
      this.home={id:'home',x:cx,y:cy,r:230,art:HOME_ART};
      const n=this.courses.length;
      const innerCount=n<=6?n:Math.ceil(n/2);
      const outerCount=n<=6?0:n-innerCount;
      const list=[];
      this.courses.forEach((c,i)=>{
        let ang,rad;
        if(n<=6){
          ang=-Math.PI/2+(i/n)*Math.PI*2;
          rad=n<=3?410:480;
        }else{
          const isInner=i<innerCount;
          const cnt=isInner?innerCount:outerCount;
          const idx=isInner?i:i-innerCount;
          ang=-Math.PI/2+((idx+(isInner?0:.5))/cnt)*Math.PI*2;
          rad=isInner?490:800;
        }
        ang+=(this.hash(c.id)-.5)*.10;
        rad+=(this.hash(c.id+'r')-.5)*40;
        const x=cx+Math.cos(ang)*rad, y=cy+Math.sin(ang)*rad;
        const r=182+Math.min(c.tasks.length,6)*5;
=======
      /* 一个单位 = 主岛居中 + 6 座小岛环绕，共重复 3 个单位，每屏一个单位 */
      const CX=[.233,.435,.639].map(v=>Math.round(WORLD_W*v));
      const CY=Math.round(WORLD_H*.5);
      const R_MAIN=180, R_SAT=105;
      const RING=[[18,-236],[-444,-118],[440,-126],[-424,124],[448,118],[-14,238]];
      const c0={x:CX[0],y:CY};
      this.home={id:'home',x:c0.x,y:c0.y,r:R_MAIN,art:HOME_ART};
      const list=[];
      this.courses.forEach((c,i)=>{
        const off=RING[i%RING.length];
        let x=c0.x+off[0], y=c0.y+off[1], r=R_SAT;
        /* 大学物理岛放大，放到左侧海岸外的海面 */
        if(c.id==='phys'){x=Math.round(WORLD_W*.093);y=Math.round(WORLD_H*.712);r=176;}
        /* 毛概岛放到图中框选的海面 */
        if(c.id==='pol'){x=Math.round(WORLD_W*.180);y=Math.round(WORLD_H*.738);r=176;}
        /* 体育岛放到海岸弯道下方的海面 */
        if(c.id==='pe'){x=Math.round(WORLD_W*.207);y=Math.round(WORLD_H*.187);r=105;}
>>>>>>> Stashed changes
        const undone=c.tasks.filter(t=>!t.done);
        const cur=undone.length?Math.min.apply(null,undone.map(t=>phaseOfWeek(t.week))):PHASES.length-1;
        const art=ISLAND_ART[i%ISLAND_ART.length];
        const pts=art.pts;
        const nodes=PHASES.map((g,k)=>{
          const pt=pts[k%pts.length];
          return {left:pt[0],top:pt[1],side:pt[0]>54?'left':'right',stage:'p'+k,short:this.phaseShort(c,k),color:CHAPTER_COLORS[k%CHAPTER_COLORS.length],current:k===cur};
        });
        list.push({course:c,x:x,y:y,r:r,art:art,chapterNodes:nodes});
      });
      this.routes=list.map(o=>{
        const dx=o.x-cx,dy=o.y-cy,len=Math.max(1,Math.hypot(dx,dy));
        const ux=dx/len,uy=dy/len;
        const sx=cx+ux*this.home.r*.78, sy=cy+uy*this.home.r*.78;
        const ex=o.x-ux*o.r*.62, ey=o.y-uy*o.r*.62;
        const curve=(this.hash(o.course.id+'c')-.5)*90;
        const mx=(sx+ex)/2+(-uy)*curve, my=(sy+ey)/2+ux*curve;
        return {id:o.course.id,color:o.course.color,
          d:'M'+sx.toFixed(1)+','+sy.toFixed(1)+' Q'+mx.toFixed(1)+','+my.toFixed(1)+' '+ex.toFixed(1)+','+ey.toFixed(1)};
      });
      this.islands=list;
<<<<<<< Updated upstream
=======
      /* 后两个单位为装饰性重复 */
      const decor=[];
      for(let u=1;u<3;u++){
        const cx=CX[u],cy=CY;
        decor.push({x:cx,y:cy,r:R_MAIN,art:HOME_ART});
        ISLAND_ART.forEach(function(art,k){
          const off=RING[k];
          decor.push({x:cx+off[0],y:cy+off[1],r:R_SAT,art:art});
        });
      }
      this.decor=decor;
      /* 探索航线：本岛 → 课程岛（大学物理独立放在左侧，不连线） */
      const pts=[[this.home.x,this.home.y]];
      list.forEach(function(o){if(!['phys','pol','pe'].includes(o.course.id))pts.push([o.x,o.y]);});
      this.routeD=routePathD(pts);
>>>>>>> Stashed changes
    },
    pos(o){
      return {left:o.x+'px',top:o.y+'px',width:(o.r*2)+'px',height:(o.r*2*o.art.h/o.art.w)+'px'};
    },
    courseDone(c){return c.tasks.filter(t=>t.done).length;},
    courseEarned(c){return c.tasks.filter(t=>t.done&&this.rewarded[t.id]).length*10;},
    taskFilterCount(id){
      const c=this.selectedCourse;
      if(!c)return 0;
      if(id==='todo')return c.tasks.filter(t=>!t.done).length;
      if(id==='done')return c.tasks.filter(t=>t.done).length;
      return c.tasks.length;
    },
    progressOf(c){return c.tasks.length?Math.round(this.courseDone(c)/c.tasks.length*100):0;},
    computeFit(){
<<<<<<< Updated upstream
      const items=[this.home].concat(this.islands);
      let minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
      items.forEach(o=>{
        const e=o.r*1.08+16;
        minX=Math.min(minX,o.x-e);maxX=Math.max(maxX,o.x+e);
        minY=Math.min(minY,o.y-e);maxY=Math.max(maxY,o.y+e+18);
      });
      const vw=innerWidth,vh=innerHeight;
      const padL=24,padR=24,padT=24,padB=124;
      const aw=Math.max(200,vw-padL-padR), ah=Math.max(160,vh-padT-padB);
      const bw=Math.max(1,maxX-minX), bh=Math.max(1,maxY-minY);
      const s=Math.min(aw/bw,ah/bh,1.15);
      return {s:s,
        tx:padL+aw/2-s*(minX+maxX)/2,
        ty:padT+ah/2-s*(minY+maxY)/2};
=======
      /* 全景底图：上下撑满视口高度，水平方向左右拖动探索 */
      const vw=innerWidth,vh=innerHeight;
      const s=Math.max(.32,vh/WORLD_H);
      const anchor=this.home?this.home.x:WORLD_W*.233;
      return {s:s,
        tx:vw*.5-s*anchor,
        ty:0};
>>>>>>> Stashed changes
    },
    applyFit(){
      this.cam=this.computeFit();
      this.fitS=this.cam.s;
      this.clampCam();
    },
    clampCam(){
      /* 背景始终铺满：左右不露出世界外的空白 */
      const vw=innerWidth,vh=innerHeight,s=this.cam.s;
      const w=WORLD_W*s,h=WORLD_H*s;
<<<<<<< Updated upstream
      if(w>vw){this.cam.tx=Math.min(40,Math.max(vw-w-40,this.cam.tx));}
      if(h>vh){this.cam.ty=Math.min(40,Math.max(vh-h-40,this.cam.ty));}
=======
      if(w>vw){this.cam.tx=Math.min(0,Math.max(vw-w,this.cam.tx));}
      else{this.cam.tx=(vw-w)/2;}
      if(h>vh){this.cam.ty=Math.min(0,Math.max(vh-h,this.cam.ty));}
      else{this.cam.ty=(vh-h)/2;}
>>>>>>> Stashed changes
    },
    focusIsland(id,keep){
      const o=this.islands.find(i=>i.course.id===id);
      if(!o)return;
      this.focusId=id;this.selected=id;
      if(!keep){this.activeChapterName='';this.cardOpen=false;}
      const vw=innerWidth,vh=innerHeight;
      let cx,target,cy;
      if(vw<=860){
        cx=vw/2;cy=vh*.37;
        target=Math.min(vw*.92,(vh-170)*.8);
      }else{
        const popLeft=vw>1080?vw-334:vw-354;
        target=Math.min((vw-360)*.98,vh*.99);
        cx=Math.min(vw/2,popLeft-0.46*target);
        cy=vh*.47;
      }
      const s=Math.min(2.8,Math.max(.85,target/(2*o.r)));
      this.cam={s:s,tx:cx-s*o.x,ty:cy-s*o.y};
    },
    exitFocus(){
      this.focusId='';this.activeChapterName='';this.cardOpen=false;
      this.$nextTick(()=>this.applyFit());
    },
    handleIslandClick(id){
      if(id==='home'){
        this.focusId='';this.activeChapterName='';this.selected='home';this.cardOpen=true;
        return;
      }
      if(this.focusId===id)return;
      this.beginEnter(id);
    },
    beginEnter(id){
      if(this.enter)return;
      const o=this.islands.find(i=>i.course.id===id);
      if(!o)return;
      this.activeChapterName='';this.cardOpen=false;
      this.enter={name:o.course.name,color:o.course.color,count:o.course.tasks.length,art:o.art};
      clearTimeout(this._enterT);
      this._enterT=setTimeout(()=>{
        this.focusIsland(id,false);
        this.enter=null;
      },1000);
    },
    cancelEnter(){
      clearTimeout(this._enterT);
      this.enter=null;
    },
    openTask(courseId,taskId){
      const c=this.courses.find(x=>x.id===courseId);
      if(!c)return;
      const i=c.tasks.findIndex(t=>t.id===taskId);
      if(i<0)return;
      try{
        sessionStorage.setItem('lucky-task-ctx',JSON.stringify({
          course:{id:c.id,name:c.name},
          index:i,
          tasks:c.tasks.map(t=>({id:t.id,title:t.title,stage:t.stage,type:t.type,est:t.est,due:t.due,desc:t.desc,done:!!t.done}))
        }));
      }catch(e){}
      location.href='neufire-task-detail.html';
    },
    openChapter(courseId,stage){
      this.focusId=courseId;this.selected=courseId;
      this.activeChapterName=stage;this.cardOpen=false;
    },
    goChapter(dir){
      const list=this.focusChapters;
      const idx=list.findIndex(g=>g.name===this.activeChapterName);
      const n=idx+dir;
      if(idx<0||n<0||n>=list.length)return;
      this.activeChapterName=list[n].name;
    },
    phaseIndex(key){return Number(String(key).slice(1));},
    phaseTotal(c,key){const i=this.phaseIndex(key);return c.tasks.filter(t=>phaseOfWeek(t.week)===i).length;},
    phaseDone(c,key){const i=this.phaseIndex(key);return c.tasks.filter(t=>phaseOfWeek(t.week)===i&&t.done).length;},
    phaseLabel(c,i){const t=c.tasks.find(x=>phaseOfWeek(x.week)===i);return t?t.stage:'待布置';},
    phaseShort(c,i){
      const t=c.tasks.find(x=>phaseOfWeek(x.week)===i);
      if(!t)return '待布置';
      const s=t.stage.replace(/^第[一二三四五六七八九十0-9]+章\\s*/,'').trim();
      return s||t.stage;
    },
    addDemoTask(){
      const ac=this.activeChapter;
      if(!ac)return;
      const c=ac.course,phaseIdx=ac.index;
      const week=Math.min(16,phaseIdx*4+1+Math.floor(Math.random()*4));
      const stage=this.phaseLabel(c,phaseIdx);
      const chapterName=stage==='待布置'?'老师新布置':stage;
      const kinds=[['随堂测','随堂','课堂 15 分钟'],['课后习题','作业','约 40 分钟'],['实验报告','实验','约 1 小时'],['阶段小测','测试','约 45 分钟']];
      const k=kinds[c.tasks.length%kinds.length];
      const task={
        id:c.id+'-new-'+Date.now()+'-'+Math.floor(Math.random()*999),
        title:chapterName+' · '+k[0],
        stage:chapterName,
        type:k[1],
        est:k[2],
        week:week,
        due:'周五 23:59 前',
        desc:'老师刚布置的任务，记得先看要求再安排时间。',
        done:false
      };
      if(!this.extras[c.id])this.extras[c.id]=[];
      this.extras[c.id].push(task);
      c.tasks.push(task);
      this.saveDungeon();
      this.toastMsg('老师刚布置了 1 个任务 · 已放进「'+chapterName+'」');
    },
    openCourseCard(){
      if(!this.focusCourse)return;
      this.selected=this.focusCourse.id;
      this.cardOpen=true;this.activeChapterName='';this.taskFilter='all';
    },
    selectChip(id){
      if(id==='home')this.handleIslandClick('home');
      else this.beginEnter(id);
    },
    startDrag(e){
      if(e.button!==undefined&&e.button!==0)return;
      this.dragging=true;this.moved=0;this.pressTarget=e.target;
      this.dragStart={x:e.clientX,y:e.clientY,tx:this.cam.tx,ty:this.cam.ty};
      try{this.$refs.viewport.setPointerCapture(e.pointerId)}catch(_){}
    },
    onDrag(e){
<<<<<<< Updated upstream
      if(!this.dragging||!this.dragStart)return;
      const dx=e.clientX-this.dragStart.x,dy=e.clientY-this.dragStart.y;
      const dist=Math.hypot(dx,dy);
      if(dist>5){
        this.moved=Math.max(this.moved,dist);
        this.cam.tx=this.dragStart.tx+dx;
        this.cam.ty=this.dragStart.ty+dy;
        this.clampCam();
      }
=======
      /* 左右拖动平移长图 */
      if(!this.dragging||!this.dragStart)return;
      const dx=e.clientX-this.dragStart.x,dy=e.clientY-this.dragStart.y;
      if(Math.hypot(dx,dy)>5)this.moved=Math.max(this.moved,6);
      if(this.moved>=6){ this.cam.tx=this.dragStart.tx+dx; this.clampCam(); }
>>>>>>> Stashed changes
    },
    endDrag(){
      if(this.dragging&&this.moved<6){
        const t=this.pressTarget;
        if(t&&t.closest){
          const node=t.closest('.chapter-node');
          if(node){
            this.openChapter(node.dataset.course,node.dataset.stage);
          }else{
            const el=t.closest('[data-island]');
            if(el)this.handleIslandClick(el.dataset.island);
          }
        }
      }
      this.dragging=false;this.dragStart=null;this.pressTarget=null;
    },
    onWheel(e){
<<<<<<< Updated upstream
      const old=this.cam.s;
      const ns=Math.min(2.8,Math.max(this.fitS*.7,old*Math.exp(-e.deltaY*.0012)));
      if(Math.abs(ns-old)<1e-4)return;
      const mx=e.clientX,my=e.clientY-54;
      this.cam.tx=mx-(mx-this.cam.tx)*(ns/old);
      this.cam.ty=my-(my-this.cam.ty)*(ns/old);
      this.cam.s=ns;
      this.clampCam();
=======
      /* 滚轮/触控板左右滑动长图 */
      const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
      this.cam.tx-=delta;
      this.clampCam();
    },
    onParallax(e){
      if(this._parRaf)return;
      if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const x=e.clientX,y=e.clientY;
      this._parRaf=requestAnimationFrame(()=>{
        this._parRaf=0;
        const shell=this.$refs.shell;
        if(!shell)return;
        shell.style.setProperty('--mx',(((x/innerWidth)-.5)*2).toFixed(3));
        shell.style.setProperty('--my',(((y/innerHeight)-.5)*2).toFixed(3));
      });
>>>>>>> Stashed changes
    },
    toggleTask(course,task){
      const was=task.done;
      task.done=!task.done;
      if(!was){
        if(!this.rewarded[task.id]){
          this.rewarded[task.id]=true;
          this.points+=10;
          this.pet.mood=Math.min(100,this.pet.mood+2);
          this.saveShared();
          this.toastMsg('完成一站「'+task.title+'」· +10 学识');
        }else{
          this.toastMsg('重新开始这一站');
        }
        if(this.courseDone(course)===course.tasks.length){
          const nm=course.name;
          setTimeout(()=>this.toastMsg('🎉 「'+nm+'」副本通关'),900);
        }
      }else{
        this.toastMsg('这一站又变回未完成了');
      }
      this.saveDungeon();
    },
    homeCheckIn(){
      if(this.homeChecked){this.toastMsg('今天已经打过卡了，明天再来');return;}
      this.homeCheckin=this.todayKey;
      this.points+=20;
      this.pet.mood=Math.min(100,this.pet.mood+5);
      this.saveShared();this.saveDungeon();
      this.toastMsg('在小岛打卡成功 · +20 学识');
    },
    closeGate(){
      clearTimeout(this._gateT);
      this.gateShow=false;
    },
    setSemester(n){
      if(n===this.semester)return;
      this.semester=n;
      this.cancelEnter();
      this.focusId='';this.activeChapterName='';
      this.buildCourses();
      this.layoutIslands();
      this.selected='home';
      this.cardOpen=false;
      this.saveDungeon();
      this.$nextTick(()=>this.applyFit());
    },
    saveDungeon(){
      const tasks={};
      this.courses.forEach(c=>c.tasks.forEach(t=>{if(t.done)tasks[t.id]=true}));
      this.savedTasks=tasks;
      try{
        localStorage.setItem(DU_KEY,JSON.stringify({
          semester:this.semester,tasks:tasks,rewarded:this.rewarded,homeCheckin:this.homeCheckin,extras:this.extras
        }));
      }catch(e){}
    },
    saveShared(){
      try{
        let raw={};
        try{raw=JSON.parse(localStorage.getItem(LS_KEY)||'{}')||{}}catch(e){raw={}}
        raw.points=this.points;
        raw.pet=this.pet;
        localStorage.setItem(LS_KEY,JSON.stringify(raw));
      }catch(e){}
    },
    toastMsg(msg){
      this.toast=msg;
      clearTimeout(this._t);
      this._t=setTimeout(()=>{this.toast=''},2600);
    }
  }
}).mount('#app');
</script>
<script src="assets/nav-shell.js" defer></script>
</body>
</html>
`;
