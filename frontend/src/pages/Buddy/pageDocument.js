export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · 同航伙伴</title>
<script src="_vendor/gsap.min.js"></script>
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

  /* ===== 与旅行地图一致的深色页眉 ===== */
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
  .room.cabin-focus .roster,.room.cabin-focus .info{display:none!important}
  .cabin-panel-toggle{position:fixed;z-index:32;right:54px;top:16px;height:30px;padding:0 11px;border:1.4px solid var(--ink);border-radius:999px;background:rgba(253,247,233,.9);color:var(--ink-2);font-size:9px;font-weight:800;box-shadow:2px 3px 0 rgba(43,42,74,.12)}
  .cabin-panel-toggle:hover{background:#fff8e9}
  @media (max-width:760px){.cabin-panel-toggle{right:50px;top:10px}}
  .plan-scene{cursor:default}
  .room-pet{position:absolute;z-index:7;left:50%;bottom:4.5%;transform:translateX(-50%);width:190px;height:205px;cursor:pointer;user-select:none}
  .room-pet-mat{position:absolute;left:8%;bottom:4%;width:84%;height:28%;border-radius:50%;background:radial-gradient(ellipse at 50% 36%,#a9bd90,#708961);border:3px solid var(--room-line);box-shadow:0 12px 18px rgba(30,20,15,.28)}
  .room-pet-img{position:absolute;left:10%;bottom:12%;width:80%;height:auto;filter:drop-shadow(0 14px 14px rgba(40,25,15,.28));transition:transform .16s ease}
  .room-pet:hover .room-pet-img{transform:translateY(-4px) scale(1.03)}
  .room-pet-name{position:absolute;left:50%;bottom:-2%;transform:translateX(-50%);font-family:var(--latin);font-size:11px;font-weight:900;letter-spacing:.08em;color:#fff8e9;text-shadow:0 1px 2px rgba(35,25,20,.8)}
  .room-pet-bowl{position:absolute;right:1%;bottom:10%;width:38px;height:30px;padding:0;border:2px solid var(--room-line);border-radius:5px 5px 14px 14px;background:linear-gradient(180deg,#f4e6c9,#d9b98c);font-size:15px;line-height:1;box-shadow:2px 3px 0 rgba(35,25,20,.25);cursor:pointer}
  .room-pet-bowl:hover{transform:translateY(-2px)}
  /* ===== 客厅墙面：属性挂牌 + 荣誉墙（固定在墙上，不随房间移动） ===== */
  .wall-widget{position:absolute;z-index:6;pointer-events:none}
  .wall-widget::before{content:"";position:absolute;inset:-4px -4px -6px;border-radius:16px;background:rgba(40,25,10,.24);filter:blur(16px);transform:translate(3px,8px);z-index:-1}
  .wall-attr{left:7%;top:8.5%;width:clamp(240px,21vw,360px);transform:rotate(-1.3deg)}
  .wall-honor{left:0;top:0;width:380px;transform:rotate(1deg);transform-origin:0 0;pointer-events:auto}
  .wall-ropes{position:absolute;left:50%;top:-58px;width:156px;height:70px;transform:translateX(-50%)}
  .wall-board{position:relative;background:
      repeating-linear-gradient(0deg,rgba(120,85,40,.035) 0 1px,transparent 1px 4px),
      linear-gradient(180deg,rgba(255,250,238,.28),rgba(110,75,35,.07)),
      linear-gradient(175deg,#f4e8cd,#e3ca9b);
    border:2.5px solid var(--room-line);border-radius:12px;padding:14px 17px 15px;
    box-shadow:
      inset 0 1px 0 rgba(255,252,244,.6),
      inset 0 0 0 3px rgba(255,248,232,.4),
      inset 0 -5px 0 rgba(59,52,64,.12),
      inset 0 0 26px rgba(120,85,40,.18),
      0 3px 0 rgba(59,52,64,.2),
      0 10px 18px -10px rgba(30,18,8,.5),
      0 24px 32px -22px rgba(30,18,8,.45)}
  .wall-board::before{content:"";position:absolute;inset:6px;border:1px solid rgba(120,90,50,.35);border-radius:7px;pointer-events:none}
  .wall-board::after{content:"";position:absolute;left:7%;right:7%;bottom:-20px;height:24px;border-radius:50%;background:rgba(35,20,8,.3);filter:blur(10px);z-index:-1}
  .wb-head{position:relative;display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;padding-bottom:8px;margin-bottom:9px;border-bottom:1.6px dashed rgba(74,54,32,.35)}
  .wb-kicker{font-family:var(--latin);font-size:6px;font-weight:800;letter-spacing:1.8px;color:#8a6a3a}
  .wb-head b{font-family:var(--kai);font-size:19px;font-weight:800;color:#3b3440;letter-spacing:.06em;text-shadow:0 1px 0 rgba(255,251,240,.6)}
  .wb-lv{position:relative;margin-left:auto;font-family:var(--latin);font-size:9px;font-weight:800;color:#7a5716;background:#f6e6bd;border:1px solid #c9a763;border-radius:999px;padding:2px 8px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5)}
  .attr-hero{position:relative;display:flex;align-items:center;gap:9px;margin:0 0 9px;padding-bottom:8px;border-bottom:1px dashed rgba(74,54,32,.2)}
  .attr-ava{flex:0 0 auto;width:46px;height:46px;border-radius:50%;overflow:hidden;border:2px solid var(--room-line);background:radial-gradient(circle at 40% 30%,#fff6e2,#e8d3a8);box-shadow:inset 0 0 0 2px rgba(255,250,238,.6),0 2px 4px rgba(50,32,15,.25)}
  .attr-ava img{display:block;width:100%;height:100%;object-fit:cover;transform:scale(1.25);transform-origin:50% 30%}
  .attr-id b{display:block;font-family:var(--latin);font-size:12px;font-weight:900;letter-spacing:.06em;color:#3b3440}
  .attr-id small{display:block;margin-top:2px;font-size:8px;color:#8a7150}
  .attr-line{position:relative;display:flex;align-items:center;gap:8px;margin:8px 0}
  .attr-line>span{flex:0 0 66px;font-size:10px;font-weight:700;color:#4a3a26;white-space:nowrap}
  .attr-line>b{flex:0 0 42px;text-align:right;font-family:var(--latin);font-size:10px;font-weight:800;color:var(--coral-2)}
  .attr-bar{flex:1;height:9px;border-radius:99px;background:rgba(74,54,32,.16);border:1px solid rgba(74,54,32,.2);overflow:hidden;box-shadow:inset 0 1px 2px rgba(60,40,20,.2)}
  .attr-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#dfa63e,#c4704f);transition:width .35s}
  .attr-bar.mood i{background:linear-gradient(90deg,#8fae74,#6f8f5f)}
  .attr-bar.energy i{background:linear-gradient(90deg,#e8c25a,#a8b45a)}
  .attr-bar.bond i{background:linear-gradient(90deg,#e08a8a,#b23a33)}
  .attr-bar.grow i{background:linear-gradient(90deg,#7fa3b8,#4f7d8c)}
  .attr-foot{position:relative;display:flex;justify-content:space-between;gap:8px;margin-top:9px;padding-top:8px;border-top:1px dashed rgba(74,54,32,.3);font-size:9px;color:#7c674a}
  .attr-foot b{color:#3b2a17;font-family:var(--latin);font-size:10.5px}
  .honor-cabinet{background:repeating-linear-gradient(90deg,rgba(0,0,0,.055) 0 1px,transparent 1px 7px),linear-gradient(180deg,#6b4d29,#432d16 55%,#33220f);border:2.5px solid #24170a;border-radius:10px;padding:8px;box-shadow:inset 0 1px 0 rgba(255,226,170,.28),inset 0 0 0 2px rgba(255,226,170,.08),0 3px 0 rgba(20,12,4,.4),0 10px 18px -10px rgba(30,18,8,.55),0 24px 32px -22px rgba(30,18,8,.45)}
  .honor-cabinet::before{border-color:rgba(255,226,170,.12)}
  .honor-case{position:relative;border-radius:6px;padding:8px 10px 10px;overflow:hidden;background:radial-gradient(120% 80% at 50% 0%,rgba(255,236,196,.12),transparent 60%),linear-gradient(180deg,#3a2917,#241708);border:1.5px solid #1b1006;box-shadow:inset 0 0 26px rgba(0,0,0,.6),inset 0 2px 4px rgba(0,0,0,.5)}
  .honor-case::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(118deg,rgba(255,255,255,.14) 0 16%,transparent 16% 46%,rgba(255,255,255,.07) 46% 54%,transparent 54% 100%);mix-blend-mode:screen;opacity:.45}
  .honor-head{position:relative;display:flex;align-items:baseline;gap:7px;padding:1px 3px 8px;margin-bottom:1px;border-bottom:1px solid rgba(255,226,170,.18)}
  .honor-kicker{font-family:var(--latin);font-size:7px;font-weight:800;letter-spacing:1.8px;color:#b99a68}
  .honor-head b{font-family:var(--kai);font-size:22px;font-weight:800;color:#f2e2c4;letter-spacing:.08em;text-shadow:0 1px 2px rgba(0,0,0,.6)}
  .honor-count{position:relative;margin-left:auto;font-family:var(--latin);font-size:10px;font-weight:800;color:#f6e6bd;background:rgba(255,226,170,.12);border:1px solid rgba(255,226,170,.3);border-radius:999px;padding:2px 9px;white-space:nowrap}
  .honor-shelf{position:relative;padding-bottom:10px}
  .honor-row{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 2px 4px;z-index:1}
  .honor-plank{position:absolute;left:-7px;right:-7px;bottom:0;height:10px;border-radius:2px;background:linear-gradient(180deg,#9a7644,#5a3f22 45%,#34220f);box-shadow:0 4px 6px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,228,175,.35);z-index:0}
  .honor-badge{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;padding:2px 0 0;border:0;border-radius:8px;background:none;color:inherit;transition:background .15s ease}
  .honor-badge:hover{background:rgba(255,226,170,.07)}
  .honor-badge:focus-visible{outline:2px solid #f2d79a;outline-offset:2px}
  .honor-badge.active{background:rgba(255,226,170,.12)}
  .hb-disc{width:100%;max-width:64px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 36% 30%,#fffaf0,#ecd9ae 60%,#c9a468);border:2px solid rgba(40,26,11,.85);box-shadow:inset 0 0 0 3px rgba(255,250,238,.55),0 4px 7px rgba(0,0,0,.45)}
  .honor-badge.active .hb-disc{box-shadow:inset 0 0 0 3px rgba(255,250,238,.55),0 0 0 3px rgba(255,226,170,.5),0 4px 7px rgba(0,0,0,.45)}
  .hb-disc img{width:76%;height:76%;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(60,40,20,.3))}
  .honor-badge small{font-size:8px;font-weight:700;color:#e7d3ab;text-shadow:0 1px 2px rgba(0,0,0,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
  .honor-badge.locked .hb-disc{filter:grayscale(1) brightness(.8);opacity:.42}
  .honor-badge.locked small{color:#9a8764}
  .honor-foot{position:relative;margin:8px 2px 0;padding-top:7px;border-top:1px solid rgba(255,226,170,.16);text-align:center;font-size:8.5px;color:#c7ab7c}
  .honor-foot b{color:#f2e2c4;font-weight:800}
  .honor-detail{position:relative;margin:8px 2px 0;padding-top:8px;border-top:1px solid rgba(255,226,170,.16);color:#c7ab7c;font-size:8.5px}
  .hd-top{display:flex;align-items:center;justify-content:space-between;gap:6px}
  .hd-name{font-family:var(--kai);font-size:13px;font-weight:800;color:#f2e2c4;letter-spacing:.04em}
  .hd-state{font-family:var(--latin);font-size:7.5px;font-weight:800;padding:1px 7px;border-radius:99px;border:1px solid rgba(255,226,170,.3);color:#c7ab7c;white-space:nowrap}
  .hd-state.ok{background:#e8c88a;border-color:#e8c88a;color:#241708}
  .hd-how{margin:5px 0 6px;line-height:1.5}
  .hd-bar{height:6px;border-radius:99px;background:rgba(0,0,0,.4);border:1px solid rgba(255,226,170,.15);overflow:hidden}
  .hd-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#c99a3f,#ffe6a2);transition:width .3s ease}
  .hd-meta{display:flex;justify-content:space-between;margin-top:4px;font-size:8px;color:#b99a68}
  .hd-meta b{color:#f2e2c4;font-family:var(--latin)}
  /* —— 白色游艇：清爽白金面板 —— */
  .room.tier-1 .wall-board{background:repeating-linear-gradient(0deg,rgba(90,120,115,.025) 0 1px,transparent 1px 4px),linear-gradient(180deg,rgba(255,255,255,.6),rgba(210,224,220,.35)),linear-gradient(175deg,#fbfdfc,#e8efec);border-color:#7d918c;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 0 0 3px rgba(255,255,255,.55),inset 0 -5px 0 rgba(80,110,105,.08),inset 0 0 26px rgba(90,120,115,.08),0 3px 0 rgba(80,110,105,.15),0 10px 18px -10px rgba(40,60,58,.35),0 24px 32px -22px rgba(40,60,58,.3)}
  .room.tier-1 .wall-board::before{border-color:rgba(90,120,115,.25)}
  .room.tier-1 .wb-head{border-bottom-color:rgba(60,90,85,.25)}
  .room.tier-1 .wb-head b{color:#2f4a47;text-shadow:0 1px 0 rgba(255,255,255,.9)}
  .room.tier-1 .wb-kicker{color:#6f8a84}
  .room.tier-1 .wb-lv{color:#3f6b62;background:#e3f0ea;border-color:#9cc0b4;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}
  .room.tier-1 .attr-line>span{color:#4a5a56}
  .room.tier-1 .attr-line>b{color:#c4704f}
  .room.tier-1 .attr-bar{background:rgba(60,90,85,.12);border-color:rgba(60,90,85,.18);box-shadow:inset 0 1px 2px rgba(40,70,65,.15)}
  .room.tier-1 .attr-foot{color:#7c8a86;border-top-color:rgba(60,90,85,.18)}
  .room.tier-1 .attr-foot b{color:#2f4a47}
  .room.tier-1 .attr-hero{border-bottom-color:rgba(60,90,85,.16)}
  .room.tier-1 .attr-ava{border-color:#7d918c;background:radial-gradient(circle at 40% 30%,#f4fbf9,#c9dad5)}
  .room.tier-1 .attr-id b{color:#2f4a47}
  .room.tier-1 .attr-id small{color:#7c8a86}
  .room.tier-1 .honor-cabinet{background:repeating-linear-gradient(90deg,rgba(90,120,115,.05) 0 1px,transparent 1px 7px),linear-gradient(180deg,#eef4f1,#c8d4cf);border-color:#8a9793;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 0 0 2px rgba(255,255,255,.4),0 3px 0 rgba(60,85,80,.2),0 10px 18px -10px rgba(40,60,58,.4),0 24px 32px -22px rgba(40,60,58,.35)}
  .room.tier-1 .honor-case{background:radial-gradient(120% 80% at 50% 0%,rgba(255,255,255,.4),transparent 60%),linear-gradient(180deg,#cfdcd7,#b7c7c1);border-color:#9fb0ab;box-shadow:inset 0 0 26px rgba(60,85,80,.2),inset 0 2px 4px rgba(60,85,80,.15)}
  .room.tier-1 .honor-head{border-bottom-color:rgba(60,90,85,.25)}
  .room.tier-1 .honor-head b{color:#2f4a47;text-shadow:0 1px 0 rgba(255,255,255,.9)}
  .room.tier-1 .honor-kicker{color:#5f7c76}
  .room.tier-1 .honor-count{color:#2f4a47;background:rgba(255,255,255,.55);border-color:#9cc0b4}
  .room.tier-1 .honor-plank{background:linear-gradient(180deg,#e6e0d2,#bdb29c 45%,#948a76);box-shadow:0 4px 6px rgba(60,85,80,.25),inset 0 1px 0 rgba(255,255,255,.6)}
  .room.tier-1 .honor-badge small{color:#3f534f;text-shadow:0 1px 0 rgba(255,255,255,.6)}
  .room.tier-1 .honor-badge:hover{background:rgba(60,90,85,.08)}
  .room.tier-1 .honor-badge.active{background:rgba(60,90,85,.12)}
  .room.tier-1 .honor-foot{color:#6f8a84;border-top-color:rgba(60,90,85,.2)}
  .room.tier-1 .honor-foot b{color:#2f4a47}
  .room.tier-1 .honor-detail{color:#5f7c76;border-top-color:rgba(60,90,85,.2)}
  .room.tier-1 .hd-name{color:#2f4a47}
  .room.tier-1 .hd-state{border-color:rgba(60,90,85,.3);color:#5f7c76}
  .room.tier-1 .hd-state.ok{background:#9cc0b4;border-color:#9cc0b4;color:#10312c}
  .room.tier-1 .hd-bar{background:rgba(60,90,85,.15);border-color:rgba(60,90,85,.2)}
  .room.tier-1 .hd-bar i{background:linear-gradient(90deg,#5e9a8c,#9ccfbf)}
  .room.tier-1 .hd-meta{color:#6f8a84}
  .room.tier-1 .hd-meta b{color:#2f4a47}
  /* —— 豪华邮轮：黑漆描金 + 酒红绒面 —— */
  .room.tier-2 .wall-board{background:radial-gradient(circle at 18% 8%,rgba(255,220,140,.14),transparent 55%),repeating-linear-gradient(0deg,rgba(201,162,74,.045) 0 1px,transparent 1px 5px),linear-gradient(175deg,#2a2233,#141019);border-color:#c9a24a;box-shadow:inset 0 1px 0 rgba(255,230,170,.3),inset 0 0 0 2px rgba(201,162,74,.32),inset 0 -5px 0 rgba(0,0,0,.4),inset 0 0 28px rgba(0,0,0,.5),0 3px 0 rgba(0,0,0,.45),0 12px 18px -10px rgba(0,0,0,.6),0 26px 34px -22px rgba(0,0,0,.55)}
  .room.tier-2 .wall-board::before{border-color:rgba(201,162,74,.5)}
  .room.tier-2 .wall-board::after{background:rgba(0,0,0,.45)}
  .room.tier-2 .wb-head{border-bottom-color:rgba(201,162,74,.4)}
  .room.tier-2 .wb-head b{color:#f4dfa0;text-shadow:0 1px 2px rgba(0,0,0,.8)}
  .room.tier-2 .wb-kicker{color:#c9a24a}
  .room.tier-2 .wb-lv{color:#f7e6b4;background:rgba(201,162,74,.16);border-color:rgba(201,162,74,.55);box-shadow:inset 0 1px 0 rgba(255,240,200,.25)}
  .room.tier-2 .attr-line>span{color:#e6d5ad}
  .room.tier-2 .attr-line>b{color:#f0c669}
  .room.tier-2 .attr-bar{background:rgba(0,0,0,.5);border-color:rgba(201,162,74,.28);box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}
  .room.tier-2 .attr-bar i{background:linear-gradient(90deg,#b78a33,#f4dfa0)}
  .room.tier-2 .attr-bar.mood i{background:linear-gradient(90deg,#9c8a3f,#d9c46e)}
  .room.tier-2 .attr-bar.energy i{background:linear-gradient(90deg,#a8862f,#f0d488)}
  .room.tier-2 .attr-bar.bond i{background:linear-gradient(90deg,#a1352f,#e07a5f)}
  .room.tier-2 .attr-bar.grow i{background:linear-gradient(90deg,#8a6f2a,#e2c06a)}
  .room.tier-2 .attr-foot{color:#bda87c;border-top-color:rgba(201,162,74,.32)}
  .room.tier-2 .attr-foot b{color:#f4dfa0}
  .room.tier-2 .attr-hero{border-bottom-color:rgba(201,162,74,.25)}
  .room.tier-2 .attr-ava{border-color:#c9a24a;background:radial-gradient(circle at 40% 30%,#3a3040,#1b141c);box-shadow:inset 0 0 0 2px rgba(201,162,74,.3),0 2px 4px rgba(0,0,0,.4)}
  .room.tier-2 .attr-id b{color:#f4dfa0}
  .room.tier-2 .attr-id small{color:#bda87c}
  .room.tier-2 .honor-cabinet{background:repeating-linear-gradient(90deg,rgba(201,162,74,.1) 0 1px,transparent 1px 7px),linear-gradient(180deg,#3a2d17,#1a1208);border-color:#c9a24a;box-shadow:inset 0 1px 0 rgba(255,230,170,.35),inset 0 0 0 2px rgba(201,162,74,.3),0 3px 0 rgba(0,0,0,.5),0 10px 18px -10px rgba(0,0,0,.6),0 24px 32px -22px rgba(0,0,0,.55)}
  .room.tier-2 .honor-case{background:radial-gradient(120% 80% at 50% 0%,rgba(255,214,120,.2),transparent 60%),linear-gradient(180deg,#4a1118,#22060b);border-color:#8f6a25;box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 2px 6px rgba(0,0,0,.6)}
  .room.tier-2 .honor-head b{color:#f4dfa0}
  .room.tier-2 .honor-kicker{color:#c9a24a}
  .room.tier-2 .honor-count{color:#22160a;background:linear-gradient(180deg,#f6e4b0,#d4af5e);border-color:#8f6a25}
  .room.tier-2 .honor-plank{background:linear-gradient(180deg,#f0d998,#c09544 45%,#7a5620);box-shadow:0 4px 6px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,244,200,.6)}
  .room.tier-2 .honor-badge small{color:#e9d7a8}
  .room.tier-2 .honor-badge:hover{background:rgba(201,162,74,.12)}
  .room.tier-2 .honor-badge.active{background:rgba(201,162,74,.18)}
  .room.tier-2 .honor-foot{color:#c9a24a;border-top-color:rgba(201,162,74,.35)}
  .room.tier-2 .honor-foot b{color:#f4dfa0}
  .room.tier-2 .honor-detail{color:#c9a24a;border-top-color:rgba(201,162,74,.35)}
  .room.tier-2 .hd-name{color:#f4dfa0}
  .room.tier-2 .hd-state{border-color:rgba(201,162,74,.45);color:#e9d7a8}
  .room.tier-2 .hd-state.ok{background:#e8c88a;border-color:#e8c88a;color:#241708}
  .room.tier-2 .hd-bar{background:rgba(0,0,0,.5);border-color:rgba(201,162,74,.3)}
  .room.tier-2 .hd-bar i{background:linear-gradient(90deg,#b78a33,#ffe6a2)}
  .room.tier-2 .hd-meta{color:#bda87c}
  .room.tier-2 .hd-meta b{color:#f4dfa0}
  @media (max-width:900px){.wall-widget{display:none}}
  .room-world{position:absolute;inset:0;overflow:hidden;background:var(--room-wall,#d8c5a2)}
  .room-world.room-rest{background:#7d674d}
  .room-world.room-rest .room-svg{filter:brightness(.92) sepia(.08)}
  .room-svg{display:block;width:100%;height:100%}
  .room.tier-0{--room-wall:#d8c5a2;--room-side:#b29a78;--room-floor:#b18a5d;--room-line:#3b3440;--room-patch:#9a7045;--room-beam:#8a6844}
  .room.tier-1{--room-wall:#eef4f1;--room-side:#dbe5e1;--room-floor:#d3c8b1;--room-line:#3f5257;--room-patch:#c6d1cb;--room-beam:#aab8b2}
  .room.tier-2{--room-wall:#f2e3bb;--room-side:#d8bc83;--room-floor:#6d4a25;--room-line:#7c5a1e;--room-patch:#a87c3d;--room-beam:#c9a24a}
  .room.tier-3{--room-wall:#f2e3bb;--room-side:#d8bc83;--room-floor:#6d4a25;--room-line:#7c5a1e;--room-patch:#a87c3d;--room-beam:#c9a24a}
  .room.tier-2 .room-svg{filter:saturate(1.06) brightness(1.02)}
  .room.tier-2 .room-world::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(58% 46% at 50% 16%,rgba(255,215,120,.2),transparent 70%);mix-blend-mode:screen}
  .room.tier-1 .room-world::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(70% 50% at 50% 40%,rgba(210,240,238,.12),transparent 72%)}
  .plan-scene{position:absolute;inset:0;overflow:hidden;cursor:grab;touch-action:none;user-select:none;background:radial-gradient(900px 700px at 50% 45%,#fbf1dd 0%,#f2e6cf 55%,#e7d4b3 100%)}
  .plan-scene::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .25s ease}
  .room.tier-0 .plan-svg{filter:sepia(.24) saturate(.78) brightness(.88) contrast(.98)}
  .room.tier-0 .plan-scene::before{opacity:.08;background:linear-gradient(180deg,rgba(255,226,170,.18),rgba(54,32,18,.06))}
  .room.tier-1 .plan-svg{filter:sepia(.12) saturate(1.04) brightness(.98)}
  .room.tier-1 .plan-scene::before{opacity:.12;background:linear-gradient(180deg,rgba(255,209,136,.16),rgba(47,111,120,.1))}
  .room.tier-2 .plan-svg{filter:saturate(.92) brightness(1.06) hue-rotate(-6deg)}
  .room.tier-2 .plan-scene::before{opacity:.1;background:linear-gradient(180deg,rgba(210,240,238,.2),rgba(90,160,165,.08))}
  .room.tier-3 .plan-svg{filter:sepia(.1) saturate(1.14) brightness(1.04)}
  .room.tier-3 .plan-scene::before{opacity:.16;background:radial-gradient(760px 460px at 76% 18%,rgba(255,222,150,.3),transparent 65%),linear-gradient(180deg,rgba(178,58,51,.06),rgba(223,166,62,.12))}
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
  .boat-gate{background:
    radial-gradient(620px 380px at 18% 14%,rgba(255,255,255,.55),transparent 64%),
    linear-gradient(180deg,#fdf5e6 0%,#f9e8ca 34%,#eee2ca 52%,#cfe6e2 64%,#96cdcb 100%)}
  .boat-gate::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;
    background:linear-gradient(180deg,rgba(255,248,231,.14) 0%,transparent 30%,transparent 66%,rgba(47,111,120,.08) 100%)}
  .boat-sun{position:absolute;z-index:0;top:12%;right:16%;width:clamp(70px,8vw,110px);aspect-ratio:1;border-radius:50%;
    background:radial-gradient(circle at 50% 50%,#fffbe0 0 38%,#ffd88b 58%,rgba(255,205,120,0) 74%);
    box-shadow:0 0 80px 38px rgba(255,222,150,.3);animation:sunBreathe 9s ease-in-out infinite}
  .boat-cloud{position:absolute;z-index:0;height:24px;border-radius:999px;background:rgba(255,250,240,.58);filter:blur(7px);opacity:.7;animation:cloudDrift linear infinite}
  .boat-cloud::before,.boat-cloud::after{content:"";position:absolute;border-radius:50%;background:inherit}
  .boat-cloud.a{top:18%;left:-18%;width:190px;animation-duration:80s}
  .boat-cloud.a::before{width:84px;height:84px;left:28px;top:-42px}
  .boat-cloud.a::after{width:60px;height:60px;right:28px;top:-26px}
  .boat-cloud.b{top:31%;left:-8%;width:140px;height:18px;opacity:.45;animation-duration:110s;animation-delay:-40s}
  .boat-cloud.b::before{width:58px;height:58px;left:20px;top:-28px}
  .boat-cloud.b::after{width:42px;height:42px;right:20px;top:-18px}
  .boat-horizon{position:absolute;z-index:0;left:0;right:0;top:61.5%;height:54px;pointer-events:none;filter:blur(9px);
    background:linear-gradient(180deg,rgba(255,242,205,0),rgba(255,240,200,.35) 48%,rgba(255,255,255,0))}
  .boat-sea{position:absolute;z-index:0;left:0;right:0;bottom:0;height:38%;pointer-events:none;
    background:
      radial-gradient(520px 180px at 28% 18%,rgba(255,255,255,.25),transparent 68%),
      radial-gradient(720px 260px at 72% 58%,rgba(74,159,166,.22),transparent 72%),
      linear-gradient(180deg,rgba(214,236,231,0),#b7ddd8 28%,#8ac8c6 62%,#68b4b9 100%)}
  .boat-sea::before{content:"";position:absolute;inset:0;
    background:linear-gradient(180deg,rgba(255,248,226,.35),transparent 20%)}
  .boat-sea::after{content:"";position:absolute;inset:0;opacity:.12;mix-blend-mode:multiply;
    background-image:radial-gradient(circle at 20% 30%,rgba(47,111,120,.5) 0 1px,transparent 1.6px),radial-gradient(circle at 70% 60%,rgba(47,111,120,.4) 0 1px,transparent 1.5px);
    background-size:180px 120px,240px 160px}
  .boat-sun-glint{position:absolute;z-index:1;top:0;right:14%;width:120px;height:64%;pointer-events:none;
    background:linear-gradient(180deg,rgba(255,240,180,.48),transparent 82%);filter:blur(13px);
    transform:skewX(-8deg);opacity:.7;animation:sunPath 7s ease-in-out infinite}
  .boat-waves{position:absolute;z-index:1;inset:0;pointer-events:none;overflow:hidden}
  .boat-waves svg{position:absolute;left:0;bottom:0;width:100%;height:100%}
  .boat-waves path{vector-effect:non-scaling-stroke}
  .boat-stage{position:absolute;z-index:2;left:50%;top:42%;transform:translate(-50%,-50%);
    width:min(920px,78vw);height:min(60vh,560px);display:flex;align-items:flex-end;justify-content:center;
    pointer-events:none}
  .boat-photo{display:block;max-width:100%;max-height:60vh;width:auto;height:auto;
    filter:saturate(.96);user-select:none;-webkit-user-drag:none}
  .boat-shadow{position:absolute;z-index:-1;left:14%;bottom:3%;width:72%;height:7%;border-radius:50%;
    background:radial-gradient(ellipse at center,rgba(47,111,120,.3),transparent 72%);filter:blur(9px)}
  .boat-stage{pointer-events:auto;cursor:pointer}
  /* ===== 海崖灯塔 · 消息灯号 ===== */
  .boat-beacon{position:absolute;z-index:3;left:1.5%;bottom:34%;width:clamp(240px,25vw,500px);display:block;line-height:0;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 16px 22px rgba(34,58,60,.26));transition:transform .2s ease}
  .boat-beacon:hover{transform:translateY(-3px) scale(1.01)}
  .boat-beacon img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none}
  .boat-beacon::after{content:"";position:absolute;left:50%;bottom:-3%;width:86%;height:9%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(26,64,66,.34),transparent 70%);filter:blur(6px);z-index:-1}
  .beacon-beam{position:absolute;left:50%;top:12.6%;width:300%;height:30%;transform-origin:0 50%;pointer-events:none;opacity:0;background:linear-gradient(90deg,rgba(255,240,186,.78),rgba(255,220,130,.24) 45%,rgba(255,220,130,0) 78%);clip-path:polygon(0 44%,100% 0,100% 100%,0 56%);mix-blend-mode:screen;filter:blur(2px)}
  .boat-beacon.alert .beacon-beam{opacity:.6;animation:beaconSweep 7.5s linear infinite}
  .beacon-lamp{position:absolute;left:50%;top:12.6%;width:24%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,248,214,.95),rgba(255,214,110,.6) 42%,rgba(255,214,110,0) 72%);mix-blend-mode:screen;opacity:.55}
  .boat-beacon.alert .beacon-lamp{opacity:1;animation:beaconPulse 2.4s ease-in-out infinite}
  .beacon-flash{position:absolute;left:50%;top:12.6%;width:26%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(255,226,150,.9);pointer-events:none;opacity:0}
  .boat-beacon.alert .beacon-flash{animation:beaconFlash 2.4s ease-out infinite}
  .boat-beacon.alert{filter:drop-shadow(0 16px 22px rgba(34,58,60,.26)) drop-shadow(0 0 16px rgba(255,220,140,.38))}
  @keyframes beaconFlash{0%{transform:translate(-50%,-50%) scale(.55);opacity:.95}70%{opacity:0}100%{transform:translate(-50%,-50%) scale(2.2);opacity:0}}
  .beacon-badge{position:absolute;left:58.5%;top:2%;min-width:21px;height:21px;padding:0 5px;border-radius:999px;background:linear-gradient(145deg,#e0554a,#a1312a);color:#fff6e2;border:1.5px solid #fff6e2;font-family:var(--latin);font-size:11px;font-weight:900;line-height:18px;text-align:center;box-shadow:0 3px 7px rgba(60,20,15,.4);animation:beaconBadge 1.6s ease-in-out infinite}
  .beacon-tip{position:absolute;left:50%;top:-18px;transform:translate(-50%,-100%);white-space:nowrap;padding:8px 18px;border-radius:999px;background:#fff8e9;border:1.8px solid var(--ink);font-family:'Microsoft YaHei','PingFang SC',sans-serif;font-size:16px;font-weight:800;letter-spacing:.02em;color:var(--ink);box-shadow:3px 4px 0 rgba(43,42,74,.16),0 6px 14px rgba(43,42,74,.12);animation:beaconTip 1.6s ease-in-out infinite}
  .beacon-tip::before{content:"";display:inline-block;width:9px;height:9px;margin-right:7px;border-radius:50%;background:#d95046;box-shadow:0 0 7px rgba(217,80,70,.8);vertical-align:1px}
  .beacon-tip::after{content:"";position:absolute;left:50%;bottom:-6px;width:9px;height:9px;transform:translateX(-50%) rotate(45deg);background:#fff8e9;border-right:1.8px solid var(--ink);border-bottom:1.8px solid var(--ink)}
  .beacon-badge{font-size:12px;min-width:24px;height:24px;line-height:20px}
  @keyframes beaconSweep{from{transform:rotate(-10deg)}to{transform:rotate(350deg)}}
  @keyframes beaconPulse{0%,100%{transform:translate(-50%,-50%) scale(.9);opacity:.72}50%{transform:translate(-50%,-50%) scale(1.18);opacity:1}}
  @keyframes beaconBadge{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.08)}}
  @keyframes beaconTip{0%,100%{transform:translate(-50%,-100%) translateY(0)}50%{transform:translate(-50%,-100%) translateY(-3px)}}
  @media (prefers-reduced-motion: reduce){.boat-beacon.alert .beacon-beam,.boat-beacon.alert .beacon-lamp,.boat-beacon.alert .beacon-flash,.beacon-badge,.beacon-tip{animation:none}}
  @media (max-width:680px){.boat-beacon{left:2.5%;bottom:7%;width:118px}}
  .boat-plan{position:absolute;z-index:8;right:56px;top:50%;transform:translateY(-50%);width:min(330px,25vw);max-height:calc(100vh - 130px);
    display:flex;flex-direction:column;gap:0;padding:0;background:none;border:0;box-shadow:none}
  .boat-plan-tabs{position:absolute;z-index:3;left:0;right:auto;top:-27px;display:flex;gap:6px}
  .boat-plan-tabs button{padding:4px 9px;border:1px solid rgba(43,42,74,.25);border-radius:999px;background:rgba(253,247,233,.92);font-size:10px;font-weight:800;color:rgba(43,42,74,.62)}
  .boat-plan-tabs button.on{background:var(--ink);border-color:var(--ink);color:#fff8e9}
  .boat-plan-canvas{position:relative;width:100%;line-height:0}
  .boat-plan-img{display:block;width:100%;height:auto;border-radius:0;background:transparent}
  .boat-plan-label{position:absolute;z-index:2;transform:translate(-50%,-50%);padding:0;border:0;background:none;box-shadow:none;text-align:center;pointer-events:auto;cursor:pointer;white-space:nowrap;font-family:var(--kai);font-size:17px;font-weight:900;line-height:1;color:#2f4a4f;letter-spacing:.03em;text-shadow:0 0 2px #fff,0 0 4px #fff,0 0 7px #fff,0 1px 2px #fff,0 2px 3px rgba(255,248,233,.95);transition:transform .16s ease,color .16s ease}
  .boat-plan-label:hover,.boat-plan-label:focus-visible{transform:translate(-50%,-50%) scale(1.12);color:#6f1712;outline:none}
  .boat-star-trail{position:absolute;inset:0;z-index:7;width:100%;height:100%;pointer-events:none;overflow:visible}
  .boat-star-trail .trail-under{fill:none;stroke:rgba(255,226,150,.5);stroke-width:10;stroke-linecap:round;filter:blur(5px)}
  .boat-star-trail .trail-line{fill:none;stroke:url(#trailGrad);stroke-width:3.4;stroke-linecap:round;filter:drop-shadow(0 0 6px rgba(255,214,120,.95))}
  .boat-star-trail .trail-knot{fill:#ffe7a0;filter:drop-shadow(0 0 9px rgba(255,214,120,1));transform-box:fill-box;transform-origin:center;animation:trailTwinkle 2.4s ease-in-out infinite}
  .boat-star-trail .trail-star{fill:#ffe9ac;stroke:#c08a22;stroke-width:1.1;transform-box:fill-box;transform-origin:center;animation:trailTwinkle 2.6s ease-in-out infinite;filter:drop-shadow(0 0 6px rgba(255,214,120,.95))}
  .boat-star-trail .trail-star.d1{animation-delay:.3s}
  .boat-star-trail .trail-star.d2{animation-delay:.6s}
  .boat-star-trail .trail-star.d3{animation-delay:.9s}
  .boat-star-trail .trail-star.d4{animation-delay:1.2s}
  .boat-star-trail .trail-star.d5{animation-delay:1.5s}
  .boat-star-trail .trail-dot{fill:#ffe7a0;transform-box:fill-box;transform-origin:center;animation:trailTwinkle 2.2s ease-in-out infinite;filter:drop-shadow(0 0 4px rgba(255,214,120,.9))}
  .boat-star-trail .trail-dot.d1{animation-delay:.45s}
  .boat-star-trail .trail-dot.d2{animation-delay:.9s}
  .boat-star-trail .trail-dot.d3{animation-delay:1.35s}
  @keyframes trailTwinkle{0%,100%{opacity:.45;transform:scale(.72)}50%{opacity:1;transform:scale(1.12)}}
  @media (max-width:900px){.boat-star-trail{display:none}}
  .boat-hover-tip{position:absolute;z-index:6;left:50%;bottom:22px;transform:translateX(-50%);font-size:9px;font-weight:700;color:var(--muted);letter-spacing:.08em;pointer-events:none}
  @keyframes planIn{from{opacity:0;transform:translateY(-48%) scale(.98)}to{opacity:1;transform:translateY(-50%) scale(1)}}
  @media (max-width:900px){.boat-plan{display:none}.boat-hover-tip{display:none}}
  .boat-tier-rail{position:absolute;z-index:6;left:50%;bottom:114px;transform:translateX(-50%);
    display:flex;gap:7px;padding:6px;max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none;
    background:rgba(253,247,233,.84);border:1.4px solid rgba(43,42,74,.26);border-radius:14px;
    box-shadow:3px 4px 0 rgba(43,42,74,.1);backdrop-filter:blur(4px)}
  .boat-tier-rail::-webkit-scrollbar{display:none}
  .boat-tier{flex:0 0 auto;width:112px;padding:5px 4px;border:1.4px solid transparent;border-radius:9px;text-align:center;cursor:pointer}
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
  @keyframes sunBreathe{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.05);opacity:1}}
  @keyframes cloudDrift{from{transform:translateX(-16vw)}to{transform:translateX(118vw)}}
  @keyframes sunPath{0%,100%{opacity:.55;transform:skewX(-8deg) scaleX(.95)}50%{opacity:.85;transform:skewX(-8deg) scaleX(1.05)}}
  @media (max-width:680px){
    .boat-stage{width:92vw;top:42%}
    .boat-photo{max-height:42vh}
    .boat-tier-rail{bottom:84px;gap:4px;padding:5px}
    .boat-tier{width:78px}
    .boat-tier img{height:34px}
    .boat-tier b{font-size:8px}
    .boat-tier small{font-size:6px}
  }
  .shop-screen{position:fixed;inset:0;z-index:100;overflow:auto;background:
    radial-gradient(900px 520px at 18% 8%,rgba(255,255,255,.7),transparent 62%),
    radial-gradient(700px 500px at 88% 90%,rgba(154,188,134,.24),transparent 62%),
    linear-gradient(180deg,#fbf3df 0%,#f6e8cb 58%,#ecd7b3 100%);color:var(--ink)}
  .shop-screen::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.2;mix-blend-mode:multiply;
    background-image:radial-gradient(rgba(96,74,44,.14) 1px,transparent 1px);background-size:5px 5px}
  .shop-exit,.shop-back{position:absolute;z-index:3;top:22px;left:22px;height:34px;padding:0 14px;border:1.5px solid var(--ink);border-radius:999px;background:rgba(253,247,233,.94);font-family:var(--kai);font-size:11px;font-weight:800;color:var(--ink);box-shadow:2px 3px 0 rgba(43,42,74,.12);cursor:pointer}
  .shop-back{top:22px;left:auto;right:22px}
  .shop-exit:hover,.shop-back:hover{background:#fff8e9;transform:translateY(-1px)}
  .shop-lobby{position:relative;z-index:1;max-width:1220px;margin:0 auto;min-height:100vh;padding:78px 28px 30px;display:grid;grid-template-columns:.82fr 1.18fr;gap:34px;align-items:center}
  .shop-mascot-box{position:relative;display:flex;align-items:flex-end;justify-content:center;min-height:520px}
  .shop-mascot{display:block;width:min(360px,29vw);max-height:68vh;object-fit:contain;filter:drop-shadow(0 18px 22px rgba(68,48,26,.22))}
  .shop-bubble{position:absolute;z-index:2;left:50%;top:4%;transform:translateX(-50%) rotate(-1.5deg);width:min(290px,25vw);padding:14px 16px;border:1.6px solid var(--ink);border-radius:14px;background:rgba(255,251,240,.97);box-shadow:4px 5px 0 rgba(43,42,74,.12)}
  .shop-bubble::after{content:"";position:absolute;left:38px;bottom:-12px;width:18px;height:18px;background:rgba(255,251,240,.97);border-right:1.6px solid var(--ink);border-bottom:1.6px solid var(--ink);transform:rotate(45deg)}
  .shop-bubble b{display:block;font-family:var(--kai);font-size:17px;color:var(--ink)}
  .shop-bubble span{display:block;margin-top:5px;font-size:10px;line-height:1.6;color:var(--muted)}
  .shop-choice-grid{display:flex;flex-direction:column;gap:13px}
  .shop-choice{display:flex;align-items:center;gap:16px;padding:10px 14px 10px 10px;border:1.5px solid rgba(43,42,74,.5);border-radius:14px;background:rgba(255,250,240,.78);text-align:left;cursor:pointer;transition:transform .16s ease,background .16s ease,box-shadow .16s ease;box-shadow:2px 3px 0 rgba(43,42,74,.08)}
  .shop-choice:hover{transform:translateY(-2px);background:#fffbf0;box-shadow:4px 6px 0 rgba(43,42,74,.13)}
  .shop-choice-art{flex:0 0 178px;height:126px;display:flex;align-items:center;justify-content:center;overflow:hidden}
  .shop-choice-art img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 7px 10px rgba(58,40,20,.14))}
  .shop-choice-copy{display:flex;flex-direction:column;min-width:0}
  .shop-choice-copy small,.shop-store-copy small{font-family:var(--latin);font-size:7px;font-weight:900;letter-spacing:1.5px;color:var(--coral)}
  .shop-choice-copy b{font-family:var(--kai);font-size:22px;line-height:1.1;margin-top:2px}
  .shop-choice-copy p{margin:5px 0 0;font-size:10px;color:var(--muted)}
  .shop-choice-copy em{margin-top:8px;font-style:normal;font-family:var(--kai);font-size:11px;font-weight:800;color:var(--teal-deep)}
  .shop-store{position:relative;z-index:1;max-width:1180px;margin:0 auto;min-height:100vh;padding:76px 26px 34px}
  .shop-store-head{display:grid;grid-template-columns:.95fr 1.05fr;gap:24px;align-items:center;padding:12px 18px 18px;border-bottom:1px dashed rgba(43,42,74,.28)}
  .shop-store-art{height:min(48vh,420px);display:flex;align-items:center;justify-content:center}
  .shop-store-art img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 14px 20px rgba(58,40,20,.2))}
  .shop-store-copy h2{margin:3px 0 8px;font-family:var(--kai);font-size:36px;line-height:1.1}
  .shop-store-copy p{max-width:380px;margin:0;font-size:11px;line-height:1.7;color:var(--muted)}
  .shop-wallet{display:inline-flex;align-items:center;gap:5px;margin-top:16px;padding:6px 12px;border:1.4px solid var(--ink);border-radius:999px;background:#fff8e9;font-size:10px;font-weight:800;color:var(--ink-2)}
  .shop-wallet b{font-family:var(--latin);font-size:14px}
  .shop-items{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}
  .shop-item{min-height:150px;padding:14px 10px;border:1.5px solid rgba(43,42,74,.45);border-radius:12px;background:rgba(255,250,240,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;cursor:pointer;transition:transform .15s ease,background .15s ease,box-shadow .15s ease}
  .shop-item:hover{transform:translateY(-3px);background:#fffbf0;box-shadow:3px 5px 0 rgba(43,42,74,.12)}
  .shop-item-icon{font-size:38px;line-height:1;filter:drop-shadow(0 3px 2px rgba(58,40,20,.12))}
  .shop-item b{font-family:var(--kai);font-size:15px;color:var(--ink)}
  .shop-item-price{font-family:var(--latin);font-size:9px;font-weight:900;color:var(--coral)}
  .shop-store-note{margin:20px 0 0;text-align:center;font-size:9px;color:var(--muted);letter-spacing:.04em}
  @media (max-width:900px){
    .shop-lobby{grid-template-columns:1fr;gap:10px;padding:70px 16px 24px}
    .shop-mascot-box{min-height:0;flex-direction:row;gap:8px}
    .shop-mascot{width:150px;max-height:210px}
    .shop-bubble{position:relative;left:auto;top:auto;transform:rotate(-1.5deg);width:min(300px,60vw)}
    .shop-bubble::after{left:22px}
    .shop-choice-art{flex-basis:120px;height:100px}
    .shop-store{padding:68px 14px 24px}
    .shop-store-head{grid-template-columns:1fr;gap:4px}
    .shop-store-art{height:30vh}
    .shop-store-copy h2{font-size:28px}
    .shop-items{grid-template-columns:repeat(2,1fr)}
    .shop-back{top:22px;right:14px}
  }

  .shop-lobby{display:block;max-width:1220px;min-height:100vh;padding:70px 20px 20px;position:relative}
  .shop-map{position:relative;width:100%;min-height:calc(100vh - 90px);max-width:1160px;margin:0 auto}
  .shop-shell-path{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;filter:drop-shadow(0 10px 12px rgba(74,54,30,.12))}
  .shop-compass{position:absolute;left:52%;top:47%;width:clamp(240px,26vw,380px);aspect-ratio:1;transform:translate(-50%,-50%);color:#8a6a3a;opacity:.14;pointer-events:none;z-index:0}
  .shop-compass svg{display:block;width:100%;height:100%}
  .shop-lighthouse{position:absolute;left:1%;top:9%;width:clamp(90px,8.5vw,150px);pointer-events:none;z-index:1;opacity:.9;filter:drop-shadow(0 10px 14px rgba(60,80,80,.18))}
  .shop-lighthouse img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none}
  .shop-sign{position:absolute;z-index:1;left:50%;top:0;transform:translateX(-50%) rotate(-1.2deg);pointer-events:none;display:flex;flex-direction:column;align-items:center}
  .shop-sign::before{content:"";width:2px;height:18px;background:#8a6a3a;opacity:.55;margin-bottom:-1px}
  .shop-sign-board{display:flex;flex-direction:column;align-items:center;padding:7px 26px 8px;border:1.6px solid var(--ink);border-radius:8px;background:linear-gradient(175deg,#fdf7e9,#efdfc0);box-shadow:3px 4px 0 rgba(43,42,74,.12)}
  .shop-sign-board small{font-family:var(--latin);font-size:6px;font-weight:900;letter-spacing:2px;color:var(--coral)}
  .shop-sign-board b{font-family:var(--kai);font-size:20px;font-weight:800;color:var(--ink);letter-spacing:.12em}
  .shop-gulls{position:absolute;right:9%;top:17%;width:200px;pointer-events:none;z-index:1}
  .shop-gulls svg{display:block;width:100%;height:auto}
  .shop-gulls.b{right:auto;left:15%;top:40%;width:110px;opacity:.5}
  .shop-stop{position:absolute;z-index:2;display:flex;flex-direction:column;align-items:center;gap:4px;padding:0;border:0;background:none;box-shadow:none;cursor:pointer;transition:transform .18s ease,filter .18s ease;text-align:center}
  .shop-stop:hover{transform:translateY(-7px) scale(1.035);filter:brightness(1.04)}
  .shop-stop-art{display:block;width:100%;line-height:0;filter:drop-shadow(0 16px 17px rgba(58,40,20,.2))}
  .shop-stop-art img{display:block;width:100%;height:auto}
  .shop-stop-copy{display:flex;flex-direction:column;align-items:center;gap:1px;text-shadow:0 1px 0 #fff8e9,0 0 5px #fff8e9}
  .shop-stop-copy b{font-family:var(--kai);font-size:23px;line-height:1.1;color:var(--ink)}
  .shop-stop-copy small{font-size:10px;line-height:1.4;color:#6d5b42}
  .shop-stop-copy em{font-style:normal;font-family:var(--kai);font-size:11px;font-weight:900;color:var(--coral);margin-top:2px}
  .stop-market{left:84%;top:2%;width:250px;z-index:1;opacity:.92;transform:scale(.9);transform-origin:50% 100%}
  .stop-furniture{left:20%;top:26%;width:310px;z-index:2}
  .stop-estate{left:66%;top:55%;width:360px;z-index:3}
  .shop-mascot-box{position:fixed;z-index:104;left:8%;bottom:2%;width:auto;display:flex;align-items:flex-end;gap:10px;min-height:0}
  .shop-mascot{width:118px;max-height:215px;object-fit:contain;filter:drop-shadow(0 12px 14px rgba(68,48,26,.2));cursor:pointer;transition:transform .18s ease}
  .shop-mascot:hover{transform:translateY(-3px)}
  .shop-greeting{position:relative;flex:0 0 auto;width:clamp(220px,22vw,320px);margin:0 0 22px;padding:11px 15px 12px;border:1.6px solid var(--ink);border-radius:14px;background:rgba(255,251,240,.97);box-shadow:4px 5px 0 rgba(43,42,74,.12);text-align:left;cursor:pointer;font-family:'Microsoft YaHei','PingFang SC',sans-serif}
  .shop-greeting:hover{background:#fffdf6}
  .shop-greeting::after{content:"";position:absolute;right:-9px;bottom:24px;width:16px;height:16px;transform:rotate(45deg);background:rgba(255,251,240,.97);border-right:1.6px solid var(--ink);border-top:1.6px solid var(--ink)}
  .shop-greeting small{display:inline-block;font-family:var(--latin);font-size:7px;font-weight:900;letter-spacing:1.4px;color:var(--coral)}
  .shop-greeting b{display:block;margin-top:3px;font-family:var(--kai);font-size:17px;line-height:1.35;color:var(--ink)}
  .shop-greeting span{display:block;margin-top:4px;font-size:10px;line-height:1.6;color:#6d5b42}
  @media (max-width:900px){
    .shop-lobby{padding:64px 12px 16px}
    .shop-map{min-height:940px}
    .stop-market{left:62%;top:3%;width:200px}
    .stop-furniture{left:4%;top:29%;width:230px}
    .stop-estate{left:40%;top:58%;width:280px}
    .shop-mascot-box{position:absolute;z-index:4;left:3%;bottom:1%;width:auto;flex-direction:column;align-items:flex-start;gap:6px}
    .shop-mascot{width:104px;max-height:185px;order:2}
    .shop-greeting{width:min(250px,62vw);margin:0;order:1}
    .shop-greeting::after{right:auto;left:26px;bottom:-9px;border-right:0;border-top:0;border-left:1.6px solid var(--ink);border-bottom:1.6px solid var(--ink)}
    .shop-stop-copy b{font-size:18px}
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
    <a href="neufire-lucky-infinite-route.html">旅行地图</a><a href="neufire-learning-dungeon.html">学习副本</a><a class="active" href="#">同航伙伴</a><a href="neufire-learning-profile.html">学习画像</a><a href="neufire-message-center.html">消息中心</a><a href="neufire-assistant.html">AI助手</a><a href="neufire-profile-center.html">个人中心</a>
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
  <section class="villa-gate boat-gate" v-if="!entered">
    <div class="boat-sun"></div>
    <div class="boat-cloud a"></div>
    <div class="boat-cloud b"></div>
    <div class="boat-horizon"></div>
    <div class="boat-sea"></div>
    <div class="boat-sun-glint"></div>
    <div class="boat-waves" aria-hidden="true">
      <svg viewBox="0 0 1440 340" preserveAspectRatio="none">
        <path d="M0 76 C118 62 238 92 358 76 C478 62 598 92 718 76 C838 62 958 92 1078 76 C1198 62 1318 92 1440 76" fill="none" stroke="#fff8e9" stroke-width="2.6" opacity=".32"/>
        <path d="M0 126 C140 110 270 146 410 128 C550 110 680 146 820 128 C960 110 1090 146 1230 128 C1320 116 1380 132 1440 126" fill="none" stroke="#fff8e9" stroke-width="3.2" opacity=".24"/>
        <path d="M0 190 C120 174 250 204 380 188 C510 172 640 204 770 188 C900 172 1030 204 1160 188 C1280 174 1360 196 1440 190" fill="none" stroke="#fff8e9" stroke-width="3.8" opacity=".2"/>
        <path d="M0 258 C150 238 280 276 430 256 C580 236 710 276 860 256 C1010 236 1140 274 1290 256 C1360 248 1400 258 1440 258" fill="none" stroke="#fff8e9" stroke-width="4.4" opacity=".16"/>
        <path d="M160 104 C178 100 196 108 214 104M520 154 C538 150 556 158 574 154M930 220 C948 216 966 224 984 220M1180 286 C1198 282 1216 290 1234 286" fill="none" stroke="#fff8e9" stroke-width="2" opacity=".28" stroke-linecap="round"/>
        <path d="M0 300 C180 284 300 314 480 298 C660 282 800 314 980 298 C1160 282 1300 308 1440 296" fill="none" stroke="#dff4ef" stroke-width="2" opacity=".18"/>
      </svg>
    </div>
    <div class="boat-stage" @click.stop="togglePlan" @keydown.enter.prevent="togglePlan" role="button" tabindex="0" aria-label="查看房间户型">
      <div class="boat-shadow"></div>
      <img ref="boatPhoto" class="boat-photo" :src="boat.src" :alt="boat.name">
    </div>
    <a class="boat-beacon" :class="{alert:beaconUnread}" href="neufire-message-center.html" :aria-label="beaconUnread ? '灯塔有新消息，查看消息中心' : '前往消息中心'" title="灯塔灯号 · 点击查看消息">
      <span class="beacon-beam" aria-hidden="true"></span>
      <img src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/boats/lighthouse.webp" alt="灯塔">
      <span class="beacon-lamp" aria-hidden="true"></span>
      <span class="beacon-flash" aria-hidden="true"></span>
      <span class="beacon-badge" v-if="beaconUnread">1</span>
      <span class="beacon-tip" v-if="beaconUnread">1 条新消息</span>
    </a>
    <div class="boat-tier-rail">
      <div v-for="(t,i) in boatTiers" :key="t.name" class="boat-tier" :class="{on:i===boatTier}" @click.stop="selectTier(i)" @keydown.enter.stop="selectTier(i)" role="button" tabindex="0" :aria-label="'切换到'+t.name">
        <img :src="t.src" :alt="t.name">
        <b>{{ t.name }}</b>
        <small>{{ i===boatTier ? '当前' : '已解锁 · 点击切换' }}</small>
      </div>
    </div>
    <svg ref="starTrail" class="boat-star-trail" v-if="planHover" aria-hidden="true">
      <defs>
        <linearGradient id="trailGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ffe6ad" stop-opacity=".92"/>
          <stop offset=".3" stop-color="#f0bd53"/>
          <stop offset=".68" stop-color="#ffeab7"/>
          <stop offset="1" stop-color="#ffd884" stop-opacity=".92"/>
        </linearGradient>
      </defs>
      <path ref="trailUnder" class="trail-under" d=""/>
      <path ref="starPath" class="trail-line" d=""/>
      <circle ref="startKnot" class="trail-knot" r="4.5"/>
      <circle ref="endKnot" class="trail-knot" r="5.5"/>
      <g ref="starLayer">
        <g><path class="trail-star" d="M0 -6 L1.7 -1.7 L6 0 L1.7 1.7 L0 6 L-1.7 1.7 L-6 0 L-1.7 -1.7 Z"/></g>
        <g><path class="trail-star d1" d="M0 -8 L2.3 -2.3 L8 0 L2.3 2.3 L0 8 L-2.3 2.3 L-8 0 L-2.3 -2.3 Z"/></g>
        <g><path class="trail-star d2" d="M0 -10 L2.9 -2.9 L10 0 L2.9 2.9 L0 10 L-2.9 2.9 L-10 0 L-2.9 -2.9 Z"/></g>
        <g><path class="trail-star d3" d="M0 -12 L3.4 -3.4 L12 0 L3.4 3.4 L0 12 L-3.4 3.4 L-12 0 L-3.4 -3.4 Z"/></g>
        <g><path class="trail-star d4" d="M0 -8 L2.3 -2.3 L8 0 L2.3 2.3 L0 8 L-2.3 2.3 L-8 0 L-2.3 -2.3 Z"/></g>
        <g><path class="trail-star d5" d="M0 -6 L1.7 -1.7 L6 0 L1.7 1.7 L0 6 L-1.7 1.7 L-6 0 L-1.7 -1.7 Z"/></g>
      </g>
      <g ref="dotLayer">
        <circle class="trail-dot" r="1.5"/>
        <circle class="trail-dot d1" r="1.8"/>
        <circle class="trail-dot d2" r="1.5"/>
        <circle class="trail-dot d3" r="1.8"/>
      </g>
    </svg>
    <aside ref="planPanel" class="boat-plan" v-if="planHover" @click.stop>
      <div class="boat-plan-tabs" v-if="currentPlans.length > 1">
        <button v-for="(p,i) in currentPlans" :key="p.label" type="button" :class="{on:planFloor===i}" @click.stop="planFloor=i">{{ p.label }}</button>
      </div>
      <div class="boat-plan-canvas">
        <img class="boat-plan-img" :src="activePlan.src" :alt="boat.name + ' 户型图'">
        <span v-for="l in (activePlanMeta ? activePlanMeta.labels : [])" :key="l.name" class="boat-plan-label" :style="{left:(l.x*100)+'%',top:(l.y*100)+'%'}" role="button" tabindex="0" :aria-label="'进入'+l.name" @click.stop="enterRoom(l.name)" @keydown.enter.stop="enterRoom(l.name)">{{ l.name }}</span>
      </div>
    </aside>
    <div class="boat-hover-tip">点击船身查看户型 · 点击房间名进入</div>
  </section>
</transition>
<main class="room plan-mode" :class="{dragging,decorating:decorMode,'cabin-focus':!panelsOpen,'tier-0':boatTier===0,'tier-1':boatTier===1,'tier-2':boatTier===2,'tier-3':boatTier===3}"  v-show="entered">
  <button class="villa-back" type="button" @click="leaveVilla">← 回到船坞</button>
  <button class="cabin-panel-toggle" type="button" @click="panelsOpen=!panelsOpen">{{ panelsOpen ? '收起搭子' : '搭子面板' }}</button>
  <div class="scene plan-scene" ref="scene">
            <div class="room-world" :class="'room-'+roomKind">
              <svg ref="roomSvg" class="room-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs>
                  <pattern id="roomWallPattern" width="160" height="118" patternUnits="userSpaceOnUse">
                    <rect width="160" height="118" fill="var(--room-wall)"/>
                    <path d="M0 117h160M0 58h160M56 0v118M124 0v118" stroke="var(--room-line)" stroke-width="1.2" opacity=".18"/>
                  </pattern>
                  <pattern id="roomFloorPattern" width="230" height="66" patternUnits="userSpaceOnUse">
                    <rect width="230" height="66" fill="var(--room-floor)"/>
                    <path d="M0 65h230M0 0v66M115 0v66" stroke="var(--room-line)" stroke-width="1.4" opacity=".22"/>
                  </pattern>
                  <pattern id="roomTilePattern" width="96" height="96" patternUnits="userSpaceOnUse">
                    <rect width="96" height="96" fill="var(--room-floor)"/>
                    <path d="M96 0v96M0 96h96" stroke="var(--room-line)" stroke-width="1.4" opacity=".2"/>
                  </pattern>
                  <pattern id="roomDeckPattern" width="150" height="30" patternUnits="userSpaceOnUse">
                    <rect width="150" height="30" fill="var(--room-floor)"/>
                    <path d="M0 29h150" stroke="var(--room-line)" stroke-width="2" opacity=".25"/>
                  </pattern>
                  <linearGradient id="roomSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#cfe7e6"/><stop offset="1" stop-color="#f2dfbe"/>
                  </linearGradient>
                  <linearGradient id="roomSea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#a9dcda"/><stop offset=".5" stop-color="#63b9bd"/><stop offset="1" stop-color="#2f8795"/>
                  </linearGradient>
                  <linearGradient id="roomSideShade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stop-color="#1f1820" stop-opacity=".42"/><stop offset="1" stop-color="#1f1820" stop-opacity="0"/>
                  </linearGradient>
                  <linearGradient id="roomGlass" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity=".12"/>
                  </linearGradient>
                  <linearGradient id="luxCarpet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#8f2429"/><stop offset=".55" stop-color="#6a151b"/><stop offset="1" stop-color="#420c11"/>
                  </linearGradient>
                  <radialGradient id="luxGlow">
                    <stop offset="0" stop-color="#ffe6a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/>
                  </radialGradient>
                </defs>

                <g v-if="roomKind !== 'deck'">
                  <rect width="1440" height="900" fill="var(--room-wall)"/>
                  <path d="M0 0H170L250 620H0Z" fill="var(--room-side)"/>
                  <path d="M0 0H170L250 620H0Z" fill="url(#roomSideShade)"/>
                  <path d="M1440 0H1270L1190 620H1440Z" fill="var(--room-side)"/>
                  <path d="M1440 0H1270L1190 620H1440Z" fill="url(#roomSideShade)" transform="translate(1440 0) scale(-1 1)"/>
                  <rect x="170" y="0" width="1100" height="620" fill="url(#roomWallPattern)"/>
                  <path d="M170 0h1100v26H170z" fill="var(--room-line)" opacity=".18"/>
                  <path d="M126 20h1188v30H126z" fill="var(--room-beam,#8a6844)" stroke="var(--room-line)" stroke-width="4" opacity=".85"/>
                  <path d="M160 50l1108 0-10 18H170z" fill="#1f1820" opacity=".15"/>
                  <path d="M0 588h170l80 32H0zM1440 588h-170l-80 32h250z" fill="#21170f" opacity=".25"/>
                  <rect x="0" y="620" width="1440" height="280" :fill="roomKind==='bath' ? 'url(#roomTilePattern)' : 'url(#roomFloorPattern)'"/>
                  <path d="M0 620h1440v54H0z" fill="#17100b" opacity=".2"/>
                  <path d="M0 620H1440" stroke="var(--room-line)" stroke-width="5" opacity=".75"/>
                  <path d="M28 0v620M1412 0v620" stroke="var(--room-line)" stroke-width="7" opacity=".55"/>
                  <path d="M70 0v620M1370 0v620" stroke="#f5e7ce" stroke-width="2" opacity=".15"/>
                  <path d="M250 620L170 0M1190 620L1270 0" stroke="var(--room-line)" stroke-width="4" opacity=".3"/>
                  <path d="M170 78H1270M170 104H1270" stroke="var(--room-line)" stroke-width="8" opacity=".45"/>
                  <path d="M260 132H1180" stroke="var(--room-line)" stroke-width="3" opacity=".22"/>
                  <g stroke="var(--room-line)" opacity=".18" fill="none">
                    <path d="M186 0v620M1254 0v620"/>
                    <path d="M170 560H1270"/>
                    <path d="M0 760h1440M0 820h1440" stroke-width="2"/>
                    <path d="M340 620L250 900M600 620L540 900M840 620L900 900M1100 620L1190 900" stroke-width="2"/>
                  </g>

                  <g v-if="roomKind==='rest'">
                    <path d="M0 0h1440v58L720 188 0 58Z" fill="var(--room-side)" opacity=".9"/>
                    <path d="M0 58L720 188l720-130" fill="none" stroke="var(--room-line)" stroke-width="7" opacity=".55"/>
                    <path d="M330 28v128M1110 28v128" stroke="var(--room-line)" stroke-width="7" opacity=".45"/>
                    <rect x="72" y="300" width="334" height="320" rx="8" fill="#241d2a" opacity=".18"/>
                    <rect x="72" y="300" width="334" height="320" rx="8" fill="none" stroke="var(--room-line)" stroke-width="6" opacity=".55"/>
                    <path d="M88 282h302" stroke="var(--room-line)" stroke-width="6"/>
                    <path d="M102 300v250c26-16 40-38 40-66v-184z" fill="var(--room-patch)" opacity=".45"/>
                    <path d="M400 300v250c-26-16-40-38-40-66v-184z" fill="var(--room-patch)" opacity=".45"/>
                    <rect x="1180" y="238" width="154" height="382" rx="4" fill="#241d2a" opacity=".38"/>
                    <rect x="1180" y="238" width="154" height="382" rx="4" fill="none" stroke="var(--room-line)" stroke-width="7"/>
                    <path d="M1257 238v382" stroke="var(--room-line)" stroke-width="3" opacity=".5"/>
                    <circle cx="1222" cy="430" r="5" fill="var(--room-patch)"/>
                  </g>
                  <g v-if="roomKind==='living'" stroke="var(--room-line)" stroke-width="5" fill="none">
                    <rect x="537" y="162" width="300" height="250" rx="5" fill="#17111a" opacity=".22"/>
                    <rect x="525" y="150" width="300" height="250" rx="5" fill="url(#roomSky)"/>
                    <rect x="525" y="295" width="300" height="105" rx="2" fill="url(#roomSea)" opacity=".88"/>
                    <path d="M525 295h300" stroke="#f8eed8" stroke-width="2" opacity=".3"/>
                    <rect x="525" y="150" width="300" height="250" rx="5" fill="url(#roomGlass)" opacity=".7"/>
                    <rect x="525" y="150" width="300" height="250" rx="5"/>
                    <path d="M525 295h300M675 150v250M625 150v250M725 150v250"/>
                    <path d="M495 400h360" stroke-width="12"/>
                    <path d="M525 416h300" stroke-width="4" opacity=".3"/>
                  </g>
                  <g v-else-if="roomKind==='rest'" stroke="var(--room-line)" stroke-width="5" fill="none">
                    <circle cx="760" cy="252" r="130" fill="url(#roomSky)"/>
                    <circle cx="760" cy="252" r="130" fill="url(#roomGlass)" opacity=".65"/>
                    <circle cx="760" cy="252" r="130"/>
                    <path d="M630 252h260M760 122v260"/>
                    <path d="M618 382h284" stroke-width="10"/>
                    <path d="M588 106h344" stroke-width="5"/>
                    <path d="M602 106v74c24-8 34-28 34-56z" fill="var(--room-patch)" opacity=".5" stroke-width="3"/>
                    <path d="M918 106v74c-24-8-34-28-34-56z" fill="var(--room-patch)" opacity=".5" stroke-width="3"/>
                  </g>
                  <g v-else-if="roomKind==='kitchen'" stroke="var(--room-line)" stroke-width="5" fill="none">
                    <rect x="510" y="128" width="450" height="246" rx="4" fill="#17111a" opacity=".2"/>
                    <rect x="500" y="118" width="450" height="246" rx="4" fill="url(#roomSky)"/>
                    <rect x="500" y="278" width="450" height="86" fill="url(#roomSea)" opacity=".65"/>
                    <rect x="500" y="118" width="450" height="246" rx="4" fill="url(#roomGlass)" opacity=".55"/>
                    <rect x="500" y="118" width="450" height="246" rx="4"/>
                    <path d="M725 118v246M500 241h450"/>
                    <path d="M474 364h502" stroke-width="10"/>
                    <path d="M1010 74v192" stroke-width="9"/>
                  </g>
                  <g v-else-if="roomKind==='bath'" stroke="var(--room-line)" stroke-width="4" fill="none">
                    <rect x="600" y="94" width="250" height="150" rx="4" fill="url(#roomSky)" opacity=".78"/>
                    <rect x="600" y="94" width="250" height="150" rx="4"/>
                    <path d="M725 94v150M600 169h250"/>
                    <path d="M575 244h300" stroke-width="8"/>
                  </g>
                  <g v-else-if="roomKind==='storage'" stroke="var(--room-line)" stroke-width="4" fill="none">
                    <rect x="574" y="148" width="300" height="184" rx="4" fill="url(#roomSky)" opacity=".7"/>
                    <rect x="574" y="148" width="300" height="184" rx="4"/>
                    <path d="M724 148v184M574 240h300"/>
                  </g>
                  <g v-else-if="roomKind==='shop'" stroke="var(--room-line)" stroke-width="4" fill="none">
                    <rect x="470" y="106" width="500" height="232" rx="4" fill="url(#roomSky)" opacity=".5"/>
                    <rect x="470" y="106" width="500" height="232" rx="4"/>
                    <path d="M470 148h500M470 190h500M470 232h500M470 274h500" stroke-width="8" opacity=".65"/>
                    <path d="M440 338h560" stroke-width="10"/>
                  </g>
                  <g v-else-if="roomKind==='study'" stroke="var(--room-line)" stroke-width="5" fill="none">
                    <rect x="520" y="126" width="400" height="238" rx="4" fill="url(#roomSky)"/>
                    <rect x="520" y="126" width="400" height="238" rx="4"/>
                    <path d="M720 126v238M520 245h400"/>
                    <path d="M494 364h452" stroke-width="10"/>
                  </g>
                  <g v-else-if="roomKind==='gym'" stroke="var(--room-line)" stroke-width="4" fill="none">
                    <rect x="380" y="120" width="680" height="250" rx="4" fill="url(#roomSky)" opacity=".7"/>
                    <rect x="380" y="120" width="680" height="250" rx="4"/>
                    <path d="M720 120v250"/>
                  </g>
                  <g v-else-if="roomKind==='entry'" stroke="var(--room-line)" stroke-width="5" fill="none">
                    <rect x="604" y="92" width="232" height="528" rx="4" fill="#3b3440" opacity=".32"/>
                    <rect x="604" y="92" width="232" height="528" rx="4"/>
                    <path d="M720 92v528"/>
                    <path d="M556 620h328" stroke-width="10"/>
                    <path d="M556 620l-64 62h456l-64-62z" fill="var(--room-floor)" opacity=".65"/>
                  </g>
                  <g v-else stroke="var(--room-line)" stroke-width="5" fill="none">
                    <rect x="500" y="126" width="440" height="252" rx="4" fill="url(#roomSky)"/>
                    <rect x="500" y="126" width="440" height="252" rx="4"/>
                    <path d="M720 126v252M500 252h440"/>
                  </g>

                  <g v-if="boatTier===2" pointer-events="none">
                    <path d="M126 54h1188" stroke="#c9a24a" stroke-width="6" opacity=".7"/>
                    <path d="M126 62h1188" stroke="#7c5a1e" stroke-width="2" opacity=".55"/>
                    <path d="M0 620h1440" stroke="#c9a24a" stroke-width="4" opacity=".5"/>
                    <g fill="none" stroke="#c9a24a" stroke-width="2.5" opacity=".85">
                      <path d="M300 190v68M282 258h36M290 270l-7 22M310 270l7 22"/>
                      <path d="M1140 190v68M1122 258h36M1130 270l-7 22M1150 270l7 22"/>
                    </g>
                    <g fill="#ffe9a8" opacity=".95">
                      <circle cx="292" cy="270" r="5"/><circle cx="312" cy="270" r="5"/>
                      <circle cx="1132" cy="270" r="5"/><circle cx="1152" cy="270" r="5"/>
                    </g>
                    <ellipse cx="720" cy="118" rx="220" ry="150" fill="url(#luxGlow)" opacity=".45"/>
                    <ellipse cx="720" cy="6" rx="18" ry="6" fill="#c9a24a"/>
                    <path d="M720 0v64M652 116h136M720 64v96M668 116v38M772 116v38" stroke="#c9a24a" stroke-width="3" fill="none"/>
                    <g fill="#ffe9a8">
                      <circle cx="668" cy="160" r="6"/><circle cx="720" cy="168" r="7"/><circle cx="772" cy="160" r="6"/>
                    </g>
                    <rect x="360" y="652" width="720" height="218" rx="18" fill="url(#luxCarpet)"/>
                    <rect x="374" y="666" width="692" height="190" rx="14" fill="none" stroke="#e2c06a" stroke-width="2.5" opacity=".8"/>
                    <rect x="392" y="684" width="656" height="154" rx="10" fill="none" stroke="#e2c06a" stroke-width="1.2" opacity=".4" stroke-dasharray="6 8"/>
                  </g>

                  <g v-if="false" class="room-grunge">
                    <path d="M184 168l118-10 10 86-122 9z" fill="var(--room-patch)" opacity=".9"/>
                    <path d="M1138 246l118 6-9 82-114-5z" fill="var(--room-patch)" opacity=".76"/>
                    <path d="M566 492l124 4-5 76-120-4z" fill="var(--room-patch)" opacity=".62"/>
                    <path d="M884 502l128 6-4 70-126-6z" fill="var(--room-patch)" opacity=".55"/>
                    <path d="M196 500l98-4 4 62-100 3z" fill="var(--room-patch)" opacity=".5"/>
                    <g stroke="#c9a06a" stroke-width="5" opacity=".55">
                      <path d="M236 182l82-7M238 200l82-7M240 218l82-7"/>
                    </g>
                    <g stroke="var(--room-line)" fill="none" opacity=".46" stroke-width="2.4">
                      <path d="M294 92l-24 58 30 46-14 72"/>
                      <path d="M1098 204l-36 52 38 42-14 66"/>
                      <path d="M548 306l30 38-18 48 34 54"/>
                      <path d="M906 78l-22 42 28 30-14 44"/>
                      <path d="M192 402l-58 42M1210 408l72 44"/>
                      <path d="M348 132l-18 44 26 30"/>
                    </g>
                    <g stroke="#e3d2b1" stroke-width="9" opacity=".38">
                      <path d="M386 124l78-10M890 408l92-8M560 416l54-4"/>
                    </g>
                    <path d="M724 124l-18 52 34 38-20 57" stroke="#fdf7e9" stroke-width="2" opacity=".8"/>
                    <path d="M744 126l30 46-16 48 28 44" stroke="#fdf7e9" stroke-width="2" opacity=".55"/>
                    <g fill="var(--room-line)" opacity=".35">
                      <circle cx="352" cy="206" r="3"/><circle cx="1008" cy="354" r="3"/><circle cx="614" cy="118" r="2.5"/>
                      <circle cx="1174" cy="262" r="3"/><circle cx="446" cy="492" r="2.5"/>
                    </g>
                    <g fill="#5b3f27" opacity=".22">
                      <ellipse cx="238" cy="540" rx="82" ry="28"/><ellipse cx="1160" cy="556" rx="96" ry="34"/>
                      <ellipse cx="720" cy="84" rx="76" ry="24"/>
                    </g>
                    <path d="M984 604l132 6 8 54-140-4z" fill="#4e3724" opacity=".72"/>
                    <g stroke="var(--room-line)" stroke-width="2" opacity=".4">
                      <path d="M990 614l132 4M998 632l132 3M1006 650l132 3"/>
                    </g>
                  </g>                </g>

                <g v-else>
                  <rect width="1440" height="900" fill="url(#roomSky)"/>
                  <rect y="280" width="1440" height="340" fill="url(#roomSea)"/>
                  <path d="M0 620h1440v280H0z" fill="url(#roomDeckPattern)"/>
                  <path d="M0 620c120-10 240 10 360 0s240-10 360 0 240 10 360 0 240-10 360 0" fill="none" stroke="#fff8e9" stroke-width="4" opacity=".3"/>
                  <g stroke="var(--room-line)" stroke-width="5" fill="none">
                    <path d="M0 552h1440M80 552v-212M220 552v-212M360 552v-212M500 552v-212M640 552v-212M780 552v-212M920 552v-212M1060 552v-212M1200 552v-212M1360 552v-212"/>
                    <path d="M0 340h1440" stroke-width="7"/>
                  </g>
                  <path d="M84 552h1276" stroke="var(--room-line)" stroke-width="14"/>
                  <g v-if="boatTier===0" opacity=".5">
                    <path d="M64 478l130-8 6 54-132 10z" fill="var(--room-patch)"/>
                    <path d="M1216 402l120-6 8 58-126 4z" fill="var(--room-patch)"/>
                  </g>
                </g>
              </svg>

              <div class="room-pet" @click.stop="petLucky" role="button" tabindex="0" aria-label="摸摸 Lucky">
                <span class="room-pet-mat"></span>
                <img class="room-pet-img" src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/lucky-sticker.png" alt="Lucky">
                <span class="room-pet-name">Lucky</span>
                <button class="room-pet-bowl" type="button" @click.stop="feed" title="喂食 Lucky">🍚</button>
              </div>

              <div class="wall-widget wall-attr" v-if="roomKind==='living'">
                <svg class="wall-ropes" viewBox="0 0 170 74" aria-hidden="true">
                  <path d="M85 7 L26 70M85 7 L144 70" stroke="var(--room-line)" stroke-width="4" stroke-linecap="round"/>
                  <path d="M85 7 L26 70M85 7 L144 70" stroke="#b9975f" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
                  <circle cx="85" cy="8" r="6.5" fill="var(--room-line)"/>
                  <circle cx="83" cy="6" r="2.2" fill="#9a8056"/>
                </svg>
                <div class="wall-board">
                  <div class="wb-head"><span class="wb-kicker">LUCKY · ATTR</span><b>属性面板</b><span class="wb-lv">Lv.{{ level }}</span></div>
                  <div class="attr-hero">
                    <span class="attr-ava"><img src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/lucky-sticker.png" alt="Lucky"></span>
                    <div class="attr-id"><b>LUCKY</b><small>客厅常驻 · {{ bondTitle }}</small></div>
                  </div>
                  <div class="attr-line"><span>🍚 饱食度</span><div class="attr-bar"><i :style="{width:pet.satiety+'%'}"></i></div><b>{{ pet.satiety }}%</b></div>
                  <div class="attr-line"><span>😊 心情</span><div class="attr-bar mood"><i :style="{width:pet.mood+'%'}"></i></div><b>{{ pet.mood }}</b></div>
                  <div class="attr-line"><span>⚡ 活力</span><div class="attr-bar energy"><i :style="{width:luckyEnergy+'%'}"></i></div><b>{{ luckyEnergy }}</b></div>
                  <div class="attr-line"><span>💗 亲密度</span><div class="attr-bar bond"><i :style="{width:pet.bond+'%'}"></i></div><b>{{ pet.bond }}</b></div>
                  <div class="attr-line"><span>✦ 成长</span><div class="attr-bar grow"><i :style="{width:growthPct+'%'}"></i></div><b>{{ growthPct }}%</b></div>
                  <div class="attr-foot"><span>🍖 食物 <b>{{ pet.food }}</b> 份</span><span>✦ 学识 <b>{{ points }}</b></span></div>
                </div>
              </div>

              <div ref="honorCabinet" class="wall-widget wall-honor" v-if="roomKind==='living'">
                <div class="wall-board honor-cabinet">
                  <div class="honor-case">
                    <div class="honor-head"><span class="honor-kicker">HONOR WALL</span><b>荣誉展柜</b><span class="honor-count">{{ earnedBadgeCount }}/{{ honorBadges.length }}</span></div>
                    <div class="honor-shelf" v-for="(row,ri) in honorRows" :key="ri">
                      <div class="honor-row">
                        <button type="button" class="honor-badge" v-for="b in row" :key="b.name" :class="{locked:level < b.need,active:activeBadge&&activeBadge.name===b.name}" :title="b.name + (level < b.need ? ' · Lv.'+b.need+' 解锁' : ' · 已获得')" @pointerdown.stop @click.stop="selectBadge(b)">
                          <span class="hb-disc"><img :src="b.src" :alt="b.name"></span>
                          <small>{{ b.name }}</small>
                        </button>
                      </div>
                      <span class="honor-plank" aria-hidden="true"></span>
                    </div>
                    <div class="honor-detail" v-if="activeBadge">
                      <div class="hd-top"><span class="hd-name">{{ activeBadge.name }}</span><span class="hd-state" :class="{ok:level>=activeBadge.need}">{{ level>=activeBadge.need ? '已获得' : '未获得' }}</span></div>
                      <p class="hd-how">获得方式：陪伴 Lucky 达到 Lv.{{ activeBadge.need }}</p>
                      <div class="hd-bar"><i :style="{width:badgePct(activeBadge)+'%'}"></i></div>
                      <div class="hd-meta"><span>{{ level>=activeBadge.need ? '已达成' : '当前 Lv.'+level+' / Lv.'+activeBadge.need }}</span><b>{{ badgePct(activeBadge) }}%</b></div>
                    </div>
                    <div class="honor-foot" v-else-if="nextHonorBadge">下一枚 <b>{{ nextHonorBadge.name }}</b> · Lv.{{ nextHonorBadge.need }} 解锁</div>
                    <div class="honor-foot" v-else>全部徽章已点亮 ✦</div>
                  </div>
                </div>
              </div>

              <div class="decor-item" v-for="item in decor" :key="item.id"
                   :class="{active:dragDecor&&dragDecor.id===item.id,movable:decorMode}"
                   :style="{left:(item.x/1440*100)+'%',top:(item.y/900*100)+'%',width:(item.w/1440*100)+'%',height:(item.h/900*100)+'%'}"
                   @pointerdown.stop="startDecorDrag(item,$event)"
                   @click.stop="onDecorClick(item)">
                <template v-if="item.type==='plant'">
                  <span class="plan-plant"><i class="pot"></i><i class="leaf a"></i><i class="leaf b"></i><i class="leaf c"></i></span>
                </template>
                <template v-else-if="item.type==='table'">
                  <span class="plan-table"><i></i></span>
                </template>
              </div>
            </div>
    <div class="plan-tools">
      <button type="button" class="decor-btn" :class="{on:decorMode}" @pointerdown.stop @click.stop="toggleDecor">装修</button>
    </div>
    <div class="decor-palette" v-if="decorMode">
      <button type="button" @pointerdown.stop @click.stop="addDecor('plant')">＋ 绿植</button>
      <button type="button" @pointerdown.stop @click.stop="addDecor('table')">＋ 小桌</button>
    </div>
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

  <div class="shop-screen" v-if="shopLobby" role="dialog" aria-modal="true" aria-label="商店">
    <button class="shop-exit" type="button" @click="closeShop">← 回到船坞</button>
    <section class="shop-lobby" v-if="!activeShop">
      <div class="shop-map">
        <div class="shop-compass" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="1.4"/>
            <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 7"/>
            <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"/>
            <path d="M100 18 L110 94 100 100 90 94 Z" fill="currentColor" opacity=".75"/>
            <path d="M100 182 L90 106 100 100 110 106 Z" fill="currentColor" opacity=".35"/>
            <path d="M18 100 L94 90 100 100 94 110 Z" fill="currentColor" opacity=".35"/>
            <path d="M182 100 L106 110 100 100 106 90 Z" fill="currentColor" opacity=".35"/>
            <text x="100" y="40" text-anchor="middle" font-family="Segoe UI" font-size="12" font-weight="700" fill="currentColor">N</text>
          </svg>
        </div>
        <div class="shop-lighthouse" aria-hidden="true"><img src="https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/boats/lighthouse.webp" alt=""></div>
        <div class="shop-sign" aria-hidden="true">
          <span class="shop-sign-board"><small>LUCKY'S MARKET</small><b>海风集市</b></span>
        </div>
        <div class="shop-gulls" aria-hidden="true">
          <svg viewBox="0 0 240 100">
            <g fill="none" stroke="#7a6a52" stroke-width="2" stroke-linecap="round" opacity=".55">
              <path d="M18 40q10-9 19 0 9-9 19 0"/>
              <path d="M86 20q7-6 13 0 6-6 13 0"/>
              <path d="M150 56q8-7 15 0 7-7 15 0"/>
              <path d="M196 30q6-5 11 0 5-5 11 0"/>
            </g>
          </svg>
        </div>
        <div class="shop-gulls b" aria-hidden="true">
          <svg viewBox="0 0 240 100">
            <g fill="none" stroke="#7a6a52" stroke-width="2.4" stroke-linecap="round" opacity=".6">
              <path d="M18 40q11-10 21 0 10-10 21 0"/>
              <path d="M120 66q9-8 17 0 8-8 17 0"/>
            </g>
          </svg>
        </div>
        <svg class="shop-shell-path" viewBox="0 0 1220 760" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="routeWash" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#bfe3de" stop-opacity=".45"/>
              <stop offset=".55" stop-color="#e7f1e8" stop-opacity=".28"/>
              <stop offset="1" stop-color="#a9d6d2" stop-opacity=".4"/>
            </linearGradient>
            <g id="waveMark" fill="none" stroke="#6f978f" stroke-width="2" stroke-linecap="round">
              <path d="M0 0q9-6 18 0t18 0"/>
              <path d="M6 7q9-6 18 0t18 0" opacity=".55"/>
            </g>
            <g id="compassMark" fill="none" stroke="#8a6a3a" stroke-width="1.4">
              <circle r="9"/>
              <circle r="4.5" stroke-dasharray="1.5 3"/>
              <path d="M0-9V-13M0 9V13M-9 0H-13M9 0H13"/>
            </g>
            <g id="anchorMark" fill="none" stroke="#8a6a3a" stroke-width="2" stroke-linecap="round">
              <circle cx="0" cy="-8" r="3"/>
              <path d="M0-5V9M-5 0H5M0 9c-5 0-8-3-8-7M0 9c5 0 8-3 8-7"/>
            </g>
            <g id="boatMark" fill="#fff8e9" stroke="#6f5a3a" stroke-width="1.2" stroke-linejoin="round">
              <path d="M-12 2H12L8 8H-8Z"/>
              <path d="M0-10V2M0-10 8 0H0Z" fill="#fffdf6"/>
            </g>
            <g id="buoyMark">
              <ellipse cx="0" cy="10" rx="10" ry="3" fill="#6f978f" opacity=".25"/>
              <path d="M-6 8C-6-2-3-8 0-8C3-8 6-2 6 8Z" fill="#e0554a" stroke="#6f5a3a" stroke-width="1.2"/>
              <path d="M-5-1H5" stroke="#fff8e9" stroke-width="3"/>
              <path d="M0-8V-18" stroke="#6f5a3a" stroke-width="1.6"/>
              <path d="M0-18l7 3-7 3Z" fill="#e0554a"/>
            </g>
            <g id="bottleMark">
              <path d="M-5 14C-5 6-3 4-3-6L-1-12H1L3-6C3 4 5 6 5 14Z" fill="#bfe0d4" fill-opacity=".7" stroke="#7a8f84" stroke-width="1.2"/>
              <path d="M-2-12H2" stroke="#7a8f84" stroke-width="2"/>
              <path d="M-3 2q3 4 6 0" stroke="#fff8e9" stroke-width="1.2" fill="none"/>
            </g>
            <g id="rowboatMark" fill="#e9cba0" stroke="#6f5a3a" stroke-width="1.4" stroke-linejoin="round">
              <path d="M-24 0H24L15 11H-15Z"/>
              <path d="M-15-2H15" stroke-width="1"/>
              <path d="M0-2V-18"/>
              <path d="M0-18l11 9H0Z" fill="#fff8e9"/>
              <path d="M-30 15q8 4 16 0t16 0t16 0" fill="none" stroke-width="1.2" opacity=".4"/>
            </g>
          </defs>
          <path d="M150 715C300 700 330 520 450 420C570 320 760 210 980 160C1120 128 1160 240 1100 360C1040 480 1010 540 990 600" fill="none" stroke="url(#routeWash)" stroke-width="30" stroke-linecap="round" filter="blur(2px)"/>
          <path d="M150 715C300 700 330 520 450 420C570 320 760 210 980 160C1120 128 1160 240 1100 360C1040 480 1010 540 990 600" fill="none" stroke="#8a6a3a" stroke-width="2.6" stroke-dasharray="1 11" stroke-linecap="round" opacity=".6"/>
          <use href="#waveMark" transform="translate(250 640) rotate(-18)"/>
          <use href="#waveMark" transform="translate(430 500) rotate(-24) scale(.9)"/>
          <use href="#waveMark" transform="translate(640 340) rotate(-8)"/>
          <use href="#waveMark" transform="translate(850 225) rotate(12) scale(.9)"/>
          <use href="#waveMark" transform="translate(1060 300) rotate(64)"/>
          <use href="#waveMark" transform="translate(980 480) rotate(96) scale(.9)"/>
          <use href="#waveMark" transform="translate(930 610) rotate(120) scale(.8)"/>
          <use href="#anchorMark" transform="translate(340 580) rotate(-8)"/>
          <use href="#compassMark" transform="translate(700 300) rotate(12)"/>
          <use href="#boatMark" transform="translate(860 195) rotate(-6)"/>
          <use href="#boatMark" transform="translate(1010 530) rotate(10) scale(.85)"/>
          <use href="#buoyMark" transform="translate(1090 430) scale(.9)"/>
          <use href="#bottleMark" transform="translate(300 655) rotate(14)"/>
          <use href="#rowboatMark" transform="translate(650 675) rotate(-5) scale(1.1)"/>
          <g fill="#ead3aa" opacity=".6">
            <circle cx="360" cy="640" r="3.5"/><circle cx="600" cy="380" r="3"/><circle cx="900" cy="215" r="3.5"/><circle cx="1070" cy="420" r="3"/>
          </g>
        </svg>

        <button v-for="shop in shops" :key="shop.id" class="shop-stop" :class="'stop-'+shop.id" type="button" @click="activeShop=shop.id">
          <span class="shop-stop-art"><img :src="shop.image" :alt="shop.name"></span>
          <span class="shop-stop-copy">
            <b>{{ shop.name }}</b>
            <small>{{ shop.desc }}</small>
            <em>进店 →</em>
          </span>
        </button>

        <div class="shop-mascot-box">
          <button type="button" class="shop-greeting" @click="shopTalk" aria-label="和 Lucky 店员说话">
            <small>LUCKY · 店员</small>
            <b>{{ shopDialogue.t }}</b>
            <span>{{ shopDialogue.s }}</span>
          </button>
          <img class="shop-mascot" :src="shopMascot" alt="Lucky 店员" @click="shopTalk" role="button" tabindex="0" @keydown.enter.prevent="shopTalk">
        </div>
      </div>
    </section>
    <section class="shop-store" v-else>
      <button class="shop-back" type="button" @click="activeShop=null">← 换一家</button>
      <div class="shop-store-head">
        <div class="shop-store-art"><img :src="activeShopData.image" :alt="activeShopData.name"></div>
        <div class="shop-store-copy">
          <small>LUCKY'S SHOP</small>
          <h2>{{ activeShopData.name }}</h2>
          <p>{{ activeShopData.desc }}。买下的东西会送到你的船舱。</p>
          <span class="shop-wallet">学识 <b>{{ points }}</b></span>
        </div>
      </div>
      <div class="shop-items">
        <button v-for="item in activeShopData.items" :key="item.id" class="shop-item" type="button" @click="buyItem(item)">
          <span class="shop-item-icon">{{ item.icon }}</span>
          <b>{{ item.name }}</b>
          <span class="shop-item-price">{{ item.price }} 学识</span>
        </button>
      </div>
      <p class="shop-store-note">点击商品即可购买 · 学识通过完成任务获得</p>
    </section>
  </div>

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
const PLAN_META = [
  {
    "id": "small-boat",
    "tier": "小破船",
    "floor": "1层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/small-boat.webp",
    "labels": [
      {
        "name": "大客厅",
        "system": "搭子互动",
        "x": 0.49763513513513513,
        "y": 0.4211111111111111
      },
      {
        "name": "休息舱",
        "system": "恢复心情",
        "x": 0.24606081081081077,
        "y": 0.8628686868686868
      },
      {
        "name": "储物间",
        "system": "背包收纳",
        "x": 0.24606081081081077,
        "y": 0.7426565656565656
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.6893108108108108,
        "y": 0.8628686868686868
      },
      {
        "name": "玄关",
        "system": "打卡入口",
        "x": 0.49763513513513513,
        "y": 1.006141414141414
      }
    ]
  },
  {
    "id": "sailboat",
    "tier": "小帆船",
    "floor": "1层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/sailboat.webp",
    "labels": [
      {
        "name": "大客厅",
        "system": "搭子互动",
        "x": 0.4550398839738941,
        "y": 0.3172175732217573
      },
      {
        "name": "主卧",
        "system": "恢复心情",
        "x": 0.1721827411167513,
        "y": 0.06993723849372387
      },
      {
        "name": "书房",
        "system": "学习任务",
        "x": 0.737897026831037,
        "y": 0.06993723849372387
      },
      {
        "name": "厨房",
        "system": "食物喂食",
        "x": 0.737897026831037,
        "y": 0.30485355648535567
      },
      {
        "name": "储物间",
        "system": "背包收纳",
        "x": 0.1721827411167513,
        "y": 0.663410041841004
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.737897026831037,
        "y": 0.663410041841004
      },
      {
        "name": "玄关",
        "system": "打卡入口",
        "x": 0.4550398839738941,
        "y": 0.8488702928870293
      }
    ]
  },
  {
    "id": "white-yacht-1",
    "tier": "白色游艇",
    "floor": "1层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/white-yacht-1.webp",
    "labels": [
      {
        "name": "大客厅·餐厅",
        "system": "搭子互动",
        "x": 0.48334833483348333,
        "y": 0.47548509828788843
      },
      {
        "name": "客卫",
        "system": "清洁状态",
        "x": 0.4712511251125112,
        "y": 0.10049461001902348
      },
      {
        "name": "厨房",
        "system": "食物喂食",
        "x": 0.14462646264626464,
        "y": 0.3163982244768548
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.822070207020702,
        "y": 0.3163982244768548
      },
      {
        "name": "楼梯·电梯",
        "system": "楼层切换",
        "x": 0.4712511251125112,
        "y": 0.33912492073557393
      },
      {
        "name": "玄关",
        "system": "打卡入口",
        "x": 0.48334833483348333,
        "y": 0.8618389346861128
      }
    ]
  },
  {
    "id": "white-yacht-2",
    "tier": "白色游艇",
    "floor": "2层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/white-yacht-2.webp",
    "labels": [
      {
        "name": "次卧",
        "system": "休息恢复",
        "x": 0.2036789900811542,
        "y": 0.10163394553514885
      },
      {
        "name": "书房",
        "system": "学习任务",
        "x": 0.7611541929666367,
        "y": 0.10163394553514885
      },
      {
        "name": "主卧",
        "system": "恢复心情",
        "x": 0.2036789900811542,
        "y": 0.6577327422419253
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.7611541929666367,
        "y": 0.6577327422419253
      },
      {
        "name": "卫生间",
        "system": "清洁状态",
        "x": 0.4824165915238954,
        "y": 0.10163394553514885
      },
      {
        "name": "楼梯·电梯",
        "system": "楼层切换",
        "x": 0.4824165915238954,
        "y": 0.3399620012666245
      },
      {
        "name": "阳台",
        "system": "看海休息",
        "x": 0.4824165915238954,
        "y": 0.8620139328689043
      },
      {
        "name": "家庭厅",
        "system": "搭子互动",
        "x": 0.4824165915238954,
        "y": 0.6123369221025966
      }
    ]
  },
  {
    "id": "luxury-1",
    "tier": "豪华游艇",
    "floor": "1层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/luxury-1.webp",
    "labels": [
      {
        "name": "大客厅·餐厅",
        "system": "搭子互动",
        "x": 0.4454106280193237,
        "y": 0.4790538143110585
      },
      {
        "name": "观景前厅",
        "system": "看海/打卡",
        "x": 0.4454106280193237,
        "y": 0.17173270254287407
      },
      {
        "name": "厨房",
        "system": "食物喂食",
        "x": 0.08181642512077296,
        "y": 0.36248373743347134
      },
      {
        "name": "卫生间",
        "system": "清洁状态",
        "x": 0.055845410628019336,
        "y": 0.5214429331756357
      },
      {
        "name": "客房",
        "system": "休息恢复",
        "x": 0.7960193236714976,
        "y": 0.38367829686575994
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.7960193236714976,
        "y": 0.2565109402720284
      },
      {
        "name": "楼梯·电梯",
        "system": "楼层切换",
        "x": 0.4454106280193237,
        "y": 0.38367829686575994
      },
      {
        "name": "玄关",
        "system": "打卡入口",
        "x": 0.4454106280193237,
        "y": 0.8711531638083974
      },
      {
        "name": "休息舱",
        "system": "恢复心情",
        "x": 0.7960193236714976,
        "y": 0.6804021289178003
      }
    ]
  },
  {
    "id": "luxury-2",
    "tier": "豪华游艇",
    "floor": "2层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/luxury-2.webp",
    "labels": [
      {
        "name": "家庭厅",
        "system": "搭子互动",
        "x": 0.446480231436837,
        "y": 0.4790538143110585
      },
      {
        "name": "观景露台",
        "system": "看海休息",
        "x": 0.446480231436837,
        "y": 0.17173270254287407
      },
      {
        "name": "主卧",
        "system": "恢复心情",
        "x": 0.08358727097396336,
        "y": 0.36248373743347134
      },
      {
        "name": "主卫",
        "system": "清洁状态",
        "x": 0.05766634522661525,
        "y": 0.5214429331756357
      },
      {
        "name": "次卧",
        "system": "休息恢复",
        "x": 0.7964127290260368,
        "y": 0.38367829686575994
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.7964127290260368,
        "y": 0.2565109402720284
      },
      {
        "name": "楼梯·电梯",
        "system": "楼层切换",
        "x": 0.446480231436837,
        "y": 0.38367829686575994
      },
      {
        "name": "阳台",
        "system": "看海休息",
        "x": 0.446480231436837,
        "y": 0.8711531638083974
      },
      {
        "name": "衣帽间",
        "system": "背包收纳",
        "x": 0.08358727097396336,
        "y": 0.6804021289178003
      },
      {
        "name": "客房",
        "system": "休息恢复",
        "x": 0.7964127290260368,
        "y": 0.6804021289178003
      }
    ]
  },
  {
    "id": "luxury-3",
    "tier": "豪华游艇",
    "floor": "3层",
    "image": "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/luxury-3.webp",
    "labels": [
      {
        "name": "露天泳池",
        "system": "心情恢复",
        "x": 0.4437984496124031,
        "y": 0.08695446481371968
      },
      {
        "name": "观景平台",
        "system": "看海打卡",
        "x": 0.4437984496124031,
        "y": 0.2141218214074512
      },
      {
        "name": "影音室",
        "system": "娱乐放松",
        "x": 0.07914728682170544,
        "y": 0.36248373743347134
      },
      {
        "name": "SPA·浴室",
        "system": "清洁恢复",
        "x": 0.05310077519379846,
        "y": 0.5214429331756357
      },
      {
        "name": "健身房",
        "system": "体力恢复",
        "x": 0.7954263565891474,
        "y": 0.38367829686575994
      },
      {
        "name": "小商店",
        "system": "学识兑换",
        "x": 0.7954263565891474,
        "y": 0.5214429331756357
      },
      {
        "name": "楼梯·电梯",
        "system": "楼层切换",
        "x": 0.4437984496124031,
        "y": 0.38367829686575994
      },
      {
        "name": "户外餐区",
        "system": "食物喂食",
        "x": 0.4437984496124031,
        "y": 0.8711531638083974
      },
      {
        "name": "客房",
        "system": "休息恢复",
        "x": 0.07914728682170544,
        "y": 0.6804021289178003
      },
      {
        "name": "休息厅",
        "system": "搭子互动",
        "x": 0.7954263565891474,
        "y": 0.6804021289178003
      }
    ]
  }
];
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
      ?{food:Number.isFinite(saved.pet.food)?saved.pet.food:2,mood:Number.isFinite(saved.pet.mood)?saved.pet.mood:72,satiety:Number.isFinite(saved.pet.satiety)?saved.pet.satiety:60,bond:Number.isFinite(saved.pet.bond)?saved.pet.bond:12}
      :{food:2,mood:72,satiety:60,bond:12};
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
      level:7, petPulse:false, toast:'', entered:false, activeBadge:null,
      beaconUnread:true,
      shopLine:0,
      shopLines:[
        {t:'今天想买点什么？',s:'沿着贝壳路逛逛吧'},
        {t:'新到了绿植和小桌',s:'摆进船舱会更好看'},
        {t:'学识不够的话',s:'先去学习副本做点任务吧'}
      ],
      honorBadges:[
        {name:'早起鸟',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/early-bird.png',need:3},
        {name:'连击徽章',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/streak.png',need:5},
        {name:'读书人',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/reader.png',need:7},
        {name:'首胜',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/first-win.png',need:9},
        {name:'满分',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/perfect.png',need:12},
        {name:'大师',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/master.png',need:15},
        {name:'夜猫子',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/night-owl.png',need:18},
        {name:'百日功',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/hundred.png',need:21},
        {name:'终极徽章',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/badges/ultimate.png',need:25}
      ],
      panX:0, panY:0, scale:.55, planW:4200, planH:1200,
      dragging:false, dragMoved:false, hasDragged:false,
      startX:0, startY:0, baseX:0, baseY:0,
      panelsOpen:false,
      activeRoom:'休息舱', rooms:[{name:'登船口',x:300},{name:'厨房',x:950},{name:'休息舱',x:2100},{name:'客舱',x:3200},{name:'洗手间',x:3675},{name:'甲板',x:4025}],
      planHover:false, planFloor:0, planMeta:PLAN_META, focusLabel:'', selectedTier:0, switching:false,
      shopLobby:false, activeShop:null, shopMascot:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/shops/mascot.webp',
      shops:[
        {id:'market',name:'海风超市',desc:'食物和日常补给',image:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/shops/market.webp',items:[
          {id:'fish',name:'小鱼干',icon:'🐟',price:20,kind:'food'},
          {id:'can',name:'猫罐头',icon:'🥫',price:35,kind:'food'},
          {id:'apple',name:'脆苹果',icon:'🍎',price:15,kind:'food'},
          {id:'bread',name:'奶油面包',icon:'🍞',price:18,kind:'food'}
        ]},
        {id:'furniture',name:'木木家具',desc:'绿植、桌子和软装',image:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/shops/furniture.webp',items:[
          {id:'plant',name:'小绿植',icon:'🪴',price:30,kind:'decor',type:'plant'},
          {id:'table',name:'小木桌',icon:'🪑',price:50,kind:'decor',type:'table'},
          {id:'rug',name:'暖色地毯',icon:'🧶',price:40,kind:'decor',type:'table'},
          {id:'lamp',name:'暖光台灯',icon:'🏮',price:60,kind:'decor',type:'table'}
        ]},
        {id:'estate',name:'海景房产',desc:'小岛、灯塔和小屋',image:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/shops/estate.webp',items:[
          {id:'lighthouse',name:'灯塔小屋',icon:'🗼',price:200,kind:'estate'},
          {id:'seaside',name:'海景小屋',icon:'🏠',price:300,kind:'estate'},
          {id:'island',name:'迷你小岛',icon:'🏝️',price:500,kind:'estate'}
        ]}
      ],
      roomTargets:{'玄关':'登船口','大客厅':'休息舱','家庭厅':'休息舱','观景前厅':'甲板','观景平台':'甲板','观景露台':'甲板','露天泳池':'甲板','阳台':'甲板','户外餐区':'甲板','厨房':'厨房','餐厅':'厨房','小商店':'厨房','储物间':'登船口','楼梯·电梯':'登船口','休息舱':'客舱','主卧':'客舱','次卧':'客舱','客房':'客舱','书房':'客舱','影音室':'客舱','健身房':'客舱','SPA·浴室':'洗手间','衣帽间':'客舱','卫生间':'洗手间','客卫':'洗手间','主卫':'洗手间'},
      boatPlans:[
        [{label:'1层',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/sailboat.webp'}],
        [{label:'1层',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/white-yacht-1.webp'},{label:'2层',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/white-yacht-2.webp'}],
        [{label:'1层',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/luxury-1.webp'},{label:'2层',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/luxury-2.webp'},{label:'3层',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/cabin/plans/cut/luxury-3.webp'}]
      ],
      boatTiers:[
        {name:'小帆船',min:0,desc:'带小屋的帆船，能出发',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/boats/boat-sailboat-house.webp'},
        {name:'白色游艇',min:0,desc:'干净的白甲板和暖光',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/boats/boat-3.webp'},
        {name:'豪华邮轮',min:0,desc:'整片海都是你的客厅',src:'https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/boats/boat-4.webp'}
      ],
      decorMode:false, dragDecor:null, decorStartX:0, decorStartY:0, decorBaseX:0, decorBaseY:0,
      decor:[],
      bindId:'', bindMsg:'', showBind:false,
      boundBuddies:buddies,
      selectedId:buddies.some(b=>b.id===savedSel)?savedSel:(buddies[0]?buddies[0].id:''),
      buddyPool:pool
    };
  },
  computed:{
    worldStyle(){return {transform:\`translate3d(\${this.panX}px,\${this.panY}px,0) scale(\${this.scale})\`}},
    boatTier(){return Math.min(this.selectedTier,this.boatTiers.length-1)},
    currentPlans(){return this.boatPlans[this.boatTier]||[]},
    activePlan(){return this.currentPlans[this.planFloor]||this.currentPlans[0]||{}},
    activePlanMeta(){return this.planMeta.find(p=>(p.tier===this.boat.name || (this.boat.name==="豪华邮轮" && p.tier==="豪华游艇")) && p.floor===(this.activePlan.label||"1层"))||null},
    activeShopData(){return this.shops.find(s=>s.id===this.activeShop)||null},
    roomKind(){
      const n=this.activeRoom||'';
      if(/甲板|阳台|露台|泳池|户外|观景平台/.test(n))return 'deck';
      if(/玄关|登船|楼梯|电梯/.test(n))return 'entry';
      if(/储物|衣帽/.test(n))return 'storage';
      if(/商店/.test(n))return 'shop';
      if(/客厅|家庭厅/.test(n))return 'living';
      if(/厨房|餐厅/.test(n))return 'kitchen';
      if(/卫生|浴室|SPA/.test(n))return 'bath';
      if(/书房|影音/.test(n))return 'study';
      if(/健身/.test(n))return 'gym';
      if(/卧|休息|客房/.test(n))return 'rest';
      return 'living';
    },
    shopDialogue(){return this.shopLines[this.shopLine%this.shopLines.length]},
    earnedBadgeCount(){return this.honorBadges.filter(b=>this.level>=b.need).length},
    nextHonorBadge(){return this.honorBadges.find(b=>this.level<b.need)||null},
    honorRows(){const rows=[];for(let i=0;i<this.honorBadges.length;i+=3)rows.push(this.honorBadges.slice(i,i+3));return rows},
    boat(){return this.boatTiers[this.boatTier]},
    nextBoat(){return this.boatTiers[Math.min(this.boatTiers.length-1,this.boatTier+1)]},
    boatNeed(){return this.boatTier>=this.boatTiers.length-1?0:Math.max(0,this.nextBoat.min-this.points)},
    boatProgress(){if(this.boatTier>=this.boatTiers.length-1)return 100;const cur=this.boat.min,next=this.nextBoat.min;return Math.max(0,Math.min(100,Math.round((this.points-cur)/(next-cur)*100)))},

    selected(){return this.boundBuddies.find(b=>b.id===this.selectedId)||this.boundBuddies[0]||null},
    nextNeed(){return 400},
    growthPct(){return Math.min(100,Math.round(this.points/this.nextNeed*100))},
    needMore(){return Math.max(0,this.nextNeed-this.points)},
    luckyEnergy(){return Math.min(100,Math.round((this.pet.satiety||0)*.55+(this.pet.mood||0)*.45))},
    bondTitle(){const b=this.pet.bond||0;return b>=80?'形影不离':b>=50?'默契伙伴':b>=25?'熟悉的朋友':'初识'}
  },
  watch:{
    boatTier(){this.planFloor=0}
  },
  mounted(){
    this.$nextTick(()=>this.boatArrive());
    window.addEventListener('pointermove',this.onDragMove);
    window.addEventListener('pointerup',this.endDrag);
    window.addEventListener('resize',this.fitPlan);
    window.addEventListener('resize',this.layoutStarTrail);
    window.addEventListener('resize',this.layoutWallWidgets);
  },
  beforeUnmount(){
    window.removeEventListener('pointermove',this.onDragMove);
    window.removeEventListener('pointerup',this.endDrag);
    window.removeEventListener('resize',this.fitPlan);
    window.removeEventListener('resize',this.layoutStarTrail);
    window.removeEventListener('resize',this.layoutWallWidgets);
  },
  methods:{
    boatArrive(){
      const photo=this.$refs.boatPhoto;
      if(!window.gsap||!photo)return;
      window.gsap.fromTo(photo,
        {xPercent:-155,rotation:-8,opacity:0,scale:.96},
        {xPercent:0,rotation:0,opacity:1,scale:1,duration:1.4,ease:'power3.out'});
    },
    selectTier(i){
      if(i===this.selectedTier||this.switching)return;
      this.planHover=false;
      const photo=this.$refs.boatPhoto;
      if(!window.gsap||!photo){this.selectedTier=i;this.planFloor=0;return}
      this.switching=true;
      window.gsap.killTweensOf(photo);
      window.gsap.to(photo,{xPercent:-150,rotation:-8,opacity:0,duration:.5,ease:'power2.in',onComplete:()=>{
        this.selectedTier=i;this.planFloor=0;
        this.$nextTick(()=>{
          window.gsap.fromTo(photo,
            {xPercent:150,rotation:8,opacity:0,scale:.97},
            {xPercent:0,rotation:0,opacity:1,scale:1,duration:.9,ease:'back.out(1.3)',onComplete:()=>{this.switching=false}});
        });
      }});
    },
    togglePlan(){
      if(this.switching)return;
      this.planHover=!this.planHover;
      if(this.planHover)this.$nextTick(()=>this.animatePlan());
    },
    animatePlan(){
      const g=window.gsap; if(!g)return;
      this.layoutStarTrail();
      if(this.$refs.starTrail)g.fromTo(this.$refs.starTrail,{opacity:0},{opacity:1,duration:.35,ease:'power1.out'});
      if(this.$refs.planPanel)g.fromTo(this.$refs.planPanel,{opacity:0,x:36,yPercent:-50,scale:.96},{opacity:1,x:0,yPercent:-50,scale:1,duration:.5,ease:'power3.out'});
    },
    layoutStarTrail(){
      const svg=this.$refs.starTrail,boat=this.$refs.boatPhoto,plan=this.$refs.planPanel;
      if(!svg||!boat||!plan)return;
      const sr=svg.getBoundingClientRect(),b=boat.getBoundingClientRect(),p=plan.getBoundingClientRect();
      const bx=b.left-sr.left,by=b.top-sr.top,px=p.left-sr.left,py=p.top-sr.top;
      const sx=bx+b.width*.66,sy=by+b.height*.55;
      const ex=px-2,ey=py+p.height*.44;
      const dx=ex-sx;
      const lift=Math.max(70,Math.min(150,Math.abs(sy-ey)*.9+50));
      const top=Math.min(sy,ey)-lift;
      const c1x=sx+dx*.34,c2x=ex-dx*.26;
      const d='M'+sx.toFixed(1)+' '+sy.toFixed(1)+' C'+c1x.toFixed(1)+' '+top.toFixed(1)+' '+c2x.toFixed(1)+' '+top.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1);
      if(this.$refs.trailUnder)this.$refs.trailUnder.setAttribute('d',d);
      if(this.$refs.starPath)this.$refs.starPath.setAttribute('d',d);
      const at=t=>{const u=1-t;return[
        u*u*u*sx+3*u*u*t*c1x+3*u*t*t*c2x+t*t*t*ex,
        u*u*u*sy+3*u*u*t*top+3*u*t*t*top+t*t*t*ey
      ]};
      const starTs=[.16,.32,.47,.62,.76,.88],dotTs=[.24,.4,.56,.7];
      if(this.$refs.starLayer)[...this.$refs.starLayer.children].forEach((g,i)=>{
        const [x,y]=at(starTs[i]??.5);
        g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');
      });
      if(this.$refs.dotLayer)[...this.$refs.dotLayer.children].forEach((c,i)=>{
        const [x,y]=at(dotTs[i]??.5);
        c.setAttribute('cx',x.toFixed(1));
        c.setAttribute('cy',y.toFixed(1));
      });
      if(this.$refs.startKnot){this.$refs.startKnot.setAttribute('cx',sx.toFixed(1));this.$refs.startKnot.setAttribute('cy',sy.toFixed(1))}
      if(this.$refs.endKnot){this.$refs.endKnot.setAttribute('cx',ex.toFixed(1));this.$refs.endKnot.setAttribute('cy',ey.toFixed(1))}
    },
    enterRoom(name){
      this.focusLabel=name;
      if(/商店/.test(name)){this.openShopLobby();return}
      this.activeRoom=name;
      this.entered=true;this.planHover=false;
      this.decorMode=false;
      this.activeBadge=null;
      this.$nextTick(()=>this.layoutWallWidgets());
    },
    selectBadge(b){
      this.activeBadge=this.activeBadge&&this.activeBadge.name===b.name?null:b;
      this.$nextTick(()=>this.layoutWallWidgets());
    },
    badgePct(b){return Math.max(0,Math.min(100,Math.round(this.level/b.need*100)))},
    layoutWallWidgets(){
      const svg=this.$refs.roomSvg,el=this.$refs.honorCabinet;
      if(!svg||!el)return;
      const r=svg.getBoundingClientRect();
      if(!r.width||!r.height)return;
      const s=Math.max(r.width/1440,r.height/900);
      const ox=r.left+(r.width-1440*s)/2;
      const oy=r.top+(r.height-900*s)/2;
      const host=el.offsetParent||el.parentElement;
      if(!host)return;
      const hr=host.getBoundingClientRect();
      el.style.transformOrigin='0 0';
      el.style.transform='rotate(1deg) scale('+s+')';
      el.style.left=(ox+1020*s-hr.left)+'px';
      const floor=oy+620*s-hr.top;
      el.style.top=Math.round(floor-el.getBoundingClientRect().height)+'px';
    },
    openShopLobby(){
      this.shopLobby=true;this.activeShop=null;
      this.entered=true;this.planHover=false;this.decorMode=false;
    },
    closeShop(){
      this.shopLobby=false;this.activeShop=null;this.entered=false;
    },
    buyItem(item){
      if(this.points<item.price){this.toast='学识不够，去做任务赚一点吧';this.flash();return}
      this.points-=item.price;
      if(item.kind==='food'){
        this.pet.food+=1;
        this.pet.satiety=Math.min(100,this.pet.satiety+8);
        this.pet.mood=Math.min(100,this.pet.mood+3);
      }else if(item.kind==='decor'){
        const cfg=item.type==='plant'?{w:90,h:150}:{w:120,h:100};
        this.decor.push({id:'shop-'+Date.now(),type:item.type,x:940,y:620,w:cfg.w,h:cfg.h});
        this.saveDecor();
      }
      this.save();
      this.toast='买到了「'+item.name+'」';
      this.flash();
    },
    enterVilla(){this.entered=true;this.$nextTick(()=>this.fitPlan(true))},
    leaveVilla(){this.entered=false;this.dragging=false;this.dragDecor=null},
    focusRoom(r){
      this.activeRoom=r.name;
      this.focusLabel=r.name;
      const el=this.$refs.scene;if(!el)return;
      this.panX=el.clientWidth/2-r.x*this.scale;
      this.panY=(el.clientHeight-this.planH*this.scale)/2;
      this.clampView();
    },
    fitPlan(initial=false){
      if(!this.entered)return;
      const el=this.$refs.scene;if(!el)return;
      const vw=el.clientWidth,vh=el.clientHeight;
      if(initial)this.scale=Math.max(.32,Math.min(4.5,(vh*.76)/this.planH));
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
      this.decor.push({id:type+'-'+Date.now(),type,x:type==='plant'?900:1000,y:type==='plant'?620:650,w:cfg.w,h:cfg.h});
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
    shopTalk(){this.shopLine=(this.shopLine+1)%this.shopLines.length},
    petLucky(){
      if(this.dragMoved)return;
      this.pet.mood=Math.min(100,(this.pet.mood||0)+1);
      this.pet.bond=Math.min(100,(this.pet.bond||0)+2);
      this.save();
      this.toast='Lucky 蹭了蹭你的手 · 亲密度 +2';
      this.flash();this.pulse();
    },
    feed(){
      if(this.pet.food<=0){this.toast='食物不够啦，点顶部「食物」看看怎么获取';this.flash();return}
      this.pet.food-=1;
      this.pet.satiety=Math.min(100,(this.pet.satiety||0)+25);
      this.pet.mood=Math.min(100,this.pet.mood+6);
      this.pet.bond=Math.min(100,(this.pet.bond||0)+1);
      this.save();
      this.toast='Lucky 吃到了小饭团 · 饱食度 +25，心情也变好了';this.flash();this.pulse();
    },
    play(){
      if((this.pet.satiety||0)<15){this.toast='Lucky 有点饿了，先喂点东西再玩吧';this.flash();return}
      this.pet.satiety=Math.max(0,this.pet.satiety-10);
      this.pet.mood=Math.min(100,(this.pet.mood||0)+8);
      this.pet.bond=Math.min(100,(this.pet.bond||0)+3);
      this.save();
      this.toast='和小球玩了一会儿 · 心情 +8，亲密度 +3';
      this.flash();this.pulse();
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
