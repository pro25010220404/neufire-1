export default `﻿<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>旅游回忆录 · 翻翻乐</title>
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
  .pl-top{position:absolute;left:9.5%;top:7%;font-family:var(--serif);font-size:9px;
    font-weight:700;font-style:italic;letter-spacing:2.6px;color:#9d8b69}
  .pl-cap{position:absolute;left:9.5%;right:9.5%;bottom:7%}
  .pl-cap .k{font-family:var(--serif);font-style:italic;font-size:clamp(11px,1.95vh,13px);font-weight:700;
    letter-spacing:2.2px;color:var(--coral)}
  .pl-cap b{display:block;font-family:var(--serif-cn);font-size:clamp(29px,5.1vh,44px);
    font-weight:700;line-height:1.08;margin-top:5px;color:var(--ink)}
  .pl-cap i{display:block;font-style:normal;font-family:var(--serif);
    font-size:clamp(11px,1.95vh,13px);font-weight:700;letter-spacing:2.2px;color:var(--ink2);margin-top:4px}
  .pl-cap small{display:block;font-family:var(--serif-cn);font-size:clamp(12px,1.95vh,14px);
    color:var(--muted);margin-top:3px}
  .pl-cap p{margin-top:10px;padding-top:8px;border-top:1px dashed rgba(120,100,70,.35);
    font-family:var(--serif-cn);font-size:clamp(13px,2.2vh,16px);line-height:1.7;color:#5d4a30}

  /* 右侧页面：印章 + 页码 */
  .pr-stamp{position:absolute;top:8%;right:10%;width:clamp(44px,6.6vh,56px);height:clamp(44px,6.6vh,56px);
    border:2px solid rgba(178,58,51,.68);border-radius:50%;display:grid;place-items:center;text-align:center;
    font-family:var(--kai);font-size:clamp(9px,1.4vh,11px);line-height:1.1;color:rgba(178,58,51,.82);
    transform:rotate(-9deg);box-shadow:inset 0 0 0 3px rgba(178,58,51,.10)}
  .pr-stamp b{display:block;font-family:var(--serif);font-size:clamp(12px,2vh,15px)}
  .pr-foot{position:absolute;right:10%;bottom:8%;font-family:var(--serif);font-size:9px;
    font-style:italic;letter-spacing:2.2px;color:#a08a68}

  /* 封面页 */
  .cover-page{padding:0;background:#b99a72}
  .cover-page img{width:100%;height:100%;object-fit:cover;display:block}
  .cover-page .cover-memoir{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);z-index:2;padding:5px 15px;border:1px solid rgba(255,246,226,.35);border-radius:999px;background:rgba(38,30,20,.55);color:#f8ecd2;font-family:var(--serif-cn);font-size:clamp(9px,1.4vh,11px);letter-spacing:3px;white-space:nowrap;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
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
  .toc-kicker{font-family:var(--serif);font-style:italic;font-size:clamp(8px,1.3vh,10px);font-weight:600;
    letter-spacing:2.6px;color:#b08d5c;white-space:nowrap}
  .toc-title{margin:7px 0 1px;font-family:var(--serif-cn);font-size:clamp(30px,5.2vh,44px);font-weight:700;
    letter-spacing:8px;text-indent:8px;color:#2b2a4a;line-height:1.05}
  .toc-sub{font-family:var(--serif);font-style:italic;font-size:clamp(9px,1.4vh,11px);
    letter-spacing:2px;color:#8a7554}
  .toc-rule{position:relative;width:70%;height:1px;margin:11px 0 2px;
    background:linear-gradient(90deg,transparent,rgba(120,95,60,.55),transparent)}
  .toc-rule::after{content:"✦";position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);
    font-size:7px;color:var(--coral);background:linear-gradient(155deg,#fdf8eb,#f4e9d3);padding:0 6px}
  .toc-list{display:flex;flex-direction:column;justify-content:space-evenly;flex:1;margin-top:2px}
  .toc-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:var(--serif-cn);font-size:clamp(10px,1.6vh,13px);color:#9c8a6c;line-height:1.9}
  .toc-empty small{display:block;margin-top:6px;font-size:clamp(7px,1.1vh,9px);color:#b3a287;line-height:1.7}
  .toc-item{display:flex;align-items:baseline;gap:7px;width:100%;padding:4px 5px;border-radius:4px;
    text-align:left;transition:background .15s}
  .toc-item:hover{background:rgba(223,166,62,.14)}
  .ti-main{display:flex;align-items:baseline;gap:6px;min-width:0}
  .ti-main b{font-family:var(--serif-cn);font-size:clamp(13px,2.1vh,17px);font-weight:600;color:#2b2a4a;
    letter-spacing:.8px;white-space:nowrap}
  .ti-main i{font-family:var(--serif);font-style:italic;font-size:clamp(8px,1.3vh,10px);letter-spacing:.9px;
    color:#a4937a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ti-dots{flex:1;min-width:8px;height:1px;border-bottom:1px dotted rgba(120,95,60,.5);transform:translateY(-2px)}
  .ti-wk{font-family:var(--serif);font-style:italic;font-size:clamp(13px,2.1vh,17px);font-weight:700;
    color:var(--coral);letter-spacing:.5px}
  .toc-item:hover .ti-main b,.toc-item:hover .ti-wk{color:#8f2c27}
  .toc-foot{margin-top:4px;text-align:center;font-family:var(--serif-cn);font-size:clamp(8.5px,1.3vh,10px);
    letter-spacing:1.2px;color:#a08a68}
  .toc-page-right .toc-top{padding-top:clamp(14px,3.6vh,34px)}
  .toc-page-right .toc-rule{width:58%}

  /* ── 未到达的周（锁定页） ── */
  .locked-page{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10%;
    background:repeating-linear-gradient(45deg,rgba(120,100,70,.035) 0 10px,transparent 10px 22px),linear-gradient(155deg,#f8f1e1,#efe3cb)}
  .locked-page .lock-mark{font-family:var(--serif);font-style:italic;font-size:clamp(7px,1.1vh,9px);font-weight:700;letter-spacing:3px;color:#b09a78;border:1px dashed rgba(140,115,80,.55);border-radius:3px;padding:3px 9px}
  .locked-page b{font-family:var(--serif-cn);font-size:clamp(16px,2.8vh,24px);font-weight:600;color:#7c6c52;margin-top:14px;letter-spacing:1px}
  .locked-page p{font-family:var(--serif-cn);font-size:clamp(8px,1.3vh,10px);color:#a08e72;margin-top:8px;line-height:1.7;letter-spacing:.5px}
  .toc-item.locked{opacity:.42;cursor:not-allowed}
  .toc-item.locked:hover{background:transparent}
  .toc-item.locked .ti-main b,.toc-item.locked .ti-wk{color:#9c8d74}

  /* ── 学习画像跨页 ── */
  .profile-page{display:flex;flex-direction:column;padding:8% 10% 7%;background:linear-gradient(165deg,#fdf8ec,#f4e7cf)}
  .pf-kicker{font-family:var(--serif);font-style:italic;font-size:clamp(8px,1.3vh,10px);font-weight:600;letter-spacing:2.2px;color:#b08d5c}
  .pf-title{margin:6px 0 2px;font-family:var(--serif-cn);font-size:clamp(26px,4.4vh,36px);font-weight:700;letter-spacing:4px;color:#2b2a4a}
  .pf-features{display:flex;flex-direction:column;gap:clamp(5px,1vh,9px);margin-top:clamp(8px,1.6vh,14px)}
  .pf-feature{display:flex;align-items:flex-start;gap:8px;padding:7px 9px;border-radius:6px;background:rgba(255,250,240,.55);border:1px solid rgba(120,95,60,.16)}
  .pf-feature>span{flex:0 0 auto;font-size:clamp(14px,2.2vh,19px);line-height:1.2}
  .pf-feature b{display:block;font-family:var(--serif-cn);font-size:clamp(12px,1.9vh,15px);font-weight:700;color:#3d3a5e}
  .pf-feature p{margin:1px 0 0;font-size:clamp(9px,1.45vh,11px);line-height:1.5;color:#7c6a4e}
  .pf-note{margin-top:auto;padding-top:8px;font-family:var(--serif-cn);font-size:clamp(8.5px,1.35vh,10px);line-height:1.7;color:#8a7554;border-top:1px dashed rgba(120,95,60,.25)}
  .pf-mastery{display:flex;flex-direction:column;gap:clamp(5px,1vh,9px);margin-top:clamp(8px,1.6vh,14px)}
  .pf-m-row{display:flex;align-items:center;gap:7px}
  .pf-m-row span{flex:0 0 78px;font-family:var(--serif-cn);font-size:clamp(10px,1.5vh,12px);color:#5c4a2e;white-space:nowrap}
  .pf-m-row b{flex:0 0 38px;text-align:right;font-family:var(--serif);font-style:italic;font-size:clamp(10px,1.5vh,12px);color:var(--coral)}
  .pf-bar{flex:1;height:clamp(5px,.9vh,7px);border-radius:99px;background:rgba(120,95,60,.14);border:1px solid rgba(120,95,60,.16);overflow:hidden}
  .pf-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#dda63e,#a7513f)}
  .pf-link{margin-top:auto;align-self:flex-start;height:clamp(26px,4.1vh,33px);padding:0 14px;border-radius:6px;border:1.3px solid #8f6a3a;background:linear-gradient(135deg,#fff9e8,#f1cf83);font-family:var(--serif-cn);font-size:clamp(10px,1.45vh,11.5px);font-weight:700;color:#3d2a15;box-shadow:1.5px 2px 0 rgba(43,42,74,.12)}
  .pf-link:hover{background:#fff3cf}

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

  /* ── 学习画像飞纸 ── */
  .pp-mask{position:fixed;inset:0;z-index:6000;display:none;align-items:center;justify-content:center;padding:24px;background:rgba(28,20,12,.46);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0}
  .pp-mask.open{display:flex}
  .pp-paper{position:relative;width:min(880px,86vw);max-height:82vh;overflow:auto;padding:30px 38px 32px;
    background:
      repeating-linear-gradient(0deg,rgba(120,90,50,.025) 0 1px,transparent 1px 4px),
      radial-gradient(circle at 16% 10%,rgba(255,255,255,.75),transparent 55%),
      linear-gradient(170deg,#fffaf0,#f5e8d0);
    border:1px solid rgba(120,90,50,.5);border-radius:3px;
    box-shadow:0 30px 60px rgba(30,20,10,.45),0 3px 0 rgba(120,90,50,.15);
    transform-origin:50% 50%;will-change:transform,opacity}
  .pp-paper::before{content:"";position:absolute;inset:10px;border:1px solid rgba(120,90,50,.25);pointer-events:none}
  .pp-close{position:absolute;right:12px;top:10px;z-index:3;width:32px;height:32px;border-radius:50%;background:rgba(255,250,240,.9);border:1.3px solid rgba(90,70,40,.4);font-size:19px;line-height:1;color:#4a3a24;cursor:pointer;box-shadow:0 4px 10px rgba(30,20,10,.18)}
  .pp-kicker{font-family:var(--serif);font-style:italic;font-size:10px;font-weight:700;letter-spacing:3px;color:var(--coral)}
  .pp-paper h2{margin:6px 0 2px;font-family:var(--serif-cn);font-size:clamp(28px,4.2vh,40px);font-weight:700;letter-spacing:5px;color:var(--ink)}
  .pp-sub{font-family:var(--serif-cn);font-size:12px;color:var(--muted);line-height:1.6}
  .pp-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:18px}
  .pp-grid h3{font-family:var(--serif-cn);font-size:16px;font-weight:700;letter-spacing:2px;color:#3d3a5e;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid rgba(120,90,50,.2)}
  .pp-features{display:flex;flex-direction:column;gap:10px}
  .pp-feature{display:flex;gap:10px;padding:8px 10px;border:1px solid rgba(120,90,50,.18);border-radius:8px;background:rgba(255,250,240,.55)}
  .pp-feature>span{font-size:20px;line-height:1.2;flex:0 0 auto}
  .pp-feature b{display:block;font-family:var(--serif-cn);font-size:13px;font-weight:700;color:#3d3a5e}
  .pp-feature p{margin:2px 0 0;font-size:10.5px;line-height:1.55;color:#7c6a4e}
  .pp-mastery .pp-radar{display:flex;justify-content:center;margin-bottom:8px}
  .pp-radar svg{width:190px;height:auto;overflow:visible}
  .pp-bars{display:flex;flex-direction:column;gap:6px}
  .pp-bar-row{display:flex;align-items:center;gap:8px}
  .pp-bar-row span{flex:0 0 78px;font-family:var(--serif-cn);font-size:10px;color:#5c4a2e;white-space:nowrap}
  .pp-bar-row b{flex:0 0 36px;text-align:right;font-family:var(--serif);font-style:italic;font-size:10px;color:var(--coral)}
  .pp-bar{flex:1;height:7px;border-radius:99px;background:rgba(120,95,60,.14);border:1px solid rgba(120,95,60,.16);overflow:hidden}
  .pp-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#dda63e,#a7513f)}
  .pp-note{margin:18px 0 0;padding-top:12px;border-top:1px dashed rgba(120,90,50,.25);font-family:var(--serif-cn);font-size:10.5px;line-height:1.7;color:#8a7554}
  .pp-note b{color:var(--coral)}
  .pp-seal{position:absolute;right:26px;bottom:22px;width:58px;height:58px;border-radius:8px;display:grid;place-items:center;text-align:center;background:linear-gradient(145deg,#cb4d42,#8f2c27);border:2px solid rgba(255,246,226,.4);color:#fff6e2;font-family:var(--serif-cn);font-size:13px;line-height:1.25;letter-spacing:2px;transform:rotate(-6deg);box-shadow:0 3px 8px rgba(80,20,16,.3)}
  @media (max-width:760px){.pp-grid{grid-template-columns:1fr}.pp-paper{width:92vw;padding:24px 18px}.pp-bar-row span{flex-basis:66px}}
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
  <span>Travel Memoir</span>
  <small>旅游回忆录</small>
</div>

<div class="stage closed" id="stage">
  <div class="book-shadow"></div>
  <div class="book" id="book"></div>
</div>

<div class="mapview" id="mapview" aria-hidden="true">
  <div class="mapview-card" id="mapcard">
    <button class="mv-x" id="mvclose" aria-label="关闭">×</button>
    <div class="mv-photo"><img id="mvimg" src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/维也纳.jpg" alt="打卡地图"></div>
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

<div class="pp-mask" id="ppMask" aria-hidden="true">
  <div class="pp-paper" id="ppPaper"></div>
</div>

<script src="_vendor/gsap.min.js"></script>
<script>
/* ───────────────────────── 数据：一学期 16 个打卡地图 ───────────────────────── */
const MAPS = [
  { cn:'修仙',   city:'修仙界', en:'IMMORTAL REALM', country:'云海',      sub:'山门与丹霞',       src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/修仙.png',
    note:'云海之上，山门初开，丹霞把天都染成了赤金。' },
  { cn:'魔法',   city:'魔法界', en:'ARCANE REALM',   country:'星界',      sub:'法师与浮空城',     src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/魔法.png',
    note:'浮空城的钟声里，藏着一条会发光的咒语。' },
  { cn:'首尔',   city:'首尔',   en:'SEOUL',          country:'KOREA',     sub:'古宫与汉江',       src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/首尔.png',
    note:'从景福宫的石墙，一路走到汉江的风里。' },
  { cn:'雅典',   city:'雅典',   en:'ATHENS',         country:'GREECE',    sub:'卫城与爱琴海',     src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/雅典.png',
    note:'卫城的石柱把影子拉得很长，爱琴海蓝得发亮。' },
  { cn:'巴黎',   city:'巴黎',   en:'PARIS',          country:'FRANCE',    sub:'塞纳河与左岸手账', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/巴黎.jpg',
    note:'塞纳河边吹风，左岸的咖啡馆把这页手账写满了。' },
  { cn:'川西',   city:'川西',   en:'WEST SICHUAN',   country:'CHINA',     sub:'雪山海子与彩林',   src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/川西.jpg',
    note:'雪山、海子和彩林，一路都是明信片。' },
  { cn:'伦敦',   city:'伦敦',   en:'LONDON',         country:'UK',        sub:'红色巴士与泰晤士河', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/伦敦.jpg',
    note:'红色巴士驶过泰晤士河，雾气里都是故事。' },
  { cn:'悉尼',   city:'悉尼',   en:'SYDNEY',         country:'AUSTRALIA', sub:'歌剧院与海港风',   src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/悉尼.jpg',
    note:'歌剧院的白色贝壳，和海港咸咸的风。' },
  { cn:'冰岛',   city:'冰岛',   en:'ICELAND',        country:'ICELAND',   sub:'冰湖与极光',       src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/冰岛.jpg',
    note:'冰川与极光之间，世界安静得只剩心跳。' },
  { cn:'旧金山', city:'旧金山', en:'SAN FRANCISCO',  country:'USA',       sub:'金门大桥与叮叮车', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/旧金山.jpg',
    note:'金门大桥的红，叮叮车摇过整条街。' },
  { cn:'青岛',   city:'青岛',   en:'QINGDAO',        country:'CHINA',     sub:'红瓦绿树与海风',   src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/青岛.jpg',
    note:'红瓦绿树，啤酒泡沫和海风一起上桌。' },
  { cn:'威海',   city:'威海',   en:'WEIHAI',         country:'CHINA',     sub:'雪后灯塔与海',     src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/威海.jpg',
    note:'雪落灯塔，海面白得像一张没写完的信纸。' },
  { cn:'夏威夷', city:'夏威夷', en:'HAWAII',         country:'USA',       sub:'威基基落日与海湾', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/夏威夷.jpg',
    note:'威基基的落日，把海浪染成了橘子汽水。' },
  { cn:'游乐园', city:'游乐园', en:'AMUSEMENT PARK', country:'DREAMLAND', sub:'城堡、木马与烟花', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/游乐园.jpg',
    note:'旋转木马转啊转，烟花在城堡上开成了花。' },
  { cn:'维也纳', city:'维也纳', en:'VIENNA',         country:'AUSTRIA',   sub:'夜色、马车与圆舞曲', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/维也纳.jpg',
    note:'夜色的马车，载着圆舞曲慢慢地走。' },
  { cn:'佛罗伦萨', city:'佛罗伦萨', en:'FLORENCE',  country:'ITALY',     sub:'红顶、钟楼与落日', src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/佛罗伦萨.jpg',
    note:'红顶钟楼在落日里，像一幅文艺复兴的画。' },
];

let savedAtlas = {};
try{ savedAtlas = JSON.parse(localStorage.getItem('lucky-weekly-atlas-v1') || '{}'); }catch(e){}
const curWeek = Number.isInteger(savedAtlas.weekNo) && savedAtlas.weekNo > 0 ? savedAtlas.weekNo : 1;
const doneDays = Array.isArray(savedAtlas.doneDays) ? savedAtlas.doneDays : [];

/* 优先使用首页打卡时记录的旅行回忆（按打卡地图顺序） */
const BOOK = (() => {
  let memoir = [];
  try{ memoir = JSON.parse(localStorage.getItem('lucky-travel-memoir-v1') || '[]'); }catch(e){}
  if(Array.isArray(memoir) && memoir.length){
    return memoir
      .filter(e => e && Number.isInteger(e.week))
      .sort((a,b) => a.week - b.week)
      .map(e => ({
        wk: e.week - 1,
        m: { cn:e.cn, city:e.city, en:e.en, country:e.country, sub:e.sub, src:e.src, note:e.note }
      }));
  }
  const completedWeeks = [];
  for(let i = 0; i < curWeek - 1 && i < MAPS.length; i++) completedWeeks.push(i);
  if(doneDays.length > 0 && curWeek - 1 < MAPS.length) completedWeeks.push(curWeek - 1);
  return completedWeeks.map(wk => ({ m: MAPS[wk % MAPS.length], wk }));
})();
const N = BOOK.length;
const TOTAL = N + 3;             // 封面 + 目录 + N 个已打卡跨页 + 学习画像 + 封底

const PROFILE_FEATURES = [
  { emoji:'🌙', title:'专注高峰', text:'19:00 – 22:00 效率最高，适合攻克难题' },
  { emoji:'🎨', title:'学习风格', text:'视觉 + 动手实践型，偏好图解与代码实操' },
  { emoji:'🌱', title:'学习节奏', text:'稳定推进，日均专注 2.4 小时' },
  { emoji:'🔁', title:'复习习惯', text:'每周日晚回顾错题，平均 1 次 / 周' }
];
const PROFILE_MASTERY = [
  ['链表与树',82],['图与最短路径',68],['文献阅读',90],
  ['实验设计',76],['学术写作',72],['代码实现',85]
];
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
    <img src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/ui/book-cover.jpg" alt="旅游回忆录封面">
    <span class="cover-memoir">旅游回忆录 · TRAVEL MEMOIR</span>
  </div>\`;
}
function weekLeftHTML(entry){
  const { m, wk } = entry;
  return \`<div class="page page-left">
    <img class="map-half" src="\${m.src}" alt="\${m.city} 地图">
    <div class="pl-top">LUCKY'S TRAVEL MEMOIR</div>
    <div class="pl-cap">
      <div class="k">WEEK \${pad(wk+1)} · 打卡</div>
      <b>\${m.cn}</b>
      <i>\${m.en} · \${m.country}</i>
      <small>\${m.sub}</small>
      <p>\${m.note}</p>
    </div>
  </div>\`;
}
function weekRightHTML(entry){
  const { m, wk } = entry;
  return \`<div class="page page-right">
    <img class="map-half" src="\${m.src}" alt="\${m.city} 地图">
    <div class="pr-stamp">打卡<b>\${pad(wk+1)}</b></div>
    <div class="pr-foot">\${pad(wk+1)} / 16 · \${m.en}</div>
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
  return \`<div class="page blank-page"><span class="bk">LUCKY'S TRAVEL MEMOIR</span></div>\`;
}
function profileLeftHTML(){
  return \`<div class="page profile-page profile-left">
    <div class="pf-kicker">LEARNING PROFILE · 学习画像联动</div>
    <h2 class="pf-title">学习特征</h2>
    <div class="pf-features">
      \${PROFILE_FEATURES.map(f=>\`<div class="pf-feature"><span>\${f.emoji}</span><div><b>\${f.title}</b><p>\${f.text}</p></div></div>\`).join('')}
    </div>
    <p class="pf-note">最近三周任务平均得分 87 分，比学期初提升 9 分。</p>
  </div>\`;
}
function profileRightHTML(){
  return \`<div class="page profile-page profile-right">
    <div class="pf-kicker">KNOWLEDGE MASTERY</div>
    <h2 class="pf-title">知识点掌握度</h2>
    <div class="pf-mastery">
      \${PROFILE_MASTERY.map(([name,v])=>\`<div class="pf-m-row"><span>\${name}</span><div class="pf-bar"><i style="width:\${v}%"></i></div><b>\${v}%</b></div>\`).join('')}
    </div>
    <button class="pf-link" onclick="openProfilePaper()">查看完整学习画像 →</button>
    <p class="pf-note">只翻你已经打卡过的日子 · 和学习画像一起回看这一路。</p>
  </div>\`;
}
function radarSvg(items){
  const cx = 110, cy = 98, R = 66, n = items.length;
  const pt = (i, r) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  let grid = '';
  for(let ring = 1; ring <= 4; ring++){
    const pts = items.map((_, i) => pt(i, R * ring / 4).join(',')).join(' ');
    grid += \`<polygon points="\${pts}" fill="none" stroke="rgba(120,90,50,.22)" stroke-width=".8"/>\`;
  }
  let axes = '';
  items.forEach((_, i) => {
    const [x, y] = pt(i, R);
    axes += \`<line x1="\${cx}" y1="\${cy}" x2="\${x}" y2="\${y}" stroke="rgba(120,90,50,.28)" stroke-width=".8"/>\`;
  });
  const poly = items.map((it, i) => pt(i, R * it[1] / 100).join(',')).join(' ');
  const dots = items.map((it, i) => {
    const [x, y] = pt(i, R * it[1] / 100);
    return \`<circle cx="\${x}" cy="\${y}" r="2.4" fill="#b23a33"/>\`;
  }).join('');
  return \`<svg viewBox="0 0 220 196">\${grid}\${axes}<polygon points="\${poly}" fill="rgba(178,58,51,.18)" stroke="#b23a33" stroke-width="1.4"/>\${dots}</svg>\`;
}

function profilePaperHTML(){
  return \`
    <button class="pp-close" type="button" onclick="closeProfilePaper()">×</button>
    <div class="pp-kicker">LEARNING PROFILE · 学习画像</div>
    <h2>学习画像</h2>
    <p class="pp-sub">课程完成、掌握情况与学习特征，一页看懂本学期的你。</p>
    <div class="pp-grid">
      <section class="pp-features">
        <h3>学习特征</h3>
        \${PROFILE_FEATURES.map(f => \`<div class="pp-feature"><span>\${f.emoji}</span><div><b>\${f.title}</b><p>\${f.text}</p></div></div>\`).join('')}
      </section>
      <section class="pp-mastery">
        <h3>知识点掌握度</h3>
        <div class="pp-radar">\${radarSvg(PROFILE_MASTERY)}</div>
        <div class="pp-bars">
          \${PROFILE_MASTERY.map(([n, v]) => \`<div class="pp-bar-row"><span>\${n}</span><div class="pp-bar"><i style="width:\${v}%"></i></div><b>\${v}%</b></div>\`).join('')}
        </div>
      </section>
    </div>
    <p class="pp-note"><b>AI 观察</b>　最近三周任务平均得分 87 分，比学期初提升 9 分；图论与实验设计是当前短板。</p>
    <span class="pp-seal">学习<br>画像</span>
  \`;
}

function openProfilePaper(){
  const mask = document.getElementById('ppMask');
  const paper = document.getElementById('ppPaper');
  if(!mask || !paper) return;
  if(!paper.innerHTML.trim()) paper.innerHTML = profilePaperHTML();
  mask.classList.add('open');
  const g = window.gsap;
  if(!g){ mask.style.opacity = 1; return; }
  const bookEl = document.getElementById('book');
  const br = bookEl.getBoundingClientRect();
  const ox = br.left + br.width / 2 - innerWidth / 2;
  const oy = br.top + br.height / 2 - innerHeight / 2;
  g.killTweensOf([mask, paper]);
  g.fromTo(mask, {opacity:0}, {opacity:1, duration:.35, ease:'power1.out'});
  g.fromTo(paper,
    {x:ox, y:oy, scale:.1, rotation:-14, opacity:.15, rotateY:-32, transformPerspective:1200},
    {x:0, y:0, scale:1, rotation:0, opacity:1, rotateY:0, duration:1.05, ease:'power3.out'});
}

function closeProfilePaper(){
  const mask = document.getElementById('ppMask');
  const paper = document.getElementById('ppPaper');
  if(!mask || !paper) return;
  const g = window.gsap;
  if(!g){ mask.classList.remove('open'); mask.style.opacity = 0; return; }
  g.killTweensOf([mask, paper]);
  g.to(paper, {scale:.12, rotation:12, rotateY:24, opacity:0, duration:.45, ease:'power2.in'});
  g.to(mask, {opacity:0, duration:.4, delay:.12, onComplete:() => {
    mask.classList.remove('open');
    paper.style.transform = '';
    paper.style.opacity = '';
  }});
}
window.openProfilePaper = openProfilePaper;
window.closeProfilePaper = closeProfilePaper;
document.getElementById('ppMask').addEventListener('click', e => {
  if(e.target && e.target.id === 'ppMask') closeProfilePaper();
});

/* 复古目录跨页：按打卡顺序列出已收录的地图，最后是学习画像 */
function tocItemHTML(label, sub, jump, mark){
  return \`<button class="toc-item" data-jump="\${jump}">
    <span class="ti-main"><b>\${label}</b><i>\${sub}</i></span>
    <span class="ti-dots"></span>
    <span class="ti-wk">\${mark}</span>
  </button>\`;
}
function tocLeftHTML(){
  const half = Math.ceil(BOOK.length / 2);
  const items = BOOK.slice(0, half).map((e, i) => tocItemHTML(e.m.cn, e.m.en, i + 2, pad(e.wk + 1))).join('');
  return \`<div class="page toc-page">
    <div class="toc-top">
      <span class="toc-kicker">LUCKY'S TRAVEL MEMOIR</span>
      <h2 class="toc-title">目录</h2>
      <span class="toc-sub">CONTENTS · \${BOOK.length} 个打卡地图</span>
      <span class="toc-rule"></span>
    </div>
    <div class="toc-list">\${items || \`<div class="toc-empty">还没有打卡地图<br><small>完成第一次打卡后，地图会写进这本回忆录</small></div>\`}</div>
    <div class="toc-foot">点击任意一行 · 直接翻到那一页</div>
  </div>\`;
}
function tocRightHTML(){
  const half = Math.ceil(BOOK.length / 2);
  const items = BOOK.slice(half).map((e, i) => tocItemHTML(e.m.cn, e.m.en, i + half + 2, pad(e.wk + 1))).join('');
  return \`<div class="page toc-page toc-page-right">
    <div class="toc-top small">
      <span class="toc-kicker">MEMORIES & PROFILE</span>
      <span class="toc-sub">打卡之后的你</span>
      <span class="toc-rule"></span>
    </div>
    <div class="toc-list">\${items}\${tocItemHTML('学习画像', 'LEARNING PROFILE · 技能画像', N + 2, '✦')}</div>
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
if(N > 0){
  addLeaf(tocRightHTML(), weekLeftHTML(BOOK[0]));
  for(let i = 0; i < N; i++){
    const back = i < N - 1 ? weekLeftHTML(BOOK[i+1]) : profileLeftHTML();
    addLeaf(weekRightHTML(BOOK[i]), back);
  }
} else {
  addLeaf(tocRightHTML(), profileLeftHTML());
}
addLeaf(profileRightHTML(), blankHTML());

/* 明信片：夹在书里 */
const postcard = document.createElement('div');
postcard.className = 'postcard';
postcard.id = 'postcard';
postcard.title = '点击取出明信片';
postcard.innerHTML = \`<div class="pc-photo">
    <img id="pcimg" src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/维也纳.jpg" alt="打卡地图">
    <span class="pc-stamp"><img id="pcstamp" src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/maps/维也纳.jpg" alt="地图邮票"></span>
  </div>
  <span class="pc-cap" id="pccap">WEEK 01 · 雅典</span>\`;
if(!N) postcard.style.display = 'none';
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
  if(!N) return -1;
  if(cur <= 1) return 0;
  if(cur >= N + 2) return N - 1;
  return cur - 2;
}

function label(){
  if(cur === 0) return '封面 · COVER';
  if(cur === 1) return '目录 · CONTENTS';
  if(!N || cur >= N + 2) return '学习画像 · PROFILE';
  const e = BOOK[cur - 2];
  return pad(e.wk + 1) + ' / 16 · ' + e.m.cn;
}

function syncPostcard(){
  const i = currentMapIndex();
  const entry = i >= 0 ? BOOK[i] : null;
  const m = entry ? entry.m : MAPS[0];
  pcimg.src = m.src;
  pcstamp.src = m.src;
  pccap.textContent = entry ? 'WEEK ' + pad(entry.wk + 1) + ' · ' + m.cn : '还没有打卡地图';
  if(mapOpen && entry){
    mvimg.src = m.src;
    mvwk.textContent = 'WEEK ' + pad(entry.wk + 1) + ' · 打卡';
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
    if(btn.dataset.locked === '1') return;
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
