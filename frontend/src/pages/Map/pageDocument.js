export default `﻿<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · Lucky 的手账地图 · 每周换一张</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&family=Quicksand:wght@400;500;600;700&display=swap" rel="stylesheet">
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
  body{font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;color:var(--ink);background:#e9dcc4;overflow:hidden;-webkit-font-smoothing:antialiased}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  [v-cloak]{display:none!important}

  /* ── header (same as the original page) ── */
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
  .round-btn .dot{position:absolute;top:6px;right:6px;width:5px;height:5px;border-radius:50%;background:var(--coral);border:1px solid var(--paper)}
  .user-chip{display:flex;align-items:center;gap:6px;background:rgba(255,248,233,.95);color:var(--ink);border-radius:999px;padding:3px 9px 3px 3px}
  .user-avatar{width:24px;height:24px;border-radius:50%;background:linear-gradient(145deg,#f2a17a,#d45a55);display:grid;place-items:center;color:#fff;font-size:10px;font-weight:800}
  .user-meta b{display:block;font-size:9px;font-weight:800;line-height:1.2}
  .user-meta small{display:block;font-size:6px;color:var(--muted);line-height:1.2;white-space:nowrap}

  /* ── map stage ── */
  .map-shell{position:relative;height:100vh;overflow:hidden;background:#e9dcc4}

  /* ===== floating house menu ===== */
  .house-tab{position:fixed;z-index:96;right:0;top:50%;left:auto;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;width:38px;padding:8px 3px;background:linear-gradient(175deg,#fdf7e9,#f1e3c9);border:2px solid var(--ink);border-right:0;border-radius:10px 0 0 10px;box-shadow:-3px 4px 0 rgba(43,42,74,.16);font-family:var(--kai);font-size:8px;font-weight:700;color:var(--ink);cursor:pointer;transition:.15s}
  .house-tab svg{width:18px;height:18px;flex:0 0 auto}
  .house-tab:hover{background:#fff6df;transform:translateY(-50%) translateX(-2px)}
  .house-tab.open{background:var(--ink);color:#fff8e9}
  .nav-mask{position:fixed;inset:0;z-index:90;background:rgba(20,18,40,.38);backdrop-filter:blur(2px);animation:maskIn .2s ease}
  .nav-drawer{position:fixed;z-index:100;right:0;left:auto;top:0;bottom:0;width:336px;padding:20px 18px 24px;background:linear-gradient(175deg,#fdf8ec,#f0e2c8);border-left:2px solid var(--ink);border-right:0;box-shadow:-12px 0 34px rgba(20,18,40,.28);overflow:auto;animation:drawerInRight .26s cubic-bezier(.2,.8,.3,1)}
  @keyframes drawerInRight{from{transform:translateX(104%)}to{transform:translateX(0)}}
  @keyframes maskIn{from{opacity:0}to{opacity:1}}
  .nd-head{display:flex;align-items:center;gap:8px;padding-bottom:12px;border-bottom:1.5px dashed rgba(43,42,74,.2)}
  .nd-logo{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#f2a17a,#e27448);border:1.5px solid var(--ink);color:#fff;font-family:var(--latin);font-weight:800;font-size:15px;transform:rotate(-3deg)}
  .nd-brand b{display:block;font-family:var(--latin);font-size:18px;letter-spacing:-.3px}
  .nd-brand small{display:block;font-size:9px;color:var(--muted);margin-top:1px}
  .nd-close{margin-left:auto;width:30px;height:30px;border-radius:50%;border:1.5px solid rgba(43,42,74,.3);background:rgba(255,250,240,.7);font-size:18px;line-height:1;color:var(--ink-2)}
  .nd-user{display:flex;align-items:center;gap:10px;margin-top:14px;padding:10px 11px;background:rgba(255,250,240,.55);border:1.5px solid rgba(43,42,74,.16);border-radius:9px}
  .nd-avatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(145deg,#f2a17a,#d45a55);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:800;flex:0 0 auto}
  .nd-user b{display:block;font-size:12.5px}
  .nd-user small{display:block;font-size:9px;color:var(--muted);margin-top:1px}
  .nd-points{margin-left:auto;font-family:var(--latin);font-size:9.5px;font-weight:800;color:#8a6420;background:#f6e9c8;border:1px solid #d9bf88;border-radius:999px;padding:4px 8px;white-space:nowrap}
  .nd-sec{font-family:var(--latin);font-size:8.5px;font-weight:800;letter-spacing:1.3px;color:var(--coral);margin:18px 0 8px}
  .nd-link{display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:8px;font-size:14px;font-weight:700;color:var(--ink-2);text-decoration:none;border:1.5px solid transparent;transition:.15s}
  .nd-link:hover{background:rgba(255,250,240,.75);border-color:rgba(43,42,74,.18)}
  .nd-link.active{background:var(--ink);border-color:var(--ink);color:#fff8e9;box-shadow:2px 2px 0 rgba(43,42,74,.18)}
  .nd-link i{width:8px;height:8px;border-radius:50%;background:var(--mustard);border:1px solid rgba(43,42,74,.35);flex:0 0 auto}
  .nd-link.active i{border-color:rgba(255,255,255,.5)}
  @media (max-width:760px){
    .house-tab{width:34px;font-size:7.5px;padding:7px 3px}
    .house-tab svg{width:17px;height:17px}
    .nav-drawer{width:min(336px,90vw);padding:16px 13px 20px}
    .nd-link{font-size:13px;padding:10px 11px}
  }
  .map-viewport{position:absolute;inset:0;z-index:1;overflow:hidden;background:#e7dcc6;cursor:grab;touch-action:none;user-select:none}
  .map-viewport:active{cursor:grabbing}
  .map-world{position:absolute;left:0;top:0;width:6144px;height:1024px;transform-origin:0 0;will-change:transform;transition:transform .7s cubic-bezier(.5,0,.2,1)}
  .map-world.no-anim{transition:none}
  .map-world.dragging{transition:none}

  /* ── background sheet: a complete hand-made collage map per week ── */
  .bg-sheet{position:absolute;inset:0;width:6144px;height:1024px;overflow:hidden;background:#e9dcc2}
  .bg-map{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;-webkit-user-drag:none;user-select:none}
  .bg-sheet::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.14;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
  .bg-sheet::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 200px rgba(96,72,42,.30),inset 0 0 44px rgba(96,72,42,.14);mix-blend-mode:multiply}
  .bg-wash{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(247,235,211,.26),rgba(247,235,211,0) 32%,rgba(241,225,196,0) 64%,rgba(232,212,178,.30));mix-blend-mode:multiply}
  .bg-stains{position:absolute;inset:0;pointer-events:none;opacity:.75;mix-blend-mode:multiply;background:
    radial-gradient(230px 170px at 11% 64%,rgba(158,118,68,.14),rgba(158,118,68,0) 70%),
    radial-gradient(320px 210px at 37% 22%,rgba(150,112,64,.10),rgba(150,112,64,0) 72%),
    radial-gradient(270px 190px at 64% 82%,rgba(150,112,64,.12),rgba(150,112,64,0) 70%),
    radial-gradient(210px 160px at 87% 36%,rgba(158,118,68,.11),rgba(158,118,68,0) 72%)}

  .mapfade-enter-active,.mapfade-leave-active{transition:opacity 1.15s ease,transform 1.15s ease}
  .mapfade-enter-from{opacity:0;transform:scale(1.035)}
  .mapfade-leave-to{opacity:0;transform:scale(.985)}

  /* background decorations (part of the map sheet, follows pan & zoom) */
  .deco{position:absolute;z-index:2;pointer-events:none}
  .deco-title{transform:rotate(-3.2deg);text-align:left;filter:drop-shadow(0 2px 0 rgba(255,248,232,.5))}
  .deco-title .en{display:block;font-family:var(--hand);font-size:52px;font-weight:700;letter-spacing:2px;line-height:.95;color:#3e3a52;opacity:.8;white-space:nowrap}
  .deco-title .cn{display:block;margin-top:7px;font-family:var(--kai);font-size:24px;letter-spacing:6px;color:#564a3a;opacity:.84;white-space:nowrap}
  .deco-title .rule{display:block;width:174px;height:2px;margin-top:9px;background:linear-gradient(90deg,rgba(86,74,58,.55),rgba(86,74,58,0));transform:rotate(-.6deg)}
  .deco-postmark{position:absolute;width:178px;height:178px;opacity:.82;transform:rotate(-9deg)}
  .deco-postmark svg{width:100%;height:100%;display:block}
  .deco-note{position:absolute;background:rgba(253,247,233,.9);border:1px solid rgba(120,98,66,.32);padding:13px 16px;box-shadow:3px 4px 0 rgba(86,66,40,.12);transform:rotate(-2.4deg)}
  .deco-note .hand{font-family:var(--hand);font-size:15px;line-height:1.55;color:#6b5334}
  .deco-note .cn{font-family:var(--kai);font-size:14px;color:#5c4a33;margin-top:2px}
  .deco-note::before{content:"";position:absolute;left:24%;top:-9px;width:92px;height:18px;background:rgba(226,199,143,.66);border-left:1px dashed rgba(120,95,55,.28);border-right:1px dashed rgba(120,95,55,.28);transform:rotate(-3deg)}
  .deco-tape{position:absolute;background:rgba(228,203,152,.62);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3);box-shadow:0 1px 2px rgba(80,60,35,.12)}
  .week-stamp{position:absolute;width:126px;height:126px;border:3px double rgba(150,52,44,.62);border-radius:50%;display:grid;place-items:center;transform:rotate(8deg);color:rgba(150,52,44,.78);font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:1.4px;text-align:center;line-height:1.7}
  .week-stamp b{display:block;font-family:var(--kai);font-size:23px;letter-spacing:2px;line-height:1.1}
  .week-stamp::after{content:"";position:absolute;inset:8px;border:1px dashed rgba(150,52,44,.4);border-radius:50%}

  /* ── footprint trail: watercolor footsteps, no road surface ── */
  .route-layer{position:absolute;inset:0;width:6144px;height:1024px;z-index:4;pointer-events:none;overflow:visible}
  .feet{filter:drop-shadow(0 1px 0.8px rgba(110,45,45,.22)) blur(.25px)}
  .foot{stroke-linejoin:round}
  .foot.glow{animation:pawGlow 2.6s ease-in-out infinite}
  @keyframes pawGlow{
    0%,100%{filter:drop-shadow(0 0 2.5px rgba(255,112,140,.85)) drop-shadow(0 0 7px rgba(255,150,175,.55))}
    50%{filter:drop-shadow(0 0 4.5px rgba(255,112,140,1)) drop-shadow(0 0 12px rgba(255,150,175,.85))}
  }

  /* ── watercolor wooden signposts (Blender-rendered PNGs) ── */
  .signpost{position:absolute;z-index:12;width:198px;height:222px;transform:translate(-50%,-100%);background:none;border:0;padding:0;overflow:visible;cursor:pointer;filter:drop-shadow(0 0 1.6px rgba(72,54,36,.85)) drop-shadow(0 5px 4px rgba(68,54,38,.28));transition:transform .18s ease}
  .signpost::before{content:"";position:absolute;left:50%;bottom:0;width:120px;height:15px;transform:translateX(-50%);border-radius:50%;background:rgba(80,62,44,.34);filter:blur(3.2px);pointer-events:none}
  .signpost:hover{transform:translate(-50%,-100%) scale(1.04)}
  .signpost.selected{filter:drop-shadow(0 0 8px rgba(223,166,62,.55)) drop-shadow(0 0 1.6px rgba(72,54,36,.85)) drop-shadow(0 5px 4px rgba(68,54,38,.28))}
  .signpost img{width:100%;height:100%;display:block;object-fit:contain;pointer-events:none;user-select:none}
  /* ── 木牌文字：上牌景点名，下牌“今日任务”（粗黑体，参考路牌字体） ── */
  .sp-board-name,.sp-board-task{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-family:'Arial Black','Microsoft YaHei','PingFang SC','Noto Sans SC','SimHei',sans-serif;font-weight:800;color:#2a2118;text-shadow:0 1px 0 rgba(255,246,224,.26);pointer-events:none;user-select:none}
  .sp-board-name{left:14%;top:14.5%;width:56%;height:14.5%;font-size:14px;line-height:1;letter-spacing:.02em;white-space:normal;word-break:break-all;text-wrap:balance;overflow:hidden}
  .sp-board-task{left:27%;top:38.8%;width:46%;height:10%;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:17px;letter-spacing:.06em;text-indent:.06em;transition:left .18s ease,width .18s ease;pointer-events:auto;cursor:pointer}
  .signpost.done .sp-board-name{color:#f8e7c3;text-shadow:0 1px 1px rgba(92,22,12,.5)}
  .signpost.done .sp-board-task{left:25%;width:36%;color:#7d2415;font-size:15px;letter-spacing:.04em;text-indent:.04em}
  .signpost.current .sp-board-name,.signpost.current .sp-board-task{color:#3b2a15}
  /* ── 下一站指引：金色光晕 + 悬浮木牌标签 ── */
  .signpost.next::after{content:"";position:absolute;left:50%;bottom:2%;width:250px;height:270px;transform:translateX(-50%);
    background:radial-gradient(closest-side,rgba(255,206,112,.58),rgba(255,206,112,.14) 55%,rgba(255,206,112,0) 76%);
    border-radius:50%;z-index:-1;pointer-events:none;animation:nextBeacon 2.8s ease-in-out infinite}
  @keyframes nextBeacon{0%,100%{opacity:.45;transform:translateX(-50%) scale(.92)}50%{opacity:.95;transform:translateX(-50%) scale(1.05)}}
  .sp-next{position:absolute;left:50%;top:-8px;transform:translate(-50%,-100%) rotate(-2.5deg);z-index:3;
    padding:3px 10px 4px;background:linear-gradient(180deg,#f6d485,#dda43c);border:1.4px solid #6b4f22;border-radius:4px;
    font-family:var(--kai);font-size:12px;font-weight:700;letter-spacing:1.5px;color:#3d2a10;white-space:nowrap;
    box-shadow:0 5px 11px rgba(60,40,15,.3);pointer-events:none;animation:nextBob 1.9s ease-in-out infinite}
  .sp-next::after{content:"";position:absolute;left:50%;bottom:-5px;width:8px;height:8px;background:#eab84f;
    border-right:1.4px solid #6b4f22;border-bottom:1.4px solid #6b4f22;transform:translateX(-50%) rotate(45deg)}
  @keyframes nextBob{0%,100%{transform:translate(-50%,-100%) rotate(-2.5deg)}50%{transform:translate(-50%,-116%) rotate(-2.5deg)}}
  .station-marker{position:absolute;z-index:17;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;background:rgba(253,247,233,.94);border:1.5px solid var(--ink);border-radius:99px;padding:4px 9px 4px 5px;font-size:8px;font-weight:800;color:var(--ink-2);box-shadow:2px 3px 0 rgba(43,42,74,.15);white-space:nowrap}
  .station-marker .sm-ico{width:22px;height:22px;border-radius:50%;background:#eaf5ff;display:grid;place-items:center;font-size:11px}
  .station-marker:hover{background:#fff6e8}
  .cat-marker{position:absolute;z-index:16;width:84px;height:106px;transform:translate(-50%,-100%);pointer-events:none;filter:drop-shadow(2px 6px 5px rgba(43,42,74,.24));transition:left .7s cubic-bezier(.5,0,.2,1),top .7s cubic-bezier(.5,0,.2,1)}
  .cat-marker img{width:80px;max-width:80px;height:auto;display:block;margin:0 auto;animation:catFloat 3.8s ease-in-out infinite;transform-origin:50% 88%}
  .cat-marker .cat-tag{position:absolute;left:50%;bottom:0;transform:translateX(-50%) rotate(4deg);background:var(--paper-3);border:1.5px solid var(--ink);border-radius:4px;padding:2px 6px;font-family:var(--latin);font-size:7.5px;font-weight:800;letter-spacing:.5px;color:var(--coral-2);white-space:nowrap;box-shadow:1.5px 1.5px 0 rgba(43,42,74,.15)}
  @keyframes catFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-5px) rotate(1deg)}}

  /* ── Lucky 沿脚印路线跟随打卡 ── */
  .map-pet{position:absolute;z-index:18;width:86px;transform:translate(-50%,-100%);pointer-events:none;
    filter:drop-shadow(2px 7px 6px rgba(50,38,20,.30))}
  .map-pet img{width:100%;display:block;transform-origin:50% 100%;transition:transform .12s linear}
  .map-pet img.walking{animation:petWalk .28s ease-in-out infinite}
  @keyframes petWalk{0%,100%{translate:0 0}50%{translate:0 -7px}}

  /* screen grain + vignette (foreground) */
  .map-grain{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:.15;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
  .map-vignette{position:absolute;inset:0;z-index:6;pointer-events:none;box-shadow:inset 0 0 190px rgba(58,40,20,.26),inset 0 8px 60px rgba(58,40,20,.10)}

  /* ── floating UI: pet card ── */
  .pet-card{position:absolute;z-index:30;left:16px;top:16px;width:212px;padding:11px 12px 10px;background:linear-gradient(175deg,#fdf7e9,#f1e3c9);border:2px solid var(--ink);border-radius:9px;box-shadow:5px 6px 0 rgba(43,42,74,.16),0 16px 30px rgba(58,40,20,.14);transform:rotate(-.5deg)}
  .pet-card::before{content:"";position:absolute;left:50%;top:-9px;width:74px;height:17px;transform:translateX(-50%) rotate(-2deg);background:rgba(232,206,150,.7);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3)}
  .pc-top{display:flex;justify-content:space-between;align-items:center}
  .pc-kicker{font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:1.2px;color:var(--coral)}
  .pc-day{font-family:var(--latin);font-size:6.5px;color:var(--muted);font-weight:700}
  .pc-main{display:flex;align-items:center;gap:9px;margin-top:5px}
  .pet-cat{width:46px;height:54px;flex:0 0 auto;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
  .pet-cat img{width:46px;height:auto;display:block;filter:drop-shadow(0 4px 4px rgba(43,42,74,.18));animation:catFloat 3.8s ease-in-out infinite}
  .pc-name{font-family:var(--kai);font-size:21px;font-weight:700;line-height:1.1}
  .pc-name small{display:block;font-family:var(--hand);font-size:9px;color:#7b6140;font-weight:400;margin-top:2px}
  .pc-bars{margin-top:8px}
  .pc-bar{height:7px;border-radius:99px;background:#e4d3b4;border:1px solid rgba(43,42,74,.18);overflow:hidden}
  .pc-bar i{display:block;height:100%;background:linear-gradient(90deg,#e8b75a,#d9824f);border-radius:99px;transition:width .4s ease}
  .pc-stats{display:flex;justify-content:space-between;margin-top:4px;font-size:8px;color:var(--muted)}
  .pc-stats b{color:var(--ink-2);font-weight:800}
  .streak-chip{display:inline-flex;align-items:center;gap:4px;margin-top:7px;background:#f6e9c8;border:1px solid #d9bf88;color:#8a6420;border-radius:999px;padding:3px 8px;font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:.2px}
  .streak-chip i{font-style:normal;color:var(--coral)}
  .points-chip{display:inline-flex;align-items:center;gap:4px;margin-top:7px;margin-left:4px;background:#f3e6d0;border:1px dashed #c9ae7c;color:#7d5a2a;border-radius:999px;padding:3px 8px;font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:.2px}
  .points-chip i{font-style:normal;color:var(--coral)}

  /* ── postcard day card ── */
  .day-card{position:absolute;z-index:45;width:430px;max-height:calc(100% - 112px);overflow:auto;background:linear-gradient(175deg,#fffdf6,#fbf3e2);border:2px solid var(--ink);border-radius:7px;box-shadow:7px 8px 0 rgba(43,42,74,.16),0 20px 40px rgba(58,40,20,.2);padding:18px 20px 22px;transform:rotate(.3deg);transition:left .7s cubic-bezier(.5,0,.2,1),top .7s cubic-bezier(.5,0,.2,1),opacity .25s}
  .day-card::after{content:"";position:absolute;left:50%;top:-10px;width:94px;height:20px;transform:translateX(-50%) rotate(-2deg);background:rgba(228,203,152,.68);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3);box-shadow:0 1px 2px rgba(80,60,35,.1);pointer-events:none}
  .polaroid-photo{margin:-2px -4px 14px;background:#fffef9;padding:10px 10px 0;border:1.5px solid rgba(43,42,74,.18);box-shadow:0 4px 10px rgba(58,40,20,.12);transform:rotate(-1deg)}
  .polaroid-photo img{display:block;width:100%;height:140px;object-fit:cover;filter:saturate(.92) contrast(1.02)}
  .photo-cap{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:8px 3px 10px;font-family:var(--hand);font-size:12.5px;color:#5c4a33}
  .photo-cap small{font-family:var(--latin);font-size:8px;color:var(--muted);letter-spacing:.4px;white-space:nowrap}
  .day-card::-webkit-scrollbar{width:6px}
  .day-card::-webkit-scrollbar-thumb{background:#d6c3a0;border-radius:99px}
  .day-card::before{display:none}
  .day-card.flipped::before{left:auto;right:-11px;border-left:0;border-bottom:0;border-right:1.5px solid rgba(43,42,74,.3);border-top:1.5px solid rgba(43,42,74,.3)}
  .dc-close{position:absolute;right:10px;top:10px;width:28px;height:28px;border-radius:50%;border:1.5px solid rgba(43,42,74,.3);display:grid;place-items:center;background:rgba(255,250,240,.82);font-size:16px;line-height:1;color:var(--ink-2);z-index:2}
  .dc-kicker{font-family:var(--latin);font-size:9px;font-weight:800;letter-spacing:1.3px;color:var(--coral)}
  .dc-state{font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:.8px;border:1.5px dashed currentColor;border-radius:4px;padding:2px 6px;color:var(--olive);transform:rotate(-2deg);display:inline-block;margin-left:6px}
  .dc-state.current{color:var(--coral)}
  .dc-state.locked{color:#8b806b}
  .dc-title{font-family:var(--kai);font-size:32px;font-weight:700;line-height:1.15;margin:6px 0 3px;letter-spacing:.2px}
  .dc-date{font-size:10.5px;color:var(--muted);letter-spacing:.3px}
  .warm{margin:14px 0 0;padding:13px 14px 12px;background:rgba(223,166,62,.11);border-left:3px solid rgba(178,58,51,.4);font-family:var(--kai);font-size:17px;line-height:1.7;color:#4c3e2c;transform:rotate(-.2deg)}
  .warm.teaser{color:#7b6140;background:rgba(223,166,62,.06);border-left-color:rgba(43,42,74,.18);font-size:13px}
  .checkin-row{margin-top:12px;display:flex;align-items:center;gap:10px}
  .checkin-btn{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px;border-radius:99px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#FFF9E8,#F1CF83);color:var(--ink);font-size:14px;font-weight:800;box-shadow:3px 4px 0 rgba(43,42,74,.16);transition:.15s;white-space:nowrap}
  .checkin-btn:hover:not(:disabled){transform:translateY(-1px)}
  .checkin-btn:disabled{opacity:.5;cursor:not-allowed}
  .checkin-btn b{color:var(--coral);font-weight:900}
  .checkin-hint{font-size:9.5px;color:var(--muted);line-height:1.5}
  .no-hw-tip{margin-top:10px;padding:10px 12px;border:1.5px dashed rgba(43,42,74,.28);border-radius:7px;background:rgba(255,250,240,.5);font-size:11px;line-height:1.5;color:var(--muted)}
  .ai-required{display:flex;align-items:center;gap:9px;margin:12px 0 6px;padding:10px 12px;border:1.5px solid rgba(178,58,51,.45);border-radius:9px;background:linear-gradient(135deg,rgba(223,166,62,.15),rgba(178,58,51,.06));box-shadow:2px 3px 0 rgba(43,42,74,.08)}
  .ai-required.done{border-color:rgba(111,143,95,.55);background:rgba(111,143,95,.1)}
  .ai-ico{width:28px;height:28px;border-radius:50%;background:#f6e9c8;border:1px solid #d9bf88;display:grid;place-items:center;font-size:14px;flex:0 0 auto}
  .ai-main{flex:1;min-width:0}
  .ai-main b{display:block;font-size:12px;color:var(--ink)}
  .ai-main small{display:block;font-size:9px;color:var(--muted);line-height:1.4;margin-top:2px}
  .learn-extra{margin-top:14px;padding-top:12px;border-top:1.5px dashed rgba(43,42,74,.18)}
  .le-row{display:flex;align-items:center;gap:9px;padding:6px 0}
  .le-ico{width:28px;height:28px;border-radius:50%;background:#f6e9c8;border:1px solid #d9bf88;display:grid;place-items:center;font-size:14px;flex:0 0 auto}
  .le-main{flex:1;min-width:0}
  .le-main b{display:block;font-size:11.5px;color:var(--ink-2)}
  .le-main small{display:block;font-size:9px;color:var(--muted);line-height:1.4;margin-top:2px}
  .le-btn{display:inline-flex;align-items:center;height:28px;padding:0 10px;border-radius:6px;border:1.5px solid var(--ink);background:var(--paper-3);font-size:9px;font-weight:800;color:var(--ink-2);text-decoration:none;box-shadow:1.5px 1.5px 0 rgba(43,42,74,.14);white-space:nowrap}
  .le-btn:hover{background:#fff6df}
  .note-box{display:flex;gap:7px;margin-top:6px}
  .note-box input{flex:1;min-width:0;height:34px;border-radius:6px;border:1.5px solid rgba(43,42,74,.25);background:rgba(255,250,240,.75);padding:0 10px;font:inherit;font-size:10px;color:var(--ink)}
  .note-box input:focus{outline:none;border-color:var(--coral)}
  .note-box button{height:34px;padding:0 11px;border-radius:6px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#FFF9E8,#F1CF83);font-size:9.5px;font-weight:800;color:var(--ink);box-shadow:1.5px 1.5px 0 rgba(43,42,74,.14)}
  .no-hw-toggle{display:block;margin-top:10px;font-size:9px;color:var(--muted);text-decoration:underline;text-underline-offset:2px}
  .no-hw-toggle:hover{color:var(--coral-2)}
  .card-cta{position:sticky;bottom:0;z-index:3;margin:10px -8px -8px;padding:10px 8px 4px;background:linear-gradient(180deg,rgba(255,253,246,0) 0%,#fdf8ec 28%,#fdf8ec 100%)}
  .task-cta{position:absolute;z-index:40;left:50%;bottom:98px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;height:56px;padding:0 16px 0 10px;background:linear-gradient(135deg,#d84a32,#b23a33);color:#fff8e9;border:2px solid var(--ink);border-radius:14px;box-shadow:4px 6px 0 rgba(43,42,74,.22),0 14px 26px rgba(120,35,25,.25);cursor:pointer;transition:.15s;white-space:nowrap}
  .task-cta:hover{transform:translateX(-50%) translateY(-2px);box-shadow:5px 8px 0 rgba(43,42,74,.22),0 18px 30px rgba(120,35,25,.28)}
  .tc-ico{width:36px;height:36px;border-radius:50%;background:rgba(255,248,233,.2);border:1.5px solid rgba(255,248,233,.5);display:grid;place-items:center;font-size:17px;flex:0 0 auto}
  .tc-main b{display:block;font-family:var(--kai);font-size:16px;line-height:1.15}
  .tc-main small{display:block;font-size:9px;color:rgba(255,248,233,.82);margin-top:2px}
  .tc-go{font-family:var(--latin);font-size:9px;font-weight:800;background:var(--paper-3);color:var(--ink);border:1.5px solid var(--ink);border-radius:999px;padding:4px 9px;margin-left:4px}
  .done-line,.locked-line{margin-top:12px;font-size:11.5px;font-weight:800;color:var(--olive);letter-spacing:.2px}
  .locked-line{color:#8b806b;font-weight:600}
  .pt-title{margin-top:14px;display:flex;justify-content:space-between;align-items:center;font-family:var(--kai);font-size:17px;font-weight:700}
  .pt-title b{font-family:var(--latin);font-size:10px;color:var(--coral)}
  .pt-row{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px dashed rgba(43,42,74,.10)}
  .pt-row:last-child{border-bottom:0}
  .pt-check{width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(43,42,74,.25);background:rgba(255,250,240,.7);color:#fff;display:grid;place-items:center;flex:0 0 auto;margin-top:1px}
  .pt-check.on{background:var(--olive);border-color:var(--olive)}
  .pt-check svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .pt-text b{display:block;font-size:11.5px;font-weight:700;color:#4c3e2c;line-height:1.35}
  .pt-text small{display:block;font-size:9px;color:var(--muted);margin-top:2px}
  .pt-text.done b{text-decoration:line-through;color:#9b8f7c}
  .shop{margin-top:13px;border-top:1.5px dashed rgba(43,42,74,.18);padding-top:11px}
  .shop-title{font-family:var(--kai);font-size:18px;font-weight:700}
  .shop-sub{font-size:10px;color:var(--muted);margin-top:3px;line-height:1.5}
  .shop-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:9px}
  .shop-item{display:flex;align-items:center;gap:8px;padding:8px 9px;text-align:left;background:rgba(255,250,240,.72);border:1.5px solid rgba(43,42,74,.2);border-radius:7px;transition:.15s;min-height:50px}
  .shop-item:hover:not(:disabled){background:#fff6df;transform:translateY(-1px);border-color:rgba(43,42,74,.4)}
  .shop-item:disabled{opacity:.42;cursor:not-allowed}
  .si-emoji{font-size:20px;line-height:1}
  .si-name{flex:1;font-size:11.5px;font-weight:800;line-height:1.25}
  .si-price{font-family:var(--latin);font-size:8.5px;font-weight:800;color:var(--coral);white-space:nowrap;align-self:flex-end}
  .shop-foot{margin-top:9px;font-size:9.5px;color:var(--muted);display:flex;justify-content:space-between}
  .shop-foot b{color:var(--ink-2)}
  .forward-btn{width:100%;margin-top:12px;height:44px;border-radius:8px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#FFF7E4,#F1CF83);font-size:12px;font-weight:900;color:var(--ink);box-shadow:2px 3px 0 rgba(43,42,74,.15)}

  /* ── bottom route dock (same structure as the reference) ── */
  .route-dock{position:absolute;z-index:35;left:50%;bottom:14px;transform:translateX(-50%) rotate(-.2deg);width:min(860px,calc(100vw - 520px));background:linear-gradient(175deg,#fdf7e9,#f1e3c9);border:2px solid var(--ink);border-radius:9px;padding:7px 12px 8px;box-shadow:5px 6px 0 rgba(43,42,74,.16),0 16px 30px rgba(58,40,20,.16)}
  .route-dock:before,.route-dock:after{content:"";position:absolute;top:-8px;width:74px;height:17px;background:rgba(232,206,150,.72);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3)}
  .route-dock:before{left:32px;transform:rotate(-3deg)}
  .route-dock:after{right:32px;transform:rotate(2deg)}
  .dock-top{display:flex;align-items:center;gap:8px;padding-bottom:6px;border-bottom:1.5px dashed rgba(43,42,74,.18)}
  .week-arrow{width:24px;height:24px;border-radius:50%;border:1.5px solid var(--ink);background:var(--paper-3);display:grid;place-items:center;font-family:var(--latin);font-size:15px;font-weight:800;line-height:1;color:var(--ink-2);box-shadow:1.5px 1.5px 0 rgba(43,42,74,.14);flex-shrink:0}
  .week-arrow:hover:not(:disabled){background:var(--mustard)}
  .week-arrow:disabled{opacity:.35;cursor:default;background:var(--paper-3)}
  .week-title{display:flex;align-items:baseline;gap:7px;white-space:nowrap;min-width:0}
  .week-title .kicker{font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:1.3px;color:var(--coral)}
  .week-title .arch{font-style:normal;color:#8a6420;letter-spacing:.6px}
  .week-title b{font-family:var(--kai);font-size:12px;letter-spacing:.4px;overflow:hidden;text-overflow:ellipsis}
  .week-title .city{font-family:var(--hand);font-size:10px;color:#8a6420;letter-spacing:.4px}
  .dock-spacer{flex:1}
  .dock-points{font-family:var(--latin);font-size:7px;font-weight:800;letter-spacing:.5px;background:#f6e9c8;border:1px solid #d9bf88;color:#8a6420;border-radius:999px;padding:3px 7px;white-space:nowrap}
  .atlas-btn{font-family:var(--latin);font-size:7px;font-weight:800;letter-spacing:.4px;background:rgba(255,250,240,.7);border:1.5px solid rgba(43,42,74,.3);border-radius:999px;padding:3px 7px;color:var(--ink-2);white-space:nowrap}
  .atlas-btn:hover{background:#fff6df;border-color:var(--ink)}
  .mobile-atlas{display:none}
  .today-pill{font-size:7.5px;font-weight:800;color:var(--ink);background:var(--mustard);border:1.5px solid var(--ink);border-radius:5px;padding:4px 8px;white-space:nowrap;box-shadow:1.5px 1.5px 0 rgba(43,42,74,.16)}
  .day-tabs{display:flex;align-items:stretch;gap:2px;padding-top:6px}
  .day-tab{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 2px 3px;border-radius:6px;border:1.5px solid transparent;transition:.16s}
  .day-tab+.day-tab:before{content:"";position:absolute;left:-2px;top:5px;bottom:5px;border-left:1px dashed rgba(43,42,74,.14)}
  .day-tab:hover{background:rgba(223,166,62,.15)}
  .day-tab .dnum{font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:.4px;color:var(--coral-2);line-height:1}
  .day-tab .dow{font-family:var(--kai);font-size:9px;font-weight:700;color:#5f573f;line-height:1.1}
  .day-tab .date{font-family:var(--latin);font-size:10.5px;font-weight:800;color:var(--ink);letter-spacing:-.2px;line-height:1.2}
  .day-tab .tab-state{width:5px;height:5px;border-radius:50%;background:#c4b9a4;margin-top:1px}
  .day-tab.done .tab-state{background:var(--olive)}
  .day-tab.current .tab-state{background:var(--coral);box-shadow:0 0 0 2px rgba(178,58,51,.18)}
  .day-tab.locked .date{color:#8b806b}
  .day-tab.active{background:var(--coral);border-color:var(--ink);color:#fff8e9;transform:translateY(-3px) rotate(-1deg);box-shadow:2px 2px 0 rgba(43,42,74,.25)}
  .day-tab.active .dnum,.day-tab.active .dow,.day-tab.active .date{color:#fff8e9}
  .day-tab.active .tab-state{background:var(--mustard);box-shadow:none}
  .day-tab.active:before{display:none}

  .journey-nav{position:absolute;z-index:37;right:20px;bottom:18px;display:flex;gap:6px}
  .journey-nav button{height:30px;padding:0 10px;border-radius:99px;border:1.5px solid var(--ink);background:rgba(253,247,233,.92);font-size:8px;font-weight:800;color:var(--ink-2);box-shadow:1.5px 2px 0 rgba(43,42,74,.14)}
  .journey-nav button:hover{background:#fff6df}
  .map-note{position:absolute;z-index:8;right:16px;bottom:56px;font-family:var(--latin);font-size:6.2px;letter-spacing:1.3px;color:#6f6450;opacity:.72;pointer-events:none;text-align:right;line-height:1.7}

  .station-card{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-.3deg);width:340px;background:linear-gradient(175deg,#fdf7e9,#f3e5cb);border:2px solid var(--ink);border-radius:12px;box-shadow:8px 10px 0 rgba(43,42,74,.18),0 24px 50px rgba(58,40,20,.24);padding:16px 17px}
  .sc-title{font-family:var(--kai);font-size:22px;font-weight:700}
  .sc-sub{font-size:8px;color:var(--muted);margin-top:3px;line-height:1.5}
  .sc-close{position:absolute;right:9px;top:9px;width:24px;height:24px;border-radius:50%;border:1.5px solid rgba(43,42,74,.3);display:grid;place-items:center;background:rgba(255,250,240,.7);font-size:14px;color:var(--ink-2)}
  .transport-row{display:flex;gap:8px;margin-top:11px}
  .transport-item{flex:1;padding:9px;border:1.5px solid rgba(43,42,74,.2);border-radius:8px;background:rgba(255,250,240,.7);display:flex;flex-direction:column;gap:3px;text-align:left}
  .transport-item b{font-size:10px;font-weight:800;color:var(--ink-2)}
  .transport-item span{font-size:7px;color:var(--muted)}
  .transport-item em{font-style:normal;font-size:8px;font-weight:900;color:var(--coral);margin-top:3px}
  .transport-item:hover{background:#fff6df;border-color:rgba(43,42,74,.4)}
  .transport-foot{margin-top:9px;font-size:8px;color:var(--muted);display:flex;justify-content:space-between}

  /* ── weekly completion overlay ── */
  .week-overlay{position:absolute;inset:0;z-index:70;display:grid;place-items:center;background:rgba(44,36,26,.42);backdrop-filter:blur(2px)}
  .wo-card{position:relative;width:520px;max-width:calc(100vw - 40px);background:linear-gradient(175deg,#fdf8ec,#f0e0c2);border:2px solid var(--ink);border-radius:12px;box-shadow:10px 12px 0 rgba(43,42,74,.22),0 30px 60px rgba(30,20,10,.35);padding:26px 28px 22px;text-align:center;animation:woIn .55s cubic-bezier(.2,.9,.3,1.1) both}
  .wo-card::before,.wo-card::after{content:"";position:absolute;top:-12px;width:92px;height:24px;background:rgba(228,203,152,.75);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3)}
  .wo-card::before{left:44px;transform:rotate(-3deg)}
  .wo-card::after{right:44px;transform:rotate(2deg)}
  @keyframes woIn{from{opacity:0;transform:translateY(16px) scale(.96) rotate(-.6deg)}to{opacity:1;transform:translateY(0) scale(1) rotate(-.3deg)}}
  .wo-kicker{font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:2.4px;color:var(--coral)}
  .wo-title{font-family:var(--kai);font-size:34px;font-weight:700;line-height:1.2;margin-top:6px}
  .wo-sub{font-family:var(--kai);font-size:14px;color:#6b5a43;margin-top:8px;line-height:1.7}
  .wo-maps{display:flex;align-items:center;justify-content:center;gap:14px;margin:18px 0 14px}
  .wo-map{width:170px;background:#fffaf0;padding:7px 7px 22px;box-shadow:3px 4px 0 rgba(86,66,40,.16);transform:rotate(-1.6deg);position:relative}
  .wo-map img{width:100%;height:74px;object-fit:cover;display:block;filter:sepia(.12)}
  .wo-map span{position:absolute;left:0;right:0;bottom:5px;font-family:var(--hand);font-size:10px;color:#8a7354}
  .wo-arrow{font-family:var(--hand);font-size:28px;color:var(--coral);transform:rotate(-6deg)}
  .wo-map.next{transform:rotate(1.8deg)}
  .wo-map.next::after{content:"NEXT";position:absolute;right:6px;top:6px;background:var(--coral);color:#fff8e9;font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:1px;padding:2px 5px;border-radius:3px;transform:rotate(4deg)}
  .wo-btn{height:42px;padding:0 24px;border-radius:99px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#FFF9E8,#F1CF83);font-size:12px;font-weight:900;color:var(--ink);box-shadow:3px 4px 0 rgba(43,42,74,.16)}
  .wo-btn:hover{transform:translateY(-1px)}
  .wo-progress{width:64%;height:5px;margin:14px auto 0;border-radius:99px;background:#e2d0ae;overflow:hidden}
  .wo-progress i{display:block;height:100%;background:linear-gradient(90deg,#b23a33,#dfa63e);width:0;animation:woBar 2.8s linear forwards}
  @keyframes woBar{to{width:100%}}

  /* ── 打卡回顾：毛玻璃 + 绘本翻翻乐 ── */
  .review-mask{position:fixed;inset:0;z-index:200;
    background:rgba(42,32,18,.16);
    -webkit-backdrop-filter:blur(7px) saturate(.92);
    backdrop-filter:blur(7px) saturate(.92);
    animation:reviewIn .34s ease}
  @keyframes reviewIn{from{opacity:0}to{opacity:1}}
  .review-frame{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;animation:reviewUp .42s cubic-bezier(.2,.8,.3,1)}
  @keyframes reviewUp{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none}}
  .review-close{position:fixed;top:16px;right:18px;z-index:210;width:36px;height:36px;border-radius:50%;
    display:grid;place-items:center;background:rgba(253,247,233,.92);color:#4a3a24;font-size:20px;line-height:1;
    border:1.5px solid rgba(90,70,40,.4);box-shadow:0 6px 16px rgba(30,20,10,.25)}
  .review-close:hover{background:#fff6df}

  /* ── 旅游回忆录 ── */
  .memoir-mask{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:22px;background:rgba(30,24,16,.5);backdrop-filter:blur(6px);animation:reviewIn .3s ease}
  .memoir-card{position:relative;width:min(960px,calc(100vw - 36px));max-height:calc(100vh - 60px);overflow:auto;background:linear-gradient(175deg,#fdf8ec,#f0e1c4);border:2px solid var(--ink);border-radius:16px;box-shadow:10px 12px 0 rgba(43,42,74,.22),0 34px 70px rgba(20,15,8,.35);padding:26px 28px 26px;animation:reviewUp .4s cubic-bezier(.2,.8,.3,1)}
  .memoir-card::-webkit-scrollbar{width:7px}
  .memoir-card::-webkit-scrollbar-thumb{background:#d6c3a0;border-radius:99px}
  .memoir-close{position:absolute;right:14px;top:12px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,250,240,.9);border:1.4px solid rgba(90,70,40,.4);font-size:19px;line-height:1;color:#4a3a24;box-shadow:0 4px 10px rgba(30,20,10,.18)}
  .memoir-close:hover{background:#fff6df}
  .mb-kicker{font-family:var(--latin);font-size:7.5px;font-weight:900;letter-spacing:2.4px;color:var(--coral)}
  .memoir-card h2{margin:5px 0 4px;font-family:var(--kai);font-size:34px;font-weight:800;letter-spacing:.08em}
  .mb-sub{font-size:10px;color:var(--muted);line-height:1.6}
  .mb-days{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:18px}
  .mb-day{display:flex;gap:12px;padding:10px;border:1.4px solid rgba(43,42,74,.24);border-radius:12px;background:rgba(255,250,240,.72);box-shadow:2px 3px 0 rgba(43,42,74,.06)}
  .mb-photo{position:relative;flex:0 0 96px;height:116px;border:1.4px solid var(--ink);border-radius:8px;overflow:hidden;background:#2b2a4a}
  .mb-photo img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.95)}
  .mb-photo span{position:absolute;left:6px;bottom:5px;font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:8px;font-weight:800;letter-spacing:1.2px;color:#fff8e9;text-shadow:0 1px 3px rgba(0,0,0,.7)}
  .mb-copy{min-width:0;display:flex;flex-direction:column;gap:2px}
  .mb-copy b{font-family:var(--kai);font-size:17px;font-weight:800;color:#1b2b47;line-height:1.2}
  .mb-copy small{font-size:8px;color:var(--muted)}
  .mb-copy p{margin:4px 0 0;font-family:var(--kai);font-size:10px;line-height:1.55;color:#6b5940}
  .mb-copy em{font-style:normal;margin-top:5px;padding:4px 7px;border-left:2px solid var(--mustard);background:rgba(223,166,62,.1);font-size:9px;line-height:1.5;color:#5c4a2e}
  .mb-empty{margin-top:18px;padding:26px;border:1.4px dashed rgba(43,42,74,.28);border-radius:12px;text-align:center;font-size:11px;color:var(--muted);background:rgba(255,250,240,.5)}
  .mb-profile{margin-top:22px;padding-top:16px;border-top:1.6px dashed rgba(43,42,74,.24)}
  .mb-p-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .mb-p-head b{font-family:var(--kai);font-size:18px;font-weight:800}
  .mb-p-head a{font-size:9px;font-weight:800;color:var(--coral-2);text-decoration:none;border-bottom:1px dotted rgba(178,58,51,.5)}
  .mb-features{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .mb-features span{padding:5px 9px;border-radius:999px;border:1px solid rgba(43,42,74,.2);background:rgba(255,250,240,.8);font-size:9px;color:#5c4a2e}
  .mb-features b{color:#2b2a4a}
  .mb-mastery{display:grid;grid-template-columns:1fr 1fr;gap:8px 22px;margin-top:12px}
  .mb-m-row{display:flex;align-items:center;gap:8px}
  .mb-m-row span{flex:0 0 78px;font-size:9px;color:#5c4a2e;white-space:nowrap}
  .mb-m-row b{flex:0 0 38px;text-align:right;font-family:var(--latin);font-size:8.5px;color:var(--coral-2)}
  .mb-m-bar{flex:1;height:7px;border-radius:99px;background:rgba(43,42,74,.12);border:1px solid rgba(43,42,74,.16);overflow:hidden}
  .mb-m-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#dfa63e,#8f4f3a)}
  @media (max-width:760px){
    .memoir-card{padding:20px 16px}
    .memoir-card h2{font-size:26px}
    .mb-days{grid-template-columns:1fr}
    .mb-mastery{grid-template-columns:1fr}
  }

  /* ── atlas collection ── */
  .atlas-overlay{position:absolute;inset:0;z-index:76;display:grid;place-items:center;background:rgba(44,36,26,.45);backdrop-filter:blur(2px)}  .atlas-card{position:relative;width:min(880px,calc(100vw - 36px));max-height:calc(100vh - 110px);overflow:auto;background:linear-gradient(175deg,#fdf8ec,#f0e0c2);border:2px solid var(--ink);border-radius:12px;box-shadow:10px 12px 0 rgba(43,42,74,.22),0 30px 60px rgba(30,20,10,.35);padding:24px 26px 20px}
  .atlas-card::-webkit-scrollbar{width:6px}
  .atlas-card::-webkit-scrollbar-thumb{background:#d6c3a0;border-radius:99px}
  .atlas-title{font-family:var(--kai);font-size:30px;font-weight:700;margin-top:4px}
  .atlas-sub{font-size:9px;color:var(--muted);margin-top:5px;line-height:1.6}
  .atlas-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}
  .atlas-item{position:relative;border:1.5px solid rgba(43,42,74,.22);border-radius:8px;overflow:hidden;background:#fffaf0;padding:0;text-align:left;transition:.15s}
  .atlas-item:hover:not(:disabled){transform:translateY(-2px);border-color:var(--ink)}
  .atlas-item img{width:100%;height:92px;object-fit:cover;display:block}
  .atlas-item .ai-name{display:block;padding:6px 8px 3px;font-family:var(--kai);font-size:14px;font-weight:700;line-height:1.2}
  .atlas-item .ai-name small{display:block;font-family:var(--latin);font-size:6.5px;letter-spacing:1px;color:var(--muted);margin-top:1px}
  .atlas-item .ai-state{position:absolute;right:6px;top:6px;font-family:var(--latin);font-size:6.5px;font-weight:800;padding:2px 5px;border-radius:3px;background:rgba(253,247,233,.92);color:var(--muted)}
  .atlas-item.done .ai-state{background:var(--olive);color:#fff8e9}
  .atlas-item.current .ai-state{background:var(--coral);color:#fff8e9}
  .atlas-item.current{outline:2px solid var(--coral);outline-offset:1px}
  .atlas-item.locked{opacity:.62}
  .atlas-item.locked img{filter:grayscale(.7) sepia(.25)}

  .toast{position:fixed;z-index:90;left:50%;bottom:132px;transform:translateX(-50%) translateY(10px);background:rgba(43,42,74,.94);color:#fff8e9;border-radius:10px;padding:9px 16px;font-size:11px;font-weight:700;box-shadow:0 12px 30px rgba(10,10,40,.3);opacity:0;pointer-events:none;transition:.25s;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
  .toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
  .toast b{color:var(--mustard)}

  .card-enter-active,.card-leave-active{transition:opacity .22s ease,transform .22s ease}
  .card-enter-from,.card-leave-to{opacity:0;transform:translateY(8px) rotate(.3deg)}

  @media (max-width:1100px){
    .app-nav{display:none}
    .journey-nav{display:none}
    .day-card{width:380px}
    .route-dock{width:calc(100vw - 250px);left:auto;right:12px;transform:rotate(-.2deg)}
    .pet-card{width:190px;left:12px;top:12px}
    .map-note{display:none}
  }
  @media (max-width:760px){
    .atlas-grid{grid-template-columns:repeat(2,1fr)}
    .atlas-card{padding:18px 16px 16px}
    .atlas-title{font-size:24px}
    .pet-card{width:150px;padding:8px}
    .task-cta{bottom:84px;height:50px;padding:0 12px 0 8px;gap:7px}
    .tc-ico{width:30px;height:30px;font-size:15px}
    .tc-main b{font-size:14px}
    .tc-main small{font-size:8px}
    .tc-go{display:none}
    .pc-name{font-size:16px}
    .pet-cat{width:38px;height:46px}
    .pet-cat img{width:38px}
    .day-card{left:10px!important;right:10px;top:auto!important;bottom:118px;width:auto;max-height:46vh}
    .route-dock{width:calc(100vw - 20px);left:10px;right:auto;bottom:10px;transform:none}
    .dock-top{gap:5px;flex-wrap:nowrap}
    .dock-points{display:none}
    .atlas-btn{display:none}
    .week-title b{font-size:10px}
    .week-title .city{display:none}
    .week-title .kicker{font-size:5.4px;letter-spacing:.8px}
    .day-tabs{overflow-x:auto;padding-bottom:2px;gap:0;scrollbar-width:none}
    .day-tabs::-webkit-scrollbar{display:none}
    .day-tab{flex:0 0 42px;padding:4px 0 3px}
    .day-tab .date{font-size:9.5px}
    .mobile-atlas{display:flex;align-items:center;gap:4px;position:absolute;right:12px;top:12px;z-index:40;background:rgba(253,247,233,.92);border:1.5px solid var(--ink);border-radius:999px;padding:5px 10px;font-size:9px;font-weight:800;color:var(--ink-2);box-shadow:2px 2px 0 rgba(43,42,74,.14)}
    .journey-nav{display:none}
    .deco-title .en{font-size:38px}
  }

  /* ══════════ 左上角：拍立得卡片 ══════════ */
  .left-stack{position:absolute;z-index:32;left:26px;top:56px;width:378px;display:flex;flex-direction:column;gap:10px}
  .polaroid-card{position:relative;padding:11px 11px 12px;background:#fdfbf4;border-radius:3px;
    transform:rotate(-2.2deg);transform-origin:50% 20%;
    box-shadow:0 1px 0 rgba(255,255,255,.65) inset,0 16px 30px rgba(40,28,10,.30),5px 7px 0 rgba(43,42,74,.07);
    font-family:var(--kai);color:#22324e}
  .polaroid-card::before{content:"";position:absolute;left:50%;top:-10px;width:82px;height:19px;transform:translateX(-50%) rotate(-3deg);
    background:rgba(228,203,152,.74);border-left:1px dashed rgba(120,95,55,.3);border-right:1px dashed rgba(120,95,55,.3);
    box-shadow:0 1px 2px rgba(80,60,35,.1);pointer-events:none}
  .po-photo{position:relative;aspect-ratio:1.14;overflow:hidden;background:#2b2a4a}
  .po-photo img{width:100%;height:100%;display:block;object-fit:cover;filter:saturate(.94) contrast(1.02)}
  .po-photo::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 24px rgba(60,42,20,.30);pointer-events:none}
  .po-week{position:absolute;left:9px;bottom:8px;font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:9px;font-weight:700;letter-spacing:1.4px;color:#f6ecd8;text-shadow:0 1px 3px rgba(20,14,6,.7)}
  .po-caption{display:flex;align-items:baseline;justify-content:space-between;gap:6px;margin:10px 2px 0}
  .po-city{font-family:var(--kai);font-size:20px;font-weight:700;letter-spacing:1.8px;color:#1b2b47;line-height:1.1}
  .po-city small{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:9px;font-weight:700;letter-spacing:1.2px;color:#8a7554;margin-left:5px}
  .po-date{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:12.5px;font-weight:700;color:#6b5940;white-space:nowrap}
  .po-actions{display:flex;gap:8px;margin:11px 1px 0;padding-top:10px;border-top:1px dashed rgba(120,100,70,.32)}
  .po-btn{flex:1;height:33px;display:flex;align-items:center;justify-content:center;gap:6px;
    border:1.4px solid rgba(43,42,74,.5);border-radius:6px;background:rgba(255,252,244,.75);
    font-family:var(--kai);font-size:11.5px;font-weight:700;letter-spacing:.5px;color:#3d3a5e;
    box-shadow:2px 2px 0 rgba(43,42,74,.1);transition:.15s}
  .po-btn svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  .po-btn:hover{background:#2b2a4a;border-color:#2b2a4a;color:#fff8e9;box-shadow:2px 2px 0 rgba(43,42,74,.22)}

  /* 卡内：今日任务清单（复古手账排版） */
  .polaroid-card.tasks-mode{transform:rotate(-1deg);padding:18px 18px 18px;min-height:430px;max-height:calc(100vh - 92px);overflow:auto}
  .ic-tasks{display:flex;flex-direction:column;justify-content:flex-start;min-height:0;flex:1;animation:icTasksIn .28s ease}
  @keyframes icTasksIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
  .it-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .it-head-acts{display:flex;gap:6px;flex-wrap:wrap}
  .po-btn.mini{flex:0 0 auto;height:25px;padding:0 9px;font-size:8.5px;gap:4px}
  .it-back{flex:0 0 auto;height:18px;padding:0 7px;border-radius:999px;display:grid;place-items:center;
    border:1.2px solid rgba(110,86,52,.45);background:rgba(255,250,240,.5);color:#5a4a33;
    font-family:var(--kai);font-size:8.5px;font-weight:700;letter-spacing:.5px;line-height:1;transition:.15s}
  .it-back:hover{background:#fff6df;border-color:rgba(110,86,52,.7)}
  .it-kicker{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:8px;font-weight:700;letter-spacing:1.7px;color:#7a6444}
  .it-title{margin-top:8px;font-family:var(--kai);font-size:26px;font-weight:700;letter-spacing:2px;color:#1b2b47;line-height:1.15}
  .it-date{margin-top:4px;font-family:var(--kai);font-size:10px;font-weight:600;letter-spacing:.7px;color:#6b5940}
  .it-rule{height:1px;margin:9px 0 11px;background:linear-gradient(90deg,rgba(120,96,60,0),rgba(120,96,60,.5) 18%,rgba(120,96,60,.5) 82%,rgba(120,96,60,0))}
  .it-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:13px;min-height:0}
  .it-item{display:flex;align-items:flex-start;gap:9px}
  .it-item.locked{opacity:.55}
  .it-check{flex:0 0 auto;width:18px;height:18px;margin-top:1px;border-radius:50%;display:grid;place-items:center;
    border:1.3px solid rgba(106,82,50,.55);background:rgba(255,250,240,.5);
    color:transparent;font-size:8px;line-height:1;transition:.15s}
  .it-check:hover{border-color:#6f8f5f;background:#f3f7ec}
  .it-check.on{background:#6f8f5f;border-color:#5c7a4e;color:#fff8e9}
  .it-body{min-width:0;display:block;text-decoration:none;color:inherit;cursor:pointer;transition:.15s}
  .it-body:hover .it-name{color:#9a4632;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px}
  .it-body:hover .it-meta{color:#9a4632}
  .it-name{display:block;font-family:var(--kai);font-size:15px;font-weight:700;line-height:1.4;color:#2b2a4a;letter-spacing:.2px;word-break:break-all}
  .it-item.done .it-name{color:#94866c;text-decoration:line-through;text-decoration-color:rgba(148,134,108,.7)}
  .it-meta{display:block;margin-top:3px;font-family:var(--kai);font-size:11px;font-weight:600;line-height:1.4;color:#746044;letter-spacing:.15px}
  .it-item.done .it-meta{color:#a0937b}
  .it-empty{margin:2px 0 0;font-family:var(--kai);font-size:12px;font-weight:600;line-height:1.7;color:#6b5940;letter-spacing:.4px}
  .it-note-box{margin-top:13px;padding-top:11px;border-top:1px dashed rgba(120,100,70,.28)}
  .it-note-box label{display:block;font-family:var(--kai);font-size:11px;font-weight:800;color:#5c4a2e;letter-spacing:.05em;margin-bottom:6px}
  .it-note-row{display:flex;gap:6px}
  .it-note-row input{flex:1;min-width:0;height:32px;padding:0 9px;border:1.3px solid rgba(90,70,40,.35);border-radius:7px;background:rgba(255,252,244,.8);font-family:var(--kai);font-size:11px;color:#3b2a17;outline:none}
  .it-note-row input:focus{border-color:#9a6b2f;background:#fffdf7}
  .it-note-row input[readonly]{opacity:.85;background:rgba(240,232,215,.6)}
  .it-note-row button{flex:0 0 auto;height:32px;padding:0 11px;border-radius:7px;border:1.4px solid var(--ink);background:linear-gradient(135deg,#FFF9E8,#F1CF83);font-size:10px;font-weight:800;color:var(--ink)}
  .it-ai{margin-top:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 9px;border:1.3px solid rgba(43,42,74,.24);border-radius:8px;background:rgba(255,250,240,.7)}
  .it-ai span{font-size:10px;line-height:1.5;color:#5c4a2e}
  .it-ai .le-btn{flex:0 0 auto}
  .it-ai-ok{flex:0 0 auto;font-weight:800;color:#6f8f5f}
  .it-nohw{margin-top:8px;padding:0;border:0;background:none;font-family:var(--kai);font-size:9.5px;font-weight:700;color:#8a7554;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;cursor:pointer}
  .it-nohw:hover{color:#9a4632}
  .it-forward{margin-top:11px;width:100%;height:34px;border-radius:8px;border:1.4px solid var(--ink);background:linear-gradient(135deg,#d84a32,#b23a33);color:#fff8e9;font-size:11px;font-weight:800;box-shadow:2px 3px 0 rgba(43,42,74,.18)}
  .it-pet{margin-top:12px;display:flex;align-items:center;gap:8px;padding-bottom:2px}
  .it-pet img{flex:0 0 auto;width:36px;height:36px;object-fit:contain;transform:rotate(-3deg);filter:drop-shadow(0 2px 3px rgba(40,30,14,.22))}
  .it-pet span{font-family:var(--kai);font-size:10.5px;font-weight:600;line-height:1.5;color:#6b5940;letter-spacing:.4px}
  .it-note{margin-top:5px;font-family:var(--kai);font-size:9px;font-weight:600;letter-spacing:.6px;color:#8a7554}
  .it-note span{color:#b23a33;font-size:8px;margin-right:3px}
  .it-foot{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:9px;border-top:1px dashed rgba(120,100,70,.3)}
  .it-count{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:11.5px;font-weight:700;color:#3d4a63;letter-spacing:.2px}
  .it-stamp{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:8px;font-weight:700;letter-spacing:1.3px;color:#9a4632;
    border:1px dashed rgba(154,70,50,.55);border-radius:2px;padding:2px 5px;transform:rotate(-6deg)}

  /* 右：工具栏 + 今日任务面板 */
  .side-panel{position:absolute;z-index:32;right:20px;top:12px;width:auto;display:flex;flex-direction:column;gap:10px}
  .sp-toolbar{display:flex;flex-direction:row-reverse;align-items:center;gap:6px;padding:9px;border-radius:999px;width:max-content;
    background:rgba(255,255,255,.28);
    -webkit-backdrop-filter:blur(22px) saturate(1.15);backdrop-filter:blur(22px) saturate(1.15);
    box-shadow:0 14px 34px rgba(20,34,56,.13)}
  .sp-ico{width:35px;height:35px;flex:0 0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;gap:0;overflow:hidden;
    color:#2b3a52;background:rgba(255,255,255,.5);border:1px solid rgba(158,170,186,.5);
    box-shadow:0 3px 8px rgba(30,45,70,.10);text-decoration:none;padding:0;
    transition:width .24s cubic-bezier(.4,0,.2,1),border-radius .24s,background .15s,color .15s,border-color .15s,gap .24s}
  .sp-ico svg{width:18px;height:18px;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  .sp-ico .lb{max-width:0;opacity:0;overflow:hidden;white-space:nowrap;
    font-family:'Quicksand','Segoe UI','PingFang SC',sans-serif;font-size:11px;font-weight:600;letter-spacing:.3px;
    transition:max-width .24s cubic-bezier(.4,0,.2,1),opacity .16s .04s}
  .sp-ico:hover{width:98px;border-radius:999px;background:#1f2f4a;border-color:#1f2f4a;color:#fff;gap:7px}
  .sp-ico:hover .lb{max-width:70px;opacity:1}

  .sp-card{padding:14px 15px 15px;display:flex;flex-direction:column;background:rgba(255,255,255,.78)}
  .sp-top{display:flex;align-items:flex-start;justify-content:space-between}
  .sp-top h3{margin:0;font-size:16px;font-weight:700;color:#1f2f4a;letter-spacing:.2px}
  .sp-x{width:26px;height:26px;border-radius:8px;background:rgba(255,255,255,.6);border:1px solid rgba(31,47,74,.1);
    color:#3c4c66;font-size:15px;line-height:1;display:grid;place-items:center}
  .sp-x:hover{background:#fff}

  @media (max-width:760px){
    .left-stack{width:min(272px,calc(100vw - 28px));left:10px;top:10px;gap:8px}
    .polaroid-card{padding:12px 12px 13px;transform:rotate(-1.6deg)}
    .po-caption{margin-top:7px}
    .po-city{font-size:14px;letter-spacing:1px}
    .po-city small{font-size:7px;letter-spacing:.8px;margin-left:3px}
    .po-date{font-size:9.5px}
    .po-actions{gap:5px;margin-top:7px;padding-top:7px}
    .po-btn{height:24px;font-size:9px;gap:3px}
    .po-btn.mini{height:22px;padding:0 7px;font-size:8px}
    .po-btn svg{width:11px;height:11px}
    .po-week{font-size:7px}
    .polaroid-card.tasks-mode{min-height:0;max-height:calc(100vh - 26px);padding:12px 12px 13px}
    .it-title{font-size:20px;letter-spacing:1px}
    .it-name{font-size:13.5px}
    .it-meta{font-size:10px}
    .it-date{font-size:8.5px}
    .it-count{font-size:10px}
    .side-panel{width:calc(100vw - 20px);left:10px;right:10px;top:auto;bottom:10px}
    .sp-card{max-height:40vh}
  }
</style>
</head>
<body>
<svg style="position:absolute;width:0;height:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 10a6 6 0 10-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10zM10 20a2 2 0 004 0"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></symbol>
</svg>

<main id="app" class="map-shell" v-cloak>
  <!-- 左上角：直接展示所选日子的任务，不再翻转 -->
  <div class="left-stack" v-if="!cardOpen">
    <section class="polaroid-card tasks-mode" aria-label="当日任务">
      <div class="ic-tasks">
        <div class="it-head">
          <span class="it-kicker">DAILY TASKS · {{ selectedDay.state==='done' ? 'DONE' : (selectedDay.isToday ? 'TODAY' : 'PREVIEW') }}</span>
          <div class="it-head-acts">
            <button class="po-btn mini" @click="reviewOpen=true">旅游回忆录</button>
            <button class="po-btn mini" @click="atlasOpen=true">地图图鉴</button>
          </div>
        </div>
        <div class="it-title">{{ selectedDay.place }}</div>
        <div class="it-date">{{ selectedDay.md }} · {{ selectedDay.dow }} · DAY {{ pad(selectedDay.n) }} · WEEK {{ pad(shownWeek) }}</div>
        <div class="it-rule"></div>

        <ul class="it-list" v-if="selectedDayTasks.length">
          <li v-for="(t,i) in selectedDayTasks" :key="'it'+i" class="it-item" :class="{done:t.done, locked:!selectedDay.isToday && selectedDay.state!=='done'}">
            <button class="it-check" :class="{on:t.done}" :disabled="!selectedDay.isToday || selectedDay.state==='done'" @click="toggleTask(t)" :aria-label="t.done?'标记未完成':'标记完成'">✓</button>
            <a class="it-body" href="neufire-task-detail.html" @click="openTaskDetail(t)" :title="'进入任务「'+t.title+'」详情'">
              <b class="it-name">{{ t.title }}</b>
              <small class="it-meta">{{ t.meta }}</small>
            </a>
          </li>
        </ul>
        <p class="it-empty" v-else>老师今天没有布置作业<br>去和 AI 创建一次学习对话，回来即可打卡。</p>

        <div class="it-note-box" v-if="selectedDay.isToday || selectedDay.state==='done'">
          <label>{{ selectedDay.isToday ? '今日学习心得' : '那天的学习心得' }}</label>
          <div class="it-note-row">
            <input v-model="noteDraft" :readonly="selectedDay.state==='done'" :placeholder="selectedDay.isToday ? '写一句今天学到什么…' : '没有留下心得'" @keyup.enter="saveNote">
            <button v-if="selectedDay.isToday" @click="saveNote">记下</button>
          </div>
        </div>

        <div class="it-ai" v-if="selectedDay.isToday && selectedDay.state!=='done' && noHomework">
          <span>{{ aiTalked ? '已完成 AI 学习对话 · 自动打卡' : '今日无任务 · 去 AI 助手创建一次学习对话' }}</span>
          <a v-if="!aiTalked" class="le-btn" href="neufire-assistant.html">去创建对话</a>
          <span v-else class="it-ai-ok">✓ 已完成</span>
        </div>
        <button class="it-nohw" v-if="selectedDay.isToday && selectedDay.state!=='done'" @click="toggleNoHomework">{{ noHomework ? '今天其实有作业' : '老师今天没布置作业' }}</button>

        <div class="it-foot">
          <span class="it-count" v-if="selectedDay.state==='done'">✓ 已打卡</span>
          <span class="it-count" v-else-if="selectedDay.isToday">{{ noHomework ? '完成 AI 对话后自动打卡' : doneTasks + ' / ' + tasks.length + ' 已完成 · 全部划掉自动打卡' }}</span>
          <span class="it-count" v-else>未到这一天</span>
          <span class="it-stamp">{{ selectedDay.state==='done' ? 'DONE' : selectedDay.isToday ? 'TODAY' : 'SOON' }}</span>
        </div>
        <button v-if="selectedDay.isToday && selectedDay.state==='done'" class="it-forward" @click="advance">继续往前走 →</button>

        <div class="it-pet">
          <img src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/lucky-sticker.png" alt="Lucky">
          <span>{{ selectedDay.state==='done' ? '这一天已经收进回忆录了。' : (noHomework ? '没有作业的日子，也要和 AI 聊一聊呀。' : '慢慢来，今天也能划掉一项。') }}</span>
        </div>
      </div>
    </section>
  </div>

  <div class="nav-mask" v-if="menuOpen" @click="menuOpen=false"></div>
  <aside class="nav-drawer" v-if="menuOpen">
    <div class="nd-head">
      <div class="nd-logo">N</div>
      <div class="nd-brand"><b>NeuMeta</b><small>WITH LUCKY · 手账地图</small></div>
      <button class="nd-close" @click="menuOpen=false" aria-label="关闭">×</button>
    </div>
    <div class="nd-user">
      <div class="nd-avatar">王</div>
      <div><b>王小雨</b><small>数据结构 2401 班 · 第 {{ weekNo }} 周</small></div>
      <span class="nd-points">✦ {{ points }}</span>
    </div>
    <div class="nd-sec">页面导航</div>
    <a class="nd-link active" href="neufire-lucky-infinite-route.html"><i></i>旅行地图</a>
    <button class="nd-link" @click="reviewOpen=true; menuOpen=false"><i></i>旅游回忆录</button>
    <a class="nd-link" href="neufire-learning-dungeon.html"><i></i>学习副本</a>
    <a class="nd-link" href="neufire-buddy-space.html"><i></i>同航伙伴</a>
    <a class="nd-link" href="neufire-learning-profile.html"><i></i>学习画像</a>
    <a class="nd-link" href="neufire-message-center.html"><i></i>消息中心</a>
    <a class="nd-link" href="neufire-assistant.html"><i></i>AI 助手</a>
    <a class="nd-link" href="neufire-profile-center.html"><i></i>个人中心</a>
  </aside>
  <div class="map-viewport" ref="viewport" @pointerdown="startDrag" @pointermove="onPointerMove" @pointerup="endDrag" @pointercancel="endDrag" @pointerleave="onViewportLeave" @wheel.prevent="onWheel" @dragstart.prevent>
    <div class="map-world" :class="{dragging,'no-anim':!worldReady||edgePanning}" :style="{transform:worldTransform}">

      <!-- ── LAYER 1: weekly map background (the only layer that changes) ── -->
      <transition name="mapfade">
        <div class="bg-sheet" :key="currentMap.id">
          <img class="bg-map" :src="currentMap.src" :alt="currentMap.city + ' 手账拼贴地图'" draggable="false">
          <div class="bg-wash"></div>
          <div class="bg-stains"></div>

          <!-- extra photo shards, taped onto the collage layer -->
          <div v-for="(p,i) in currentMap.photos" :key="currentMap.id+'-p'+i" class="photo"
               :class="[p.frame,p.torn]" :style="{left:p.x+'px',top:p.y+'px',width:p.w+'px',transform:'rotate('+p.rot+'deg)'}">
            <div class="ph" :style="{aspectRatio:p.ar}">
              <img :src="p.src" :alt="currentMap.city" :style="{objectPosition:p.pos||'50% 45%',transform:'scale('+(p.zoom||1)+')'}">
            </div>
            <span v-if="p.cap" class="ph-cap">{{ p.cap }}</span>
            <i v-if="p.tape" class="ph-tape" :style="{width:p.tape+'px'}"></i>
          </div>

          <div class="deco deco-title" :style="{left:currentMap.deco.title.x+'px',top:currentMap.deco.title.y+'px'}">
            <span class="en">{{ currentMap.en }}</span>
            <span class="cn">{{ currentMap.cn }} · {{ currentMap.sub }}</span>
            <span class="rule"></span>
          </div>

          <div class="deco deco-postmark" :style="{left:currentMap.deco.postmark.x+'px',top:currentMap.deco.postmark.y+'px'}">
            <svg viewBox="0 0 178 178" aria-hidden="true">
              <defs><path :id="'pm-top-'+currentMap.id" d="M27 89a62 62 0 0 1 124 0"/><path :id="'pm-bot-'+currentMap.id" d="M24 89a65 65 0 0 0 130 0"/></defs>
              <circle cx="89" cy="89" r="78" fill="none" stroke="currentColor" stroke-width="2.4" opacity=".72"/>
              <circle cx="89" cy="89" r="62" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 3" opacity=".6"/>
              <text font-family="Segoe UI,sans-serif" font-size="10.5" font-weight="700" letter-spacing="3" fill="currentColor"><textPath :href="'#pm-top-'+currentMap.id" startOffset="50%" text-anchor="middle">{{ currentMap.en }} · {{ currentMap.country }}</textPath></text>
              <text font-family="Segoe UI,sans-serif" font-size="8.5" font-weight="700" letter-spacing="2.2" fill="currentColor"><textPath :href="'#pm-bot-'+currentMap.id" startOffset="50%" text-anchor="middle">LUCKY · AFTER SCHOOL ATLAS</textPath></text>
              <text x="89" y="84" text-anchor="middle" font-family="KaiTi,serif" font-size="17" fill="currentColor">{{ currentMap.cn }}</text>
              <text x="89" y="106" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800" letter-spacing="1.4" fill="currentColor">WEEK {{ pad(weekNo) }}</text>
              <path d="M16 92c22-4 34 4 56 0" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
              <path d="M106 92c22-4 34 4 56 0" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
            </svg>
          </div>

          <div class="deco deco-tape" :style="currentMap.deco.tape"></div>
        </div>
      </transition>

      <!-- ── LAYER 2: fixed route system (never re-mounted when the map changes) ── -->
      <svg class="route-layer" viewBox="0 0 6144 1024" preserveAspectRatio="none" aria-hidden="true" xmlns:xlink="http://www.w3.org/1999/xlink">
        <defs>
          <!-- 猫爪印：圆润四趾 + 胖掌垫 -->
          <g id="footprint">
            <ellipse cx="-11.2" cy="-9.4" rx="3.5" ry="4.3" transform="rotate(-24 -11.2 -9.4)"/>
            <ellipse cx="-3.9" cy="-14.2" rx="3.6" ry="4.5" transform="rotate(-8 -3.9 -14.2)"/>
            <ellipse cx="3.9" cy="-14.2" rx="3.6" ry="4.5" transform="rotate(8 3.9 -14.2)"/>
            <ellipse cx="11.2" cy="-9.4" rx="3.5" ry="4.3" transform="rotate(24 11.2 -9.4)"/>
            <path d="M 0 -3.8 C 5.6 -4.4 11.4 -0.8 11.9 4.8 C 12.4 10 7.4 14.4 0 14.4 C -7.4 14.4 -12.4 10 -11.9 4.8 C -11.4 -0.8 -5.6 -4.4 0 -3.8 Z"/>
          </g>
        </defs>
        <path ref="routeBase" id="routeBase" :d="routePath" fill="none" stroke="none"/>
        <g class="feet">
          <use v-for="(f,i) in feet" :key="'ft'+i" class="foot" href="#footprint" xlink:href="#footprint"
               :transform="'translate('+f.x.toFixed(1)+','+f.y.toFixed(1)+') rotate('+f.rot.toFixed(1)+') scale('+(f.mx*f.s).toFixed(2)+','+f.s.toFixed(2)+')'"
               :fill="f.fill" :stroke="f.stroke" stroke-width="0.9" :opacity="f.op"
               :class="{glow:f.glow}"/>
        </g>
      </svg>

      <!-- Lucky 沿着脚印路线跟随打卡进度移动 -->
      <div class="map-pet" v-if="petPos" :style="{left:petPos.x+'px', top:petPos.y+'px'}">
        <img :class="{walking:petWalking}" :style="{transform:'scaleX('+petFlip+')'}"
             src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/lucky-sticker.png" alt="Lucky" draggable="false">
      </div>

      <button v-for="d in weekDays" :key="'pin-'+d.n" class="stop-pin signpost" :class="[d.state,{selected:selected===d.n,next:nextStopIdx===d.idx}]"
              :style="{left:(d.left/100*6144)+'px',top:(d.top/100*1024)+'px'}" @click="selectDay(d.n)" :title="d.place">
        <span class="sp-next" v-if="nextStopIdx===d.idx">下一站</span>
        <img class="sp-img"
             :src="d.state==='done' ? 'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/signpost/signpost_done_w.png' : d.state==='current' ? 'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/signpost/signpost_progress_w.png' : 'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/signpost/signpost_todo_w.png'"
             :alt="d.place + (d.state==='done' ? ' 已打卡' : d.state==='current' ? ' 进行中' : ' 未打卡')"
             draggable="false">
        <span class="sp-board-name">{{ d.place }}</span>
        <span class="sp-board-task" @click.stop="selectDay(d.n)" :title="'查看当日任务'">{{ d.dow }}</span>
      </button>
    </div>
  </div>

  <div class="map-grain"></div>
  <div class="map-vignette"></div>

  <span class="map-note">DRAG · WALK · TURN THE PAGE<br>ONE ROAD · A NEW MAP EVERY 7 DAYS</span>


  <transition name="card">
    <section class="day-card" :class="{flipped:cardFlipped}" v-if="cardOpen && selectedDay" :key="'card-'+selectedDay.n" :style="postcardStyle">
      <button class="dc-close" @click="cardOpen=false" aria-label="关闭">×</button>
      <div class="polaroid-photo">
        <img :src="currentMap.src" :alt="selectedDay.place" :style="{objectPosition:selectedDay.left+'% 45%'}">
        <div class="photo-cap"><span>{{ selectedDay.place }}</span><small>DAY {{ pad(selectedDay.n) }} · {{ selectedDay.md }}</small></div>
      </div>
      <div>
        <span class="dc-kicker">DAY {{ pad(selectedDay.n) }} · {{ selectedDay.dow }} · WEEK {{ pad(shownWeek) }}</span>
        <span class="dc-state" :class="selectedDay.state">{{ stateLabel }}</span>
      </div>
      <h2 class="dc-title">{{ selectedDay.place }}</h2>
      <div class="dc-date">第 {{ shownWeek }} 周 · {{ selectedDay.dow }} · {{ selectedDay.md }}</div>
      <p class="warm" v-if="selectedDay.state==='done'">“{{ selectedDay.quote }}”</p>
      <p class="warm teaser" v-else-if="selectedDay.isToday">“先在这里停一下，收下今天想对你说的话。”</p>
      <p class="warm teaser" v-else>“还没走到这里，先把前面的路走完吧。”</p>

      <div v-if="selectedDay.isToday && selectedDay.state!=='done' && !isArchive" class="ai-required" :class="{done:aiTalked}">
        <span class="ai-ico">🤖</span>
        <div class="ai-main">
          <b>今日对话任务 · 必做</b>
          <small>{{ aiTalked ? '已完成 AI 学习对话' : '去 AI 助手创建一次学习对话，回来才能打卡' }}</small>
        </div>
        <a class="le-btn" href="neufire-assistant.html">{{ aiTalked ? '已完成' : '去创建对话' }}</a>
      </div>

      <div v-if="!isArchive" class="pt-title">{{ noHomework ? '今日无作业' : '今日任务' }} <b v-if="!noHomework">{{ doneTasks }}/{{ tasks.length }}</b></div>
      <template v-if="!isArchive">
        <template v-if="!noHomework">
          <div class="pt-row" v-for="(t,i) in tasks" :key="i">
            <button class="pt-check" :class="{on:t.done}" @click="toggleTask(t)"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>
            <div class="pt-text" :class="{done:t.done}"><b>{{ t.title }}</b><small>{{ t.meta }}</small></div>
          </div>
        </template>
        <div v-else class="no-hw-tip">老师今天没有布置任务 · 在下面写下今天的学习心得</div>
      </template>

      <template v-if="selectedDay.isToday && selectedDay.state!=='done' && !isArchive">
        <div class="learn-extra">
          <div class="le-row">
            <span class="le-ico">✎</span>
            <div class="le-main">
              <b>{{ noHomework ? '今日学习心得（必填）' : '今天的学习心得（选填）' }}</b>
              <small>{{ noteSaved ? '已记录' : (noHomework ? '没有作业的日子，写一句今天学到什么' : '可以写一句今天学到什么') }}</small>
            </div>
          </div>
          <div class="note-box">
            <input v-model="noteDraft" :placeholder="noHomework ? '今天没有作业，写下你的学习心得…' : '比如：和 AI 聊了进程调度…'" @keyup.enter="saveNote">
            <button @click="saveNote">记下</button>
          </div>
        </div>

        <div class="card-cta">
          <div class="checkin-row">
            <button class="checkin-btn" :disabled="!checkinReady" @click="checkIn">{{ checkinLabel }}</button>
            <span class="checkin-hint">必须先完成 AI 学习对话<br>{{ noHomework ? '无作业日再写一句学习心得' : '作业完成与否都可以打卡' }}</span>
          </div>
          <button class="no-hw-toggle" @click="toggleNoHomework">{{ noHomework ? '今天其实有作业' : '老师今天没布置作业' }}</button>
        </div>
      </template>
      <div v-else-if="selectedDay.state==='done'" class="done-line">✓ 已打卡 · 暖句和火花的零食都在这里</div>
      <div v-else-if="!previewMode" class="locked-line">还没走到这里 · 先完成前面的路</div>

      <div v-if="selectedDay.state==='done'" class="shop">
        <div class="shop-title">给 Lucky 带点吃的？</div>
        <p class="shop-sub">路过{{ selectedDay.place }}，用学识给 Lucky 换一点小确幸。</p>
        <div class="shop-grid">
          <button v-for="item in shopItems" :key="item.name" class="shop-item" :disabled="points < item.price" @click="buy(item)">
            <span class="si-emoji">{{ item.icon }}</span><span class="si-name">{{ item.name }}</span><span class="si-price">{{ item.price }} 学识</span>
          </button>
        </div>
        <div class="shop-foot"><span>学识 <b>{{ points }}</b></span><span>Lucky 食物 <b>{{ pet.food }}</b></span></div>
      </div>
      <button v-if="selectedDay.state==='done' && !isArchive" class="forward-btn" @click="advance">继续往前走 →</button>
    </section>
  </transition>

  <transition name="card">
    <div class="week-overlay" v-if="weekComplete">
      <div class="wo-card">
        <div class="wo-kicker">WEEKLY JOURNAL COMPLETE</div>
        <h2 class="wo-title">第 {{ weekNo }} 周 · {{ currentMap.city }}走完了</h2>
        <p class="wo-sub">7 天打卡完成，手账要翻到新的一页。<br>路线不变，只换一张地图背景。</p>
        <div class="wo-maps">
          <div class="wo-map"><img :src="currentMap.src" alt="本周地图"><span>{{ currentMap.en }} · {{ currentMap.sub }}</span></div>
          <div class="wo-arrow">→</div>
          <div class="wo-map next"><img :src="nextMap.src" alt="下周地图"><span>{{ nextMap.en }} · {{ nextMap.sub }}</span></div>
        </div>
        <button class="wo-btn" @click="turnPage">立刻翻页 →</button>
        <div class="wo-progress"><i></i></div>
      </div>
    </div>
  </transition>

  <transition name="card">
    <div class="atlas-overlay" v-if="atlasOpen" @click.self="atlasOpen=false">
      <div class="atlas-card">
        <button class="sc-close" @click="atlasOpen=false">×</button>
        <div class="wo-kicker">MY TRAVEL ATLAS</div>
        <h2 class="atlas-title">地图册 · {{ collectedCount }}/{{ maps.length }}</h2>
        <p class="atlas-sub">走过的地方会留在这里。点开可以回看，也可以预览还没走到的地图。</p>
        <div class="atlas-grid">
          <button v-for="(m,i) in maps" :key="'atlas-'+m.id" class="atlas-item" :class="mapStatus(i)"
                  @click="openMapWeek(i)">
            <img :src="m.src" :alt="m.city">
            <span class="ai-name">{{ m.cn }}<small>{{ m.en }} · {{ m.sub }}</small></span>
            <span class="ai-state">{{ mapStatusLabel(i) }}</span>
          </button>
        </div>
      </div>
    </div>
  </transition>



  <transition name="card">
    <div class="review-mask" v-if="reviewOpen">
      <iframe class="review-frame" src="map-book?embed=1" title="旅游回忆录 · 打卡绘本"></iframe>
      <button class="review-close" @click="reviewOpen=false" aria-label="关闭">×</button>
    </div>
  </transition>

  <div class="toast" :class="{show:!!toast}">{{ toast }}</div>
</main>
<script>
/* ─────────────────────────────────────────────────────────────
   Lucky 的手账地图 · weekly atlas
   The route geometry below is the SAME path as the original page.
   Only \`.bg-sheet\` changes when a 7-day week is completed.
   ───────────────────────────────────────────────────────────── */
const ROUTE_PATH = 'M92,645 C300,700 700,500 1167,492 S1500,660 1966,614 S2300,450 2765,440 S3200,620 3564,563 S4000,720 4362,686 S4900,540 5161,512 S5600,610 5868,594';
const PIN_POS = [[7,62],[19,48],[32,60],[45,43],[58,55],[71,67],[84,50]];

const MAPS = [
  {
    id:'vienna', city:'维也纳', cn:'维也纳', en:'VIENNA', country:'AUSTRIA', sub:'夜色、马车与圆舞曲',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/维也纳.jpg',
    route:'M92.0,849.9 C148.3,849.9 230.4,875.5 430.1,849.9 C629.8,824.3 1024.0,698.0 1290.2,696.3 C1556.5,694.6 1761.3,853.3 2027.5,839.7 C2293.8,826.0 2611.2,624.6 2887.7,614.4 C3164.2,604.2 3420.2,768.0 3686.4,778.2 C3952.6,788.5 4229.1,665.6 4485.1,675.8 C4741.1,686.1 4991.9,812.4 5222.4,839.7 C5452.9,867.0 5760.4,839.7 5868.0,839.7',
    pins:[[7,83],[21,68],[33,82],[47,60],[60,76],[73,66],[85,82]],
    start:{x:92,y:850}, end:{x:5868,y:840},
    stops:[
      {name:'国家歌剧院', type:'daily'},
      {name:'克恩顿大街', type:'street'},
      {name:'马车巡游', type:'street'},
      {name:'圣斯特凡大教堂', type:'daily'},
      {name:'霍夫堡', type:'daily'},
      {name:'中央咖啡馆', type:'cafe'},
      {name:'美泉宫', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 16 · vienna by night',cn:'夜晚的环城大道，像一首圆舞曲。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'shanghai-bund', city:'上海', cn:'上海', en:'SHANGHAI', country:'CHINA', sub:'海派旧梦',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/shanghai.jpg?v=2',
    route:'M92.0,829.4 C138.1,829.4 199.7,844.8 368.6,829.4 C537.6,814.1 849.9,732.2 1105.9,737.3 C1361.9,742.4 1638.4,877.2 1904.6,860.2 C2170.9,843.1 2426.9,645.1 2703.4,634.9 C2979.8,624.6 3287.0,788.5 3563.5,798.7 C3840.0,809.0 4096.0,687.8 4362.2,696.3 C4628.5,704.9 4910.0,824.3 5161.0,849.9 C5411.9,875.5 5750.2,849.9 5868.0,849.9',
    pins:[[6,81],[18,72],[31,84],[44,62],[58,78],[71,68],[84,83]],
    stops:[
      {name:'外滩', type:'street'},
      {name:'南京路步行街', type:'food'},
      {name:'豫园', type:'daily'},
      {name:'上海博物馆 · 人民广场', type:'daily'},
      {name:'新天地', type:'cafe'},
      {name:'思南公馆', type:'daily'},
      {name:'武康路', type:'cafe'}
    ],
    photos:[],
    deco:{
      title:{x:680,y:100},
      postmark:{x:1150,y:90},
      note:{x:1360,y:228,hand:'week 19 · bund to wukang',cn:'从外滩出发，走进梧桐区。'},
      tape:{left:'470px',top:'158px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:1620,y:190}
    }
  },
  {
    id:'xiuxian', city:'修仙界', cn:'修仙', en:'IMMORTAL REALM', country:'云海', sub:'山门与丹霞',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/修仙.png',
    route:'M92.0,798.7 C148.3,798.7 240.6,829.4 430.1,798.7 C619.5,768.0 952.3,611.0 1228.8,614.4 C1505.3,617.8 1822.7,805.5 2089.0,819.2 C2355.2,832.9 2570.2,740.7 2826.2,696.3 C3082.2,651.9 3358.7,549.5 3625.0,553.0 C3891.2,556.4 4147.2,669.0 4423.7,716.8 C4700.2,764.6 5043.1,819.2 5283.8,839.7 C5524.6,860.2 5770.6,839.7 5868.0,839.7',
    pins:[[7,78],[20,60],[34,80],[46,68],[59,54],[72,70],[86,82]],
    stops:[
      {name:'焚天祭坛', type:'daily'},
      {name:'莲池仙岛', type:'cafe'},
      {name:'竹林亭', type:'street'},
      {name:'云海山门', type:'grocery'},
      {name:'长桥渡口', type:'food'},
      {name:'金光天门', type:'daily'},
      {name:'渡劫台', type:'cafe'}
    ],
    photos:[],
    deco:{
      title:{x:5000,y:24},
      postmark:{x:5840,y:54},
      note:{x:5000,y:452,hand:'week 01 · ascend slowly',cn:'先走完这一段，再问山顶。'},
      tape:{left:'4580px',top:'72px',width:'150px',height:'28px',transform:'rotate(-7deg)'},
      stamp:{x:5730,y:230}
    }
  },
  {
    id:'magic', city:'魔法界', cn:'魔法', en:'ARCANE REALM', country:'星界', sub:'法师与浮空城',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/魔法.png',
    route:'M92.0,839.7 C138.1,839.7 189.4,867.0 368.6,839.7 C547.9,812.4 890.9,672.4 1167.4,675.8 C1443.8,679.3 1761.3,873.8 2027.5,860.2 C2293.8,846.5 2508.8,607.6 2764.8,593.9 C3020.8,580.3 3307.5,768.0 3563.5,778.2 C3819.5,788.5 4024.3,643.4 4300.8,655.4 C4577.3,667.3 4961.2,817.5 5222.4,849.9 C5483.6,882.3 5760.4,849.9 5868.0,849.9',
    pins:[[6,82],[19,66],[33,84],[45,58],[58,76],[70,64],[85,83]],
    stops:[
      {name:'暗紫法坛', type:'daily'},
      {name:'星象法阵', type:'cafe'},
      {name:'黑曜城堡', type:'street'},
      {name:'浮空遗迹', type:'grocery'},
      {name:'水晶圣殿', type:'cafe'},
      {name:'湖畔法师', type:'food'},
      {name:'虚空之门', type:'daily'}
    ],
    photos:[],
    deco:{
      title:{x:5000,y:24},
      postmark:{x:5840,y:54},
      note:{x:5000,y:452,hand:'week 02 · read the stars',cn:'咒语还没背熟，先看一会儿星星。'},
      tape:{left:'4580px',top:'72px',width:'150px',height:'28px',transform:'rotate(-7deg)'},
      stamp:{x:5730,y:230}
    }
  },
  {
    id:'seoul', city:'首尔', cn:'首尔', en:'SEOUL', country:'KOREA', sub:'古宫与汉江',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/首尔.png',
    route:'M92.0,819.2 C148.3,819.2 240.6,836.3 430.1,819.2 C619.5,802.1 972.8,710.0 1228.8,716.8 C1484.8,723.6 1699.8,873.8 1966.1,860.2 C2232.3,846.5 2549.8,643.4 2826.2,634.9 C3102.7,626.3 3358.7,798.7 3625.0,809.0 C3891.2,819.2 4167.7,691.2 4423.7,696.3 C4679.7,701.4 4920.2,815.8 5161.0,839.7 C5401.7,863.6 5750.2,839.7 5868.0,839.7',
    pins:[[7,80],[20,70],[32,84],[46,62],[59,79],[72,68],[84,82]],
    stops:[
      {name:'景福宫', type:'daily'},
      {name:'北村韩屋', type:'cafe'},
      {name:'南山塔', type:'street'},
      {name:'汉江大桥', type:'grocery'},
      {name:'现代天际线', type:'cafe'},
      {name:'弘大夜市', type:'food'},
      {name:'清溪川', type:'daily'}
    ],
    photos:[],
    deco:{
      title:{x:5000,y:24},
      postmark:{x:5840,y:54},
      note:{x:5000,y:452,hand:'week 03 · walk the old walls',cn:'走过宫墙，再去汉江边吹风。'},
      tape:{left:'4580px',top:'72px',width:'150px',height:'28px',transform:'rotate(-7deg)'},
      stamp:{x:5730,y:230}
    }
  },
  {
    id:'athens', city:'雅典', cn:'雅典', en:'ATHENS', country:'GREECE', sub:'卫城与爱琴海',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/雅典.png',
    route:'M92.0,829.4 C138.1,829.4 199.7,861.9 368.6,829.4 C537.6,797.0 839.7,640.0 1105.9,634.9 C1372.2,629.8 1689.6,809.0 1966.1,798.7 C2242.6,788.5 2508.8,580.3 2764.8,573.4 C3020.8,566.6 3246.1,740.7 3502.1,757.8 C3758.1,774.8 4003.8,660.5 4300.8,675.8 C4597.8,691.2 5022.6,820.9 5283.8,849.9 C5545.0,878.9 5770.6,849.9 5868.0,849.9',
    pins:[[6,81],[18,62],[32,78],[45,56],[57,74],[70,66],[86,83]],
    stops:[
      {name:'雅典卫城', type:'daily'},
      {name:'雅典娜神像', type:'cafe'},
      {name:'帕特农神庙', type:'street'},
      {name:'雅典学院', type:'grocery'},
      {name:'普拉卡老城', type:'cafe'},
      {name:'比雷埃夫斯港', type:'food'},
      {name:'海神庙', type:'daily'}
    ],
    photos:[],
    deco:{
      title:{x:5000,y:24},
      postmark:{x:5840,y:54},
      note:{x:5000,y:452,hand:'week 04 · by the aegean',cn:'卫城的风很大，把帽子按好。'},
      tape:{left:'4580px',top:'72px',width:'150px',height:'28px',transform:'rotate(-7deg)'},
      stamp:{x:5730,y:230}
    }
  },
  {
    id:'paris', city:'巴黎', cn:'巴黎', en:'PARIS', country:'FRANCE', sub:'塞纳河与左岸手账',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/巴黎.jpg',
    route:'M92.0,860.2 C148.3,860.2 230.4,884.1 430.1,860.2 C629.8,836.3 1013.8,718.5 1290.2,716.8 C1566.7,715.1 1822.7,863.6 2089.0,849.9 C2355.2,836.3 2621.4,643.4 2887.7,634.9 C3153.9,626.3 3420.2,805.5 3686.4,798.7 C3952.6,791.9 4229.1,587.1 4485.1,593.9 C4741.1,600.7 4991.9,798.7 5222.4,839.7 C5452.9,880.6 5760.4,839.7 5868.0,839.7',
    pins:[[7,84],[21,70],[34,83],[47,62],[60,78],[73,58],[85,82]],
    start:{x:92,y:860}, end:{x:5868,y:840},
    stops:[
      {name:'塞纳河畔', type:'street'},
      {name:'埃菲尔铁塔', type:'daily'},
      {name:'卢浮宫金字塔', type:'daily'},
      {name:'杜乐丽花园', type:'cafe'},
      {name:'协和广场', type:'street'},
      {name:'香榭丽舍', type:'street'},
      {name:'凯旋门', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 06 · along the seine',cn:'沿着塞纳河，走到灯亮起来。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'chuanxi', city:'川西', cn:'川西', en:'WEST SICHUAN', country:'CHINA', sub:'雪山海子与彩林',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/川西.jpg',
    route:'M92.0,778.2 C138.1,778.2 189.4,812.4 368.6,778.2 C547.9,744.1 890.9,570.0 1167.4,573.4 C1443.8,576.9 1771.5,785.1 2027.5,798.7 C2283.5,812.4 2447.4,699.7 2703.4,655.4 C2959.4,611.0 3287.0,525.7 3563.5,532.5 C3840.0,539.3 4085.8,650.2 4362.2,696.3 C4638.7,742.4 4971.4,790.2 5222.4,809.0 C5473.4,827.7 5760.4,809.0 5868.0,809.0',
    pins:[[6,76],[19,56],[33,78],[44,64],[58,52],[71,68],[85,79]],
    start:{x:92,y:778}, end:{x:5868,y:809},
    stops:[
      {name:'雪山垭口', type:'daily'},
      {name:'高山海子', type:'daily'},
      {name:'草甸木桥', type:'street'},
      {name:'河湾', type:'street'},
      {name:'彩林', type:'daily'},
      {name:'松林营地', type:'cafe'},
      {name:'藏寨客栈', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 07 · into the mountains',cn:'山风很轻，把心事吹远一点。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'london', city:'伦敦', cn:'伦敦', en:'LONDON', country:'UK', sub:'红色巴士与泰晤士河',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/伦敦.jpg',
    route:'M92.0,849.9 C148.3,849.9 240.6,872.1 430.1,849.9 C619.5,827.7 983.0,715.1 1228.8,716.8 C1474.6,718.5 1648.6,870.4 1904.6,860.2 C2160.6,849.9 2488.3,662.2 2764.8,655.4 C3041.3,648.5 3287.0,829.4 3563.5,819.2 C3840.0,809.0 4137.0,588.8 4423.7,593.9 C4710.4,599.0 5043.1,807.3 5283.8,849.9 C5524.6,892.6 5770.6,849.9 5868.0,849.9',
    pins:[[7,83],[20,70],[31,84],[45,64],[58,80],[72,58],[86,83]],
    start:{x:92,y:850}, end:{x:5868,y:850},
    stops:[
      {name:'塔桥', type:'daily'},
      {name:'大本钟', type:'daily'},
      {name:'威斯敏斯特教堂', type:'daily'},
      {name:'伦敦眼', type:'cafe'},
      {name:'红色电话亭', type:'street'},
      {name:'双层巴士', type:'street'},
      {name:'中国城牌楼', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 08 · mind the gap',cn:'雨停之前，先钻进红色电话亭。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'sydney', city:'悉尼', cn:'悉尼', en:'SYDNEY', country:'AUSTRALIA', sub:'歌剧院与海港风',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/悉尼.jpg',
    route:'M92.0,839.7 C138.1,839.7 199.7,863.6 368.6,839.7 C537.6,815.8 829.4,692.9 1105.9,696.3 C1382.4,699.7 1740.8,873.8 2027.5,860.2 C2314.2,846.5 2560.0,622.9 2826.2,614.4 C3092.5,605.9 3369.0,798.7 3625.0,809.0 C3881.0,819.2 4106.2,667.3 4362.2,675.8 C4618.2,684.4 4910.0,829.4 5161.0,860.2 C5411.9,890.9 5750.2,860.2 5868.0,860.2',
    pins:[[6,82],[18,68],[33,84],[46,60],[59,79],[71,66],[84,84]],
    start:{x:92,y:840}, end:{x:5868,y:860},
    stops:[
      {name:'歌剧院', type:'daily'},
      {name:'海港大桥', type:'daily'},
      {name:'环形码头', type:'cafe'},
      {name:'岩石区', type:'street'},
      {name:'天际线', type:'street'},
      {name:'邦迪海滩', type:'daily'},
      {name:'情人港', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 09 · by the harbour',cn:'海风把头发吹乱，也把心情吹亮。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'iceland', city:'冰岛', cn:'冰岛', en:'ICELAND', country:'ICELAND', sub:'冰湖与极光',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/冰岛.jpg',
    route:'M92.0,798.7 C148.3,798.7 240.6,832.9 430.1,798.7 C619.5,764.6 952.3,590.5 1228.8,593.9 C1505.3,597.3 1833.0,829.4 2089.0,819.2 C2345.0,809.0 2529.3,546.1 2764.8,532.5 C3000.3,518.8 3246.1,720.2 3502.1,737.3 C3758.1,754.3 4014.1,617.8 4300.8,634.9 C4587.5,651.9 4961.2,805.5 5222.4,839.7 C5483.6,873.8 5760.4,839.7 5868.0,839.7',
    pins:[[7,78],[20,58],[34,80],[45,52],[57,72],[70,62],[85,82]],
    start:{x:92,y:799}, end:{x:5868,y:840},
    stops:[
      {name:'冰川泻湖', type:'daily'},
      {name:'浮冰滩', type:'street'},
      {name:'雪中小镇', type:'daily'},
      {name:'红顶教堂', type:'daily'},
      {name:'雪山公路', type:'street'},
      {name:'冰瀑', type:'daily'},
      {name:'极光营地', type:'cafe'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 10 · under the aurora',cn:'雪落在冰湖上，极光慢慢亮起来。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'sanfrancisco', city:'旧金山', cn:'旧金山', en:'SAN FRANCISCO', country:'USA', sub:'金门大桥与叮叮车',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/旧金山.jpg',
    route:'M92.0,860.2 C138.1,860.2 189.4,887.5 368.6,860.2 C547.9,832.9 901.1,698.0 1167.4,696.3 C1433.6,694.6 1689.6,860.2 1966.1,849.9 C2242.6,839.7 2539.5,640.0 2826.2,634.9 C3113.0,629.8 3409.9,829.4 3686.4,819.2 C3962.9,809.0 4218.9,566.6 4485.1,573.4 C4751.4,580.3 5053.4,812.4 5283.8,860.2 C5514.3,907.9 5770.6,860.2 5868.0,860.2',
    pins:[[6,84],[19,68],[32,83],[46,62],[60,80],[73,56],[86,84]],
    start:{x:92,y:860}, end:{x:5868,y:860},
    stops:[
      {name:'金门大桥', type:'daily'},
      {name:'渔人码头', type:'food'},
      {name:'叮叮车', type:'street'},
      {name:'九曲花街', type:'street'},
      {name:'彩绘女士', type:'daily'},
      {name:'联合广场', type:'cafe'},
      {name:'双子峰', type:'daily'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 11 · golden hour',cn:'金门大桥的日落，值得多站一会儿。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'qingdao', city:'青岛', cn:'青岛', en:'QINGDAO', country:'CHINA', sub:'红瓦绿树与海风',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/青岛.jpg',
    route:'M92.0,829.4 C148.3,829.4 230.4,861.9 430.1,829.4 C629.8,797.0 1024.0,631.5 1290.2,634.9 C1556.5,638.3 1792.0,860.2 2027.5,849.9 C2263.0,839.7 2447.4,582.0 2703.4,573.4 C2959.4,564.9 3287.0,781.7 3563.5,798.7 C3840.0,815.8 4096.0,667.3 4362.2,675.8 C4628.5,684.4 4910.0,820.9 5161.0,849.9 C5411.9,878.9 5750.2,849.9 5868.0,849.9',
    pins:[[7,81],[21,62],[33,83],[44,56],[58,78],[71,66],[84,83]],
    start:{x:92,y:829}, end:{x:5868,y:850},
    stops:[
      {name:'栈桥', type:'daily'},
      {name:'天主教堂', type:'daily'},
      {name:'八大关', type:'street'},
      {name:'五四广场', type:'daily'},
      {name:'奥帆中心', type:'street'},
      {name:'海水浴场', type:'cafe'},
      {name:'崂山脚下', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 12 · red roofs & sea',cn:'红瓦绿树，海风把夏天吹回来。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'weihai', city:'威海', cn:'威海', en:'WEIHAI', country:'CHINA', sub:'雪后灯塔与海',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/威海.jpg',
    route:'M92.0,839.7 C138.1,839.7 199.7,867.0 368.6,839.7 C537.6,812.4 849.9,672.4 1105.9,675.8 C1361.9,679.3 1628.2,870.4 1904.6,860.2 C2181.1,849.9 2478.1,621.2 2764.8,614.4 C3051.5,607.6 3348.5,829.4 3625.0,819.2 C3901.4,809.0 4157.4,547.8 4423.7,553.0 C4689.9,558.1 4981.7,800.4 5222.4,849.9 C5463.1,899.4 5760.4,849.9 5868.0,849.9',
    pins:[[6,82],[18,66],[31,84],[45,60],[59,80],[72,54],[85,83]],
    start:{x:92,y:840}, end:{x:5868,y:850},
    stops:[
      {name:'灯塔', type:'daily'},
      {name:'幸福门', type:'daily'},
      {name:'海边公路', type:'street'},
      {name:'雪后老街', type:'street'},
      {name:'环翠楼', type:'daily'},
      {name:'码头', type:'cafe'},
      {name:'海草房', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 13 · snow by the sea',cn:'雪落在灯塔上，海面很安静。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'hawaii', city:'夏威夷', cn:'夏威夷', en:'HAWAII', country:'USA', sub:'威基基落日与海湾',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/夏威夷.jpg',
    route:'M92.0,778.2 C148.3,778.2 240.6,812.4 430.1,778.2 C619.5,744.1 952.3,568.3 1228.8,573.4 C1505.3,578.6 1812.5,815.8 2089.0,809.0 C2365.4,802.1 2641.9,547.8 2887.7,532.5 C3133.4,517.1 3328.0,703.1 3563.5,716.8 C3799.0,730.5 4014.1,597.3 4300.8,614.4 C4587.5,631.5 5022.6,785.1 5283.8,819.2 C5545.0,853.3 5770.6,819.2 5868.0,819.2',
    pins:[[7,76],[20,56],[34,79],[47,52],[58,70],[70,60],[86,80]],
    start:{x:92,y:778}, end:{x:5868,y:819},
    stops:[
      {name:'威基基海滩', type:'daily'},
      {name:'棕榈大道', type:'street'},
      {name:'钻石头山', type:'daily'},
      {name:'恐龙湾', type:'street'},
      {name:'火山岩洞', type:'daily'},
      {name:'海滩日落', type:'cafe'},
      {name:'港口码头', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 14 · aloha sunset',cn:'在海边等到日落，什么都不用想。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'amusement', city:'游乐园', cn:'游乐园', en:'AMUSEMENT PARK', country:'DREAMLAND', sub:'城堡、木马与烟花',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/游乐园.jpg',
    route:'M92.0,829.4 C138.1,829.4 189.4,861.9 368.6,829.4 C547.9,797.0 901.1,631.5 1167.4,634.9 C1433.6,638.3 1699.8,860.2 1966.1,849.9 C2232.3,839.7 2508.8,580.3 2764.8,573.4 C3020.8,566.6 3235.8,791.9 3502.1,809.0 C3768.3,826.0 4085.8,667.3 4362.2,675.8 C4638.7,684.4 4910.0,829.4 5161.0,860.2 C5411.9,890.9 5750.2,860.2 5868.0,860.2',
    pins:[[6,81],[19,62],[32,83],[45,56],[57,79],[71,66],[84,84]],
    start:{x:92,y:829}, end:{x:5868,y:860},
    stops:[
      {name:'城堡大门', type:'daily'},
      {name:'花园喷泉', type:'street'},
      {name:'摩天轮', type:'daily'},
      {name:'旋转木马', type:'daily'},
      {name:'过山车', type:'street'},
      {name:'游戏摊位', type:'cafe'},
      {name:'烟花广场', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 15 · castle & fireworks',cn:'木马转一圈，烟花就亮了。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },

  {
    id:'florence', city:'佛罗伦萨', cn:'佛罗伦萨', en:'FLORENCE', country:'ITALY', sub:'红顶、钟楼与落日',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/佛罗伦萨.jpg',
    route:'M92.0,809.0 C148.3,809.0 230.4,844.8 430.1,809.0 C629.8,773.1 1024.0,590.5 1290.2,593.9 C1556.5,597.3 1771.5,836.3 2027.5,829.4 C2283.5,822.6 2560.0,561.5 2826.2,553.0 C3092.5,544.4 3358.7,761.2 3625.0,778.2 C3891.2,795.3 4157.4,645.1 4423.7,655.4 C4689.9,665.6 4981.7,809.0 5222.4,839.7 C5463.1,870.4 5760.4,839.7 5868.0,839.7',
    pins:[[7,79],[21,58],[33,81],[46,54],[59,76],[72,64],[85,82]],
    start:{x:92,y:809}, end:{x:5868,y:840},
    stops:[
      {name:'老桥', type:'daily'},
      {name:'阿诺河畔', type:'street'},
      {name:'圣母百花大教堂', type:'daily'},
      {name:'乔托钟楼', type:'daily'},
      {name:'领主广场', type:'street'},
      {name:'米开朗基罗广场', type:'cafe'},
      {name:'托斯卡纳山丘', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:4780,y:34},
      postmark:{x:5280,y:70},
      note:{x:4790,y:430,hand:'week 17 · tuscan sunset',cn:'红顶被落日染亮，钟声刚好响起。'},
      tape:{left:'4540px',top:'100px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:4740,y:250}
    }
  },
  {
    id:'beijing-axis', city:'北京', cn:'北京', en:'BEIJING', country:'CHINA', sub:'中轴线上的七站',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/beijing.jpg',
    route:'M92.0,849.9 C138.1,849.9 199.7,872.1 368.6,849.9 C537.6,827.7 839.7,715.1 1105.9,716.8 C1372.2,718.5 1699.8,867.0 1966.1,860.2 C2232.3,853.3 2437.1,679.3 2703.4,675.8 C2969.6,672.4 3297.3,853.3 3563.5,839.7 C3829.8,826.0 4014.1,590.5 4300.8,593.9 C4587.5,597.3 5022.6,815.8 5283.8,860.2 C5545.0,904.5 5770.6,860.2 5868.0,860.2',
    pins:[[6,83],[18,70],[32,84],[44,66],[58,82],[70,58],[86,84]],
    stops:[
      {name:'天安门', type:'street'},
      {name:'故宫', type:'daily'},
      {name:'景山公园', type:'daily'},
      {name:'天坛公园', type:'daily'},
      {name:'雍和宫', type:'daily'},
      {name:'国子监 / 孔庙', type:'cafe'},
      {name:'南锣鼓巷', type:'food'}
    ],
    photos:[],
    deco:{
      title:{x:680,y:92},
      postmark:{x:1150,y:82},
      note:{x:1360,y:220,hand:'week 17 · walk the axis',cn:'沿着中轴线，慢慢走完七站。'},
      tape:{left:'470px',top:'150px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:1620,y:180}
    }
  },
  {
    id:'beijing-modern', city:'北京', cn:'北京', en:'BEIJING', country:'CHINA', sub:'老城新景',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/beijing-modern.jpg',
    route:'M92.0,860.2 C148.3,860.2 240.6,880.6 430.1,860.2 C619.5,839.7 962.6,737.3 1228.8,737.3 C1495.0,737.3 1751.0,867.0 2027.5,860.2 C2304.0,853.3 2611.2,699.7 2887.7,696.3 C3164.2,692.9 3420.2,853.3 3686.4,839.7 C3952.6,826.0 4239.4,611.0 4485.1,614.4 C4730.9,617.8 4930.5,819.2 5161.0,860.2 C5391.4,901.1 5750.2,860.2 5868.0,860.2',
    pins:[[7,84],[20,72],[33,84],[47,68],[60,82],[73,60],[84,84]],
    stops:[
      {name:'什刹海', type:'cafe'},
      {name:'前门大街', type:'food'},
      {name:'清华北大', type:'daily'},
      {name:'奥林匹克公园 · 鸟巢', type:'street'},
      {name:'奥林匹克公园 · 水立方', type:'daily'},
      {name:'环球影城', type:'food'},
      {name:'八达岭长城', type:'street'}
    ],
    photos:[],
    deco:{
      title:{x:680,y:92},
      postmark:{x:1150,y:82},
      note:{x:1360,y:220,hand:'week 18 · old & new',cn:'从什刹海，一路走到长城。'},
      tape:{left:'470px',top:'150px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:1620,y:180}
    }
  },

  {
    id:'shanghai-future', city:'上海', cn:'上海', en:'SHANGHAI', country:'CHINA', sub:'摩登新岸',
    src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/shanghai-future.jpg',
    route:'M92.0,849.9 C138.1,849.9 189.4,878.9 368.6,849.9 C547.9,820.9 911.4,674.1 1167.4,675.8 C1423.4,677.5 1638.4,873.8 1904.6,860.2 C2170.9,846.5 2478.1,597.3 2764.8,593.9 C3051.5,590.5 3348.5,819.2 3625.0,839.7 C3901.4,860.2 4157.4,713.4 4423.7,716.8 C4689.9,720.2 4981.7,836.3 5222.4,860.2 C5463.1,884.1 5760.4,860.2 5868.0,860.2',
    pins:[[6,83],[19,66],[31,84],[45,58],[59,82],[72,70],[85,84]],
    stops:[
      {name:'陆家嘴三件套', type:'street'},
      {name:'东方明珠', type:'daily'},
      {name:'上海迪士尼', type:'food'},
      {name:'上海科技馆', type:'daily'},
      {name:'上海天文馆', type:'daily'},
      {name:'海昌海洋公园', type:'street'},
      {name:'上海自然博物馆', type:'daily'}
    ],
    photos:[],
    deco:{
      title:{x:680,y:100},
      postmark:{x:1150,y:90},
      note:{x:1360,y:228,hand:'week 20 · future shanghai',cn:'从云端，一路玩到海边。'},
      tape:{left:'470px',top:'158px',width:'150px',height:'30px',transform:'rotate(-8deg)'},
      stamp:{x:1620,y:190}
    }
  }
];

/* ── 每张地图的车站 / 机场（用于车票、机票交互） ── */
const STATION_DEFAULT = {
  name:'青城山站 / 天府机场', icon:'🚄',
  desc:'走到这里，可以选择用学识换一张车票或机票，带 Lucky 去更远的地方。路线不会变，窗外的地图会。',
  transport:[
    {icon:'🚄', name:'高铁票', desc:'青城山站 · 约 20 分钟', price:30},
    {icon:'✈️', name:'机票', desc:'天府机场 · 约 1 小时', price:80}
  ]
};
const STATIONS = {
  'hk-tram':{name:'西九龙站 / 香港机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'西九龙站 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'香港机场 · 约 1 小时',price:80}]},
  nantong:{name:'南通站 / 兴东机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'南通站 · 约 15 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'兴东机场 · 约 40 分钟',price:80}]},
  'hk-collage':{name:'西九龙站 / 香港机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'西九龙站 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'香港机场 · 约 1 小时',price:80}]},
  budapest:{name:'东站 / 李斯特机场', icon:'🚇', transport:[
    {icon:'🚇',name:'地铁票',desc:'东站 · 约 25 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'李斯特机场 · 约 50 分钟',price:80}]},
  moscow:{name:'白俄罗斯站 / 谢列梅捷沃机场', icon:'🚇', transport:[
    {icon:'🚇',name:'地铁票',desc:'白俄罗斯站 · 约 30 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'谢列梅捷沃机场 · 约 1 小时',price:80}]},
  paris:{name:'巴黎北站 / 戴高乐机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'巴黎北站 · 约 25 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'戴高乐机场 · 约 50 分钟',price:80}]},
  chuanxi:{name:'青城山站 / 天府机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'青城山站 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'天府机场 · 约 1 小时',price:80}]},
  london:{name:'国王十字车站 / 希思罗机场', icon:'🚇', transport:[
    {icon:'🚇',name:'地铁票',desc:'国王十字车站 · 约 30 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'希思罗机场 · 约 1 小时',price:80}]},
  sydney:{name:'中央车站 / 悉尼机场', icon:'🚆', transport:[
    {icon:'🚆',name:'城铁票',desc:'中央车站 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'悉尼机场 · 约 30 分钟',price:80}]},
  iceland:{name:'雷克雅未克车站 / 凯夫拉维克机场', icon:'🚌', transport:[
    {icon:'🚌',name:'大巴票',desc:'雷克雅未克车站 · 约 45 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'凯夫拉维克机场 · 约 50 分钟',price:80}]},
  sanfrancisco:{name:'联合广场站 / 旧金山机场', icon:'🚋', transport:[
    {icon:'🚋',name:'叮叮车票',desc:'联合广场 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'旧金山机场 · 约 40 分钟',price:80}]},
  qingdao:{name:'青岛站 / 胶东机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'青岛站 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'胶东机场 · 约 1 小时',price:80}]},
  weihai:{name:'威海站 / 大水泊机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'威海站 · 约 15 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'大水泊机场 · 约 50 分钟',price:80}]},
  hawaii:{name:'威基基站 / 檀香山机场', icon:'🚌', transport:[
    {icon:'🚌',name:'巴士票',desc:'威基基 · 约 30 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'檀香山机场 · 约 25 分钟',price:80}]},
  amusement:{name:'乐园正门站 / 星光车站', icon:'🎠', transport:[
    {icon:'🎠',name:'小火车票',desc:'乐园正门 · 约 10 分钟',price:30},
    {icon:'✨',name:'星光快线',desc:'星光车站 · 约 20 分钟',price:80}]},
  vienna:{name:'中央车站 / 维也纳机场', icon:'🚇', transport:[
    {icon:'🚇',name:'地铁票',desc:'中央车站 · 约 20 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'维也纳机场 · 约 40 分钟',price:80}]},
  florence:{name:'新圣母玛利亚车站 / 佛罗伦萨机场', icon:'🚄', transport:[
    {icon:'🚄',name:'高铁票',desc:'新圣母玛利亚车站 · 约 15 分钟',price:30},
    {icon:'✈️',name:'机票',desc:'佛罗伦萨机场 · 约 35 分钟',price:80}]}
};
MAPS.forEach(m => {
  m.station = Object.assign({}, STATION_DEFAULT, STATIONS[m.id] || {});
});

const WEEK_CN = ['周一','周二','周三','周四','周五','周六','周日'];
const EN_WEEK = ['MON','TUE','WED','THU','FRI','SAT','SUN'];
const WEEK0 = new Date(2026,10,30); // Monday 11/30/2026
const LS_KEY = 'lucky-weekly-atlas-v1';
const ATLAS_VERSION = 2;
const EXTRA_KEY = 'lucky-daily-extra-v1';
const MEMOIR_KEY = 'lucky-travel-memoir-v1';
const QUOTES = [
  '新的一天，从慢慢走开始。','路边的风有点凉，记得把外套拉好。','今天不用很快，走到这里就很好。','如果有点累，就看看树影晃一晃。',
  '超市的灯亮着，像在说：进来看看吧。','给自己买点甜的，日子会软一点。','街角的晚风，今天也很温柔。','湖面很安静，你也可以安静一会儿。',
  '书页翻过去，今天也翻过去。','走到这里，先给自己买杯热的吧。','今天的三餐，也要好好吃。','别把难过留到明天，先吃点东西。',
  '有人在等你回去，也有人在这里等你路过。','慢慢来，你已经在路上了。','今天的你，比昨天多走了一点点。','风把烦恼吹散了一点，剩下的交给明天。',
  '可以买一束花，也可以只闻一闻。','小吃摊的烟火气，最能治愈人。','你值得一顿热乎的晚饭。','夜色很好，别急着赶路。',
  '如果不知道选什么，就选最喜欢的。','今天的暖句，已经放进你的口袋。','走过这条路的人，都有一点自己的故事。','别忘了给自己留一点零花钱。',
  '终点不是目的，愿意出门就很厉害。','回家路上，记得抬头看看月亮。','今天也谢谢你，没有放弃。','路还长，下次再一起走。'
];
const SHOPS = {
  grocery:[{name:'小鱼干',price:10,icon:'🐟'},{name:'猫条',price:12,icon:'🍡'},{name:'猫罐头',price:18,icon:'🥫'}],
  street:[{name:'烤鱼干',price:15,icon:'🐟'},{name:'猫零食',price:12,icon:'🍬'},{name:'冻干',price:20,icon:'🧊'}],
  food:[{name:'猫饭',price:15,icon:'🍚'},{name:'小鱼干',price:10,icon:'🐟'},{name:'猫汤',price:12,icon:'🥣'}],
  cafe:[{name:'猫布丁',price:14,icon:'🍮'},{name:'猫条',price:12,icon:'🍡'},{name:'猫饼干',price:10,icon:'🍪'}],
  daily:[{name:'小鱼干',price:10,icon:'🐟'},{name:'猫饼干',price:8,icon:'🍪'},{name:'猫罐头',price:18,icon:'🥫'}]
};
const TASK_POOL = [
  {title:'页面置换随堂测',meta:'操作系统 · 已提交',course:'os'},
  {title:'排序算法对比实验报告',meta:'算法设计与分析 · 明天 23:59',course:'algo'},
  {title:'多表查询实验报告',meta:'数据库系统 · 周四 23:59',course:'db'}
];

function pad(n){return String(n).padStart(2,'0')}
function dayOffset(weekNo, idx){return (weekNo-1)*7 + idx}
function dateFor(weekNo, idx){
  const d = new Date(WEEK0.getFullYear(), WEEK0.getMonth(), WEEK0.getDate() + dayOffset(weekNo, idx));
  return {m:d.getMonth()+1, d:d.getDate(), dow:WEEK_CN[idx], en:EN_WEEK[idx], md:(d.getMonth()+1)+'/'+pad(d.getDate())};
}
</script>
<script>
const {createApp} = Vue;

createApp({
  data(){
    let saved = {};
    try{saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}')}catch(e){}
    let extra = {};
    try{extra = JSON.parse(localStorage.getItem(EXTRA_KEY) || '{}')}catch(e){}

    const freshStart = saved.v !== ATLAS_VERSION;
    let weekNo = freshStart ? 1 : (Number.isInteger(saved.weekNo) && saved.weekNo >= 1 ? saved.weekNo : 1);
    let doneDays = freshStart ? [] : (Array.isArray(saved.doneDays)
      ? saved.doneDays.filter(i => Number.isInteger(i) && i >= 0 && i < 7)
      : []);
    let todayIdx = freshStart ? 0 : (Number.isInteger(saved.todayIdx) ? Math.min(6, Math.max(0, saved.todayIdx)) : 0);
    if(doneDays.length >= 7){ weekNo += 1; doneDays = []; todayIdx = 0; }

    const points = Number.isFinite(saved.points) ? saved.points : 236;
    const streak = freshStart ? 0 : (Number.isFinite(saved.streak) ? saved.streak : 0);
    const pet = saved.pet && typeof saved.pet === 'object'
      ? {food: saved.pet.food ?? 2, mood: saved.pet.mood ?? 72}
      : {food: 2, mood: 72};

    return {
      maps: MAPS,
      freshStart,
      weekNo,
      doneDays,
      todayIdx,
      selected: todayIdx + 1,
      streak,
      points,
      pet,
      cardOpen: false,
      cardView: 'info',
      menuOpen: false,
      stationOpen: false,
      atlasOpen: false,
      reviewOpen: false,
      panelOpen: true,
      previewMode: false,
      weekComplete: false,
      viewWeek: null,
      toast: '',
      tasks: TASK_POOL.map(t => ({...t, done:false})),
      notes: extra.notes || {},
      noHomeworkMap: extra.noHomework || {},
      noteDraft: '',
      aiTalked: false,
      memoirFeatures: [
        { emoji:'🌙', title:'专注高峰', text:'19:00–22:00 效率最高，适合攻克难题' },
        { emoji:'🎨', title:'学习风格', text:'视觉 + 动手实践型，偏好图解与代码实操' },
        { emoji:'🌱', title:'学习节奏', text:'稳定推进，日均专注 2.4 小时' },
        { emoji:'🔁', title:'复习习惯', text:'每周日晚回顾错题，平均 1 次 / 周' }
      ],
      memoirMastery: [
        ['链表与树',82],['图与最短路径',68],['文献阅读',90],
        ['实验设计',76],['学术写作',72],['代码实现',85]
      ],
      cam: (()=>{const vw=innerWidth,vh=innerHeight;return {s:Math.max(vw/6144, vh/1024), tx:0, ty:0};})(),
      worldReady: false,
      dragging: false,
      dragStart: null,
      routeLen: 0,
      pinLens: [],
      feet: [],
      petPos: null,
      petLen: null,
      petFlip: 1,
      petWalking: false,
      edgeDir: 0,
      edgePower: 0,
      edgePanning: false,
    };
  },

  computed:{
    routePath(){ return this.currentMap.route || ROUTE_PATH; },
    shownWeek(){ return this.viewWeek || this.weekNo; },
    isArchive(){ return this.viewWeek !== null && this.viewWeek !== this.weekNo && !this.previewMode; },
    canPrev(){ return this.shownWeek > 1; },
    canNext(){ return this.shownWeek < this.weekNo; },
    currentMap(){ return MAPS[(this.shownWeek - 1) % MAPS.length]; },
    nextMap(){ return MAPS[this.shownWeek % MAPS.length]; },
    mapNo(){ return ((this.shownWeek - 1) % MAPS.length) + 1; },
    collectedCount(){ return this.maps.reduce((n,m,i) => n + (this.mapStatus(i) === 'locked' ? 0 : 1), 0); },

    weekDays(){
      const map = this.currentMap;
      const wk = this.shownWeek;
      return map.stops.map((stop, i) => {
        const dt = dateFor(wk, i);
        const isDone = this.previewMode ? false : (this.isArchive ? true : this.doneDays.includes(i));
        const state = isDone ? 'done' : (i === this.todayIdx ? 'current' : 'locked');
        const pos = (map.pins && map.pins[i]) || PIN_POS[i];
        return {
          n: i + 1, idx: i, week: wk,
          place: stop.name, shopType: stop.type,
          left: pos[0], top: pos[1],
          md: dt.md, dow: dt.dow, en: dt.en,
          state, isToday: !this.isArchive && i === this.todayIdx,
          quote: QUOTES[(dayOffset(wk, i)) % QUOTES.length]
        };
      });
    },
    /* Lucky 站在最后一个已打卡的指示牌旁 */
    petTargetIdx(){
      let last = -1;
      this.weekDays.forEach(d => { if(d.state === 'done') last = d.idx; });
      return last < 0 ? 0 : last;
    },
    /* 下一站：从 Lucky 所在位置往后第一个未打卡的路标 */
    nextStopIdx(){
      if(this.previewMode || this.isArchive) return -1;
      for(let i = this.petTargetIdx; i < this.weekDays.length; i++){
        if(this.weekDays[i].state !== 'done') return i;
      }
      return -1;
    },

    selectedDay(){ return this.weekDays[this.selected - 1] || this.weekDays[0]; },
    weekRange(){ return dateFor(this.shownWeek, 0).md + ' — ' + dateFor(this.shownWeek, 6).md; },
    stateLabel(){ if(this.previewMode) return 'PREVIEW'; const d = this.selectedDay; return d.state === 'done' ? 'DONE' : d.state === 'current' ? 'TODAY' : 'LOCKED'; },
    shopItems(){ return SHOPS[this.selectedDay.shopType] || SHOPS.daily; },
    petMood(){ return this.pet.mood >= 80 ? '今天心情超好' : this.pet.mood >= 50 ? '暖乎乎地跟着你' : '有点饿了，想吃饭团'; },
    doneTasks(){ return this.tasks.filter(t => t.done).length; },
    selectedDayTasks(){
      const d = this.selectedDay;
      if(!d) return [];
      if(d.isToday) return this.noHomework ? [] : this.tasks;
      const base = TASK_POOL;
      const off = d.idx % base.length;
      const list = base.slice(off).concat(base.slice(0, off));
      return list.map(t => ({...t, done: d.state === 'done'}));
    },
    doneWeekDays(){ return this.weekDays.filter(d => d.state === 'done'); },
    dayKey(){ return this.weekNo + '-' + this.todayIdx; },
    noHomework(){ return !!this.noHomeworkMap[this.dayKey]; },
    noteSaved(){ const d = this.selectedDay; return !!(d && (this.notes[this.noteKeyFor(d.idx)] || '').trim()); },
    checkinReady(){ return this.noHomework ? this.aiTalked : (this.tasks.length > 0 && this.tasks.every(t => t.done)); },
    checkinLabel(){
      if(!this.aiTalked) return '先完成 AI 学习对话';
      if(this.noHomework && !this.noteSaved) return '再写下今天的学习心得';
      if(this.noHomework) return 'AI 对话 + 学习心得 · 打卡 +20';
      if(this.doneTasks > 0) return 'AI 对话 + 任务 · 打卡 +20';
      return 'AI 对话完成 · 打卡 +20';
    },
    worldTransform(){ const c = this.cam; return \`translate3d(\${c.tx}px,\${c.ty}px,0) scale(\${c.s})\`; },

    cardLayout(){
      const vw = innerWidth, vh = innerHeight;
      const mobile = vw <= 760;
      const cardW = vw > 1100 ? 430 : 380;
      const top = 70;
      const left = Math.max(12, vw - cardW - 26);
      const maxH = Math.max(360, vh - top - 112);
      return {left, top, maxH, arrowY:0, flipped:false, mobile};
    },
    postcardStyle(){
      const L = this.cardLayout;
      if(L.mobile) return {};
      return {left:L.left+'px', top:L.top+'px', maxHeight:L.maxH+'px', '--arrow-y':L.arrowY+'px'};
    },
    cardFlipped(){ return this.cardLayout.flipped; }
  },

  watch:{
    shownWeek(){
      this.syncHeader();
      this.$nextTick(() => { try{ this.measureRoute(); }catch(e){} });
    },
    todayIdx(){ this.syncHeader(); },
    doneDays(){ this.$nextTick(() => { try{ this.buildFeet(); }catch(e){} try{ this.syncPet(false); }catch(e){} }); },
    selected(){ this.$nextTick(() => { try{ this.buildFeet(); }catch(e){} }); }
  },

  methods:{
    pad,

    /* ── atlas / 地图册 ── */
    mapStatus(i){
      const len = this.maps.length;
      if(this.weekNo > len){
        const cur = (this.weekNo - 1) % len;
        return i === cur ? 'current' : 'done';
      }
      const w = i + 1;
      if(w < this.weekNo) return 'done';
      if(w === this.weekNo) return 'current';
      return 'locked';
    },
    mapStatusLabel(i){
      const s = this.mapStatus(i);
      return s === 'done' ? '已走过' : s === 'current' ? '本周' : '预览';
    },
    openMapWeek(i){
      const st = this.mapStatus(i);
      this.atlasOpen = false;
      if(st === 'current'){ this.backToLive(); return; }
      this.previewMode = st === 'locked';
      this.viewWeek = i + 1;
      this.cardOpen = false;
      this.stationOpen = false;
      this.selected = 1;
      const m = this.maps[i];
      this.toast = this.previewMode ? ('预览 · ' + m.city + ' · ' + m.sub) : ('翻阅第 ' + (i + 1) + ' 周的手账');
      this.flash();
      this.$nextTick(() => {
        try{ this.measureRoute(); }catch(e){}
        this.centerOn(0);
      });
    },
    syncHeader(){
      const el = document.getElementById('hdrWeek');
      if(el) el.textContent = '第 ' + this.shownWeek + ' 周 · ' + (this.isArchive ? '回顾' : WEEK_CN[this.todayIdx]);
    },

    /* ── route progress ── */
    measureRoute(){
      const el = this.$refs.routeBase;
      if(!el) return;
      const L = el.getTotalLength();
      const N = 900, pts = [];
      for(let i = 0; i <= N; i++) pts.push(el.getPointAtLength(L * i / N));
      const pins = (this.currentMap && this.currentMap.pins) || PIN_POS;
      this.pinLens = pins.map(([px, py]) => {
        const tx = px/100*6144, ty = py/100*1024;
        let best = 0, bd = Infinity;
        pts.forEach((p, i) => {
          const dx = p.x - tx, dy = p.y - ty, d = dx*dx + dy*dy;
          if(d < bd){ bd = d; best = i; }
        });
        return L * best / N;
      });
      this.routeLen = L;
      this.buildFeet();
      this.syncPet(true);
    },
    /* 沿路线铺设左右交替的猫爪印，已走路段深玫粉、未走路段浅粉 */
    buildFeet(){
      const el = this.$refs.routeBase;
      if(!el || !this.routeLen){ this.feet = []; return; }
      const L = this.routeLen;
      let doneLen = 0;
      if(!this.previewMode){
        if(this.isArchive) doneLen = L;
        else {
          const doneMax = this.doneDays.length ? Math.max(...this.doneDays) : -1;
          const idx = Math.max(this.todayIdx, this.selected - 1, doneMax);
          if(idx >= 0 && this.pinLens[idx] != null) doneLen = this.pinLens[idx];
        }
      }
      const step = 66, off = 8, out = [];
      const doneRGB = [166, 72, 68], todoRGB = [229, 158, 150];
      const fade = 220;
      let k = 0;
      for(let l = 10; l <= L - 10; l += step){
        const p = el.getPointAtLength(l);
        const p2 = el.getPointAtLength(Math.min(L, l + 3));
        const a = Math.atan2(p2.y - p.y, p2.x - p.x);
        const side = (k % 2 === 0) ? 1 : -1;
        const jitter = ((k * 37) % 7) - 3;
        const t = Math.min(1, Math.max(0, (l - doneLen) / fade)); // 0=已走 1=未走
        const rgb = doneRGB.map((v, i) => Math.round(v + (todoRGB[i] - v) * t));
        const line = rgb.map(v => Math.max(0, Math.round(v * 0.7)));
        out.push({
          x: p.x - Math.sin(a) * off * side,
          y: p.y + Math.cos(a) * off * side,
          rot: a * 180 / Math.PI + 90 + side * 6 + jitter,
          mx: side,
          s: 0.84 + ((k * 13) % 5) * 0.016,
          fill: 'rgb(' + rgb.join(',') + ')',
          stroke: 'rgb(' + line.join(',') + ')',
          glow: t < 0.12,
          op: (1 - 0.22 * t).toFixed(2)
        });
        k++;
      }
      this.feet = out;
    },

    /* ── Lucky 跟随：沿脚印路线走到最新打卡的指示牌 ── */
    syncPet(instant){
      const idx = this.petTargetIdx;
      const len = this.pinLens && this.pinLens[idx];
      if(len == null){ this.petPos = null; return; }
      if(instant || this.petLen == null || Math.abs(this.petLen - len) < 2){
        cancelAnimationFrame(this._petRAF);
        this.petWalking = false;
        const p = this.$refs.routeBase && this.$refs.routeBase.getPointAtLength(len);
        if(p){ this.petPos = { x: p.x + 2, y: p.y + 20 }; this.petLen = len; }
        return;
      }
      this.walkPet(len);
    },
    walkPet(to){
      const el = this.$refs.routeBase;
      if(!el) return;
      const from = this.petLen;
      const dur = Math.max(650, Math.min(2400, Math.abs(to - from) * 2.6));
      const t0 = performance.now();
      cancelAnimationFrame(this._petRAF);
      this.petWalking = true;
      const frame = (now)=>{
        const k = Math.min(1, (now - t0) / dur);
        const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const len = from + (to - from) * e;
        const p = el.getPointAtLength(len);
        const p2 = el.getPointAtLength(Math.min(this.routeLen, len + 4));
        const dx = p2.x - p.x;
        if(Math.abs(dx) > 0.05) this.petFlip = dx < 0 ? -1 : 1;
        this.petPos = { x: p.x + 2, y: p.y + 20 };
        this.petLen = len;
        if(k < 1) this._petRAF = requestAnimationFrame(frame);
        else { this.petWalking = false; this.petLen = to; }
      };
      this._petRAF = requestAnimationFrame(frame);
    },

    /* ── camera ── */
    baseScale(){
      const vw = innerWidth, vh = innerHeight;
      // 铺满全屏：按高度铺满，左右可以拖动看长卷的其余部分
      return Math.max(vw / 6144, vh / 1024);
    },
    clampCam(){
      const vw = innerWidth, vh = innerHeight, c = this.cam;
      const w = 6144 * c.s, h = 1024 * c.s;
      if(w <= vw) c.tx = (vw - w) / 2;
      else c.tx = Math.min(0, Math.max(vw - w, c.tx));
      if(h <= vh) c.ty = (vh - h) / 2;
      else c.ty = Math.min(0, Math.max(vh - h, c.ty));
    },
    centerOn(idx){
      const vw = innerWidth, vh = innerHeight, base = this.baseScale();
      const s = Math.max(base, this.cam.s || base);
      const pos = (this.currentMap.pins && this.currentMap.pins[idx]) || PIN_POS[idx];
      const x = pos[0]/100*6144, y = pos[1]/100*1024;
      this.cam = {s, tx: vw/2 - s*x, ty: vh/2 - s*y};
      this.clampCam();
    },
    centerAt(leftPct, topPct){
      const vw = innerWidth, vh = innerHeight, base = this.baseScale();
      const sc = Math.max(base, this.cam.s || base);
      this.cam = {s:sc, tx: vw/2 - sc*(leftPct/100*6144), ty: vh/2 - sc*(topPct/100*1024)};
      this.clampCam();
    },
    startDrag(e){
      if(e.button !== 0) return;
      if(e.target.closest('.stop-pin,.day-card,.pet-card,.route-dock,.station-marker,.journey-nav')) return;
      this.stopEdgePan();
      this.edgeDir = 0;
      this.dragging = true;
      this.dragStart = {x:e.clientX, y:e.clientY, tx:this.cam.tx, ty:this.cam.ty};
      if(this.$refs.viewport?.setPointerCapture) this.$refs.viewport.setPointerCapture(e.pointerId);
    },
    onPointerMove(e){
      this.onDrag(e);
      this.edgeHover(e);
    },
    onDrag(e){
      if(!this.dragging || !this.dragStart) return;
      const dx = e.clientX - this.dragStart.x;
      const dy = e.clientY - this.dragStart.y;
      const vw = innerWidth, vh = innerHeight;
      const w = 6144 * this.cam.s, h = 1024 * this.cam.s;
      const rubber = (v, min, max) => {
        const limit = 130;
        if(v > max) return max + Math.min(limit, (v - max) * 0.35);
        if(v < min) return min - Math.min(limit, (min - v) * 0.35);
        return v;
      };
      let tx = this.dragStart.tx + dx;
      let ty = this.dragStart.ty + dy;
      tx = w > vw ? rubber(tx, vw - w, 0) : (vw - w) / 2;
      ty = h > vh ? rubber(ty, vh - h, 0) : (vh - h) / 2;
      this.cam.tx = tx;
      this.cam.ty = ty;
    },
    endDrag(){
      this.dragging = false;
      this.dragStart = null;
      this.clampCam();
    },
    /* 点击路标时让 Lucky 沿脚印路线走到对应节点 */
    walkPetTo(idx){
      const len = this.pinLens && this.pinLens[idx];
      if(len == null){ this.syncPet(true); return; }
      if(this.petLen == null){ this.petLen = len; this.syncPet(true); return; }
      if(Math.abs(this.petLen - len) < 2) return;
      this.walkPet(len);
    },
    /* 鼠标靠近左右边缘时连续平移，露出长卷的两侧 */
    edgeHover(e){
      if(this.dragging) return;
      if(e.pointerType && e.pointerType !== 'mouse') return;
      if(e.target.closest('.stop-pin,.day-card,.pet-card,.route-dock,.station-marker,.journey-nav')){ this.edgeDir = 0; this.stopEdgePan(); return; }
      const vw = innerWidth;
      const zone = Math.max(120, Math.min(240, vw * 0.16));
      const x = e.clientX;
      let dir = 0, power = 0;
      if(x < zone){ dir = 1; power = Math.min(1, (zone - x) / zone); }
      else if(x > vw - zone){ dir = -1; power = Math.min(1, (x - (vw - zone)) / zone); }
      this.edgeDir = dir;
      this.edgePower = power;
      if(dir) this.startEdgePan();
      else this.stopEdgePan();
    },
    startEdgePan(){
      if(this._edgeRAF) return;
      this.edgePanning = true;
      let last = performance.now();
      const step = (now)=>{
        if(!this.edgeDir || this.dragging){ this.edgePanning = false; this._edgeRAF = null; return; }
        const dt = Math.min(50, now - last); last = now;
        const speed = (4 + 24 * this.edgePower) * dt / 16.7;
        this.cam.tx += this.edgeDir * speed;
        this.clampCam();
        this._edgeRAF = requestAnimationFrame(step);
      };
      this._edgeRAF = requestAnimationFrame(step);
    },
    stopEdgePan(){
      if(this._edgeRAF){ cancelAnimationFrame(this._edgeRAF); this._edgeRAF = null; }
      this.edgePanning = false;
    },
    onViewportLeave(){
      this.edgeDir = 0;
      this.stopEdgePan();
    },
    onWheel(e){
      this.stopEdgePan();
      this.edgeDir = 0;
      const base = this.baseScale(), old = this.cam.s || base;
      const ns = Math.min(2.4, Math.max(base, old * Math.exp(-e.deltaY * 0.0012)));
      if(Math.abs(ns - old) < 0.0001) return;
      const mx = e.clientX, my = e.clientY;
      this.cam.tx = mx - (mx - this.cam.tx) * (ns/old);
      this.cam.ty = my - (my - this.cam.ty) * (ns/old);
      this.cam.s = ns;
      this.clampCam();
    },

    /* ── interaction ── */
    selectDay(n){
      const d = this.weekDays[n-1]; if(!d) return;
      this.selected = n;
      this.stationOpen = false;
      this.syncDayExtras();
      this.centerOn(d.idx);
      this.$nextTick(() => { try{ this.walkPetTo(d.idx); }catch(e){} });
    },
    openDayCard(){
      this.stationOpen = false;
      this.cardOpen = true;
      if(this.selectedDay.isToday) this.syncDayExtras();
    },
    goToday(){
      this.selected = this.todayIdx + 1;
      this.cardOpen = true;
      this.stationOpen = false;
      this.centerOn(this.todayIdx);
    },
    goStart(){ this.cardOpen = false; this.stationOpen = false; this.centerAt(1.5, 63); },

    /* ── browse past weeks (read only) ── */
    goWeek(delta){
      const target = Math.min(this.weekNo, Math.max(1, this.shownWeek + delta));
      if(target === this.shownWeek) return;
      this.cardOpen = false;
      this.stationOpen = false;
      this.previewMode = false;
      this.viewWeek = target === this.weekNo ? null : target;
      this.selected = this.viewWeek === null ? this.todayIdx + 1 : 4;
      this.toast = this.viewWeek === null ? '回到本周 · 继续往前走' : '翻阅第 ' + this.viewWeek + ' 周的手账';
      this.flash();
    },
    backToLive(){
      this.viewWeek = null;
      this.previewMode = false;
      this.cardOpen = false;
      this.selected = this.todayIdx + 1;
      this.syncDayExtras();
      this.centerOn(this.todayIdx);
      this.toast = '回到本周 · 继续往前走';
      this.flash();
    },
    previewMap(i){
      this.viewWeek = i + 1;
      this.cardOpen = false;
      this.stationOpen = false;
      this.menuOpen = false;
      this.selected = 4;
      this.toast = '翻阅地图 · ' + MAPS[i].city;
      this.flash();
      this.$nextTick(() => this.centerAt(PIN_POS[3][0], PIN_POS[3][1]));
    },

    noteKeyFor(idx){ return this.weekNo + '-' + idx; },
    noteForDay(d){ return this.notes[this.noteKeyFor(d.idx)] || ''; },
    syncDayExtras(){
      const idx = this.selectedDay ? this.selectedDay.idx : this.todayIdx;
      this.noteDraft = this.notes[this.noteKeyFor(idx)] || '';
      this.checkAIChat();
    },
    checkAIChat(){
      try{
        const chats = JSON.parse(localStorage.getItem('neumeta-chats-v1') || '[]');
        const today = new Date().toDateString();
        this.aiTalked = Array.isArray(chats) && chats.some(c =>
          (c.msgs || []).some(m => m.from === 'me' && m.time && new Date(m.time).toDateString() === today)
        );
      }catch(e){ this.aiTalked = false; }
      this.$nextTick(() => this.maybeAutoCheckIn());
    },
    saveExtra(){
      try{ localStorage.setItem(EXTRA_KEY, JSON.stringify({ notes: this.notes, noHomework: this.noHomeworkMap })); }catch(e){}
    },
    recordMemoir(){
      try{
        let list = [];
        try{ list = JSON.parse(localStorage.getItem(MEMOIR_KEY) || '[]'); }catch(e){}
        if(!Array.isArray(list)) list = [];
        const push = (week) => {
          const m = MAPS[(week - 1) % MAPS.length];
          if(!m) return;
          const entry = { week, city:m.city, cn:m.cn, en:m.en, country:m.country, sub:m.sub, src:m.src, note:m.note, id:m.id };
          const idx = list.findIndex(x => x.week === week);
          if(idx >= 0) list[idx] = entry; else list.push(entry);
        };
        for(let w = 1; w < this.weekNo; w++) push(w);
        if(this.doneDays.length > 0) push(this.weekNo);
        list.sort((a,b) => a.week - b.week);
        localStorage.setItem(MEMOIR_KEY, JSON.stringify(list));
      }catch(e){}
    },
    saveNote(){
      const d = this.selectedDay;
      if(!d || !d.isToday) return;
      const text = (this.noteDraft || '').trim();
      const key = this.noteKeyFor(d.idx);
      const m = {...this.notes};
      if(text) m[key] = text; else delete m[key];
      this.notes = m;
      this.saveExtra();
      this.toast = text ? '学习心得已收好' : '学习心得已清空';
      this.flash();
    },
    toggleNoHomework(){
      const key = this.dayKey;
      const m = {...this.noHomeworkMap};
      if(m[key]) delete m[key]; else m[key] = true;
      this.noHomeworkMap = m;
      this.saveExtra();
      this.toast = m[key] ? '今天没有作业 · 和 AI 聊一聊也能打卡' : '已恢复今日作业';
      this.flash();
      this.$nextTick(() => this.maybeAutoCheckIn());
    },

    toggleTask(t){
      if(!this.selectedDay || !this.selectedDay.isToday || this.selectedDay.state === 'done') return;
      t.done = !t.done;
      this.maybeAutoCheckIn();
    },
    openTaskDetail(t){
      const names = { os:'操作系统', algo:'算法设计与分析', db:'数据库系统' };
      const parts = (t.meta || '').split('·');
      const courseName = names[t.course] || (parts[0] || '课程').trim();
      const due = (parts[1] || '今日 23:59').trim();
      const type = /测|考试/.test(t.title) ? '测试' : /实验/.test(t.title) ? '实验' : '作业';
      const detail = {
        id: t.course + '-' + t.title,
        title: t.title,
        stage: '今日任务',
        type,
        est: '约 40 分钟',
        due: due,
        desc: '完成「' + t.title + '」，按老师要求提交。',
        done: !!t.done
      };
      const ctx = { course: { id: t.course, name: courseName }, index: 0, tasks: [detail] };
      try{ sessionStorage.setItem('lucky-task-ctx', JSON.stringify(ctx)); }catch(e){}
    },
    maybeAutoCheckIn(){
      if(this.isArchive || this.previewMode) return;
      const d = this.selectedDay;
      if(!d || d.idx !== this.todayIdx || d.state === 'done') return;
      const ready = this.noHomework
        ? this.aiTalked
        : (this.tasks.length > 0 && this.tasks.every(t => t.done));
      if(ready) this.checkIn();
    },
    buy(item){
      if(this.points < item.price) return;
      this.points -= item.price;
      this.pet.food += 1;
      this.pet.mood = Math.min(100, this.pet.mood + 6);
      this.save();
      this.toast = 'Lucky 吃到了' + item.name + '，开心地蹭了蹭你';
      this.flash();
    },
    checkIn(){
      if(this.isArchive) return;
      const d = this.selectedDay;
      if(!d || d.idx !== this.todayIdx || d.state === 'done') return;
      const ready = this.noHomework
        ? this.aiTalked
        : (this.tasks.length > 0 && this.tasks.every(t => t.done));
      if(!ready) return;
      this.doneDays = [...this.doneDays, d.idx].sort((a,b) => a-b);
      this.streak += 1;
      this.points += 20;
      this.pet.mood = Math.min(100, this.pet.mood + 3);
      this.save();
      this.recordMemoir();
      this.toast = this.noHomework ? 'AI 对话完成 · 打卡成功 · +20 学识' : '任务全部完成 · 打卡成功 · +20 学识';
      this.flash();

      if(this.doneDays.length >= 7){
        this.weekComplete = true;
        clearTimeout(this._weekTimer);
        this._weekTimer = setTimeout(() => this.turnPage(), 2900);
      }
    },

    advance(){
      if(this.isArchive) return;
      const cur = this.selectedDay;
      if(!cur || cur.state !== 'done' || cur.idx >= 6) return;
      this.todayIdx = cur.idx + 1;
      this.selected = cur.idx + 2;
      this.tasks = TASK_POOL.map(t => ({...t, done:false}));
      this.cardOpen = false;
      this.stationOpen = false;
      this.syncDayExtras();
      this.centerOn(this.todayIdx);
      this.save();
    },

    /* the only transition: swap the background sheet, keep the foreground alive */
    turnPage(){
      this.viewWeek = null;
      clearTimeout(this._weekTimer);
      if(!this.weekComplete) return;
      const target = this.nextMap;
      this.weekComplete = false;
      this.previewMode = false;
      this.weekNo += 1;
      this.doneDays = [];
      this.todayIdx = 0;
      this.selected = 1;
      this.tasks = TASK_POOL.map(t => ({...t, done:false}));
      this.syncDayExtras();
      this.cardOpen = false;
      this.stationOpen = false;
      this.save();
      this.toast = '新地图解锁 · ' + target.city + ' · ' + target.sub;
      this.flash(3600);
      this.$nextTick(() => this.centerOn(0));
    },

    flash(ms){
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => { this.toast = ''; }, ms || 2600);
    },
    save(){
      try{
        localStorage.setItem(LS_KEY, JSON.stringify({
          v:ATLAS_VERSION, weekNo:this.weekNo, doneDays:this.doneDays, todayIdx:this.todayIdx,
          streak:this.streak, points:this.points, pet:this.pet
        }));
      }catch(e){}
    }
  },

  mounted(){
    this.syncDayExtras();
    this.recordMemoir();
    this.$nextTick(() => {
      try { this.measureRoute(); } catch(e) {}
      this.centerOn(this.todayIdx, false);
      // show a little more of the road behind today's pin on first load
      this.cam.tx += innerWidth * 0.14;
      this.clampCam();
      // enable the pan/zoom transition only after the first frame is placed
      requestAnimationFrame(() => { this.worldReady = true; });
    });
    window.addEventListener('resize', () => this.centerOn(this.todayIdx, false));
    window.addEventListener('focus', () => this.checkAIChat());
    window.addEventListener('pageshow', () => this.checkAIChat());
    document.addEventListener('visibilitychange', () => {
      if(document.visibilityState === 'visible') this.checkAIChat();
    });
    // warm the cache so the next weekly map fades in without a blank frame
    MAPS.forEach(m => { const img = new Image(); img.src = m.src; });
    if(this.freshStart){
      this.toast = '打卡从维也纳开始 · 第 1 天';
      this.flash(4200);
    }
    if(this.weekNo === 1 && this.doneDays.length === 6){
      this.toast = '本周最后一天 · 打卡后手账会翻到下一张地图';
      this.flash(4600);
    }
  }
}).mount('#app');
</script>
</body>
</html>
`;
