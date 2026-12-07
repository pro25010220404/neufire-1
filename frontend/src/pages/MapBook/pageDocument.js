export default `﻿<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>学习地图绘本 · 翻翻乐</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Noto+Serif+SC:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  :root{
    --paper:#fbf5e6; --paper2:#f3e8d1;
    --ink:#2b2a4a; --ink2:#4a4768; --muted:#7c7460;
    --coral:#b23a33; --mustard:#dda63e;
    --latin:'Segoe UI','Inter',sans-serif;
    --hand:'Segoe Script','Bradley Hand','Comic Sans MS',cursive;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
    --serif:'Playfair Display',Georgia,'Times New Roman',serif;
    --serif-cn:'Noto Serif SC','Songti SC','SimSun',serif;
    --dur:880ms;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{
    font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;
    color:var(--ink);overflow:hidden;-webkit-font-smoothing:antialiased;user-select:none;
    background:radial-gradient(120% 92% at 50% 36%, #ddc49c 0%, #cfb080 46%, #b08b57 100%);
  }
  body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.20;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
  body::after{content:"";position:fixed;inset:0;pointer-events:none;
    box-shadow:inset 0 0 220px rgba(74,52,24,.32),inset 0 0 56px rgba(74,52,24,.16)}

  /* 嵌入到打卡回顾（毛玻璃）里：桌面透明，只留书 */
  body.embed{background:transparent}
  body.embed::before,body.embed::after{display:none}
  body.embed .stamp,body.embed .hand-title,body.embed .backlink{display:none}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}

  /* ── 桌面印章 & 手写标题 ── */
  .stamp{position:fixed;top:20px;left:24px;width:clamp(88px,12.5vh,118px);height:clamp(88px,12.5vh,118px);
    color:#6b5436;opacity:.78;transform:rotate(-12deg);pointer-events:none;z-index:70}
  .stamp svg{width:100%;height:100%;display:block}

  .hand-title{position:fixed;top:22px;right:30px;text-align:right;pointer-events:none;z-index:70;
    transform:rotate(-2deg);font-family:var(--hand);color:#5b452e;line-height:1.16;
    text-shadow:0 1px 0 rgba(255,246,226,.4)}
  .hand-title span{display:block;font-size:clamp(19px,3.2vh,29px);font-weight:700}
  .hand-title span + span{font-size:clamp(17px,2.9vh,26px)}
  .hand-title small{display:block;margin-top:8px;font-family:var(--kai);font-size:clamp(11px,1.6vh,13px);
    letter-spacing:3px;color:#7a6141}

  /* ── 舞台 ── */
  .stage{
    --bw:min(84vw, 940px, calc((100vh - 176px) * 1.52));
    position:fixed;inset:0;display:grid;place-items:center;
    perspective:2600px;perspective-origin:50% 38%;
  }
  .book-shadow{position:absolute;left:50%;top:50%;width:calc(var(--bw) * .96);height:40px;
    transform:translate(-54%, calc(var(--bw) * .33 + 20px));
    background:radial-gradient(closest-side, rgba(52,34,14,.4), rgba(52,34,14,0) 78%);
    filter:blur(7px);pointer-events:none;transition:width .72s ease,transform .72s ease}
  .stage.closed .book-shadow{width:calc(var(--bw) * .54);transform:translate(-50%, calc(var(--bw) * .33 + 20px))}

  .book{
    position:relative;width:var(--bw);height:calc(var(--bw) / 1.52);
    transform:translateX(-4%) rotateX(4deg);transform-style:preserve-3d;
    transition:transform .72s cubic-bezier(.45,.05,.2,1);
  }
  .stage.closed .book{transform:translateX(-25%) rotateX(4deg)}
  /* 右侧纸页厚度 */
  .book::before{content:"";position:absolute;right:-7px;top:4px;bottom:-5px;width:13px;border-radius:0 5px 5px 0;
    background:repeating-linear-gradient(90deg,#f0e2c4 0 2px,#dcc8a4 2px 3px);
    transform:translateZ(-2px);box-shadow:2px 2px 6px rgba(60,40,20,.24)}

  .leaf{position:absolute;left:50%;top:0;width:50%;height:100%;
    transform-origin:left center;transform-style:preserve-3d;
    transition:transform var(--dur) cubic-bezier(.45,.05,.2,1);will-change:transform}
  .leaf.turned{transform:rotateY(-180deg)}
  .face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;
    overflow:hidden;border-radius:0 10px 10px 0;background:var(--paper);
    box-shadow:14px 16px 30px rgba(60,40,20,.26)}
  .face.back{transform:rotateY(180deg);border-radius:10px 0 0 10px}
  .stage.closed .leaf:not(.turned) .face{box-shadow:0 18px 34px rgba(60,40,20,.3)}

  /* ── 页面通用 ── */
  .page{position:absolute;inset:0;overflow:hidden;
    background:linear-gradient(155deg,#fdf8eb,#f4e9d3)}
  .page::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.09;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E")}

  /* 跨页地图带（左右各取一半，拼成完整长卷） */
  .map-half{position:absolute;left:0;top:18%;width:200%;height:47%;display:block;
    object-fit:cover;object-position:50% 58%;
    pointer-events:none;filter:saturate(.97) contrast(1.01)}
  .page-right .map-half{left:-100%}

  /* 左侧页面：标题 + 下方信息 */
  .pl-top{position:absolute;left:9.5%;top:7%;font-family:var(--serif);font-size:7.5px;
    font-weight:700;font-style:italic;letter-spacing:2.6px;color:#9d8b69}
  .pl-cap{position:absolute;left:9.5%;right:9.5%;bottom:7%}
  .pl-cap .k{font-family:var(--serif);font-style:italic;font-size:clamp(9px,1.5vh,11px);font-weight:700;
    letter-spacing:2.2px;color:var(--coral)}
  .pl-cap b{display:block;font-family:var(--serif-cn);font-size:clamp(25px,4.5vh,39px);
    font-weight:700;line-height:1.08;margin-top:5px;color:var(--ink)}
  .pl-cap i{display:block;font-style:normal;font-family:var(--serif);
    font-size:clamp(9px,1.5vh,11px);font-weight:700;letter-spacing:2.2px;color:var(--ink2);margin-top:4px}
  .pl-cap small{display:block;font-family:var(--serif-cn);font-size:clamp(10px,1.5vh,12px);
    color:var(--muted);margin-top:3px}
  .pl-cap p{margin-top:10px;padding-top:8px;border-top:1px dashed rgba(120,100,70,.35);
    font-family:var(--serif-cn);font-size:clamp(11px,1.8vh,14px);line-height:1.7;color:#5d4a30}

  /* 右侧页面：印章 + 页码 */
  .pr-stamp{position:absolute;top:8%;right:10%;width:clamp(44px,6.6vh,56px);height:clamp(44px,6.6vh,56px);
    border:2px solid rgba(178,58,51,.68);border-radius:50%;display:grid;place-items:center;text-align:center;
    font-family:var(--kai);font-size:clamp(9px,1.4vh,11px);line-height:1.1;color:rgba(178,58,51,.82);
    transform:rotate(-9deg);box-shadow:inset 0 0 0 3px rgba(178,58,51,.10)}
  .pr-stamp b{display:block;font-family:var(--serif);font-size:clamp(11px,1.8vh,14px)}
  .pr-foot{position:absolute;right:10%;bottom:8%;font-family:var(--serif);font-size:7.5px;
    font-style:italic;letter-spacing:2.2px;color:#a08a68}

  /* 封面页 */
  .cover-page{padding:0;background:#b99a72}
  .cover-page img{width:100%;height:100%;object-fit:cover;display:block}
  .cover-page::after{content:"";position:absolute;inset:0;pointer-events:none;
    box-shadow:inset 0 0 44px rgba(60,40,20,.16),inset 0 0 2px rgba(60,40,20,.3)}

  /* 封底页 */
  .end-page{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:9%}
  .end-page .en{font-family:var(--serif);font-size:10px;font-weight:700;font-style:italic;
    letter-spacing:3px;color:var(--coral)}
  .end-page .cn{font-family:var(--serif-cn);font-size:clamp(26px,4.8vh,42px);font-weight:700;margin-top:10px}
  .end-page .sub{font-family:var(--serif-cn);font-size:11px;color:var(--muted);margin-top:10px;letter-spacing:1px}
  .end-page .sign{font-family:var(--hand);font-size:clamp(13px,1.9vh,16px);color:#5d4a30;margin-top:16px}
  .end-page .es{margin-top:14px;font-family:var(--serif);font-size:8px;font-style:italic;
    letter-spacing:2.2px;color:#a08a68}

  .blank-page{display:flex;align-items:flex-end;justify-content:center;padding-bottom:8%;
    background:linear-gradient(155deg,#fbf4e3,#f1e5cc)}
  .blank-page .bk{font-family:var(--serif);font-style:italic;font-size:7px;letter-spacing:3px;color:#bdae92}

  /* ── 复古目录跨页 ── */
  .toc-page{display:flex;flex-direction:column;padding:8.5% 10% 7.5%}
  .toc-top{display:flex;flex-direction:column;align-items:center;text-align:center;flex:0 0 auto}
  .toc-kicker{font-family:var(--serif);font-style:italic;font-size:clamp(6.5px,1.05vh,8px);font-weight:600;
    letter-spacing:2.6px;color:#b08d5c;white-space:nowrap}
  .toc-title{margin:7px 0 1px;font-family:var(--serif-cn);font-size:clamp(26px,4.8vh,40px);font-weight:700;
    letter-spacing:8px;text-indent:8px;color:#2b2a4a;line-height:1.05}
  .toc-sub{font-family:var(--serif);font-style:italic;font-size:clamp(7.5px,1.2vh,9.5px);
    letter-spacing:2px;color:#8a7554}
  .toc-rule{position:relative;width:70%;height:1px;margin:11px 0 2px;
    background:linear-gradient(90deg,transparent,rgba(120,95,60,.55),transparent)}
  .toc-rule::after{content:"✦";position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);
    font-size:7px;color:var(--coral);background:linear-gradient(155deg,#fdf8eb,#f4e9d3);padding:0 6px}
  .toc-list{display:flex;flex-direction:column;justify-content:space-evenly;flex:1;margin-top:2px}
  .toc-item{display:flex;align-items:baseline;gap:7px;width:100%;padding:4px 5px;border-radius:4px;
    text-align:left;transition:background .15s}
  .toc-item:hover{background:rgba(223,166,62,.14)}
  .ti-main{display:flex;align-items:baseline;gap:6px;min-width:0}
  .ti-main b{font-family:var(--serif-cn);font-size:clamp(11px,1.75vh,14px);font-weight:600;color:#2b2a4a;
    letter-spacing:.8px;white-space:nowrap}
  .ti-main i{font-family:var(--serif);font-style:italic;font-size:clamp(6.5px,1.05vh,8px);letter-spacing:.9px;
    color:#a4937a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ti-dots{flex:1;min-width:8px;height:1px;border-bottom:1px dotted rgba(120,95,60,.5);transform:translateY(-2px)}
  .ti-wk{font-family:var(--serif);font-style:italic;font-size:clamp(11px,1.75vh,14px);font-weight:700;
    color:var(--coral);letter-spacing:.5px}
  .toc-item:hover .ti-main b,.toc-item:hover .ti-wk{color:#8f2c27}
  .toc-foot{margin-top:4px;text-align:center;font-family:var(--serif-cn);font-size:clamp(7px,1.05vh,8.5px);
    letter-spacing:1.2px;color:#a08a68}
  .toc-page-right .toc-top{padding-top:clamp(14px,3.6vh,34px)}
  .toc-page-right .toc-rule{width:58%}

  /* 目录书签丝带 */
  .bookmark{position:absolute;right:14%;top:-8px;z-index:4000;width:clamp(26px,3.4vh,32px);
    height:clamp(54px,7.6vh,72px);display:flex;align-items:flex-start;justify-content:center;padding-top:9px;
    background:linear-gradient(180deg,#a83a32,#7d2415);color:#f6ecd8;border:0;cursor:pointer;
    font-family:var(--serif-cn);font-size:clamp(9px,1.35vh,11px);font-weight:600;letter-spacing:3px;
    writing-mode:vertical-rl;text-orientation:upright;
    clip-path:polygon(0 0,100% 0,100% 100%,50% 88%,0 100%);
    box-shadow:0 8px 16px rgba(40,20,8,.28);transition:transform .32s ease, opacity .28s ease;
    filter:drop-shadow(0 2px 2px rgba(40,18,8,.22))}
  .bookmark:hover{transform:translateY(3px)}
  /* 合上封面时书签藏起来，打开后才出现 */
  .stage.closed .bookmark{opacity:0;transform:translateY(-120%);pointer-events:none}

  /* ── 夹在书里的明信片（邮票花边） ── */
  .postcard{
    --r:5px;--g:2px;
    position:absolute;left:100%;top:50%;width:clamp(188px,22vw,286px);z-index:1;cursor:pointer;
    background:#fffdf6;padding:11px 11px 8px;
    transform:translate(-70px,-42%) rotate(3deg);
    transition:transform .5s cubic-bezier(.2,.8,.3,1), box-shadow .3s, opacity .4s ease;
    box-shadow:0 10px 22px rgba(50,32,14,.26);
    -webkit-mask:
      radial-gradient(circle var(--r) at 50% 0, #0000 97%, #000) 0 0/calc(2*var(--r) + var(--g)) 100% repeat-x,
      radial-gradient(circle var(--r) at 50% 100%, #0000 97%, #000) 0 0/calc(2*var(--r) + var(--g)) 100% repeat-x,
      radial-gradient(circle var(--r) at 0 50%, #0000 97%, #000) 0 0/100% calc(2*var(--r) + var(--g)) repeat-y,
      radial-gradient(circle var(--r) at 100% 50%, #0000 97%, #000) 0 0/100% calc(2*var(--r) + var(--g)) repeat-y;
    -webkit-mask-composite: source-in;
    mask:
      radial-gradient(circle var(--r) at 50% 0, #0000 97%, #000) 0 0/calc(2*var(--r) + var(--g)) 100% repeat-x,
      radial-gradient(circle var(--r) at 50% 100%, #0000 97%, #000) 0 0/calc(2*var(--r) + var(--g)) 100% repeat-x,
      radial-gradient(circle var(--r) at 0 50%, #0000 97%, #000) 0 0/100% calc(2*var(--r) + var(--g)) repeat-y,
      radial-gradient(circle var(--r) at 100% 50%, #0000 97%, #000) 0 0/100% calc(2*var(--r) + var(--g)) repeat-y;
    mask-composite: intersect;
  }
  .postcard.out{transform:translate(20px,-48%) rotate(6deg);box-shadow:0 16px 30px rgba(50,32,14,.3)}
  /* 合上封面时明信片收进书里，打开后才从侧边露出 */
  .stage.closed .postcard{transform:translate(calc(-100% - 2px),-42%) rotate(3deg);opacity:0;pointer-events:none}
  /* 目录跨页不需要明信片 */
  .stage.toc .postcard{transform:translate(calc(-100% - 2px),-42%) rotate(3deg);opacity:0;pointer-events:none}
  .pc-photo{position:relative;aspect-ratio:4/3;overflow:hidden;background:#e8dfcc}
  .pc-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 58%;display:block}
  .pc-stamp{position:absolute;top:6px;right:6px;width:40px;height:40px;padding:3px;background:#fffdf6;
    box-shadow:0 2px 5px rgba(0,0,0,.18);transform:rotate(3deg)}
  .pc-stamp img{width:100%;height:100%;object-fit:cover;display:block}
  .pc-stamp::after{content:"";position:absolute;inset:0;border:1.4px dashed rgba(90,70,45,.45)}
  .pc-cap{display:block;margin-top:7px;text-align:center;font-family:var(--serif-cn);
    font-size:12px;letter-spacing:.5px;color:#5b452e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
    opacity:0;transition:opacity .28s ease .08s}
  .postcard.out .pc-cap{opacity:1}

  /* ── 单独查看地图 ── */
  .mapview{position:fixed;inset:0;z-index:95;display:none;background:rgba(34,24,12,.34);
    -webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
  .mapview.open{display:flex;align-items:center;justify-content:flex-start;padding-left:6vw;
    animation:mvIn .22s ease}
  @keyframes mvIn{from{opacity:0}to{opacity:1}}
  .mapview-card{position:relative;width:min(56vw,640px);background:#fffdf6;padding:16px 16px 18px;
    border-radius:2px;box-shadow:0 28px 54px rgba(30,20,8,.42);transform:rotate(-2deg);
    animation:cardIn .26s cubic-bezier(.2,.8,.3,1)}
  @keyframes cardIn{from{transform:rotate(-2deg) scale(.94);opacity:.4}
    to{transform:rotate(-2deg) scale(1);opacity:1}}
  .mv-photo{background:#eee;border:1px solid rgba(120,100,70,.16);position:relative}
  .mv-photo img{width:100%;display:block}
  .mv-photo::after{content:"打卡";position:absolute;right:12px;bottom:10px;width:34px;height:34px;
    border-radius:50%;border:2px solid rgba(178,58,51,.72);color:rgba(178,58,51,.85);
    display:grid;place-items:center;font-family:var(--kai);font-size:10px;font-weight:700;
    transform:rotate(-9deg);background:rgba(255,253,246,.32)}
  .mv-cap{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:12px}
  .mv-cap b{font-family:var(--serif);font-size:10px;font-weight:700;font-style:italic;
    letter-spacing:2.2px;color:var(--coral)}
  .mv-cap span{font-family:var(--serif-cn);font-size:13px;color:#5b452e}
  .mv-note{margin-top:10px;padding-top:9px;border-top:1px dashed rgba(120,100,70,.32);
    font-family:var(--serif-cn);font-size:13px;line-height:1.65;color:#5d4a30}
  .mv-x{position:absolute;top:-14px;right:-14px;width:32px;height:32px;border-radius:50%;
    background:#fffdf6;color:#5b452e;font-size:17px;line-height:1;box-shadow:0 4px 10px rgba(0,0,0,.22)}
  .mv-hint{margin-top:8px;text-align:center;font-size:8.5px;letter-spacing:1px;color:#a08a68}

  /* ── 控制条 ── */
  .hud{position:fixed;left:0;right:0;bottom:18px;display:flex;align-items:center;justify-content:center;
    gap:12px;z-index:60}
  .hud-pill{display:flex;align-items:center;gap:4px;padding:6px;
    background:rgba(253,247,233,.9);border:1.5px solid rgba(43,42,74,.22);border-radius:999px;
    box-shadow:0 8px 20px rgba(40,28,16,.22)}
  .navbtn{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;color:var(--ink);transition:.15s}
  .navbtn:hover{background:rgba(223,166,62,.22)}
  .navbtn:disabled{opacity:.3;cursor:default;background:none}
  .navbtn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
  .counter{min-width:138px;text-align:center;font-family:var(--serif);font-size:11.5px;font-weight:700;
    font-style:italic;letter-spacing:.8px;color:var(--ink2);padding:0 6px}
  .counter b{color:var(--coral)}

  .backlink{position:fixed;left:24px;bottom:20px;z-index:60;text-decoration:none;
    font-size:11.5px;font-weight:700;color:#5c4730;background:rgba(253,247,233,.82);
    border:1.5px solid rgba(120,95,60,.35);border-radius:999px;padding:7px 12px;
    box-shadow:0 4px 12px rgba(60,40,20,.16)}
  .backlink:hover{background:#fff6df}

  @media (max-width:860px){
    .stage{--bw:min(92vw, calc((100vh - 176px) * 1.3))}
    .mapview.open{justify-content:center;padding-left:0}
    .mapview-card{width:86vw}
    .hand-title{top:14px;right:14px}
    .hand-title span{font-size:16px}
    .hand-title span + span{font-size:14px}
    .hand-title small{display:none}
    .stamp{top:10px;left:12px;width:72px;height:72px}
    .backlink{bottom:14px;left:12px;font-size:10px;padding:6px 9px}
    .counter{min-width:100px;font-size:10px}
  }

  .noanim .leaf,.noanim .book,.noanim .book-shadow,.noanim .postcard{transition:none!important}
  @media (prefers-reduced-motion:reduce){ .leaf{transition-duration:.001s} }
</style>
</head>
<body>

<div class="stamp" aria-hidden="true">
  <svg viewBox="0 0 120 120">
    <defs><path id="stArc" d="M60,60 m-40,0 a40,40 0 1,1 80,0"/></defs>
    <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="60" cy="60" r="47" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 3"/>
    <text font-family="Segoe UI,sans-serif" font-size="9.5" font-weight="700" letter-spacing="2" fill="currentColor">
      <textPath href="#stArc" startOffset="50%" text-anchor="middle">LUCKY · STUDY ATLAS</textPath>
    </text>
    <path d="M44 64 l30 -12 -10 28 -6 -11 -9 2 3 -7 z" fill="none" stroke="currentColor"
      stroke-width="1.5" stroke-linejoin="round"/>
    <text x="60" y="94" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="7"
      font-weight="700" letter-spacing="2.4" fill="currentColor">ATLAS</text>
  </svg>
</div>

<div class="hand-title">
  <span>Lucky's</span>
  <span>Study Atlas</span>
  <small>学习地图</small>
</div>

<div class="stage closed" id="stage">
  <div class="book-shadow"></div>
  <div class="book" id="book"></div>
</div>

<div class="mapview" id="mapview" aria-hidden="true">
  <div class="mapview-card" id="mapcard">
    <button class="mv-x" id="mvclose" aria-label="关闭">×</button>
    <div class="mv-photo"><img id="mvimg" src="assets/maps/维也纳.jpg" alt="打卡地图"></div>
    <div class="mv-cap"><b id="mvwk">WEEK 01 · 打卡</b><span id="mvcity">雅典 · ATHENS</span></div>
    <div class="mv-note" id="mvnote">卫城的石柱把影子拉得很长。</div>
    <div class="mv-hint">点击任意处关闭</div>
  </div>
</div>

<div class="hud">
  <div class="hud-pill">
    <button class="navbtn" id="prev" aria-label="上一页">
      <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>
    </button>
    <div class="counter" id="counter">封面</div>
    <button class="navbtn" id="next" aria-label="下一页">
      <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
    </button>
  </div>
</div>

<a class="backlink" href="neufire-lucky-infinite-route.html">← 返回学习地图</a>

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
const TOTAL = N + 4;             // 闭合封面 + 目录跨页 + 维也纳跨页 + 16 个打卡跨页 + 封底
const DUR = 880;

const pad = n => String(n).padStart(2,'0');
const book = document.getElementById('book');
const stage = document.getElementById('stage');
const counterEl = document.getElementById('counter');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const mapview = document.getElementById('mapview');
const mapcard = document.getElementById('mapcard');
const mvimg = document.getElementById('mvimg');
const mvwk = document.getElementById('mvwk');
const mvcity = document.getElementById('mvcity');
const mvnote = document.getElementById('mvnote');

/* ───────────────────────── 页面模板 ───────────────────────── */
function coverHTML(){
  return \`<div class="page cover-page">
    <img src="assets/ui/book-cover.jpg" alt="学习地图封面">
  </div>\`;
}
function weekLeftHTML(m, i){
  return \`<div class="page page-left">
    <img class="map-half" src="\${m.src}" alt="\${m.city} 地图">
    <div class="pl-top">LUCKY'S STUDY ATLAS</div>
    <div class="pl-cap">
      <div class="k">WEEK \${pad(i+1)} · 打卡</div>
      <b>\${m.cn}</b>
      <i>\${m.en} · \${m.country}</i>
      <small>\${m.sub}</small>
      <p>\${m.note}</p>
    </div>
  </div>\`;
}
function weekRightHTML(m, i){
  return \`<div class="page page-right">
    <img class="map-half" src="\${m.src}" alt="\${m.city} 地图">
    <div class="pr-stamp">打卡<b>\${pad(i+1)}</b></div>
    <div class="pr-foot">\${pad(i+1)} / \${pad(N)} · \${m.en}</div>
  </div>\`;
}
function endLeftHTML(){
  return \`<div class="page end-page">
    <div class="en">THE SEMESTER IS A JOURNEY</div>
    <div class="cn">学习地图</div>
    <div class="sub">— \${N} 座城市，慢慢翻完 —</div>
    <div class="sign">see you next term ✈︎</div>
  </div>\`;
}
function endRightHTML(){
  return \`<div class="page end-page">
    <div class="en">THANKS FOR WALKING WITH ME</div>
    <div class="cn">下一站见</div>
    <div class="es">LUCKY'S STUDY ATLAS</div>
  </div>\`;
}
function blankHTML(){
  return \`<div class="page blank-page"><span class="bk">LUCKY'S STUDY ATLAS</span></div>\`;
}

/* 复古目录跨页：两栏列出 16 周，点击直接翻到对应跨页 */
function tocItems(from, to){
  let s = '';
  for(let i = from; i < to; i++){
    const m = MAPS[i];
    s += \`<button class="toc-item" data-jump="\${i + 3}">
      <span class="ti-main"><b>\${m.cn}</b><i>\${m.en}</i></span>
      <span class="ti-dots"></span>
      <span class="ti-wk">\${pad(i + 1)}</span>
    </button>\`;
  }
  return s;
}
function tocLeftHTML(){
  return \`<div class="page toc-page">
    <div class="toc-top">
      <span class="toc-kicker">LUCKY'S STUDY ATLAS</span>
      <h2 class="toc-title">目录</h2>
      <span class="toc-sub">CONTENTS · 16 WEEKS</span>
      <span class="toc-rule"></span>
    </div>
    <div class="toc-list">\${tocItems(0, 8)}</div>
    <div class="toc-foot">点击任意一行 · 直接翻到那一周</div>
  </div>\`;
}
function tocRightHTML(){
  return \`<div class="page toc-page toc-page-right">
    <div class="toc-top small">
      <span class="toc-kicker">ONE COURSE · ONE ISLAND</span>
      <span class="toc-sub">WEEKLY MAPS · 09—16</span>
      <span class="toc-rule"></span>
    </div>
    <div class="toc-list">\${tocItems(8, 16)}</div>
    <div class="toc-foot">✦</div>
  </div>\`;
}

/* ───────────────────────── 组装书页 ───────────────────────── */
const leaves = [];
function addLeaf(front, back){
  const d = document.createElement('div');
  d.className = 'leaf';
  d.innerHTML = '<div class="face front">' + front + '</div><div class="face back">' + back + '</div>';
  book.appendChild(d);
  leaves.push(d);
}
addLeaf(coverHTML(), tocLeftHTML());
addLeaf(tocRightHTML(), weekLeftHTML(MAPS[14], 14));
addLeaf(weekRightHTML(MAPS[14], 14), weekLeftHTML(MAPS[0], 0));
for(let i = 0; i < N; i++){
  const back = i < N - 1 ? weekLeftHTML(MAPS[i+1], i+1) : endLeftHTML();
  addLeaf(weekRightHTML(MAPS[i], i), back);
}
addLeaf(endRightHTML(), blankHTML());

/* 明信片：夹在书里 */
const postcard = document.createElement('div');
postcard.className = 'postcard';
postcard.id = 'postcard';
postcard.title = '点击取出明信片';
postcard.innerHTML = \`<div class="pc-photo">
    <img id="pcimg" src="assets/maps/维也纳.jpg" alt="打卡地图">
    <span class="pc-stamp"><img id="pcstamp" src="assets/maps/维也纳.jpg" alt="地图邮票"></span>
  </div>
  <span class="pc-cap" id="pccap">WEEK 01 · 雅典</span>\`;
book.appendChild(postcard);

/* 目录书签丝带：常驻书口，点击直达目录跨页 */
const tocMark = document.createElement('button');
tocMark.className = 'bookmark';
tocMark.id = 'tocmark';
tocMark.type = 'button';
tocMark.textContent = '目录';
book.appendChild(tocMark);

const pcimg = document.getElementById('pcimg');
const pcstamp = document.getElementById('pcstamp');
const pccap = document.getElementById('pccap');

/* ───────────────────────── 状态 ───────────────────────── */
let cur = 0;
let flipping = false;
let mapOpen = false;
let cardOut = false;

function currentMapIndex(){
  if(cur === 0) return 0;
  if(cur === 1) return 14;   // 目录跨页：下一张翻开就是维也纳
  if(cur === 2) return 14;
  if(cur >= N + 3) return N - 1;
  return cur - 3;
}

function label(){
  if(cur === 0) return '封面 · COVER';
  if(cur === 1) return '目录 · CONTENTS';
  if(cur === 2) return '维也纳 · VIENNA';
  if(cur >= N + 3) return '封底 · END';
  return pad(cur - 2) + ' / ' + pad(N) + ' · ' + MAPS[cur-3].cn;
}

function syncPostcard(){
  const i = currentMapIndex();
  const m = MAPS[i];
  pcimg.src = m.src;
  pcstamp.src = m.src;
  pccap.textContent = 'WEEK ' + pad(i+1) + ' · ' + m.cn;
  if(mapOpen){
    mvimg.src = m.src;
    mvwk.textContent = 'WEEK ' + pad(i+1) + ' · 打卡';
    mvcity.textContent = m.cn + ' · ' + m.en;
    mvnote.textContent = m.note;
  }
}

function layout(){
  leaves.forEach((l,i)=>{
    const turned = i < cur;
    l.classList.toggle('turned', turned);
    l.style.zIndex = turned ? 100 + i : 2000 - i;
  });
  stage.classList.toggle('closed', cur === 0);
  stage.classList.toggle('toc', cur === 1);
  if(cur === 0 && cardOut){
    cardOut = false;
    postcard.classList.remove('out');
  }
  counterEl.textContent = label();
  prevBtn.disabled = cur <= 0;
  nextBtn.disabled = cur >= TOTAL - 1;
  syncPostcard();
}

function next(){
  if(flipping || cur >= TOTAL - 1) return;
  flipping = true;
  const lf = leaves[cur];
  lf.style.zIndex = 5000;
  lf.classList.add('turned');
  setTimeout(()=>{
    cur++;
    flipping = false;
    layout();
  }, DUR);
}

function prev(){
  if(flipping || cur <= 0) return;
  flipping = true;
  cur--;
  const lf = leaves[cur];
  lf.style.zIndex = 5000;
  lf.classList.remove('turned');
  setTimeout(()=>{
    flipping = false;
    layout();
  }, DUR);
}

function jump(n){
  document.body.classList.add('noanim');
  cur = n;
  layout();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    document.body.classList.remove('noanim');
  }));
}

/* ───────────────────────── 明信片 / 大图 ───────────────────────── */
postcard.addEventListener('pointerdown', e => e.stopPropagation());
postcard.addEventListener('pointerup', e => e.stopPropagation());
postcard.addEventListener('click', e => {
  e.stopPropagation();
  if(!cardOut){
    cardOut = true;
    postcard.classList.add('out');
    postcard.title = '再看一次地图';
    return;
  }
  openMap();
});

function openMap(){
  if(mapOpen) return;
  mapOpen = true;
  syncPostcard();
  mapview.classList.add('open');
  mapview.setAttribute('aria-hidden','false');
}
function closeMap(){
  if(!mapOpen) return;
  mapOpen = false;
  mapview.classList.remove('open');
  mapview.setAttribute('aria-hidden','true');
}
mapview.addEventListener('click', closeMap);
mapcard.addEventListener('click', e => e.stopPropagation());
document.getElementById('mvclose').addEventListener('click', closeMap);

/* ───────────────────────── 交互 ───────────────────────── */
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

/* 目录条目：点击直接跳到对应跨页 */
document.querySelectorAll('.toc-item').forEach(btn => {
  btn.addEventListener('pointerdown', e => e.stopPropagation());
  btn.addEventListener('pointerup', e => e.stopPropagation());
  btn.addEventListener('click', e => {
    e.stopPropagation();
    jump(parseInt(btn.dataset.jump, 10));
  });
});
tocMark.addEventListener('pointerdown', e => e.stopPropagation());
tocMark.addEventListener('pointerup', e => e.stopPropagation());
tocMark.addEventListener('click', e => {
  e.stopPropagation();
  if(cur === 1) return;
  if(cur === 0) next(); else jump(1);
});

let downX = 0, downY = 0, downT = 0;
stage.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; downT = Date.now(); });
stage.addEventListener('pointerup', e => {
  const dx = e.clientX - downX, dy = e.clientY - downY, dt = Date.now() - downT;
  if(Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)){ dx < 0 ? next() : prev(); return; }
  if(Math.abs(dx) < 8 && Math.abs(dy) < 8 && dt < 420 && !mapOpen){
    (e.clientX > window.innerWidth / 2) ? next() : prev();
  }
});

window.addEventListener('keydown', e => {
  if(e.key === 'Escape' && mapOpen){ closeMap(); return; }
  if(mapOpen) return;
  if(e.key === 'ArrowRight' || e.key === 'PageDown'){ e.preventDefault(); next(); }
  else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); prev(); }
});

/* ───────────────────────── 初始化（支持 ?p= 页码） ───────────────────────── */
let qs = location.search;
try{ if(!qs && parent && parent.location && parent.location.search) qs = parent.location.search; }catch(e){}
const pm = (qs.match(/[?&]p=(\\d+)/) || [])[1];
if(pm){
  jump(Math.max(0, Math.min(N, parseInt(pm,10) - 1)) + 3);
}else{
  document.body.classList.add('noanim');
  layout();
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('noanim')));
}
</script>
</body>
</html>
`;
