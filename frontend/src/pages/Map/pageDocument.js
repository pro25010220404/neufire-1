export default `﻿<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · Lucky 的手账地图 · 每周换一张</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap" rel="stylesheet">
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
  .bg-map{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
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

  /* ── walking route: yellow dashed only, no road surface ── */
  .route-layer{position:absolute;inset:0;width:6144px;height:1024px;z-index:4;pointer-events:none;overflow:visible}
  .route-under{fill:none;stroke:rgba(92,60,20,.52);stroke-width:6.4;stroke-linecap:round;stroke-dasharray:5 7}
  .route-pending{fill:none;stroke:#d28a1f;stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:6 7;filter:drop-shadow(0 0 2px rgba(255,252,236,.9))}
  .route-done-under{fill:none;stroke:rgba(118,34,22,.58);stroke-width:7.2;stroke-linecap:round;stroke-linejoin:round}
  .route-done-halo{fill:none;stroke:rgba(255,246,225,.75);stroke-width:12;stroke-linecap:round;stroke-linejoin:round;filter:blur(2px)}
  .route-done{fill:none;stroke:#d84a32;stroke-width:4.8;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 8px rgba(216,74,50,.9))}
  .route-dot-halo{fill:rgba(241,197,106,.22)}
  .route-dot{fill:#ffcf6d;stroke:#fff8e6;stroke-width:1.8;filter:drop-shadow(0 0 8px rgba(255,190,90,.9))}

  /* pins (same geometry & state colors as the reference) */
  .stop-pin{position:absolute;z-index:12;width:58px;height:66px;transform:translate(-50%,-100%);filter:drop-shadow(3px 4px 0 rgba(43,42,74,.2));transition:transform .18s ease;--pin-bg:#eee1c6;--pin-fg:var(--ink)}
  .stop-pin:hover{transform:translate(-50%,-100%) scale(1.07)}
  .stop-pin .pin-tail{position:absolute;left:50%;top:43px;width:16px;height:20px;transform:translateX(-50%);background:var(--pin-bg);clip-path:polygon(0 0,100% 0,50% 100%)}
  .stop-pin .pin-disc{position:absolute;inset:0 0 5px;border-radius:50%;border:2.5px solid var(--ink);background:var(--pin-bg);color:var(--pin-fg);display:grid;place-items:center;box-shadow:inset 0 0 0 2px rgba(255,255,255,.18)}
  .stop-pin .pin-num{font-family:var(--latin);font-size:15px;font-weight:800;line-height:1;transform:translateY(-1px)}
  .stop-pin .pin-tag{position:absolute;z-index:3;left:-9px;top:-9px;background:var(--paper-3);color:var(--ink);border:1.5px solid var(--ink);border-radius:4px;padding:2px 4px 1px;font-family:var(--latin);font-size:7px;font-weight:800;transform:rotate(-7deg);white-space:nowrap;box-shadow:1.5px 1.5px 0 rgba(43,42,74,.16)}
  .stop-pin.done{--pin-bg:#6f8f5f;--pin-fg:#fff8e9}
  .stop-pin.current{--pin-bg:#b23a33;--pin-fg:#fff8e9}
  .stop-pin.locked .pin-disc::after{content:"";position:absolute;inset:5px;border:1.5px dashed rgba(43,42,74,.38);border-radius:50%}
  .stop-pin.current .pin-disc::before{content:"";position:absolute;inset:-9px;border:2px solid rgba(178,58,51,.46);border-radius:50%;animation:pinPulse 2.4s ease-out infinite}
  .stop-pin.current .pin-disc{box-shadow:0 0 0 5px rgba(178,58,51,.14),0 0 22px rgba(178,58,51,.45),inset 0 0 0 2px rgba(255,255,255,.2)}
  .stop-pin.selected .pin-disc{box-shadow:0 0 0 6px rgba(223,166,62,.32),inset 0 0 0 2px rgba(255,255,255,.2)}
  @keyframes pinPulse{0%{transform:scale(.84);opacity:.95}75%{transform:scale(1.32);opacity:0}100%{opacity:0}}
  .pin-ico{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}

  .route-start{position:absolute;z-index:15;transform:translate(-50%,-50%);display:flex;align-items:center;gap:5px;font-family:var(--latin);font-size:6px;font-weight:900;letter-spacing:1px;color:var(--coral-2);white-space:nowrap;text-shadow:0 1px 0 rgba(255,248,232,.8)}
  .route-start span{width:13px;height:13px;border-radius:50%;background:var(--coral);border:2px solid var(--ink);box-shadow:0 0 0 4px rgba(178,58,51,.16)}
  .station-marker{position:absolute;z-index:17;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;background:rgba(253,247,233,.94);border:1.5px solid var(--ink);border-radius:99px;padding:4px 9px 4px 5px;font-size:8px;font-weight:800;color:var(--ink-2);box-shadow:2px 3px 0 rgba(43,42,74,.15);white-space:nowrap}
  .station-marker .sm-ico{width:22px;height:22px;border-radius:50%;background:#eaf5ff;display:grid;place-items:center;font-size:11px}
  .station-marker:hover{background:#fff6e8}
  .cat-marker{position:absolute;z-index:16;width:84px;height:106px;transform:translate(-50%,-100%);pointer-events:none;filter:drop-shadow(2px 6px 5px rgba(43,42,74,.24));transition:left .7s cubic-bezier(.5,0,.2,1),top .7s cubic-bezier(.5,0,.2,1)}
  .cat-marker img{width:80px;max-width:80px;height:auto;display:block;margin:0 auto;animation:catFloat 3.8s ease-in-out infinite;transform-origin:50% 88%}
  .cat-marker .cat-tag{position:absolute;left:50%;bottom:0;transform:translateX(-50%) rotate(4deg);background:var(--paper-3);border:1.5px solid var(--ink);border-radius:4px;padding:2px 6px;font-family:var(--latin);font-size:7.5px;font-weight:800;letter-spacing:.5px;color:var(--coral-2);white-space:nowrap;box-shadow:1.5px 1.5px 0 rgba(43,42,74,.15)}
  @keyframes catFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-5px) rotate(1deg)}}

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
  .map-cap{position:absolute;z-index:8;left:16px;bottom:18px;display:flex;align-items:center;gap:7px;background:rgba(253,247,233,.9);border:1.5px solid var(--ink);border-radius:999px;padding:4px 9px;font-size:7.5px;font-weight:700;color:var(--ink-2);box-shadow:2px 2px 0 rgba(43,42,74,.12);pointer-events:none}
  .map-cap i{width:6px;height:6px;border-radius:50%;background:var(--coral)}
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

  /* ── atlas collection ── */
  .atlas-overlay{position:absolute;inset:0;z-index:76;display:grid;place-items:center;background:rgba(44,36,26,.45);backdrop-filter:blur(2px)}
  .atlas-card{position:relative;width:min(880px,calc(100vw - 36px));max-height:calc(100vh - 110px);overflow:auto;background:linear-gradient(175deg,#fdf8ec,#f0e0c2);border:2px solid var(--ink);border-radius:12px;box-shadow:10px 12px 0 rgba(43,42,74,.22),0 30px 60px rgba(30,20,10,.35);padding:24px 26px 20px}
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
    .journey-nav,.map-cap{display:none}
    .deco-title .en{font-size:38px}
  }

  /* ══════════ 首页组件（复刻参考图：磨砂玻璃白卡） ══════════ */
  .left-stack{position:absolute;z-index:32;left:16px;top:16px;width:214px;display:flex;flex-direction:column;gap:10px}
  .glass{background:rgba(255,255,255,.44);border:1px solid rgba(255,255,255,.62);border-radius:16px;
    -webkit-backdrop-filter:blur(16px) saturate(1.15);backdrop-filter:blur(16px) saturate(1.15);
    box-shadow:0 12px 30px rgba(24,46,74,.14),inset 0 1px 0 rgba(255,255,255,.5);
    color:#22324e;font-family:'Quicksand','Segoe UI','PingFang SC','Microsoft YaHei',sans-serif}

  /* 左：城市信息卡 */
  .info-card{padding:15px 16px 14px}
  .ic-quote{font-size:10px;font-weight:600;line-height:1.5;color:#5c6a80;letter-spacing:.2px;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .ic-city{margin-top:9px;font-size:19px;font-weight:600;color:#1f2f4a;letter-spacing:.2px}
  .ic-city small{font-size:9.5px;font-weight:600;letter-spacing:1.6px;color:#8a95a5;margin-left:6px}
  .ic-big{margin-top:1px;font-size:40px;font-weight:700;line-height:1;letter-spacing:-.5px;color:#1f2f4a}
  .ic-cond{margin-top:8px;font-size:12.5px;font-weight:600;color:#3c4c66;letter-spacing:.2px}
  .ic-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
  .ic-tile{background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.55);border-radius:11px;padding:8px 10px}
  .ic-tile span{display:block;font-size:8px;font-weight:600;letter-spacing:.5px;color:#7b8794;text-transform:uppercase}
  .ic-tile b{display:block;font-size:16px;font-weight:700;color:#1f2f4a;margin-top:2px;line-height:1.1}
  .ic-tile i{font-style:normal;font-size:8.5px;font-weight:600;color:#8a95a5;margin-left:2px}
  .ic-wide{display:flex;align-items:center;justify-content:space-between;margin-top:8px;
    background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.55);border-radius:11px;padding:9px 12px}
  .ic-wide span{font-size:8px;font-weight:600;letter-spacing:.5px;color:#7b8794;text-transform:uppercase}
  .ic-wide b{font-size:15px;font-weight:700;color:#1f2f4a}

  /* 左下：宠物卡片 */
  .lucky-glass{display:flex;align-items:center;gap:10px;padding:11px 13px}
  .lucky-glass img{width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(24,46,74,.2))}
  .lucky-glass .pm{flex:1;min-width:0}
  .lucky-glass .pm b{display:block;font-size:13px;font-weight:700;color:#1f2f4a}
  .lucky-glass .pm small{display:block;font-size:9.5px;font-weight:500;color:#7b8794;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .lucky-glass .pbar{height:5px;border-radius:99px;background:rgba(31,47,74,.14);margin-top:6px;overflow:hidden}
  .lucky-glass .pbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#63b3c9,#2f6b8a)}

  /* 右：工具栏 + 今日任务面板 */
  .side-panel{position:absolute;z-index:32;right:16px;top:16px;width:262px;display:flex;flex-direction:column;gap:10px}
  .sp-toolbar{display:flex;align-items:center;gap:6px;padding:6px;border-radius:999px;
    background:rgba(255,255,255,.46);border:1px solid rgba(255,255,255,.62);
    -webkit-backdrop-filter:blur(16px) saturate(1.15);backdrop-filter:blur(16px) saturate(1.15);
    box-shadow:0 10px 26px rgba(24,46,74,.14)}
  .sp-pill{flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 12px;border-radius:999px;
    background:#1f2f4a;color:#fff;font-family:'Quicksand','Segoe UI','PingFang SC',sans-serif;font-size:11px;font-weight:600;
    letter-spacing:.2px;white-space:nowrap;box-shadow:0 4px 10px rgba(31,47,74,.28)}
  .sp-pill svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .sp-ico{width:34px;height:34px;flex:0 0 auto;border-radius:50%;display:grid;place-items:center;color:#3c4c66;
    background:rgba(255,255,255,.4);border:1px solid rgba(255,255,255,.5);transition:.15s;text-decoration:none;padding:0}
  .sp-ico:hover{background:rgba(255,255,255,.85);color:#1f2f4a;transform:translateY(-1px)}
  .sp-ico svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}

  .sp-card{padding:14px 15px 15px;display:flex;flex-direction:column;background:rgba(255,255,255,.78)}
  .sp-top{display:flex;align-items:flex-start;justify-content:space-between}
  .sp-top h3{margin:0;font-size:16px;font-weight:700;color:#1f2f4a;letter-spacing:.2px}
  .sp-x{width:26px;height:26px;border-radius:8px;background:rgba(255,255,255,.6);border:1px solid rgba(31,47,74,.1);
    color:#3c4c66;font-size:15px;line-height:1;display:grid;place-items:center}
  .sp-x:hover{background:#fff}
  .sp-sec{margin:12px 0 8px;font-size:8px;font-weight:600;letter-spacing:1.4px;color:#8a95a5;text-transform:uppercase}
  .sp-list{display:flex;flex-direction:column;gap:7px}
  .sp-row{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.55);border:1px solid rgba(31,47,74,.06);
    border-radius:11px;padding:9px 10px;transition:.15s}
  .sp-row:hover{background:rgba(255,255,255,.9)}
  .sp-ck{width:20px;height:20px;flex:0 0 auto;border-radius:6px;border:1.6px solid rgba(31,47,74,.28);
    background:rgba(255,255,255,.6);display:grid;place-items:center;padding:0;transition:.15s}
  .sp-ck svg{width:12px;height:12px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:0}
  .sp-ck.on{background:#1f2f4a;border-color:#1f2f4a}
  .sp-ck.on svg{opacity:1}
  .sp-tx{min-width:0}
  .sp-tx b{display:block;font-size:11.5px;font-weight:600;color:#243651;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sp-tx small{display:block;font-size:9px;font-weight:500;color:#8a95a5;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sp-row.done .sp-tx b{text-decoration:line-through;color:#aab3c0}
  .sp-empty{margin-top:4px;padding:12px;border:1px dashed rgba(31,47,74,.2);border-radius:11px;
    font-size:10px;font-weight:500;color:#7b8794;text-align:center;line-height:1.6}
  .sp-open{margin-top:11px;height:38px;border-radius:11px;background:#1f2f4a;color:#fff;
    font-size:11.5px;font-weight:600;letter-spacing:.3px;box-shadow:0 6px 16px rgba(31,47,74,.26);border:none}
  .sp-open:hover{background:#2a3d5c}

  @media (max-width:760px){
    .left-stack{width:150px;left:10px;top:10px;gap:8px}
    .info-card{padding:11px 12px}
    .ic-big{font-size:30px}
    .ic-city{font-size:15px}
    .ic-tiles{gap:6px;margin-top:10px}
    .lucky-glass img{width:36px;height:36px}
    .side-panel{width:calc(100vw - 20px);left:10px;right:10px;top:auto;bottom:10px}
    .sp-card{max-height:40vh}
    .sp-list{max-height:26vh;overflow:auto}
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
  <!-- 左侧：城市信息卡 + 宠物卡片（图二左组件） -->
  <div class="left-stack" v-if="!cardOpen">
    <section class="info-card glass" aria-label="今日信息卡">
      <div class="ic-quote">{{ selectedDay.quote }}</div>
      <div class="ic-city">{{ currentMap.city }}<small>{{ currentMap.en }}</small></div>
      <div class="ic-big">{{ selectedDay.md }}</div>
      <div class="ic-cond">{{ selectedDay.dow }} · {{ selectedDay.en }}</div>
      <div class="ic-tiles">
        <div class="ic-tile"><span>拥有的学识</span><b>{{ points }}<i>学识</i></b></div>
        <div class="ic-tile"><span>Lucky Food</span><b>{{ pet.food }}<i>份</i></b></div>
      </div>
      <div class="ic-wide"><span>连续打卡</span><b>{{ streak }} 天</b></div>
    </section>
    <section class="lucky-glass glass" aria-label="宠物卡片">
      <img src="assets/lucky-sticker.png" alt="Lucky">
      <div class="pm"><b>Lucky</b><small>{{ petMood }}</small>
        <div class="pbar"><i :style="{width:pet.mood+'%'}"></i></div>
      </div>
    </section>
  </div>

  <!-- 右侧：工具栏 + 今日任务面板（图二右组件） -->
  <aside class="side-panel" v-if="!cardOpen" aria-label="快捷面板">
    <div class="sp-toolbar">
      <button class="sp-pill" title="今日任务" @click="panelOpen=true">
        <svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>
        今日任务
      </button>
      <a class="sp-ico" href="index.html" title="打卡回顾 · 翻翻乐">
        <svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>
      </a>
      <button class="sp-ico" title="地图册" @click="atlasOpen=true">
        <svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>
      </button>
      <a class="sp-ico" href="neufire-buddy-space.html" title="搭子空间">
        <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5.5a3 3 0 0 1 0 5"/><path d="M18 20a6 6 0 0 0-3-5.2"/></svg>
      </a>
      <a class="sp-ico" href="neufire-profile-center.html" title="个人中心">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.2"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
      </a>
    </div>
    <div class="sp-card glass" v-if="panelOpen">
      <div class="sp-top"><h3>今日任务</h3><button class="sp-x" @click="panelOpen=false" aria-label="收起">×</button></div>
      <div class="sp-sec">Today's Tasks · {{ doneTasks }}/{{ tasks.length }}</div>
      <div class="sp-list" v-if="!noHomework">
        <div class="sp-row" :class="{done:t.done}" v-for="(t,i) in tasks" :key="'sp'+i">
          <button class="sp-ck" :class="{on:t.done}" @click="toggleTask(t)"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>
          <div class="sp-tx"><b>{{ t.title }}</b><small>{{ t.meta }}</small></div>
        </div>
      </div>
      <div v-else class="sp-empty">老师今天没有布置任务<br>去写一句今天的学习心得吧</div>
      <button class="sp-open" @click="openDayCard">打开今日手账 →</button>
    </div>
  </aside>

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
    <a class="nd-link active" href="neufire-lucky-infinite-route.html"><i></i>放学地图</a>
    <a class="nd-link" href="neufire-map-book.html"><i></i>地图绘本 · 翻翻乐</a>
    <a class="nd-link" href="neufire-learning-dungeon.html"><i></i>学习副本</a>
    <a class="nd-link" href="neufire-buddy-space.html"><i></i>我的搭子</a>
    <a class="nd-link" href="neufire-learning-profile.html"><i></i>学习画像</a>
    <a class="nd-link" href="neufire-message-center.html"><i></i>消息中心</a>
    <a class="nd-link" href="neufire-assistant.html"><i></i>AI 助手</a>
    <a class="nd-link" href="neufire-profile-center.html"><i></i>个人中心</a>
  </aside>
  <div class="map-viewport" ref="viewport" @pointerdown="startDrag" @pointermove="onDrag" @pointerup="endDrag" @pointercancel="endDrag" @wheel.prevent="onWheel">
    <div class="map-world" :class="{dragging,'no-anim':!worldReady}" :style="{transform:worldTransform}">

      <!-- ── LAYER 1: weekly map background (the only layer that changes) ── -->
      <transition name="mapfade">
        <div class="bg-sheet" :key="currentMap.id">
          <img class="bg-map" :src="currentMap.src" :alt="currentMap.city + ' 手账拼贴地图'">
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

          <div class="deco deco-note" :style="{left:currentMap.deco.note.x+'px',top:currentMap.deco.note.y+'px'}">
            <div class="hand">{{ currentMap.deco.note.hand }}</div>
            <div class="cn">{{ currentMap.deco.note.cn }}</div>
          </div>

          <div class="deco deco-tape" :style="currentMap.deco.tape"></div>
          <div class="deco week-stamp" :style="{left:currentMap.deco.stamp.x+'px',top:currentMap.deco.stamp.y+'px'}">
            <div>WEEK {{ pad(weekNo) }}<b>第{{ weekNo }}周</b>{{ weekRange }}</div>
          </div>
        </div>
      </transition>

      <!-- ── LAYER 2: fixed route system (never re-mounted when the map changes) ── -->
      <svg class="route-layer" viewBox="0 0 6144 1024" preserveAspectRatio="none" aria-hidden="true" xmlns:xlink="http://www.w3.org/1999/xlink">
        <path class="route-under" :d="routePath"/>
        <path ref="routeBase" id="routeBase" class="route-pending" :d="routePath"/>
        <path v-if="donePath" class="route-done-under" :d="donePath"/>
        <path v-if="donePath" class="route-done-halo" :d="donePath"/>
        <path v-if="donePath" class="route-done" :d="donePath"/>
        <g class="route-walker">
          <circle class="route-dot-halo" r="12"/>
          <circle class="route-dot" r="3.4"/>
          <animateMotion dur="16s" repeatCount="indefinite" rotate="0" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
            <mpath xlink:href="#routeBase" href="#routeBase"/>
          </animateMotion>
        </g>
      </svg>

      <div class="route-start" style="left:92px;top:392px"><span></span>START</div>

      <button v-for="d in weekDays" :key="'pin-'+d.n" class="stop-pin" :class="[d.state,{selected:selected===d.n}]"
              :style="{left:(d.left/100*6144)+'px',top:(d.top/100*1024)+'px'}" @click="selectDay(d.n)" :title="d.place">
        <span class="pin-tail"></span>
        <span class="pin-disc">
          <svg v-if="d.state==='done'" viewBox="0 0 24 24" class="pin-ico"><use href="#i-check"/></svg>
          <span v-else class="pin-num">{{ d.n }}</span>
        </span>
        <span class="pin-tag">D{{ d.n }}</span>
      </button>
    </div>
  </div>

  <div class="map-grain"></div>
  <div class="map-vignette"></div>

  <span class="map-cap"><i></i>地图 {{ pad(mapNo) }}/{{ pad(maps.length) }} · {{ currentMap.city }} · {{ currentMap.sub }}</span>
  <span class="map-note">DRAG · WALK · TURN THE PAGE<br>ONE ROAD · A NEW MAP EVERY 7 DAYS</span>


  <transition name="card">
    <section class="day-card" :class="{flipped:cardFlipped}" v-if="cardOpen && selectedDay" :key="'card-'+selectedDay.n" :style="postcardStyle">
      <button class="dc-close" @click="cardOpen=false" aria-label="关闭">×</button>
      <div class="polaroid-photo">
        <img :src="currentMap.src" :alt="selectedDay.place" :style="{objectPosition:selectedDay.left+'% 45%'}">
        <div class="photo-cap"><span>{{ selectedDay.place }}</span><small>DAY {{ pad(selectedDay.n) }} · {{ selectedDay.md }}</small></div>
      </div>
      <div>
        <span class="dc-kicker">DAY {{ pad(selectedDay.n) }} · {{ selectedDay.en }} · WEEK {{ pad(shownWeek) }}</span>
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
    src:'assets/maps/维也纳.jpg',
    route:'M92,850 C400,858 900,866 1167,862 C1500,858 1750,838 1966,844 C2250,852 2550,866 2765,862 C3050,858 3350,838 3564,844 C3850,852 4150,870 4362,866 C4650,862 4950,842 5161,846 C5450,850 5700,864 5868,858',
    pins:[[7,83],[19,85],[32,83],[45,85],[58,83],[71,85],[84,83]],
    start:{x:92,y:850}, end:{x:5868,y:858},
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
    src:'assets/maps/shanghai.jpg?v=2',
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
    src:'assets/maps/修仙.png',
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
    src:'assets/maps/魔法.png',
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
    src:'assets/maps/首尔.png',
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
    src:'assets/maps/雅典.png',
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
    src:'assets/maps/巴黎.jpg',
    route:'M92,700 C400,720 900,732 1167,727 C1500,722 1750,700 1966,707 C2250,716 2550,724 2765,717 C3050,708 3350,700 3564,707 C3850,716 4150,732 4362,727 C4650,721 4950,703 5161,707 C5450,712 5700,694 5868,700',
    pins:[[7,70],[19,71],[32,69],[45,70],[58,69],[71,71],[84,69]],
    start:{x:92,y:700}, end:{x:5868,y:700},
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
    src:'assets/maps/川西.jpg',
    route:'M92,760 C400,745 900,735 1167,730 C1500,724 1750,745 1966,750 C2250,756 2550,726 2765,720 C3050,714 3350,736 3564,740 C3850,745 4150,762 4362,760 C4650,758 4950,736 5161,730 C5450,724 5700,744 5868,750',
    pins:[[7,74],[19,71],[32,73],[45,70],[58,72],[71,74],[84,71]],
    start:{x:92,y:760}, end:{x:5868,y:750},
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
    src:'assets/maps/伦敦.jpg',
    route:'M92,790 C400,775 900,762 1167,760 C1500,758 1750,772 1966,775 C2250,778 2550,754 2765,750 C3050,746 3350,776 3564,780 C3850,784 4150,766 4362,760 C4650,754 4950,780 5161,785 C5450,790 5700,780 5868,780',
    pins:[[7,77],[19,74],[32,76],[45,73],[58,76],[71,74],[84,77]],
    start:{x:92,y:790}, end:{x:5868,y:780},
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
    src:'assets/maps/悉尼.jpg',
    route:'M92,800 C400,785 900,772 1167,770 C1500,768 1750,786 1966,790 C2250,794 2550,764 2765,760 C3050,756 3350,790 3564,795 C3850,800 4150,776 4362,770 C4650,764 4950,796 5161,800 C5450,804 5700,792 5868,790',
    pins:[[7,78],[19,75],[32,77],[45,74],[58,78],[71,75],[84,78]],
    start:{x:92,y:800}, end:{x:5868,y:790},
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
    src:'assets/maps/冰岛.jpg',
    route:'M92,720 C400,735 900,742 1167,738 C1500,734 1750,712 1966,718 C2250,726 2550,742 2765,738 C3050,734 3350,712 3564,718 C3850,726 4150,748 4362,744 C4650,740 4950,718 5161,722 C5450,726 5700,742 5868,736',
    pins:[[7,71],[19,72],[32,70],[45,72],[58,70],[71,73],[84,70]],
    start:{x:92,y:720}, end:{x:5868,y:736},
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
    src:'assets/maps/旧金山.jpg',
    route:'M92,750 C400,762 900,772 1167,768 C1500,764 1750,740 1966,746 C2250,754 2550,772 2765,768 C3050,764 3350,740 3564,746 C3850,754 4150,778 4362,774 C4650,770 4950,746 5161,750 C5450,754 5700,772 5868,766',
    pins:[[7,73],[19,75],[32,73],[45,75],[58,73],[71,75],[84,73]],
    start:{x:92,y:750}, end:{x:5868,y:766},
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
    src:'assets/maps/青岛.jpg',
    route:'M92,790 C400,800 900,808 1167,804 C1500,800 1750,778 1966,784 C2250,792 2550,808 2765,804 C3050,800 3350,778 3564,784 C3850,792 4150,812 4362,808 C4650,804 4950,782 5161,786 C5450,790 5700,806 5868,800',
    pins:[[7,77],[19,79],[32,77],[45,79],[58,77],[71,79],[84,77]],
    start:{x:92,y:790}, end:{x:5868,y:800},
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
    src:'assets/maps/威海.jpg',
    route:'M92,820 C400,830 900,838 1167,834 C1500,830 1750,808 1966,814 C2250,822 2550,838 2765,834 C3050,830 3350,808 3564,814 C3850,822 4150,842 4362,838 C4650,834 4950,812 5161,816 C5450,820 5700,836 5868,830',
    pins:[[7,80],[19,82],[32,80],[45,82],[58,80],[71,82],[84,80]],
    start:{x:92,y:820}, end:{x:5868,y:830},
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
    src:'assets/maps/夏威夷.jpg',
    route:'M92,790 C400,800 900,808 1167,804 C1500,800 1750,778 1966,784 C2250,792 2550,808 2765,804 C3050,800 3350,778 3564,784 C3850,792 4150,812 4362,808 C4650,804 4950,782 5161,786 C5450,790 5700,806 5868,800',
    pins:[[7,77],[19,79],[32,77],[45,79],[58,77],[71,79],[84,77]],
    start:{x:92,y:790}, end:{x:5868,y:800},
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
    src:'assets/maps/游乐园.jpg',
    route:'M92,820 C400,830 900,838 1167,834 C1500,830 1750,808 1966,814 C2250,822 2550,838 2765,834 C3050,830 3350,808 3564,814 C3850,822 4150,842 4362,838 C4650,834 4950,812 5161,816 C5450,820 5700,836 5868,830',
    pins:[[7,80],[19,82],[32,80],[45,82],[58,80],[71,82],[84,80]],
    start:{x:92,y:820}, end:{x:5868,y:830},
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
    src:'assets/maps/佛罗伦萨.jpg',
    route:'M92,830 C400,840 900,848 1167,844 C1500,840 1750,818 1966,824 C2250,832 2550,846 2765,842 C3050,838 3350,818 3564,824 C3850,832 4150,852 4362,848 C4650,844 4950,822 5161,826 C5450,830 5700,846 5868,840',
    pins:[[7,81],[19,83],[32,81],[45,83],[58,81],[71,83],[84,81]],
    start:{x:92,y:830}, end:{x:5868,y:840},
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
    src:'assets/maps/beijing.jpg',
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
    src:'assets/maps/beijing-modern.jpg',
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
    src:'assets/maps/shanghai-future.jpg',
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
  {title:'页面置换随堂测',meta:'操作系统 · 已提交'},
  {title:'排序算法对比实验报告',meta:'算法设计与分析 · 明天 23:59'},
  {title:'多表查询实验报告',meta:'数据库系统 · 周四 23:59'}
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
      menuOpen: false,
      stationOpen: false,
      atlasOpen: false,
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
      cam: (()=>{const vw=innerWidth,vh=innerHeight;return {s:Math.max(vw/6144, vh/1024), tx:0, ty:0};})(),
      worldReady: false,
      dragging: false,
      dragStart: null,
      routeLen: 0,
      pinLens: []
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

    /* red dashed segment: from the start to the furthest completed node */
    donePath(){
      if(!this.routeLen || !this.pinLens.length) return '';
      if(this.previewMode) return '';
      if(this.isArchive) return this.buildPath(this.routeLen);
      const doneMax = this.doneDays.length ? Math.max(...this.doneDays) : -1;
      const idx = Math.max(this.todayIdx, this.selected - 1, doneMax);
      if(idx < 0) return '';
      let d = this.buildPath(this.pinLens[idx]);
      if(d){
        const px = PIN_POS[idx][0] / 100 * 6144;
        const py = PIN_POS[idx][1] / 100 * 1024;
        d += 'L' + px.toFixed(1) + ' ' + py.toFixed(1);
      }
      return d;
    },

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

    selectedDay(){ return this.weekDays[this.selected - 1] || this.weekDays[0]; },
    weekRange(){ return dateFor(this.shownWeek, 0).md + ' — ' + dateFor(this.shownWeek, 6).md; },
    stateLabel(){ if(this.previewMode) return 'PREVIEW'; const d = this.selectedDay; return d.state === 'done' ? 'DONE' : d.state === 'current' ? 'TODAY' : 'LOCKED'; },
    shopItems(){ return SHOPS[this.selectedDay.shopType] || SHOPS.daily; },
    petMood(){ return this.pet.mood >= 80 ? '今天心情超好' : this.pet.mood >= 50 ? '暖乎乎地跟着你' : '有点饿了，想吃饭团'; },
    doneTasks(){ return this.tasks.filter(t => t.done).length; },
    dayKey(){ return this.weekNo + '-' + this.todayIdx; },
    noHomework(){ return !!this.noHomeworkMap[this.dayKey]; },
    noteSaved(){ return !!(this.notes[this.dayKey] || '').trim(); },
    checkinReady(){ return this.aiTalked && (!this.noHomework || this.noteSaved); },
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
    todayIdx(){ this.syncHeader(); }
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
    },
    buildPath(len){
      const el = this.$refs.routeBase;
      if(!el || !this.routeLen) return '';
      let d = '';
      for(let l = 0; l <= len; l += 7){
        const p = el.getPointAtLength(l);
        d += (l ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ' ';
      }
      return d;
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
      this.dragging = true;
      this.dragStart = {x:e.clientX, y:e.clientY, tx:this.cam.tx, ty:this.cam.ty};
      if(this.$refs.viewport?.setPointerCapture) this.$refs.viewport.setPointerCapture(e.pointerId);
    },
    onDrag(e){
      if(!this.dragging || !this.dragStart) return;
      this.cam.tx = this.dragStart.tx + (e.clientX - this.dragStart.x);
      this.cam.ty = this.dragStart.ty + (e.clientY - this.dragStart.y);
      this.clampCam();
    },
    endDrag(){ this.dragging = false; this.dragStart = null; },
    onWheel(e){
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
      if(d.isToday) this.syncDayExtras();
      this.centerOn(d.idx);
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

    syncDayExtras(){
      this.noteDraft = this.notes[this.dayKey] || '';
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
    },
    saveExtra(){
      try{ localStorage.setItem(EXTRA_KEY, JSON.stringify({ notes: this.notes, noHomework: this.noHomeworkMap })); }catch(e){}
    },
    saveNote(){
      const text = (this.noteDraft || '').trim();
      const m = {...this.notes};
      if(text) m[this.dayKey] = text; else delete m[this.dayKey];
      this.notes = m;
      this.saveExtra();
      this.toast = text ? '学习记录已收好 · 今天有学习凭证了' : '学习记录已清空';
      this.flash();
    },
    toggleNoHomework(){
      const key = this.dayKey;
      const m = {...this.noHomeworkMap};
      if(m[key]) delete m[key]; else m[key] = true;
      this.noHomeworkMap = m;
      this.saveExtra();
      this.toast = m[key] ? '今天没有作业 · 自主学习也算打卡' : '已恢复今日作业';
      this.flash();
    },

    toggleTask(t){ t.done = !t.done; },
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
      if(!d || d.idx !== this.todayIdx || d.state === 'done' || !this.checkinReady) return;
      this.doneDays = [...this.doneDays, d.idx].sort((a,b) => a-b);
      this.streak += 1;
      this.points += 20;
      this.pet.mood = Math.min(100, this.pet.mood + 3);
      this.save();
      this.toast = '打卡成功 · +20 学识 · 暖句已收好';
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
      this.tasks.forEach(t => t.done = false);
      this.cardOpen = true;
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
