export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · 搭子空间</title>
<script src="_vendor/vue.global.prod.js"></script>
<style>
  :root{
    --paper:#f4e8d2; --paper-2:#ead9bc; --paper-3:#fdf7e9;
    --ink:#2b2a4a; --ink-2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --coral:#b23a33; --coral-2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --latin:'Segoe UI','Inter',sans-serif; --hand:'Segoe Print','Comic Sans MS',cursive;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{min-height:100%}
  body{font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;color:var(--ink);
    background:radial-gradient(900px 560px at 80% -8%,#fbf3e2 0%,rgba(251,243,226,0) 60%),#f4e8d2;
    min-height:100vh;-webkit-font-smoothing:antialiased}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  svg{display:block}
  [v-cloak]{display:none!important}

  /* ===== 与放学地图一致的深色页眉 ===== */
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

  /* ===== 房间场景 ===== */
  .room{position:relative;height:100vh;min-height:620px;overflow:hidden;background:#f2e5cb}
  .scene{position:absolute;inset:0}
  .room-art{position:absolute;inset:0;width:100%;height:100%;display:block}
  .grain{position:absolute;inset:0;pointer-events:none;z-index:2;opacity:.13;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}

  /* 顶部钱袋 */
  .wallet{position:absolute;top:15px;left:50%;transform:translateX(-50%);display:flex;gap:8px;z-index:8}
  .coin{display:flex;align-items:center;gap:5px;height:29px;padding:0 10px 0 4px;background:rgba(253,247,233,.95);border:1.4px solid var(--ink);border-radius:999px;font-size:7.5px;font-weight:800;color:var(--ink-2);box-shadow:2px 2px 0 rgba(43,42,74,.13)}
  .coin i{font-style:normal;width:21px;height:21px;border-radius:50%;background:#f6e9c8;display:grid;place-items:center;font-size:10px}
  .coin b{font-family:var(--latin);color:var(--coral-2);font-size:9px;margin-left:1px}

  /* ===== 左右手绘面板 ===== */
  .panel{position:absolute;z-index:12;background:linear-gradient(175deg,#fdf8ec,#f2e4c9);border:1.6px solid var(--ink);border-radius:14px;box-shadow:6px 7px 0 rgba(43,42,74,.14),0 18px 34px rgba(58,40,20,.16);padding:13px 13px 12px}
  .panel::before{content:"";position:absolute;top:-7px;left:50%;width:76px;height:15px;transform:translateX(-50%) rotate(-2deg);background:rgba(223,166,62,.42);border:1px solid rgba(43,42,74,.18);border-radius:2px;box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
  .panel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;margin-bottom:9px;border-bottom:1.4px dashed rgba(43,42,74,.18)}
  .panel-title{font-family:var(--kai);font-size:15px;font-weight:800;letter-spacing:.04em;color:var(--ink);display:flex;align-items:center;gap:6px}
  .panel-title i{font-style:normal;width:16px;height:16px;border-radius:50%;background:#f6e9c8;border:1.2px solid #d9bf88;display:grid;place-items:center;font-size:8px}
  .panel-soft{font-family:var(--latin);font-size:6.8px;color:var(--faint);letter-spacing:.4px}

  .roster{left:24px;top:24px;width:252px;max-height:calc(100% - 48px);display:flex;flex-direction:column;transform:rotate(-.35deg)}
  .roster-list{overflow-y:auto;min-height:0;padding-right:1px}
  .roster-list::-webkit-scrollbar{width:4px}
  .roster-list::-webkit-scrollbar-thumb{background:rgba(43,42,74,.2);border-radius:999px}
  .buddy-item{width:100%;display:flex;align-items:center;gap:8px;text-align:left;padding:7px;border-radius:9px;border:1.5px solid transparent;position:relative;transition:.15s;background:none}
  .buddy-item:hover{background:rgba(255,250,240,.55)}
  .buddy-item.on{background:linear-gradient(135deg,#f8e9c8,#f4dfb7);border-color:var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.15)}
  .buddy-ava{width:38px;height:38px;border-radius:50%;background:var(--paper-3);border:1.5px solid #d9c6a8;display:grid;place-items:center;flex:0 0 auto;overflow:hidden}
  .buddy-ava svg{width:31px;height:31px}
  .buddy-meta{flex:1;min-width:0}
  .buddy-meta b{display:block;font-size:10px;font-weight:800;color:var(--ink-2)}
  .buddy-meta small{display:block;font-size:6.8px;color:var(--muted);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .stars{display:flex;gap:1px;margin-top:2px;font-size:7px;line-height:1;color:#d8c6a6}
  .stars .on{color:var(--mustard)}
  .buddy-dot{width:6px;height:6px;border-radius:50%;background:var(--olive);flex:0 0 auto;box-shadow:0 0 0 2px rgba(111,143,95,.18)}
  .buddy-dot.pending{background:var(--coral);box-shadow:0 0 0 2px rgba(178,58,51,.16)}
  .buddy-dot.studying{background:var(--mustard);box-shadow:0 0 0 2px rgba(223,166,62,.18)}

  .bind-area{margin-top:8px;padding-top:8px;border-top:1.4px dashed rgba(43,42,74,.14)}
  .add-buddy{width:100%;height:34px;border:1.5px dashed rgba(43,42,74,.45);border-radius:8px;font-size:8.5px;font-weight:800;color:var(--ink-2);background:rgba(255,250,240,.45)}
  .add-buddy:hover{background:rgba(255,250,240,.85)}
  .bind-row{display:flex;gap:5px}
  .bind-row input{flex:1;min-width:0;height:32px;border:1.5px solid #d9c6a8;border-radius:7px;background:var(--paper-3);padding:0 8px;font-size:9px;color:var(--ink);outline:none}
  .bind-row input:focus{border-color:var(--coral)}
  .bind-row button{height:32px;padding:0 10px;border-radius:7px;border:1.5px solid var(--ink);background:linear-gradient(135deg,#f6d58a,#dfa63e);font-size:8.5px;font-weight:800;color:var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.13);white-space:nowrap}
  .bind-msg{font-size:7.5px;color:var(--coral-2);margin-top:5px;line-height:1.4}
  .bind-cancel{display:block;font-size:7px;color:var(--faint);margin:4px auto 0;text-decoration:underline}
  .bind-tip{font-size:6.6px;color:var(--faint);margin-top:7px;text-align:center;letter-spacing:.2px}

  .info{right:24px;top:24px;width:288px;max-height:calc(100% - 48px);overflow-y:auto;transform:rotate(.35deg)}
  .info::-webkit-scrollbar{width:4px}
  .info::-webkit-scrollbar-thumb{background:rgba(43,42,74,.2);border-radius:999px}
  .info-hero{display:flex;align-items:center;gap:9px;margin-bottom:9px}
  .info-ava{width:46px;height:46px;border-radius:50%;background:var(--paper-3);border:1.6px solid var(--ink);display:grid;place-items:center;flex:0 0 auto}
  .info-ava svg{width:38px;height:38px}
  .info-main{flex:1;min-width:0}
  .info-main b{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:900;color:var(--ink)}
  .info-main b i{font-style:normal;font-size:6px;font-weight:700;color:var(--coral-2);border:1px solid rgba(178,58,51,.35);border-radius:4px;padding:1px 4px}
  .info-main small{display:block;font-size:7px;color:var(--muted);margin-top:2px}
  .info-stars{font-size:8px;margin-top:3px}
  .heart-chip{display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fbe8d9;border:1.4px solid rgba(178,58,51,.3);border-radius:9px;padding:4px 7px;color:var(--coral-2);font-size:7px;font-weight:800;line-height:1.2;flex:0 0 auto}
  .heart-chip b{font-family:var(--latin);font-size:10px}

  .section{margin-top:9px}
  .sec-label{display:flex;justify-content:space-between;align-items:center;font-size:8.5px;font-weight:800;color:var(--ink-2);margin-bottom:5px}
  .sec-label span{font-family:var(--latin);font-size:7px;color:var(--faint);font-weight:700}
  .bar{height:9px;border-radius:999px;background:#e9d9bf;border:1.4px solid #d8c4a4;overflow:hidden;box-shadow:inset 0 1px 2px rgba(80,60,30,.08)}
  .bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#e8bf6a,#c07b5a);transition:width .4s}
  .sec-meta{display:flex;justify-content:space-between;font-size:6.8px;color:var(--faint);margin-top:3px}
  .sec-meta b{color:var(--coral-2)}
  .mood-row{display:flex;align-items:center;gap:7px}
  .mood-emoji{width:28px;height:28px;border-radius:50%;background:#f6e9c8;border:1.4px solid #d9bf88;display:grid;place-items:center;font-size:14px;flex:0 0 auto}
  .mood-row .bar{flex:1}
  .gift-btn{width:26px;height:26px;border-radius:7px;border:1.3px solid #d9bf88;background:#f6e9c8;display:grid;place-items:center;font-size:12px;flex:0 0 auto}
  .gift-btn:hover{background:#fbe8bf}
  .mood-note{font-size:7px;color:var(--muted);line-height:1.5;margin-top:5px;padding-left:1px}
  .abilities{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
  .ability{background:rgba(255,250,240,.55);border:1.3px solid #e2d3b8;border-radius:8px;padding:6px 3px;text-align:center}
  .ability i{font-style:normal;font-size:12px;display:block;line-height:1.2}
  .ability b{display:block;font-family:var(--latin);font-size:11px;color:var(--ink);margin-top:1px}
  .ability small{display:block;font-size:6.2px;color:var(--faint);margin-top:1px;white-space:nowrap}
  .lucky-strip{margin-top:11px;padding-top:9px;border-top:1.4px dashed rgba(43,42,74,.18)}
  .ls-top{display:flex;justify-content:space-between;align-items:center;font-size:8px;font-weight:800;color:var(--ink-2);margin-bottom:5px}
  .ls-top span{font-family:var(--latin);font-size:7px;color:var(--faint)}
  .ls-foot{display:flex;justify-content:space-between;align-items:center;margin-top:5px;font-size:6.8px;color:var(--faint)}
  .ls-foot button{height:24px;padding:0 9px;border:1.4px solid var(--ink);border-radius:6px;background:linear-gradient(135deg,#f6d58a,#dfa63e);font-size:7.5px;font-weight:800;color:var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.13)}
  .unbind-link{display:block;margin:9px auto 0;font-size:7px;color:var(--faint);text-decoration:underline;text-align:center}
  .unbind-link:hover{color:var(--coral-2)}
  .ls-satiety{display:flex;align-items:flex-end;gap:7px;margin-top:4px}
  .ls-bar-wrap{flex:1;min-width:0}
  .ls-bar-label{display:flex;justify-content:space-between;align-items:baseline;font-size:7px;color:var(--muted);margin-bottom:3px}
  .ls-bar-label b{font-family:var(--latin);font-size:7.5px;color:var(--coral-2)}
  .ls-feed{flex:0 0 auto;height:24px;padding:0 10px;border:1.4px solid var(--ink);border-radius:6px;background:linear-gradient(135deg,#f6d58a,#dfa63e);font-size:7.5px;font-weight:800;color:var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.13)}
  .ls-feed:hover{transform:translateY(-1px)}
  .ls-note{font-size:6.6px;color:var(--faint);line-height:1.5;margin:5px 0 0}
  .ls-gap{margin-top:10px;padding-top:9px;border-top:1.4px dashed rgba(43,42,74,.14)}
  .empty{font-size:9px;color:var(--muted);text-align:center;padding:34px 12px;line-height:1.8}

  /* ===== 中间的 Lucky 与垫子 ===== */
  .stage{position:absolute;left:50%;bottom:76px;transform:translateX(-50%);width:540px;height:440px;z-index:5;display:flex;align-items:flex-end;justify-content:center;pointer-events:none}
  .stage>*{pointer-events:auto}
  .mat{position:absolute;left:50%;bottom:0;width:378px;height:104px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at 50% 38%,#a9bd90 0%,#8fa47a 62%,#7c9168 100%);border:2.5px solid #3b3440;box-shadow:inset 0 7px 0 rgba(255,255,255,.18),inset 0 -8px 0 rgba(59,52,64,.08),0 12px 18px rgba(59,52,64,.18)}
  .mat::before{content:"";position:absolute;inset:14px 26px;border-radius:50%;border:2px dashed rgba(253,247,233,.5)}
  .paw{position:absolute;left:50%;bottom:13px;width:36px;height:28px;transform:translateX(-50%);opacity:.6}
  .stage::before{content:"";position:absolute;left:50%;bottom:64px;width:430px;height:310px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at 50% 50%,rgba(255,248,230,.55),rgba(255,248,230,0) 70%);z-index:0;pointer-events:none}
  .cat{position:relative;z-index:2;width:292px;height:auto;margin-bottom:20px;cursor:pointer;filter:drop-shadow(0 20px 16px rgba(70,50,30,.26));animation:catFloat 4.2s ease-in-out infinite;transform-origin:50% 92%}
  .cat.pulse{animation:catPulse .7s ease-out}
  @keyframes catFloat{0%,100%{transform:translateY(0) rotate(-.6deg)}50%{transform:translateY(-6px) rotate(.7deg)}}
  @keyframes catPulse{0%{transform:scale(1)}38%{transform:scale(1.07) rotate(-1.6deg)}100%{transform:scale(1)}}

  .name-tag{position:absolute;top:12px;left:50%;transform:translateX(-50%) rotate(-1.4deg);background:var(--paper-3);border:1.5px solid var(--ink);border-radius:6px;padding:3px 9px;font-size:8.5px;font-weight:800;color:var(--ink-2);box-shadow:2px 2px 0 rgba(43,42,74,.14);white-space:nowrap;z-index:4}
  .name-tag b{font-family:var(--latin);font-size:9px}
  .name-tag span{font-family:var(--latin);font-size:6.5px;color:var(--coral-2);margin-left:4px}
  .name-tag::before{content:"";position:absolute;top:-6px;left:50%;width:34px;height:10px;transform:translateX(-50%) rotate(2deg);background:rgba(223,166,62,.45);border:1px solid rgba(43,42,74,.15)}

  .bubble{position:absolute;left:-116px;top:112px;width:198px;background:var(--paper-3);border:1.5px solid var(--ink);border-radius:12px;padding:8px 9px;box-shadow:3px 4px 0 rgba(43,42,74,.13);transform:rotate(-1.5deg);z-index:4;display:flex;gap:7px;align-items:flex-start}
  .bubble::after{content:"";position:absolute;right:-8px;top:22px;width:12px;height:12px;background:var(--paper-3);border-right:1.5px solid var(--ink);border-top:1.5px solid var(--ink);transform:rotate(45deg)}
  .bubble-ava{width:26px;height:26px;border-radius:50%;background:#f6e9c8;border:1.2px solid #d9c6a8;display:grid;place-items:center;flex:0 0 auto}
  .bubble-ava svg{width:22px;height:22px}
  .bubble b{font-size:8px;color:var(--ink-2)}
  .bubble p{font-size:7px;color:var(--muted);line-height:1.45;margin-top:2px}

  .bowl-btn{position:absolute;left:-10px;bottom:-2px;width:108px;z-index:6;cursor:pointer;transition:transform .15s ease;filter:drop-shadow(0 8px 9px rgba(59,52,64,.18))}
  .bowl-btn:hover{transform:translateY(-4px)}
  .bowl-btn:active{transform:translateY(0) scale(.97)}
  .bowl-svg{display:block;width:100%;height:auto}
  .bowl-tip{position:absolute;left:50%;bottom:calc(100% - 2px);transform:translateX(-50%) rotate(-2deg);background:var(--paper-3);border:1.5px solid var(--ink);border-radius:5px;padding:3px 8px;font-family:var(--kai);font-size:9px;font-weight:700;color:var(--ink);white-space:nowrap;box-shadow:1.5px 2px 0 rgba(43,42,74,.14);pointer-events:auto;cursor:pointer}
  .bowl-tip::after{content:"";position:absolute;left:50%;top:100%;transform:translateX(-50%);border:4px solid transparent;border-top-color:var(--ink)}

  .toast{position:fixed;z-index:90;left:50%;bottom:28px;transform:translateX(-50%) translateY(10px);background:rgba(43,42,74,.94);color:#fff8e9;border-radius:12px;padding:10px 18px;font-size:11px;font-weight:700;box-shadow:0 18px 36px rgba(20,50,80,.3);opacity:0;pointer-events:none;transition:.25s;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
  .toast.show{opacity:1;transform:translateX(-50%) translateY(0)}

  /* ===== 获取食物弹窗 ===== */
  .coin-food{cursor:pointer;transition:transform .15s,box-shadow .15s,background .15s}
  .coin-food:hover{transform:translateY(-1px);background:#fff8e6;box-shadow:3px 3px 0 rgba(43,42,74,.16)}
  .food-mask{position:fixed;inset:0;z-index:80;background:rgba(43,42,74,.42);backdrop-filter:blur(3px);display:grid;place-items:center;padding:16px}
  .food-modal{position:relative;width:min(420px,94vw);background:linear-gradient(175deg,#fdf8ec,#f2e4c9);border:1.6px solid var(--ink);border-radius:14px;box-shadow:6px 7px 0 rgba(43,42,74,.14),0 18px 34px rgba(58,40,20,.16);padding:18px 16px 14px;animation:foodIn .22s ease-out}
  .food-modal::before{content:"";position:absolute;top:-7px;left:50%;width:76px;height:15px;transform:translateX(-50%) rotate(-2deg);background:rgba(223,166,62,.42);border:1px solid rgba(43,42,74,.18);border-radius:2px;pointer-events:none}
  @keyframes foodIn{from{opacity:.4;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
  .food-title{font-family:var(--kai);font-size:17px;font-weight:800;color:var(--ink);display:flex;align-items:center;gap:6px;margin-bottom:4px}
  .food-sub{font-size:9.5px;color:var(--muted);line-height:1.6;margin-bottom:12px}
  .food-way{display:flex;align-items:center;gap:9px;background:rgba(255,250,240,.6);border:1.4px solid #e2d3b8;border-radius:10px;padding:8px 9px;margin-bottom:8px}
  .food-ico{width:30px;height:30px;border-radius:50%;background:#f6e9c8;border:1.2px solid #d9bf88;display:grid;place-items:center;font-size:14px;flex:0 0 auto}
  .food-copy{flex:1;min-width:0}
  .food-copy b{display:block;font-size:10.5px;font-weight:800;color:var(--ink-2)}
  .food-copy small{display:block;font-size:8px;color:var(--muted);line-height:1.45;margin-top:1px}
  .food-go{flex:0 0 auto;height:28px;display:inline-flex;align-items:center;padding:0 10px;border:1.4px solid var(--ink);border-radius:7px;background:linear-gradient(135deg,#f6d58a,#dfa63e);font-size:8.5px;font-weight:800;color:var(--ink);text-decoration:none;box-shadow:2px 2px 0 rgba(43,42,74,.13);white-space:nowrap}
  .food-go:hover{transform:translateY(-1px);box-shadow:3px 3px 0 rgba(43,42,74,.16)}
  .food-close{position:absolute;right:10px;top:10px;width:24px;height:24px;border-radius:50%;border:1.4px solid #d9c6a8;background:#fdf7e9;color:var(--muted);font-size:14px;line-height:1;display:grid;place-items:center}
  .food-close:hover{background:#fbe8bf;color:var(--ink)}

  @media (max-width:1280px){
    .roster{left:16px;width:232px}
    .info{right:16px;width:266px}
    .stage{width:480px}
    .cat{width:260px}
    .mat{width:334px;height:94px}
    .bubble{left:-104px;width:178px}
  }
  @media (max-width:1200px){
    .bubble{display:none}
  }
  @media (max-width:1040px){
    .room{height:auto;min-height:0;overflow:visible;display:flex;flex-direction:column;padding-bottom:18px}
    .scene{position:relative;height:540px}
    .stage{bottom:54px;width:460px;height:400px}
    .cat{width:236px}
    .mat{width:306px;height:86px}
    .wallet{top:10px}
    .roster,.info{position:relative;left:auto;right:auto;top:auto;width:auto;max-height:none;margin:0 14px 14px;transform:none;order:2}
    .info{order:3}
    .bubble{display:none}
  }
  /* ===== 海景别墅入口 ===== */
  .villa-gate{position:fixed;inset:0;z-index:50;overflow:hidden;cursor:pointer;isolation:isolate;
    background:radial-gradient(900px 620px at 50% 28%,#fcf3e2 0%,#f4e8d2 52%,#ead8ba 100%)}
  .villa-gate::after{content:"";position:absolute;inset:0;z-index:5;pointer-events:none;opacity:.13;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
  .villa-photo{position:absolute;inset:0;z-index:0;width:100%;height:100%;object-fit:cover;object-position:50% 52%;user-select:none;-webkit-user-drag:none}
  .villa-gate::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;
    background:linear-gradient(180deg,rgba(244,232,210,.10) 0%,transparent 28%,transparent 62%,rgba(244,232,210,.84) 100%)}
  .villa-brand{position:absolute;z-index:6;top:clamp(18px,4vw,52px);left:clamp(18px,4vw,52px);max-width:min(420px,72vw);
    background:rgba(253,247,233,.88);border:1.6px solid var(--ink);border-radius:14px;padding:13px 18px 14px;
    box-shadow:5px 6px 0 rgba(43,42,74,.14),0 18px 34px rgba(58,40,20,.12);transform:rotate(-1.2deg);backdrop-filter:blur(3px)}
  .villa-brand small{display:block;font-family:var(--latin);font-size:8px;font-weight:800;letter-spacing:1.7px;color:var(--muted)}
  .villa-brand h1{margin:4px 0 3px;font-family:var(--kai);font-size:clamp(26px,3.2vw,38px);line-height:1.05;letter-spacing:.08em;color:var(--ink)}
  .villa-brand p{font-size:11px;color:var(--ink-2);letter-spacing:.06em}
  .villa-brand i{font-style:normal;color:var(--coral-2)}
  .villa-hint{position:absolute;z-index:6;left:50%;bottom:clamp(24px,5vh,58px);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:9px;pointer-events:none}
  .villa-pill{display:inline-flex;align-items:center;gap:10px;padding:12px 24px;border:1.8px solid var(--ink);border-radius:999px;
    background:linear-gradient(175deg,#fff8e9,#f3e3c3);color:var(--ink);font-family:var(--kai);font-size:clamp(14px,1.5vw,18px);font-weight:800;
    letter-spacing:.06em;box-shadow:4px 5px 0 rgba(43,42,74,.16),0 16px 30px rgba(58,40,20,.16);animation:villaPulse 2.4s ease-in-out infinite}
  .villa-pill b{font-family:var(--latin);font-size:.9em;color:var(--coral-2)}
  .villa-sub{font-size:10px;letter-spacing:.16em;color:var(--muted);text-shadow:0 1px 0 rgba(255,248,233,.7)}
  .villa-back{position:fixed;z-index:60;left:18px;bottom:18px;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;
    border:1.5px solid var(--ink);border-radius:999px;background:rgba(253,247,233,.94);color:var(--ink);font-size:10px;font-weight:800;
    box-shadow:3px 4px 0 rgba(43,42,74,.15);transition:transform .15s ease,background .15s ease}
  .villa-back:hover{transform:translateY(-2px);background:#fff8e9}
  .villa-fade-enter-active,.villa-fade-leave-active{transition:opacity .55s ease}
  .villa-fade-enter-from,.villa-fade-leave-to{opacity:0}
  @keyframes villaPulse{0%,100%{transform:translateY(0);box-shadow:4px 5px 0 rgba(43,42,74,.16),0 16px 30px rgba(58,40,20,.16)}50%{transform:translateY(-4px);box-shadow:4px 8px 0 rgba(43,42,74,.13),0 22px 38px rgba(58,40,20,.18)}}
  @media (prefers-reduced-motion: reduce){
    .villa-pill{animation:none!important}
  }
  @media (max-width:680px){
    .villa-photo{object-position:52% 50%}
    .villa-brand{top:16px;left:14px;padding:10px 13px 11px;border-radius:11px}
    .villa-brand h1{font-size:24px}
    .villa-brand p{font-size:9px}
    .villa-hint{bottom:30px;width:100%;padding:0 16px}
    .villa-pill{padding:11px 18px;font-size:13px}
    .villa-sub{font-size:9px;letter-spacing:.1em}
    .villa-back{left:12px;bottom:12px;height:30px;font-size:9px}
  }
  /* ===== 一层：空房间 + 可拖动 ===== */
  .room.floor-mode .room-art{display:none}
  .room.floor-mode .name-tag,.room.floor-mode .bubble,.room.floor-mode .bowl-btn{display:none}
  .room.floor-mode .stage{left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%)}
  .scene{cursor:grab;touch-action:none;user-select:none;overflow:hidden}
  .room.dragging .scene{cursor:grabbing}
  .drag-world{position:absolute;z-index:1;left:0;top:0;width:4200px;height:1200px;transform-origin:0 0;will-change:transform}
  .floor-1f{position:absolute;inset:0;background:#f7eeda;box-shadow:inset 0 0 220px rgba(120,90,50,.10)}
  .floor-svg{position:absolute;inset:0;display:block;width:100%;height:100%}
  .room-label{position:absolute;z-index:6;top:420px;transform:translateX(-50%) rotate(-1deg);
    background:rgba(253,247,233,.94);border:1.4px solid var(--ink);border-radius:5px;padding:4px 10px;
    font-family:var(--kai);font-size:13px;font-weight:800;letter-spacing:.08em;color:var(--ink-2);
    box-shadow:2px 2px 0 rgba(43,42,74,.13);pointer-events:none;white-space:nowrap}
  .room-label::before{content:"";position:absolute;top:-5px;left:50%;width:32px;height:8px;transform:translateX(-50%) rotate(2deg);background:rgba(223,166,62,.45);border:1px solid rgba(43,42,74,.15)}
  .floor-chip{position:absolute;z-index:20;left:50%;top:52px;transform:translateX(-50%) rotate(-.6deg);
    background:rgba(253,247,233,.94);border:1.5px solid var(--ink);border-radius:999px;padding:5px 13px;
    font-family:var(--kai);font-size:12px;font-weight:800;color:var(--ink);letter-spacing:.06em;box-shadow:2px 3px 0 rgba(43,42,74,.13)}
  .drag-hint{position:absolute;z-index:20;left:50%;bottom:22px;transform:translateX(-50%);pointer-events:none;
    display:flex;align-items:center;gap:7px;background:rgba(253,247,233,.92);border:1.4px solid rgba(43,42,74,.45);
    border-radius:999px;padding:7px 13px;font-size:10px;font-weight:800;color:var(--ink-2);box-shadow:2px 3px 0 rgba(43,42,74,.1);animation:dragHint 2.4s ease-in-out infinite}
  .drag-hint i{font-style:normal;font-size:12px}
  @keyframes dragHint{0%,100%{transform:translateX(-50%) translateY(0);opacity:.78}50%{transform:translateX(-50%) translateY(-3px);opacity:1}}
  @media (prefers-reduced-motion: reduce){.drag-hint{animation:none!important}}
  @media (max-width:680px){.floor-chip{top:44px;font-size:11px}.drag-hint{bottom:14px;font-size:9px}}
  /* ===== 2D 户型图 ===== */
  .plan-scene{position:absolute;inset:0;overflow:hidden;cursor:grab;touch-action:none;user-select:none;background:radial-gradient(900px 700px at 50% 45%,#fbf1dd 0%,#f2e6cf 55%,#e7d4b3 100%)}
  .room.dragging .plan-scene{cursor:grabbing}
  .plan-world{position:absolute;left:0;top:0;width:4200px;height:1200px;transform-origin:0 0;will-change:transform}
  .plan-svg{display:block;width:100%;height:100%}
  .plan-label{position:absolute;z-index:6;transform:translate(0,-50%) rotate(-1deg);
    background:rgba(253,247,233,.94);border:1.4px solid var(--ink);border-radius:5px;padding:4px 10px;
    font-family:var(--kai);font-size:22px;font-weight:800;letter-spacing:.08em;color:var(--ink-2);
    box-shadow:2px 2px 0 rgba(43,42,74,.13);pointer-events:none;white-space:nowrap}
  .plan-label::before{content:"";position:absolute;top:-5px;left:50%;width:32px;height:8px;transform:translateX(-50%) rotate(2deg);background:rgba(223,166,62,.45);border:1px solid rgba(43,42,74,.15)}

  .decor-item{position:absolute;z-index:8;pointer-events:auto;touch-action:none}
  .decor-item.movable{cursor:grab;outline:2px dashed rgba(178,58,51,.55);outline-offset:5px;border-radius:14px}
  .decor-item.active{outline-color:var(--coral);outline-style:solid}
  .plan-pet-mat{position:absolute;z-index:1;left:7%;bottom:0;width:86%;height:22%;border-radius:50%;
    background:radial-gradient(ellipse at 50% 35%,#a9bd90,#7c9168);border:3px solid var(--ink);
    box-shadow:0 8px 12px rgba(43,42,74,.2)}
  .plan-pet-cat{position:absolute;z-index:2;left:8%;bottom:12%;width:84%;height:auto;filter:drop-shadow(0 14px 14px rgba(70,50,30,.24))}
  .plan-name{position:absolute;z-index:3;left:50%;bottom:-8px;transform:translateX(-50%) rotate(-1deg);
    background:var(--paper-3);border:1.3px solid var(--ink);border-radius:5px;padding:2px 7px;
    font-family:var(--latin);font-size:16px;font-weight:800;color:var(--ink-2);white-space:nowrap;box-shadow:1.5px 2px 0 rgba(43,42,74,.12)}
  .plan-plant{position:absolute;inset:0}
  .plan-plant .pot{position:absolute;left:30%;bottom:0;width:40%;height:34%;background:#c97b5a;border:2.5px solid var(--ink);border-radius:6px 6px 12px 12px}
  .plan-plant .leaf{position:absolute;width:32%;height:52%;border-radius:50%;background:#6f8f5f;border:2.5px solid #3f4a36;transform-origin:50% 100%}
  .plan-plant .leaf.a{left:34%;top:2%;transform:rotate(-4deg)}
  .plan-plant .leaf.b{left:12%;top:18%;transform:rotate(-38deg)}
  .plan-plant .leaf.c{left:56%;top:18%;transform:rotate(38deg)}
  .plan-table{position:absolute;inset:0}
  .plan-table i{position:absolute;left:0;right:0;bottom:26%;height:20%;border-radius:50%;background:#d9c6a8;border:3px solid var(--ink);box-shadow:0 8px 12px rgba(43,42,74,.18)}
  .plan-table i::after{content:"";position:absolute;left:46%;top:70%;width:8%;height:78%;background:#b89364;border:2px solid var(--ink);border-radius:0 0 4px 4px}

  .plan-tools{position:absolute;z-index:40;right:18px;bottom:18px;display:flex;gap:6px;align-items:center}
  .plan-tools button{height:32px;min-width:32px;padding:0 9px;border:1.5px solid var(--ink);border-radius:8px;
    background:rgba(253,247,233,.95);color:var(--ink);font-size:11px;font-weight:800;box-shadow:2px 3px 0 rgba(43,42,74,.13);cursor:pointer}
  .plan-tools button:hover{background:#fff8e9}
  .plan-tools .decor-btn.on{background:var(--ink);color:#fff8e9}
  .decor-palette{position:absolute;z-index:41;right:18px;bottom:58px;display:flex;gap:6px}
  .decor-palette button{height:28px;padding:0 10px;border:1.3px dashed rgba(43,42,74,.5);border-radius:7px;background:rgba(253,247,233,.92);font-size:10px;font-weight:800;color:var(--ink-2);cursor:pointer}
  .decor-palette button:hover{background:#fff8e9}

  @media (max-width:680px){
    .plan-tools{right:10px;bottom:10px}
    .plan-tools button{height:29px;min-width:29px;font-size:10px;padding:0 7px}
    .decor-palette{right:10px;bottom:48px}
    .drag-hint{bottom:52px}
    .plan-label{font-size:12px;padding:3px 7px}
  }
  .room-tabs{position:absolute;z-index:39;left:50%;top:88px;transform:translateX(-50%);display:flex;gap:4px;padding:4px;
    background:rgba(253,247,233,.94);border:1.4px solid rgba(43,42,74,.38);border-radius:999px;
    box-shadow:2px 3px 0 rgba(43,42,74,.12);max-width:calc(100vw - 28px);overflow-x:auto;scrollbar-width:none}
  .room-tabs::-webkit-scrollbar{display:none}
  .room-tabs button{flex:0 0 auto;height:26px;padding:0 10px;border:1.2px solid transparent;border-radius:999px;
    background:transparent;font-family:var(--kai);font-size:11px;font-weight:800;color:var(--ink-2);cursor:pointer;white-space:nowrap}
  .room-tabs button.on{background:var(--ink);color:#fff8e9;border-color:var(--ink)}
  .room-tabs button:hover{background:rgba(223,166,62,.2)}
  @media (max-width:680px){.room-tabs{top:78px;max-width:calc(100vw - 18px)}.room-tabs button{height:23px;font-size:10px;padding:0 8px}}
  /* ===== 船坞入口 ===== */
  .boat-gate{background:linear-gradient(180deg,#fbf4e4 0%,#f8ecd5 58%,#dceee9 100%)}
  .boat-sea{position:absolute;z-index:0;left:0;right:0;bottom:0;height:24%;pointer-events:none;
    background:linear-gradient(180deg,rgba(220,238,233,0),#a9d8d5 42%,#6fb9be 100%);opacity:.72}
  .boat-sea::after{content:"";position:absolute;inset:0;opacity:.45;
    background:repeating-linear-gradient(180deg,rgba(255,255,255,.5) 0 2px,transparent 2px 13px)}
  .boat-stage{position:absolute;z-index:2;left:50%;top:45%;transform:translate(-50%,-50%);
    width:min(920px,78vw);display:flex;align-items:flex-end;justify-content:center;
    animation:boatFloat 7s ease-in-out infinite;pointer-events:none}
  .boat-photo{display:block;max-width:100%;max-height:64vh;width:auto;height:auto;
    filter:saturate(.96);user-select:none;-webkit-user-drag:none}
  .boat-shadow{position:absolute;z-index:-1;left:14%;bottom:3%;width:72%;height:7%;border-radius:50%;
    background:radial-gradient(ellipse at center,rgba(47,111,120,.3),transparent 72%);filter:blur(9px)}
  .boat-tier-rail{position:absolute;z-index:6;left:50%;bottom:114px;transform:translateX(-50%);
    display:flex;gap:7px;padding:6px;max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none;
    background:rgba(253,247,233,.84);border:1.4px solid rgba(43,42,74,.26);border-radius:14px;
    box-shadow:3px 4px 0 rgba(43,42,74,.1);backdrop-filter:blur(4px)}
  .boat-tier-rail::-webkit-scrollbar{display:none}
  .boat-tier{flex:0 0 auto;width:112px;padding:5px 4px;border:1.4px solid transparent;border-radius:9px;text-align:center}
  .boat-tier img{display:block;width:100%;height:46px;object-fit:contain;filter:saturate(.9)}
  .boat-tier b{display:block;font-family:var(--kai);font-size:10px;font-weight:800;color:var(--ink-2);white-space:nowrap}
  .boat-tier small{display:block;margin-top:1px;font-size:7px;color:var(--muted);white-space:nowrap}
  .boat-tier.on{background:#f6e9c8;border-color:var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.14)}
  .boat-tier.locked img{opacity:.42;filter:grayscale(.65)}
  .boat-tier.locked b,.boat-tier.locked small{color:var(--faint)}
  .boat-progress{margin-top:9px;padding-top:8px;border-top:1px dashed rgba(43,42,74,.16)}
  .boat-progress .bar{height:7px;border-radius:99px;background:#e7d6b8;border:1.2px solid #d3bc96;overflow:hidden}
  .boat-progress .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#dfa63e,#b23a33);transition:width .4s}
  .boat-progress small{display:flex;justify-content:space-between;margin-top:4px;font-size:7.5px;color:var(--muted)}
  @keyframes boatFloat{0%,100%{transform:translate(-50%,-50%)}50%{transform:translate(-50%,calc(-50% - 8px))}}
  @media (max-width:680px){
    .boat-stage{width:92vw;top:42%}
    .boat-photo{max-height:44vh}
    .boat-tier-rail{bottom:84px;gap:4px;padding:5px}
    .boat-tier{width:78px}
    .boat-tier img{height:34px}
    .boat-tier b{font-size:8px}
    .boat-tier small{font-size:6px}
  }
</style>
<link rel="stylesheet" href="assets/nav-shell.css">
</head>
<body>
<svg style="position:absolute;width:0;height:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 10a6 6 0 10-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10zM10 20a2 2 0 004 0"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></symbol>
</svg>
<header class="app-header">
  <div class="brand"><div class="logo">N</div><b>NeuMeta</b><span class="tag">WITH LUCKY</span></div>
  <nav class="app-nav">
    <a href="neufire-lucky-infinite-route.html">放学地图</a><a href="neufire-learning-dungeon.html">学习副本</a><a class="active" href="#">我的搭子</a><a href="neufire-learning-profile.html">学习画像</a><a href="neufire-message-center.html">消息中心</a><a href="neufire-assistant.html">AI助手</a><a href="neufire-profile-center.html">个人中心</a>
  </nav>
  <div class="header-right">
    <span class="week-chip">第 10 周 · 周三</span>
    <button class="round-btn" title="搜索"><svg class="ico"><use href="#i-search"/></svg></button>
    <button class="round-btn" title="消息中心" onclick="location.href='neufire-message-center.html'"><svg class="ico"><use href="#i-bell"/></svg><span class="dot"></span></button>
    <div class="user-chip"><div class="user-avatar">王</div><div class="user-meta"><b>王小雨</b><small>数据结构 2401 班</small></div></div>
  </div>
</header>

<div id="app" v-cloak>
<transition name="villa-fade">
  <section class="villa-gate boat-gate" v-if="!entered" @click="enterVilla" @keydown.enter="enterVilla" role="button" tabindex="0" aria-label="点击船，进入船舱">
    <div class="boat-sea"></div>
    <div class="boat-stage">
      <div class="boat-shadow"></div>
      <img class="boat-photo" :src="boat.src" :alt="boat.name">
    </div>
    <div class="villa-brand boat-brand">
      <small>LUCKY'S SHIPYARD</small>
      <h1>Lucky 的船</h1>
      <p>{{ boat.name }} · <i>{{ boat.desc }}</i></p>
      <div class="boat-progress">
        <div class="bar"><i :style="{width:boatProgress+'%'}"></i></div>
        <small><span>{{ boatTier===3 ? '已是最高等级' : '距离 '+nextBoat.name+' 还需 '+boatNeed+' 学识' }}</span><b>{{ Math.min(points, boatTier===3?points:nextBoat.min) }}</b></small>
      </div>
    </div>
    <div class="boat-tier-rail">
      <div v-for="(t,i) in boatTiers" :key="t.name" class="boat-tier" :class="{on:i===boatTier,locked:i>boatTier}">
        <img :src="t.src" :alt="t.name">
        <b>{{ t.name }}</b>
        <small>{{ i===boatTier ? '当前' : (i>boatTier ? t.min+' 学识' : '已解锁') }}</small>
      </div>
    </div>
    <div class="villa-hint">
      <span class="villa-pill">点击船，进入船舱 <b>→</b></span>
      <span class="villa-sub">CLICK THE SHIP TO ENTER</span>
    </div>
  </section>
</transition>
<main class="room plan-mode" :class="{dragging,decorating:decorMode}" v-show="entered">
  <button class="villa-back" type="button" @click="leaveVilla">← 回到船坞</button>
  <div class="scene plan-scene" ref="scene" @pointerdown="startDrag" @pointercancel="endDrag">
    <div class="plan-world" :style="worldStyle">
      <svg class="plan-svg" viewBox="0 0 4200 1200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <defs>
    <pattern id="wallPanel" width="180" height="504" patternUnits="userSpaceOnUse">
      <rect width="180" height="504" fill="#f7eeda"/>
      <path d="M179 0v504" stroke="#e6d3b6" stroke-width="2" opacity=".55"/>
    </pattern>
    <pattern id="wood" width="240" height="72" patternUnits="userSpaceOnUse">
      <rect width="240" height="72" fill="#e6cda6"/>
      <path d="M0 72h240M0 0v72" stroke="#c9a575" stroke-width="1.5" opacity=".35"/>
      <path d="M120 0v72" stroke="#c9a575" stroke-width="1" opacity=".18"/>
    </pattern>
    <pattern id="tile" width="96" height="96" patternUnits="userSpaceOnUse">
      <rect width="96" height="96" fill="#eadcc7"/>
      <path d="M96 0v96M0 96h96" stroke="#cdbb9e" stroke-width="1.5" opacity=".45"/>
    </pattern>
    <pattern id="deck" width="120" height="24" patternUnits="userSpaceOnUse">
      <rect width="120" height="24" fill="#d9b98c"/>
      <path d="M0 24h120" stroke="#b89364" stroke-width="2" opacity=".4"/>
    </pattern>
    <linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d6e9e9"/><stop offset="1" stop-color="#f7e7ca"/>
    </linearGradient>
    <linearGradient id="winSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9e7e7"/><stop offset=".52" stop-color="#8bcbd0"/><stop offset=".56" stop-color="#3f9ba6"/><stop offset="1" stop-color="#2f8795"/>
    </linearGradient>
  </defs>

  <rect width="4200" height="504" fill="url(#wallPanel)"/>
  <rect y="504" width="4200" height="696" fill="url(#wood)"/>
  <rect x="600" y="504" width="700" height="696" fill="url(#tile)" opacity=".62"/>
  <rect x="3500" y="504" width="350" height="696" fill="url(#tile)" opacity=".7"/>
  <rect x="3850" y="504" width="350" height="696" fill="url(#deck)"/>
  <rect y="492" width="4200" height="14" fill="#d8bc92" stroke="#b99a72" stroke-width="1.5"/>

  <!-- entry window -->
  <g>
    <rect x="70" y="128" width="170" height="152" rx="6" fill="url(#winSky)" stroke="#3b3440" stroke-width="6"/>
    <path d="M155 128v152M70 204h170" stroke="#3b3440" stroke-width="3"/>
    <rect x="58" y="276" width="194" height="12" rx="3" fill="#d8bc92" stroke="#3b3440" stroke-width="2"/>
  </g>
  <!-- kitchen window -->
  <g>
    <rect x="760" y="104" width="360" height="188" rx="6" fill="url(#winSky)" stroke="#3b3440" stroke-width="6"/>
    <path d="M940 104v188M760 198h360" stroke="#3b3440" stroke-width="3"/>
    <rect x="748" y="288" width="384" height="12" rx="3" fill="#d8bc92" stroke="#3b3440" stroke-width="2"/>
  </g>
  <!-- living sea window -->
  <g>
    <rect x="1460" y="64" width="1280" height="316" rx="8" fill="url(#winSea)" stroke="#3b3440" stroke-width="7"/>
    <circle cx="2400" cy="142" r="42" fill="#ffe7a8" opacity=".9"/>
    <path d="M1460 300c80-18 140 10 220-4 80-14 150 10 230-2 80-12 150 12 230 0 80-12 150 10 230-2 80-12 150 12 230 0 80-12 90 0 140 2v84H1460z" fill="#fff8e9" opacity=".18"/>
    <path d="M1780 64v316M2100 64v316M2420 64v316M1460 216h1280" stroke="#3b3440" stroke-width="3.5"/>
    <rect x="1436" y="374" width="1328" height="16" rx="4" fill="#d8bc92" stroke="#3b3440" stroke-width="2.5"/>
  </g>
  <!-- bedroom window -->
  <g>
    <rect x="2990" y="120" width="340" height="190" rx="6" fill="url(#winSky)" stroke="#3b3440" stroke-width="6"/>
    <path d="M3160 120v190M2990 215h340" stroke="#3b3440" stroke-width="3"/>
    <rect x="2978" y="306" width="364" height="12" rx="3" fill="#d8bc92" stroke="#3b3440" stroke-width="2"/>
  </g>
  <!-- bath high window -->
  <g>
    <rect x="3560" y="88" width="150" height="92" rx="5" fill="url(#winSky)" stroke="#3b3440" stroke-width="5"/>
    <path d="M3635 88v92M3560 134h150" stroke="#3b3440" stroke-width="2.5"/>
  </g>
  <!-- terrace sky + railing -->
  <g>
    <rect x="3850" y="0" width="350" height="504" fill="url(#winSea)"/>
    <path d="M3850 270c60-14 120 8 180-2 60-10 120 10 170 0v236H3850z" fill="#2f8795" opacity=".4"/>
    <g stroke="#3b3440" stroke-width="4">
      <path d="M4160 292v212M4040 292v212M3920 292v212"/>
      <path d="M3890 304h300M3890 368h300M3890 432h300"/>
    </g>
    <path d="M3894 504V470h56v-26h48v-28h52v82z" fill="#d9b98c" stroke="#3b3440" stroke-width="2.5"/>
  </g>

  <!-- room dividers -->
  <g stroke="#3b3440" stroke-width="2.5">
    <g fill="#efe0c4">
      <rect x="592" y="0" width="16" height="190"/>
      <rect x="1228" y="0" width="16" height="190"/>
      <rect x="2892" y="0" width="16" height="190"/>
      <rect x="3492" y="0" width="16" height="190"/>
    </g>
    <g fill="#6b5240" opacity=".28">
      <rect x="536" y="196" width="128" height="308"/>
      <rect x="1172" y="196" width="128" height="308"/>
      <rect x="2836" y="196" width="128" height="308"/>
      <rect x="3436" y="196" width="128" height="308"/>
    </g>
    <g fill="#c9a575">
      <rect x="528" y="184" width="7" height="320"/><rect x="665" y="184" width="7" height="320"/><rect x="528" y="184" width="144" height="12"/>
      <rect x="1164" y="184" width="7" height="320"/><rect x="1301" y="184" width="7" height="320"/><rect x="1164" y="184" width="144" height="12"/>
      <rect x="2828" y="184" width="7" height="320"/><rect x="2965" y="184" width="7" height="320"/><rect x="2828" y="184" width="144" height="12"/>
      <rect x="3428" y="184" width="7" height="320"/><rect x="3565" y="184" width="7" height="320"/><rect x="3428" y="184" width="144" height="12"/>
    </g>
    <rect x="3842" y="0" width="16" height="504" fill="#efe0c4"/>
    <rect x="3842" y="184" width="152" height="12" fill="#2f6f78"/>
    <rect x="3842" y="196" width="8" height="308" fill="#2f6f78"/>
    <rect x="3986" y="196" width="8" height="308" fill="#2f6f78"/>
  </g>

  <!-- entry staircase + mat -->
  <path d="M64 504V470h48v-38h48v-38h48v-38h48v-38h48v-38h48v-38h48v282z" fill="#d9b98c" stroke="#3b3440" stroke-width="3" stroke-linejoin="round"/>
  <path d="M76 462h48M124 424h48M172 386h48M220 348h48M268 310h48M316 272h48" stroke="#b89364" stroke-width="2" opacity=".7"/>
  <rect x="386" y="468" width="156" height="30" rx="5" fill="#8fa47a" opacity=".55" stroke="#3b3440" stroke-width="2"/>

  <!-- kitchen -->
  <g stroke="#3b3440" stroke-width="2.5" stroke-linejoin="round">
    <rect x="640" y="398" width="600" height="106" fill="#cdb28a"/>
    <rect x="630" y="386" width="620" height="16" rx="3" fill="#f2e4c6"/>
    <rect x="706" y="402" width="118" height="44" rx="4" fill="#fdf7e9"/>
    <path d="M722 423h86" stroke="#8fa4a4" stroke-width="5"/>
    <rect x="982" y="402" width="120" height="44" rx="4" fill="#5f6b66"/>
    <circle cx="1012" cy="424" r="9" fill="#3b3440"/><circle cx="1072" cy="424" r="9" fill="#3b3440"/>
    <path d="M650 446v58M760 446v58M880 446v58M1000 446v58M1120 446v58" stroke="#a9875e" stroke-width="2"/>
    <rect x="700" y="198" width="310" height="12" rx="3" fill="#c9a575"/>
    <rect x="720" y="160" width="28" height="38" rx="4" fill="#8fa47a"/>
    <rect x="760" y="150" width="24" height="48" rx="4" fill="#c97b5a"/>
    <rect x="800" y="168" width="32" height="30" rx="4" fill="#dfa63e"/>
  </g>

  <!-- bedroom -->
  <g stroke="#3b3440" stroke-width="2.5" stroke-linejoin="round">
    <rect x="2958" y="408" width="360" height="96" rx="10" fill="#d9c6a8"/>
    <rect x="2976" y="392" width="324" height="28" rx="8" fill="#fdf7e9"/>
    <rect x="3268" y="300" width="34" height="204" rx="8" fill="#b98a5e"/>
    <rect x="3200" y="382" width="66" height="34" rx="8" fill="#f2e4c6"/>
    <path d="M3000 440h280M3000 476h280" stroke="#b89364" stroke-width="2" opacity=".6"/>
    <rect x="3340" y="438" width="86" height="66" rx="5" fill="#cdb28a"/>
    <circle cx="3374" cy="470" r="12" fill="#f2e4c6"/>
  </g>

  <!-- bathroom -->
  <g stroke="#3b3440" stroke-width="2.5" stroke-linejoin="round">
    <rect x="3530" y="404" width="288" height="96" rx="28" fill="#fdf7e9"/>
    <rect x="3544" y="418" width="260" height="54" rx="20" fill="#a8d6d2"/>
    <path d="M3530 424h-16v76" fill="none" stroke="#8fa4a4" stroke-width="6"/>
    <rect x="3520" y="300" width="92" height="64" rx="5" fill="#fdf7e9"/>
    <circle cx="3566" cy="332" r="16" fill="#a8d6d2"/>
    <rect x="3528" y="286" width="76" height="10" rx="3" fill="#c9a575"/>
  </g>

  <!-- terrace plant -->
  <g stroke="#3b3440" stroke-width="2.5" stroke-linejoin="round">
    <path d="M3910 490h56l-7 20h-42z" fill="#c97b5a"/>
    <path d="M3938 490v-52" fill="none" stroke="#6f8f5f" stroke-width="5"/>
    <g fill="#6f8f5f">
      <ellipse cx="3920" cy="444" rx="15" ry="26" transform="rotate(-32 3920 444)"/>
      <ellipse cx="3956" cy="438" rx="15" ry="28" transform="rotate(28 3956 438)"/>
      <ellipse cx="3938" cy="414" rx="13" ry="24"/>
    </g>
  </g>
</svg>

            <div class="plan-label" style="left:300px;top:300px">登船口</div>
      <div class="plan-label" style="left:950px;top:300px">厨房 · 餐厅</div>
      <div class="plan-label" style="left:2100px;top:300px">休息舱</div>
      <div class="plan-label" style="left:3200px;top:300px">客舱</div>
      <div class="plan-label" style="left:3675px;top:300px">洗手间</div>
      <div class="plan-label" style="left:4025px;top:300px">甲板</div>

      <div class="decor-item" v-for="item in decor" :key="item.id"
           :class="{active:dragDecor&&dragDecor.id===item.id,movable:decorMode}"
           :style="{left:item.x+'px',top:item.y+'px',width:item.w+'px',height:item.h+'px'}"
           @pointerdown.stop="startDecorDrag(item,$event)"
           @click.stop="onDecorClick(item)">
        <template v-if="item.type==='pet'">
          <span class="plan-pet-mat"></span>
          <img class="plan-pet-cat" src="assets/lucky-sticker.png" alt="Lucky" draggable="false">
          <span class="plan-name">Lucky</span>
        </template>
        <template v-else-if="item.type==='plant'">
          <span class="plan-plant"><i class="pot"></i><i class="leaf a"></i><i class="leaf b"></i><i class="leaf c"></i></span>
        </template>
        <template v-else-if="item.type==='table'">
          <span class="plan-table"><i></i></span>
        </template>
      </div>
    </div>

    <div class="wallet">
      <span class="coin"><i>🪙</i>学识 <b>{{ points }}</b></span>
      <button class="coin coin-food" type="button" @click="showFood=true" title="查看获取食物的途径"><i>🍚</i>食物 <b>{{ pet.food }}</b></button>
      <span class="coin"><i>💛</i>心情 <b>{{ pet.mood }}%</b></span>
    </div>
    <div class="floor-chip">DECK 1 · 主甲板</div>
    <div class="room-tabs" @pointerdown.stop>
      <button v-for="r in rooms" :key="r.name" :class="{on:activeRoom===r.name}" @pointerdown.stop @click.stop="focusRoom(r)">{{ r.name }}</button>
    </div>
    <div class="plan-tools">
      <button type="button" class="decor-btn" :class="{on:decorMode}" @pointerdown.stop @click.stop="toggleDecor">装修</button>
    </div>
    <div class="decor-palette" v-if="decorMode">
      <button type="button" @pointerdown.stop @click.stop="addDecor('plant')">＋ 绿植</button>
      <button type="button" @pointerdown.stop @click.stop="addDecor('table')">＋ 小桌</button>
    </div>
    <div class="drag-hint" v-if="!hasDragged"><i>✥</i> 拖动房间 · 点上方房间切换</div>
  </div>

  <!-- 左：搭子选择 -->
  <aside class="panel roster">
    <div class="panel-head">
      <div class="panel-title"><i>🐾</i>搭子选择</div>
      <span class="panel-soft">{{ boundBuddies.length }} 位</span>
    </div>
    <div class="roster-list">
      <button class="buddy-item" v-for="b in boundBuddies" :key="b.id"
              :class="{on:selected && selected.id===b.id}" @click="selectBuddy(b.id)">
        <span class="buddy-ava" v-html="avatars[b.animal]"></span>
        <div class="buddy-meta">
          <b>{{ b.name }}</b>
          <small>{{ statusLabel(b) }}</small>
          <div class="stars"><span v-for="n in 5" :key="n" :class="{on:n<=buddyStars(b)}">★</span></div>
        </div>
        <span class="buddy-dot" :class="b.status"></span>
      </button>
      <div class="empty" v-if="!boundBuddies.length">还没有搭子<br>先绑定一位同学吧</div>
    </div>
    <div class="bind-area">
      <button class="add-buddy" v-if="!showBind" @click="openBind">＋ 绑定新搭子</button>
      <div class="bind-row" v-else>
        <input ref="bindInput" v-model="bindId" placeholder="输入学号，如 20240105" maxlength="12" @keyup.enter="bindBuddy" aria-label="输入学号">
        <button @click="bindBuddy">绑定</button>
      </div>
      <button class="bind-cancel" v-if="showBind" @click="showBind=false;bindMsg=''">收起</button>
      <div class="bind-msg" v-if="bindMsg">{{ bindMsg }}</div>
      <div class="bind-tip">按学号绑定 · 可绑定多个 · 不会重复</div>
      <button class="unbind-link" v-if="selected" @click="unbind(selected.id)">解除与 {{ selected.name }} 的绑定</button>
    </div>
  </aside>

  <!-- 右：搭子信息 -->
  <aside class="panel info">
    <div class="panel-head">
      <div class="panel-title"><i>✎</i>搭子信息</div>
      <span class="panel-soft">角色档案</span>
    </div>
    <template v-if="selected">
      <div class="info-hero">
        <span class="info-ava" v-html="avatars[selected.animal]"></span>
        <div class="info-main">
          <b>{{ selected.name }} <i>{{ animalLabel(selected.animal) }}</i></b>
          <div class="stars info-stars"><span v-for="n in 5" :key="n" :class="{on:n<=buddyStars(selected)}">★</span></div>
        </div>
        <div class="heart-chip">❤<b>{{ buddyHearts(selected) }}</b></div>
      </div>

      <div class="section">
        <div class="sec-label">好感度 <span>与 {{ selected.name }} 的关系 · Lv.{{ buddyLevel(selected) }}</span></div>
        <div class="bar"><i :style="{width:buddyProgress(selected)+'%'}"></i></div>
        <div class="sec-meta"><span>再陪伴 {{ 100-buddyProgress(selected) }} 点到下一级</span><b>{{ buddyProgress(selected) }}%</b></div>
      </div>

      <div class="section">
        <div class="sec-label">心情状态 <span>{{ moodText(selected) }}</span></div>
        <div class="mood-row">
          <span class="mood-emoji">{{ moodEmoji(selected) }}</span>
          <div class="bar"><i :style="{width:moodPct(selected)+'%'}"></i></div>
          <button class="gift-btn" @click="sendGift" title="送一颗小星星">🎁</button>
        </div>
        <p class="mood-note">{{ selected.note }}</p>
      </div>

      <div class="section">
        <div class="sec-label">能力记录 <span>本周</span></div>
        <div class="abilities">
          <div class="ability"><i>📅</i><b>{{ buddyDays(selected) }}</b><small>打卡天数</small></div>
          <div class="ability"><i>🔥</i><b>{{ buddyStreak(selected) }}</b><small>连续天数</small></div>
          <div class="ability"><i>📚</i><b>{{ buddyHours(selected) }}</b><small>陪伴学时</small></div>
        </div>
      </div>

      <div class="lucky-strip">
        <div class="ls-top"><b>Lucky 状态</b><span>宠物自身</span></div>
        <div class="ls-satiety">
          <div class="ls-bar-wrap">
            <div class="ls-bar-label"><span>🍚 饱食度</span><b>{{ pet.satiety }}%</b></div>
            <div class="bar"><i :style="{width:pet.satiety+'%'}"></i></div>
          </div>
          <button class="ls-feed" @click="feed" :title="'喂食，消耗 1 份食物（库存 '+pet.food+' 份）'">喂食</button>
        </div>
        <p class="ls-note">食物库存 {{ pet.food }} 份 · 每喂一次饱食度 +25</p>

        <div class="ls-top ls-gap"><b>Lucky 成长</b><span>与好感度独立 · Lv.{{ level }}</span></div>
        <div class="bar"><i :style="{width:growthPct+'%'}"></i></div>
        <div class="ls-foot">
          <span>还需 {{ needMore }} 学识</span>
          <button @click="upgrade">升级 Lucky</button>
        </div>
      </div>
    </template>
    <div class="empty" v-else>还没有搭子<br>在左边绑定一位同学吧</div>
  </aside>

  <div class="toast" :class="{show:!!toast}">{{ toast }}</div>

  <!-- 获取食物弹窗 -->
  <div class="food-mask" v-if="showFood" @click.self="showFood=false">
    <div class="food-modal" role="dialog" aria-modal="true" aria-label="获取食物">
      <button class="food-close" type="button" @click="showFood=false" aria-label="关闭">×</button>
      <h3 class="food-title">🍚 获取食物</h3>
      <p class="food-sub">饭盆空空的？完成下面任意一件事，就能给 Lucky 换到食物。</p>
      <div class="food-way">
        <span class="food-ico">📅</span>
        <div class="food-copy"><b>每日打卡</b><small>在地图完成今日任务并打卡，领取食物奖励</small></div>
        <a class="food-go" href="neufire-lucky-infinite-route.html">去打卡</a>
      </div>
      <div class="food-way">
        <span class="food-ico">📝</span>
        <div class="food-copy"><b>完成作业</b><small>在学习副本里做完课后习题，结算时掉落食物</small></div>
        <a class="food-go" href="neufire-learning-dungeon.html">做作业</a>
      </div>
      <div class="food-way">
        <span class="food-ico">🎬</span>
        <div class="food-copy"><b>观看教学视频</b><small>看完一节课程讲解视频，也能领取食物</small></div>
        <a class="food-go" href="neufire-learning-dungeon.html">去看课</a>
      </div>
    </div>
  </div>
</main>
</div>

<script>
const {createApp}=Vue;
const LS_KEY='lucky-checkin-cafe-v1';
const DECOR_KEY='lucky-floor-decor-v1';
function loadDecor(){
  try{const d=JSON.parse(localStorage.getItem(DECOR_KEY)||'null');if(Array.isArray(d)&&d.length)return d.map(it=>it.type==='pet'?{...it,x:it.w>=300?it.x:1920,y:it.h>=300?it.y:650,w:360,h:400}:it)}catch(e){}
  return [{id:'pet',type:'pet',x:1920,y:650,w:360,h:400}];
}
const avatars={
  bear:\`<svg viewBox="0 0 40 40"><circle cx="10" cy="12" r="6" fill="#b98a5e" stroke="#2b2a4a" stroke-width="1.5"/><circle cx="30" cy="12" r="6" fill="#b98a5e" stroke="#2b2a4a" stroke-width="1.5"/><circle cx="10" cy="12" r="2.2" fill="#e8c3a3"/><circle cx="30" cy="12" r="2.2" fill="#e8c3a3"/><circle cx="20" cy="22" r="11.5" fill="#b98a5e" stroke="#2b2a4a" stroke-width="1.5"/><ellipse cx="20" cy="26" rx="6.2" ry="4.8" fill="#f0dcc2"/><circle cx="16" cy="20" r="1.5" fill="#2b2a4a"/><circle cx="24" cy="20" r="1.5" fill="#2b2a4a"/><ellipse cx="20" cy="24.4" rx="2" ry="1.3" fill="#5f4630"/><path d="M17 28c1.8 1.4 4.2 1.4 6 0" stroke="#5f4630" stroke-width="1.2" fill="none"/></svg>\`,
  cat:\`<svg viewBox="0 0 40 40"><path d="M9 17L8 7l9 6M31 17l1-10-9 6" fill="#d59a5e" stroke="#2b2a4a" stroke-width="1.5"/><circle cx="20" cy="23" r="11.5" fill="#d59a5e" stroke="#2b2a4a" stroke-width="1.5"/><ellipse cx="20" cy="27" rx="6" ry="4.4" fill="#f7e5cf"/><circle cx="16" cy="21" r="1.5" fill="#2b2a4a"/><circle cx="24" cy="21" r="1.5" fill="#2b2a4a"/><path d="M17.6 25.4h4.8l-2.4 2z" fill="#c97a72"/></svg>\`,
  rabbit:\`<svg viewBox="0 0 40 40"><ellipse cx="14" cy="10" rx="5" ry="10" fill="#c9c2b5" stroke="#2b2a4a" stroke-width="1.5" transform="rotate(-14 14 10)"/><ellipse cx="26" cy="10" rx="5" ry="10" fill="#c9c2b5" stroke="#2b2a4a" stroke-width="1.5" transform="rotate(14 26 10)"/><ellipse cx="14" cy="10" rx="2" ry="6" fill="#e8b2ac" transform="rotate(-14 14 10)"/><ellipse cx="26" cy="10" rx="2" ry="6" fill="#e8b2ac" transform="rotate(14 26 10)"/><circle cx="20" cy="24" r="11" fill="#d8d1c4" stroke="#2b2a4a" stroke-width="1.5"/><circle cx="16" cy="22" r="1.5" fill="#2b2a4a"/><circle cx="24" cy="22" r="1.5" fill="#2b2a4a"/><ellipse cx="20" cy="26.5" rx="1.7" ry="1.2" fill="#c97a72"/></svg>\`,
  fox:\`<svg viewBox="0 0 40 40"><path d="M5 6l9 8-4 4zM35 6l-9 8 4 4z" fill="#d9824f" stroke="#2b2a4a" stroke-width="1.4"/><path d="M5 6l6 6-3 2zM35 6l-6 6 3 2z" fill="#f0c7a0"/><circle cx="20" cy="23" r="11.5" fill="#d9824f" stroke="#2b2a4a" stroke-width="1.5"/><path d="M9 20c4-3 8-3 11-1 3-2 7-2 11 1-3 8-7 12-11 12S12 28 9 20z" fill="#f8e6cf"/><circle cx="16" cy="21" r="1.5" fill="#2b2a4a"/><circle cx="24" cy="21" r="1.5" fill="#2b2a4a"/><ellipse cx="20" cy="26" rx="2" ry="1.4" fill="#3a2a1a"/></svg>\`
};
const pool={
  '20240105':{name:'小满',animal:'rabbit',note:'在图书馆自习',status:'studying',stars:4,hearts:132,mood:78,days:11,streak:4,hours:33},
  '20240106':{name:'阿泽',animal:'fox',note:'刚下课',status:'pending',stars:3,hearts:104,mood:64,days:7,streak:2,hours:24},
  '20240107':{name:'团团',animal:'bear',note:'今天已打卡',status:'done',stars:5,hearts:176,mood:90,days:23,streak:10,hours:61},
  '20240108':{name:'南星',animal:'cat',note:'正在赶报告',status:'studying',stars:4,hearts:121,mood:71,days:13,streak:5,hours:38}
};
createApp({
  data(){
    let saved={};
    try{saved=JSON.parse(localStorage.getItem(LS_KEY)||'{}')}catch(e){}
    const pet=saved.pet&&typeof saved.pet==='object'
      ?{food:Number.isFinite(saved.pet.food)?saved.pet.food:2,mood:Number.isFinite(saved.pet.mood)?saved.pet.mood:72,satiety:Number.isFinite(saved.pet.satiety)?saved.pet.satiety:60}
      :{food:2,mood:72,satiety:60};
    let savedBuddies=null;
    try{savedBuddies=JSON.parse(localStorage.getItem('lucky-bound-buddies')||'null')}catch(e){}
    const defaults=[
      {id:'20240101',name:'小石',animal:'bear',note:'还在赶实验报告',status:'pending',stars:4,hearts:128,mood:74,days:12,streak:5,hours:36},
      {id:'20240102',name:'阿祁',animal:'cat',note:'已在图书馆打卡',status:'done',stars:5,hearts:168,mood:88,days:21,streak:9,hours:58},
      {id:'20240103',name:'柚子',animal:'rabbit',note:'正在刷题库',status:'studying',stars:3,hearts:96,mood:66,days:8,streak:3,hours:22},
      {id:'20240104',name:'阿岚',animal:'fox',note:'刚下课，往食堂走',status:'studying',stars:4,hearts:118,mood:72,days:15,streak:6,hours:41}
    ];
    const buddies=Array.isArray(savedBuddies)?savedBuddies:defaults;
    let savedSel='';
    try{savedSel=localStorage.getItem('lucky-selected-buddy')||''}catch(e){}
    return {
      avatars, pet,
      points:Number.isFinite(saved.points)?saved.points:236,
      level:7, petPulse:false, toast:'', entered:false,
      panX:0, panY:0, scale:.55, planW:4200, planH:1200,
      dragging:false, dragMoved:false, hasDragged:false,
      startX:0, startY:0, baseX:0, baseY:0,
      activeRoom:'休息舱', rooms:[{name:'登船口',x:300},{name:'厨房',x:950},{name:'休息舱',x:2100},{name:'客舱',x:3200},{name:'洗手间',x:3675},{name:'甲板',x:4025}],
      boatTiers:[
        {name:'小破船',min:0,desc:'补丁和旧帆，但能出发',src:'assets/boats/boat-1.webp'},
        {name:'小帆船',min:300,desc:'有帆有风，开始像样了',src:'assets/boats/boat-2.webp'},
        {name:'白色游艇',min:800,desc:'有甲板、泳池和暖光',src:'assets/boats/boat-3.webp'},
        {name:'豪华邮轮',min:1500,desc:'整片海都是你的客厅',src:'assets/boats/boat-4.webp'}
      ],
      decorMode:false, dragDecor:null, decorStartX:0, decorStartY:0, decorBaseX:0, decorBaseY:0,
      decor:loadDecor(),
      bindId:'', bindMsg:'', showBind:false,
      boundBuddies:buddies,
      selectedId:buddies.some(b=>b.id===savedSel)?savedSel:(buddies[0]?buddies[0].id:''),
      buddyPool:pool
    };
  },
  computed:{
    worldStyle(){return {transform:\`translate3d(\${this.panX}px,\${this.panY}px,0) scale(\${this.scale})\`}},
    boatTier(){let idx=0;this.boatTiers.forEach((t,i)=>{if(this.points>=t.min)idx=i});return idx},
    boat(){return this.boatTiers[this.boatTier]},
    nextBoat(){return this.boatTiers[Math.min(this.boatTiers.length-1,this.boatTier+1)]},
    boatNeed(){return this.boatTier>=this.boatTiers.length-1?0:Math.max(0,this.nextBoat.min-this.points)},
    boatProgress(){if(this.boatTier>=this.boatTiers.length-1)return 100;const cur=this.boat.min,next=this.nextBoat.min;return Math.max(0,Math.min(100,Math.round((this.points-cur)/(next-cur)*100)))},

    selected(){return this.boundBuddies.find(b=>b.id===this.selectedId)||this.boundBuddies[0]||null},
    nextNeed(){return 400},
    growthPct(){return Math.min(100,Math.round(this.points/this.nextNeed*100))},
    needMore(){return Math.max(0,this.nextNeed-this.points)}
  },
  mounted(){
    window.addEventListener('pointermove',this.onDragMove);
    window.addEventListener('pointerup',this.endDrag);
    window.addEventListener('resize',this.fitPlan);
  },
  beforeUnmount(){
    window.removeEventListener('pointermove',this.onDragMove);
    window.removeEventListener('pointerup',this.endDrag);
    window.removeEventListener('resize',this.fitPlan);
  },
  methods:{
    enterVilla(){this.entered=true;this.$nextTick(()=>this.fitPlan(true))},
    leaveVilla(){this.entered=false;this.dragging=false;this.dragDecor=null},
    focusRoom(r){
      this.activeRoom=r.name;
      const el=this.$refs.scene;if(!el)return;
      this.panX=el.clientWidth/2-r.x*this.scale;
      this.panY=(el.clientHeight-this.planH*this.scale)/2;
      this.clampView();
    },
    fitPlan(initial=false){
      if(!this.entered)return;
      const el=this.$refs.scene;if(!el)return;
      const vw=el.clientWidth,vh=el.clientHeight;
      if(initial)this.scale=Math.max(.32,Math.min(4.5,(vh*.97)/this.planH));
      const r=this.rooms.find(x=>x.name===this.activeRoom)||{x:2100};
      this.panX=vw/2-r.x*this.scale;
      this.panY=(vh-this.planH*this.scale)/2;
      this.clampView();
    },
    clampView(){
      const el=this.$refs.scene;if(!el)return;
      const vw=el.clientWidth,vh=el.clientHeight;
      const w=this.planW*this.scale,h=this.planH*this.scale;
      if(w<=vw)this.panX=(vw-w)/2;else this.panX=Math.max(vw-w-80,Math.min(80,this.panX));
      if(h<=vh)this.panY=(vh-h)/2;else this.panY=Math.max(vh-h-80,Math.min(80,this.panY));
    },
    startDrag(e){
      if(e.button!==undefined&&e.button!==0)return;
      if(e.target.closest('.wallet,.panel,.villa-back,.toast,.plan-tools,.decor-palette,button,input,a'))return;
      this.dragging=true;this.dragMoved=false;
      this.startX=e.clientX;this.startY=e.clientY;
      this.baseX=this.panX;this.baseY=this.panY;
    },
    startDecorDrag(item,e){
      if(!this.decorMode)return;
      if(e.button!==undefined&&e.button!==0)return;
      this.dragDecor=item;this.dragMoved=false;
      this.startX=e.clientX;this.startY=e.clientY;
      this.decorBaseX=item.x;this.decorBaseY=item.y;
    },
    onDragMove(e){
      if(this.dragDecor){
        const dx=(e.clientX-this.startX)/this.scale,dy=(e.clientY-this.startY)/this.scale;
        if(Math.hypot(dx,dy)>3)this.dragMoved=true;
        this.dragDecor.x=Math.max(0,Math.min(this.planW-this.dragDecor.w,this.decorBaseX+dx));
        this.dragDecor.y=Math.max(0,Math.min(this.planH-this.dragDecor.h,this.decorBaseY+dy));
        return;
      }
      if(!this.dragging)return;
      const dx=e.clientX-this.startX,dy=e.clientY-this.startY;
      if(Math.hypot(dx,dy)>6)this.dragMoved=true;
      this.panX=this.baseX+dx;this.panY=this.baseY+dy;
      this.clampView();
    },
    endDrag(){
      if(this.dragDecor){this.saveDecor();this.dragDecor=null;this.hasDragged=true;return}
      if(!this.dragging)return;
      this.dragging=false;
      if(this.dragMoved){this.hasDragged=true;setTimeout(()=>{this.dragMoved=false},90)}
    },
    toggleDecor(){this.decorMode=!this.decorMode;this.toast=this.decorMode?'装修模式：拖动家具调整位置':'退出装修模式';this.flash()},
    addDecor(type){
      const cfg={plant:{w:90,h:150},table:{w:120,h:100}}[type]||{w:90,h:150};
      this.decor.push({id:type+'-'+Date.now(),type,x:type==='plant'?1350:1650,y:type==='plant'?900:950,w:cfg.w,h:cfg.h});
      this.saveDecor();this.toast='加了一件'+(type==='plant'?'绿植':'小桌');this.flash();
    },
    onDecorClick(item){
      if(this.decorMode)return;
      if(item.type==='pet'&&!this.dragMoved)this.petLucky();
    },
    saveDecor(){try{localStorage.setItem(DECOR_KEY,JSON.stringify(this.decor))}catch(e){}},
    statusLabel(b){return b.status==='done'?'已打卡':b.status==='pending'?'待打卡':'学习中'},
    animalLabel(a){return {cat:'猫系',bear:'熊系',rabbit:'兔系',fox:'狐系'}[a]||'搭子'},
    moodText(b){return b.status==='done'?'元气满满':b.status==='pending'?'在等你':(b.mood||70)>=75?'很专注':'有点累'},
    moodEmoji(b){return b.status==='done'?'😊':b.status==='pending'?'😴':(b.mood||70)>=75?'🤓':'😌'},
    moodPct(b){return b.mood||(b.status==='done'?88:b.status==='studying'?74:62)},
    buddyStars(b){return b.stars||Math.min(5,3+(parseInt(String(b.id).slice(-1),10)||0)%3)},
    buddyHearts(b){return b.hearts||80+((parseInt(String(b.id).slice(-2),10)||12)*3)%90},
    buddyProgress(b){return b.progress||40+((parseInt(String(b.id).slice(-2),10)||12)*7)%55},
    buddyLevel(b){return b.level||4+this.buddyStars(b)},
    buddyDays(b){return b.days||6+((parseInt(String(b.id).slice(-2),10)||12)%18)},
    buddyStreak(b){return b.streak||2+((parseInt(String(b.id).slice(-1),10)||2)%6)},
    buddyHours(b){return b.hours||12+((parseInt(String(b.id).slice(-2),10)||12)%40)},
    selectBuddy(id){this.selectedId=id;this.persistSelected()},
    openBind(){this.showBind=true;this.bindMsg='';this.$nextTick(()=>this.$refs.bindInput&&this.$refs.bindInput.focus())},
    bindBuddy(){
      const id=this.bindId.trim();
      if(!/^\\d{6,12}$/.test(id)){this.bindMsg='请输入 6–12 位学号';return}
      if(this.boundBuddies.some(b=>b.id===id)){this.bindMsg='这个学号已经绑定啦';return}
      const info=this.buddyPool[id]||{name:'同学'+id.slice(-2),animal:['bear','cat','rabbit','fox'][this.boundBuddies.length%4],note:'新绑定的学习搭子',status:'pending'};
      this.boundBuddies.push({id,...info});
      this.selectedId=id;this.persistSelected();
      this.bindId='';this.showBind=false;this.bindMsg='已绑定 '+info.name+' · 学号 '+id;
      this.saveBound();
    },
    unbind(id){
      const b=this.boundBuddies.find(x=>x.id===id);
      this.boundBuddies=this.boundBuddies.filter(x=>x.id!==id);
      if(this.selectedId===id){
        this.selectedId=this.boundBuddies[0]?this.boundBuddies[0].id:'';
        this.persistSelected();
      }
      this.bindMsg='已解除'+(b?' '+b.name+' · ':' ')+'学号 '+id;
      this.saveBound();
    },
    persistSelected(){try{localStorage.setItem('lucky-selected-buddy',this.selectedId)}catch(e){}},
    petLucky(){if(this.dragMoved)return;this.toast='Lucky 蹭了蹭你的手，打了个小呼噜';this.flash();this.pulse()},
    feed(){
      if(this.pet.food<=0){this.toast='食物不够啦，点顶部「食物」看看怎么获取';this.flash();return}
      this.pet.food-=1;
      this.pet.satiety=Math.min(100,(this.pet.satiety||0)+25);
      this.pet.mood=Math.min(100,this.pet.mood+6);
      this.save();
      this.toast='Lucky 吃到了小饭团 · 饱食度 +25，心情也变好了';this.flash();this.pulse();
    },
    dress(){this.toast='Lucky 试了一件小披风，在垫子上转了两圈';this.flash();this.pulse()},
    openBook(){this.toast='图鉴里已经收集了 7 个小故事';this.flash()},
    sendGift(){
      if(!this.selected)return;
      this.toast='给 '+this.selected.name+' 送了一颗小星星，好感度 +5';this.flash();
    },
    upgrade(){
      if(this.points<100){this.toast='升级需要 100 学识，先去地图打卡攒一攒';this.flash();return}
      this.points-=100;this.level+=1;this.save();
      this.toast='Lucky 升级到 Lv.'+this.level+'，冒出了一圈小火星';this.flash();this.pulse();
    },
    pulse(){this.petPulse=false;requestAnimationFrame(()=>{this.petPulse=true});clearTimeout(this._p);this._p=setTimeout(()=>this.petPulse=false,700)},
    flash(){clearTimeout(this._t);this._t=setTimeout(()=>this.toast='',2800)},
    saveBound(){try{localStorage.setItem('lucky-bound-buddies',JSON.stringify(this.boundBuddies))}catch(e){}},
    save(){try{localStorage.setItem(LS_KEY,JSON.stringify({points:this.points,pet:this.pet,checked:(JSON.parse(localStorage.getItem(LS_KEY)||'{}').checked||{})}))}catch(e){}}
  }
}).mount('#app');
</script>
<script src="assets/nav-shell.js" defer></script>
</body>
</html>
`;
