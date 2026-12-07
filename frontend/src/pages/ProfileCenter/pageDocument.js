export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NeuMeta · 个人档案</title>
<script src="_vendor/vue.global.prod.js"></script>
<link rel="stylesheet" href="assets/nav-shell.css">
<style>
  :root{
    --paper:#f6ecd8; --paper-2:#efdfc2; --paper-3:#fdf9ec; --paper-4:#fffaf0;
    --ink:#2b2a4a; --ink-2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --navy:#232244; --navy-2:#2b2a4a; --navy-3:#3b3a64;
    --coral:#b23a33; --coral-2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --sea:#4f7d8c; --sea-2:#3c6472; --sea-3:#8fb4bd; --sea-4:#d4e4e0;
    --brass:#c9a45c; --brass-2:#a97c34; --brass-3:#e9c884;
    --latin:'Segoe UI','Inter',sans-serif;
    --hand:'Segoe Print','Bradley Hand','Comic Sans MS',cursive;
    --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{min-height:100%}
  body{
    font-family:'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif;color:var(--ink);
    background:
      radial-gradient(1100px 700px at 10% -4%,#f0f4e6 0%,rgba(240,244,230,0) 58%),
      radial-gradient(940px 640px at 94% 104%,#c3d9d3 0%,rgba(195,217,211,0) 60%),
      linear-gradient(180deg,#dce8df 0%,#cbded6 100%);
    -webkit-font-smoothing:antialiased;
  }
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  a{color:inherit}
  img{display:block}
  [v-cloak]{display:none!important}

  /* ---------- 通用页眉（独立打开时可见） ---------- */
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

  /* ---------- 海图桌面 ---------- */
  .archive-desk{min-height:100vh;padding:24px 22px 32px;position:relative}
  .archive-desk::before{
    content:"";position:absolute;inset:0;pointer-events:none;opacity:.55;
    background-image:
      linear-gradient(rgba(70,100,90,.11) 1px,transparent 1px),
      linear-gradient(90deg,rgba(70,100,90,.11) 1px,transparent 1px);
    background-size:36px 36px;
    mask-image:radial-gradient(120% 100% at 50% 0%,#000 40%,transparent 92%);
    -webkit-mask-image:radial-gradient(120% 100% at 50% 0%,#000 40%,transparent 92%);
  }
  /* 桌面上的虚线航线 */
  .desk-route{position:absolute;left:0;right:0;top:120px;height:180px;width:100%;opacity:.5;pointer-events:none}

  /* ---------- 牛皮纸海图夹 ---------- */
  .archive-folder{
    position:relative;max-width:1280px;margin:0 auto;
    border:2px solid var(--ink);border-radius:20px 20px 24px 24px;
    background:
      repeating-linear-gradient(90deg,rgba(120,85,40,.05) 0 2px,transparent 2px 10px),
      linear-gradient(180deg,#ecd5a5 0%,#e0bd83 100%);
    box-shadow:8px 10px 0 rgba(43,42,74,.16),0 28px 48px rgba(60,45,20,.2);
  }
  .archive-folder::before{
    content:"";position:absolute;inset:7px;border:1.5px dashed rgba(120,85,40,.26);
    border-radius:14px;pointer-events:none;z-index:1;
  }

  /* 页签：夹在牛皮纸封面上的海图签 */
  .folder-tabs{display:flex;align-items:flex-end;gap:7px;padding:16px 22px 0;position:relative;z-index:3;overflow-x:auto;scrollbar-width:none}
  .folder-tabs::-webkit-scrollbar{display:none}
  .folder-tab{
    position:relative;flex:0 0 auto;display:flex;align-items:center;gap:8px;
    padding:9px 17px 10px;border:1.7px solid var(--ink);border-bottom:none;
    border-radius:11px 11px 0 0;background:linear-gradient(180deg,#dbbb87,#cfa871);
    color:#5c4a2c;font-family:var(--kai);font-size:14.5px;font-weight:800;letter-spacing:.05em;
    transition:background .15s,color .15s,transform .15s;
  }
  .folder-tab .dot{
    width:8px;height:9px;flex:0 0 auto;background:#b23a33;border:none;
    clip-path:polygon(0 0,100% 50%,0 100%);
  }
  .folder-tab:nth-child(2) .dot{background:var(--sea)}
  .folder-tab:nth-child(3) .dot{background:var(--mustard)}
  .folder-tab:hover{background:#f8eacb;color:var(--ink)}
  .folder-tab.active{
    background:var(--paper-3);color:var(--ink);
    margin-bottom:-2px;padding-bottom:12px;z-index:4;
    box-shadow:0 -2px 0 rgba(255,255,255,.55) inset;
  }

  /* 海图纸内页 */
  .folder-inner{
    position:relative;z-index:2;margin:0 20px 20px;padding:22px 26px 16px;
    border:1.7px solid #1d1c38;border-radius:6px 16px 18px 18px;
    background:
      radial-gradient(1000px 480px at 90% -12%,rgba(79,125,140,.13) 0%,rgba(79,125,140,0) 58%),
      linear-gradient(175deg,#fdf9ec 0%,#f7edd8 100%);
    overflow:hidden;
  }
  .folder-inner::before{
    content:"";position:absolute;inset:0;pointer-events:none;opacity:.4;
    background-image:
      linear-gradient(rgba(79,125,140,.1) 1px,transparent 1px),
      linear-gradient(90deg,rgba(79,125,140,.1) 1px,transparent 1px);
    background-size:32px 32px;
    mask-image:radial-gradient(130% 95% at 50% 0%,#000 34%,transparent 82%);
    -webkit-mask-image:radial-gradient(130% 95% at 50% 0%,#000 34%,transparent 82%);
  }
  /* 纸面上的罗盘水印 */
  .chart-rose{position:absolute;right:-36px;bottom:-56px;width:280px;height:280px;opacity:.09;pointer-events:none;z-index:0}
  /* 海水渍 */
  .folder-inner::after{
    content:"";position:absolute;right:46px;bottom:38px;width:96px;height:96px;border-radius:50%;
    border:7px solid rgba(79,125,140,.07);box-shadow:0 0 0 3px rgba(79,125,140,.035) inset;
    transform:rotate(9deg);pointer-events:none;
  }

  /* ---------- 档案抬头 ---------- */
  .archive-head{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:flex-start;gap:18px;padding-bottom:15px;border-bottom:2px dashed rgba(60,100,114,.38);margin-bottom:18px}
  .ah-eyebrow{font-family:var(--latin);font-size:9.5px;letter-spacing:2.6px;font-weight:800;color:var(--coral);margin-bottom:5px}
  .archive-head h1{position:relative;display:inline-flex;align-items:center;gap:10px;font-family:var(--kai);font-size:30px;font-weight:800;letter-spacing:.08em}
  .title-wheel{width:30px;height:30px;flex:0 0 auto;color:var(--ink);transform:rotate(-8deg)}
  .title-wheel svg{width:100%;height:100%;display:block}
  .archive-head h1::after{content:"";position:absolute;left:0;right:-12px;bottom:1px;height:8px;border-radius:99px;background:linear-gradient(90deg,var(--mustard),var(--brass));opacity:.5;transform:rotate(-1deg);z-index:-1}
  .ah-sub{margin-top:7px;font-family:var(--latin);font-size:10.5px;letter-spacing:.5px;color:var(--muted)}
  .ah-right{display:flex;flex-direction:column;align-items:flex-end;gap:9px;flex:0 0 auto}

  /* 海事验讫章 */
  .archive-stamp{
    display:inline-block;padding:7px 13px;text-align:center;line-height:1.05;
    border:2.5px solid rgba(178,58,51,.55);border-radius:50%;
    color:rgba(178,58,51,.72);font-family:var(--kai);font-size:14px;font-weight:800;letter-spacing:.12em;
    transform:rotate(-9deg);
    box-shadow:inset 0 0 0 2px rgba(253,249,236,.85),inset 0 0 0 3.5px rgba(178,58,51,.32);
  }
  .archive-stamp small{display:block;margin-top:1px;font-family:var(--latin);font-size:6px;letter-spacing:1.6px}

  /* 信号旗编码（替代条形码） */
  .signal{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
  .flag-strip{display:flex;gap:3px;align-items:flex-start;filter:drop-shadow(1px 1px 0 rgba(43,42,74,.14))}
  .flag-strip i{
    width:11px;height:15px;border:1px solid rgba(43,42,74,.4);
    transform-origin:top center;background:#fdf7e9;
  }
  .flag-strip i:nth-child(1){background:linear-gradient(135deg,#b23a33 50%,#fdf7e9 50%)}
  .flag-strip i:nth-child(2){background:repeating-linear-gradient(0deg,#2b2a4a 0 4px,#fdf7e9 4px 8px)}
  .flag-strip i:nth-child(3){background:linear-gradient(180deg,#dfa63e 33%,#fdf7e9 33% 66%,#4f7d8c 66%)}
  .flag-strip i:nth-child(4){background:radial-gradient(circle at 50% 50%,#2b2a4a 0 3px,#fdf7e9 3px)}
  .flag-strip i:nth-child(5){background:linear-gradient(135deg,#4f7d8c 50%,#dfa63e 50%)}
  .flag-strip i:nth-child(6){background:repeating-linear-gradient(90deg,#b23a33 0 3px,#fdf7e9 3px 6px)}
  .flag-strip i:nth-child(7){background:linear-gradient(180deg,#b23a33 50%,#2b2a4a 50%)}
  .flag-code{font-family:var(--latin);font-size:6.5px;letter-spacing:1.6px;color:var(--faint)}

  /* ---------- 纸张卡片 ---------- */
  .paper-card{
    position:relative;margin-top:12px;padding:26px 18px 16px;
    border:1.7px solid var(--ink);border-radius:4px 14px 6px 12px;
    background:linear-gradient(175deg,#fffaf0,#fdf4e2);
    box-shadow:4px 5px 0 rgba(43,42,74,.13);
  }
  .paper-card::before{
    content:"";position:absolute;inset:5px;border:1px dashed rgba(60,100,114,.2);
    border-radius:2px 11px 4px 9px;pointer-events:none;
  }
  .card-tab{
    position:absolute;top:-13px;left:15px;padding:3px 12px;
    border:1.5px solid #8a6526;border-radius:3px 9px 3px 9px;
    background:linear-gradient(180deg,#f0d69c,#cfa860);color:#463312;
    font-family:var(--kai);font-size:13px;font-weight:800;
    transform:rotate(-1.2deg);box-shadow:2px 2px 0 rgba(43,42,74,.16);white-space:nowrap;
  }
  .card-tab.coral{background:linear-gradient(180deg,#d97061,#b23a33);color:#fff8e9;border-color:#7c211c}
  .card-tab.sea{background:linear-gradient(180deg,#79a6b2,#4f7d8c);color:#fdf7e9;border-color:#2f5563}
  .card-tab.sea-light{background:linear-gradient(180deg,#a7cad2,#7fa9b4);color:#233a4a;border-color:#3c6472}
  .hand{font-family:var(--hand)}

  /* ---------- 基本信息 ---------- */
  .profile-grid{display:grid;grid-template-columns:300px minmax(0,1fr);gap:20px;align-items:start;position:relative;z-index:1}
  .id-col{display:flex;flex-direction:column;gap:16px;padding-top:4px}

  /* 船员证 + 舷窗头像 */
  .crew-card{
    position:relative;max-width:300px;padding:20px 18px 16px;display:flex;flex-direction:column;align-items:center;gap:12px;
    background:linear-gradient(175deg,#fffdf4,#f6ecd8);border:1.7px solid var(--ink);
    border-radius:10px 4px 12px 5px;box-shadow:5px 6px 0 rgba(29,28,56,.16);transform:rotate(-1.4deg);
  }
  .crew-card::before{content:"";position:absolute;inset:6px;border:1px dashed rgba(60,100,114,.3);border-radius:7px 3px 9px 4px;pointer-events:none}
  .porthole{
    position:relative;width:206px;max-width:100%;aspect-ratio:1;border-radius:50%;padding:11px;
    background:
      radial-gradient(circle at 50% 4%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 82.5% 17.5%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 96% 50%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 82.5% 82.5%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 50% 96%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 17.5% 82.5%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 4% 50%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      radial-gradient(circle at 17.5% 17.5%,#5d4a22 0 1.9px,#ecd7a2 1.9px 2.7px,transparent 3px),
      conic-gradient(from 210deg,#e9c884 0deg,#b98a3e 58deg,#f3dcaa 128deg,#a97c34 198deg,#e9c884 262deg,#c9a45c 312deg,#e9c884 360deg);
    box-shadow:inset 0 0 0 1.5px rgba(43,42,74,.55),0 9px 20px rgba(30,40,60,.28);
  }
  .porthole-glass{
    position:relative;height:100%;border-radius:50%;display:grid;place-items:center;overflow:hidden;
    border:2px solid var(--ink);background:linear-gradient(150deg,#f4a67c,#d4504c 55%,#a83f3b);
    color:#fff8e9;font-family:var(--kai);font-size:64px;font-weight:800;
    box-shadow:inset 0 12px 26px rgba(0,0,0,.22);
  }
  .porthole-glass::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 32% 20%,rgba(255,255,255,.36),transparent 56%)}
  .porthole-glass::after{content:"CREW · 01";position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-family:var(--latin);font-size:6.5px;letter-spacing:1.8px;opacity:.72}
  .crew-card figcaption{position:relative;z-index:1;text-align:center;padding-top:2px}
  .crew-card figcaption b{
    display:inline-block;padding:2px 18px;border:1.3px solid rgba(107,84,38,.55);border-radius:3px;
    background:linear-gradient(180deg,#f8eccb,#eed9a8);box-shadow:1px 2px 0 rgba(43,42,74,.1);
    font-family:var(--kai);font-size:18px;font-weight:800;letter-spacing:.14em;
  }
  .crew-card figcaption small{display:block;margin-top:6px;font-family:var(--latin);font-size:7.5px;letter-spacing:1.4px;color:var(--faint)}
  .crew-card figcaption em{display:block;margin-top:7px;font-family:var(--hand);font-style:normal;font-size:10.5px;color:var(--coral-2)}

  .info-col{display:flex;flex-direction:column}

  .info-table{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;position:relative;z-index:1}
  .info-row{display:flex;align-items:baseline;gap:3px;padding:9px 2px;border-bottom:1px dashed rgba(60,100,114,.3)}
  .info-row dt{flex:0 0 auto;font-size:10.5px;letter-spacing:.12em;color:var(--muted)}
  .info-row dd{flex:1;min-width:0;font-family:var(--kai);font-size:14.5px;font-weight:700;color:var(--ink);line-height:1.35}
  .info-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:12px;position:relative;z-index:1}
  .info-foot span{font-size:9px;color:var(--faint);letter-spacing:.4px}
  .btn-line{padding:5px 13px;border:1.4px solid var(--ink);border-radius:4px 8px 4px 7px;background:#fffaf0;font-size:10px;font-weight:800;box-shadow:2px 2px 0 rgba(43,42,74,.12);transition:.14s}
  .btn-line:hover{transform:translateY(-1px);background:#fdf1d4;box-shadow:2px 3px 0 rgba(43,42,74,.16)}

  /* 航海日志摘要：纸签 + 绳带 */
  .stat-slips{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}
  .stat-slip{
    position:relative;padding:14px 8px 10px;text-align:center;
    border:1.6px solid var(--ink);border-radius:4px 10px 5px 9px;
    background:linear-gradient(180deg,#fffaf0,#fdf5e3);
    box-shadow:3px 3px 0 rgba(43,42,74,.12);
  }
  .stat-slip::before{
    content:"";position:absolute;top:-6px;left:50%;width:38px;height:10px;transform:translateX(-50%) rotate(-4deg);
    border-radius:2px;border:1px solid rgba(43,42,74,.22);
    background:repeating-linear-gradient(45deg,#dfa63e 0 4px,#c9a45c 4px 8px);
    box-shadow:0 1px 2px rgba(0,0,0,.12);
  }
  .stat-slip:nth-child(odd){transform:rotate(-1.3deg)}
  .stat-slip:nth-child(even){transform:rotate(1.1deg);background:linear-gradient(180deg,#fdf5e3,#f9edd6)}
  .stat-slip small{display:block;font-size:10px;color:var(--muted);letter-spacing:.06em}
  .stat-slip b{display:block;margin-top:2px;font-family:var(--latin);font-size:23px;font-weight:900;line-height:1.15;color:var(--ink)}
  .stat-slip span{display:block;margin-top:1px;font-family:var(--latin);font-size:7px;letter-spacing:1.4px;color:var(--faint)}

  /* ---------- 本周课表 ---------- */
  .tt-card{padding-top:28px}
  .tt-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:13px;position:relative;z-index:1}
  .tt-today{font-family:var(--hand);font-size:10.5px;color:var(--muted)}
  .tt-nav{margin-left:auto;display:flex;align-items:center;gap:6px}
  .tt-nav button{width:26px;height:26px;display:grid;place-items:center;border:1.4px solid rgba(43,42,74,.35);border-radius:4px 8px 4px 7px;background:#fffaf0;font-size:12px;font-weight:900;line-height:1;color:var(--ink-2);box-shadow:1.5px 1.5px 0 rgba(43,42,74,.1)}
  .tt-nav button:hover{background:#fdf1d4}
  .tt-week-label{font-family:var(--latin);font-size:8.5px;font-weight:800;letter-spacing:.3px;color:#6b5426;background:linear-gradient(180deg,#f8ecc9,#efdcae);border:1px solid #c9a45c;border-radius:999px;padding:4px 10px;white-space:nowrap}
  .tt-scroll{overflow:auto;padding-bottom:2px;position:relative;z-index:1}
  .tt-grid{display:grid;grid-template-columns:64px repeat(7,minmax(92px,1fr));grid-template-rows:auto repeat(4,minmax(56px,1fr));gap:6px;min-width:780px}
  .tt-corner{display:grid;place-items:center;font-size:7.5px;font-weight:800;letter-spacing:.6px;color:var(--faint)}
  .tt-day{text-align:center;padding:7px 4px;border:1.5px solid rgba(43,42,74,.45);border-radius:5px 10px 5px 9px;background:#fffaf0;box-shadow:2px 2px 0 rgba(43,42,74,.08)}
  .tt-day b{display:block;font-size:10px;font-weight:800;color:var(--ink-2)}
  .tt-day small{display:block;margin-top:1px;font-size:7.5px;color:var(--faint)}
  .tt-day.today{background:var(--ink);border-color:var(--ink);box-shadow:2px 2px 0 rgba(43,42,74,.25)}
  .tt-day.today b{color:#fff8e9}
  .tt-day.today small{color:#ffebc7}
  .tt-slot{display:flex;flex-direction:column;justify-content:center;gap:1px;padding:3px 5px;border:1.4px dashed rgba(60,100,114,.3);border-radius:6px;background:rgba(255,250,240,.55)}
  .tt-slot b{font-size:8px;font-weight:800;color:var(--ink-2)}
  .tt-slot small{font-family:var(--latin);font-size:6.5px;color:var(--faint)}
  .tt-cell{min-height:0;padding:3px;border-radius:7px}
  .tt-cell.empty{border:1px dashed rgba(60,100,114,.22);background:rgba(253,249,236,.4)}
  .tt-cls{height:100%;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:6px 7px;border:1.5px solid var(--ink);border-radius:4px 9px 5px 8px;color:#fff8e9;box-shadow:2px 3px 0 rgba(43,42,74,.18)}
  .tt-cls b{font-size:9.5px;font-weight:800;line-height:1.25}
  .tt-cls small{font-size:7px;line-height:1.3;opacity:.92}
  .tt-cls.quiet{color:var(--ink-2);background:rgba(253,249,236,.9)!important;border-style:dashed}

  /* ---------- 船长室：账号设置 ---------- */
  .account-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;position:relative;z-index:1}
  .acct-row{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:10px 2px;border-bottom:1px dashed rgba(60,100,114,.3);position:relative;z-index:1}
  .acct-row:last-child{border-bottom:none;padding-bottom:0}
  .acct-row dt{font-size:10.5px;color:var(--muted);letter-spacing:.06em}
  .acct-row dd{font-family:var(--latin);font-size:11px;font-weight:700;color:var(--ink)}
  .acct-row dd.plain{font-family:var(--kai);font-size:13px}

  .switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 2px;border-bottom:1px dashed rgba(60,100,114,.3);position:relative;z-index:1}
  .switch-row:last-of-type{border-bottom:none}
  .switch-row b{font-size:11.5px;font-weight:800}
  .switch-row small{display:block;margin-top:1px;font-size:9.5px;color:var(--faint)}
  .switch{position:relative;flex:0 0 auto;width:40px;height:22px;border:1.5px solid rgba(43,42,74,.35);border-radius:99px;background:rgba(43,42,74,.18);transition:.18s}
  .switch::after{content:"";position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;border:1px solid rgba(43,42,74,.25);background:#fffdf4;box-shadow:0 1px 2px rgba(0,0,0,.18);transition:.18s}
  .switch.on{background:#8fb47a;border-color:#5a7a4b}
  .switch.on::after{left:20px}

  .action-btns{display:flex;gap:9px;flex-wrap:wrap;margin-top:16px;position:relative;z-index:1}
  .action-btns button{flex:1;min-width:104px;height:36px;border:1.6px solid var(--ink);border-radius:5px 10px 6px 9px;background:#fffaf0;font-size:11px;font-weight:800;box-shadow:2px 3px 0 rgba(43,42,74,.14);transition:.14s}
  .action-btns button:hover{transform:translateY(-1px);background:#fdf1d4;box-shadow:3px 5px 0 rgba(43,42,74,.18)}
  .action-btns .danger{color:var(--coral-2);border-color:rgba(178,58,51,.55);background:rgba(178,58,51,.07)}

  .danger-note{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px;padding:12px 16px;border:1.6px dashed rgba(178,58,51,.5);border-radius:8px;background:rgba(178,58,51,.06);font-size:10.5px;color:var(--coral-2);position:relative;z-index:1}
  .danger-note b{font-family:var(--kai);font-size:13px}
  .danger-note button{padding:5px 14px;border:1.4px solid rgba(178,58,51,.55);border-radius:5px 9px 5px 8px;background:#fff6f3;font-size:10px;font-weight:800;color:var(--coral-2);box-shadow:2px 2px 0 rgba(143,44,39,.12)}

  /* ---------- 页脚 / 提示 ---------- */
  .folder-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:18px 4px 0;padding-top:12px;border-top:2px dashed rgba(60,100,114,.32);font-size:9.5px;letter-spacing:.03em;color:var(--muted);position:relative;z-index:1}
  .folder-foot b{color:var(--olive)}
  .hand-sig{font-family:var(--hand);font-size:11px;color:var(--ink-2);transform:rotate(-1deg)}

  .pc-toast{position:fixed;left:50%;bottom:26px;z-index:120;transform:translateX(-50%);padding:9px 16px;border-radius:10px;background:rgba(35,34,68,.95);color:#fff8e9;font-size:10px;font-weight:700;box-shadow:0 14px 30px rgba(20,20,50,.3);animation:pop .2s ease-out}
  @keyframes pop{from{opacity:0;transform:translate(-50%,6px)}to{opacity:1;transform:translate(-50%,0)}}

  /* ---------- 过渡 ---------- */
  .sheet-enter-active,.sheet-leave-active{transition:opacity .2s ease,transform .2s ease}
  .sheet-enter-from{opacity:0;transform:translateY(9px)}
  .sheet-leave-to{opacity:0;transform:translateY(-9px)}
  .modal-enter-active,.modal-leave-active{transition:opacity .18s ease}
  .modal-enter-from,.modal-leave-to{opacity:0}

  /* ---------- 响应式 ---------- */
  @media (max-width:1080px){
    .profile-grid{grid-template-columns:1fr}
    .account-grid{grid-template-columns:1fr}
  }
  @media (max-width:760px){
    .archive-desk{padding:14px 12px 26px}
    .desk-route{display:none}
    .folder-tabs{padding:12px 14px 0}
    .folder-tab{padding:8px 13px 9px;font-size:13px}
    .folder-inner{margin:0 12px 12px;padding:16px 14px 14px}
    .archive-head h1{font-size:23px}
    .title-wheel{width:24px;height:24px}
    .ah-right{display:none}
    .info-table{grid-template-columns:1fr}
    .stat-slips{grid-template-columns:1fr 1fr}
    .id-col{align-items:center}
    .crew-card{max-width:260px}
  }
  @media (max-width:460px){
    .folder-tab{font-size:12px;padding:7px 11px 8px}
    .folder-tab .dot{display:none}
    .stat-slips{grid-template-columns:1fr 1fr}
    .porthole{width:172px}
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

<main class="archive-desk" id="app" v-cloak>
  <svg class="desk-route" viewBox="0 0 1400 180" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-20 130 C 220 60, 380 168, 620 100 S 1020 20, 1180 96 S 1340 150, 1420 84"
      fill="none" stroke="#6b8f86" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>
  </svg>

  <div class="archive-folder">

    <!-- 档案分类页签 -->
    <div class="folder-tabs" role="tablist" aria-label="档案分类">
      <button v-for="t in tabs" :key="t.key" class="folder-tab" :class="{active:tab===t.key}"
        role="tab" :aria-selected="tab===t.key" @click="tab=t.key">
        <span class="dot"></span>{{ t.label }}
      </button>
    </div>

    <div class="folder-inner">
      <svg class="chart-rose" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="92" fill="none" stroke="#2b2a4a" stroke-width="1.6"/>
        <circle cx="100" cy="100" r="76" fill="none" stroke="#2b2a4a" stroke-width="1" stroke-dasharray="3 6"/>
        <circle cx="100" cy="100" r="54" fill="none" stroke="#2b2a4a" stroke-width="1" opacity=".7"/>
        <path d="M100 16 L111 93 100 100 89 93 Z" fill="#b23a33"/>
        <path d="M100 184 L89 107 100 100 111 107 Z" fill="#2b2a4a" opacity=".6"/>
        <path d="M16 100 L93 89 100 100 93 111 Z" fill="#2b2a4a" opacity=".6"/>
        <path d="M184 100 L107 111 100 100 107 89 Z" fill="#2b2a4a" opacity=".6"/>
        <text x="100" y="40" text-anchor="middle" font-family="Segoe UI" font-size="13" font-weight="800" fill="#2b2a4a">N</text>
      </svg>

      <!-- 档案抬头 -->
      <header class="archive-head">
        <div>
          <p class="ah-eyebrow">NEUMETA · CAPTAIN'S LOGBOOK</p>
          <h1><span class="title-wheel" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="7.6" fill="none" stroke="#2b2a4a" stroke-width="1.8"/><circle cx="16" cy="16" r="2.2" fill="#b23a33"/><g stroke="#2b2a4a" stroke-width="1.7" stroke-linecap="round"><path d="M16 2v6.4M16 23.6V30M2 16h6.4M23.6 16H30M6.1 6.1l4.5 4.5M21.4 21.4l4.5 4.5M25.9 6.1l-4.5 4.5M10.6 21.4l-4.5 4.5"/></g><circle cx="16" cy="16" r="10.6" fill="none" stroke="#2b2a4a" stroke-width="1" opacity=".55"/></svg></span>个人档案</h1>
          <p class="ah-sub">船员编号 NM-2024-310102 · 出航 2024.09 · 坐标 31.23°N 121.47°E</p>
        </div>
        <div class="ah-right">
          <span class="archive-stamp">海事验讫<small>PORT REGISTRY</small></span>
          <span class="signal" aria-hidden="true">
            <span class="flag-strip"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
            <span class="flag-code">SIGNAL · NMF-310102</span>
          </span>
        </div>
      </header>

      <transition name="sheet" mode="out-in">

        <!-- ================= 基本信息 ================= -->
        <section v-if="tab==='profile'" key="profile" class="sheet">
          <div class="profile-grid">
            <aside class="id-col">
              <figure class="crew-card">
                <div class="porthole">
                  <div class="porthole-glass">王</div>
                </div>
                <figcaption>
                  <b>王小雨</b>
                  <small>WANG XIAOYU · CREW NO. 2024</small>
                  <em>“今天也要驶向新的岛屿”</em>
                </figcaption>
              </figure>
            </aside>

            <div class="info-col">
              <div class="paper-card">
                <div class="card-tab">船员登记表</div>
                <dl class="info-table">
                  <div class="info-row" v-for="row in profileInfo" :key="row.k">
                    <dt>{{ row.k }}</dt><dd>{{ row.v }}</dd>
                  </div>
                </dl>
                <div class="info-foot">
                  <span>本页由船长本人签认 · 记档于 2024.12.05</span>
                  <button class="btn-line" @click="toast('资料编辑为演示样式')">修订档案</button>
                </div>
              </div>

              <div class="stat-slips">
                <div class="stat-slip" v-for="s in stats" :key="s.label">
                  <small>{{ s.label }}</small>
                  <b>{{ s.value }}</b>
                  <span>{{ s.unit }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================= 本周课表 ================= -->
        <section v-else-if="tab==='timetable'" key="timetable" class="sheet">
          <div class="paper-card tt-card">
            <div class="card-tab sea">本周值班课表</div>
            <div class="tt-head">
              <span class="tt-today">今天 · 周四 · 第 {{ weekOffset===0 ? 10 : 10+weekOffset }} 周</span>
              <div class="tt-nav">
                <button @click="shiftWeek(-1)" aria-label="上一周">‹</button>
                <span class="tt-week-label">{{ weekLabel }}</span>
                <button @click="shiftWeek(1)" aria-label="下一周">›</button>
              </div>
            </div>

            <div class="tt-scroll">
              <div class="tt-grid">
                <div class="tt-corner">节次</div>
                <div class="tt-day" v-for="d in days" :key="d.name" :class="{today:d.today && weekOffset===0}">
                  <b>{{ d.name }}</b>
                  <small>{{ d.date }}</small>
                </div>

                <template v-for="(s,si) in slots" :key="s.name">
                  <div class="tt-slot">
                    <b>{{ s.name }}</b>
                    <small>{{ s.time }}</small>
                  </div>
                  <div class="tt-cell" v-for="d in 7" :key="si+'-'+d" :class="{empty:!lessonAt(d-1,si)}">
                    <div v-if="lessonAt(d-1,si)" class="tt-cls" :class="{quiet:lessonAt(d-1,si).quiet}"
                         :style="{background:lessonAt(d-1,si).color}">
                      <b>{{ lessonAt(d-1,si).name }}</b>
                      <small>{{ lessonAt(d-1,si).teacher }} · {{ lessonAt(d-1,si).room }}</small>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </section>

        <!-- ================= 账号设置 ================= -->
        <section v-else-if="tab==='account'" key="account" class="sheet">
          <div class="account-grid">
            <div class="paper-card">
              <div class="card-tab coral">船长室 · 账号</div>
              <dl>
                <div class="acct-row"><dt>登录账号</dt><dd>wangxy</dd></div>
                <div class="acct-row"><dt>绑定手机</dt><dd>138-2024-0712</dd></div>
                <div class="acct-row"><dt>绑定邮箱</dt><dd>wangxy@neufire.edu</dd></div>
                <div class="acct-row"><dt>注册时间</dt><dd>2024-09-01</dd></div>
                <div class="acct-row"><dt>航行状态</dt><dd class="plain" style="color:#4f6a43;font-weight:800">在航在册</dd></div>
              </dl>
              <div class="action-btns">
                <button @click="toast('修改密码为演示样式')">修改密码</button>
                <button @click="toast('修改个人资料为演示样式')">修订档案</button>
              </div>
            </div>

            <div class="paper-card">
              <div class="card-tab sea-light">船长室 · 通知偏好</div>
              <div class="switch-row" v-for="s in settings" :key="s.key">
                <div><b>{{ s.label }}</b><small>{{ s.desc }}</small></div>
                <button class="switch" :class="{on:s.on}" :aria-label="s.label" @click="toggleSetting(s)"></button>
              </div>
              <div class="action-btns">
                <button @click="toast('隐私设置为演示样式')">隐私设置</button>
                <button @click="toast('账号绑定为演示样式')">账号绑定</button>
              </div>
            </div>
          </div>

          <div class="danger-note">
            <span><b>离船登记</b>　离开后需要重新登船（登录）才能查看个人课表与航行记录。</span>
            <button @click="toast('退出登录为演示样式')">退出登录</button>
          </div>
        </section>

      </transition>

      <!-- 页脚 -->
      <footer class="folder-foot">
        <span>航行状态：<b>在航</b> · 日志保管：船长室</span>
        <span class="hand-sig">航海日志员 · Lucky（小岛）</span>
      </footer>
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
      tab:'profile',
      toastMsg:'',
      weekOffset:0,
      tabs:[
        {key:'profile',label:'基本信息'},
        {key:'timetable',label:'本周课表'},
        {key:'account',label:'账号设置'}
      ],
      stats:[
        {label:'学识',value:'2,380',unit:'POINTS'},
        {label:'完成任务',value:'42',unit:'TASKS'},
        {label:'获得徽章',value:'9',unit:'BADGES'},
        {label:'连续打卡',value:'7',unit:'DAYS'}
      ],
      profileInfo:[
        {k:'姓　　名',v:'王小雨'},
        {k:'学　　号',v:'2024310102'},
        {k:'班　　级',v:'数据结构 2401 班'},
        {k:'专　　业',v:'计算机科学与技术'},
        {k:'年　　级',v:'2024 级'},
        {k:'电子邮箱',v:'wangxy@neufire.edu'},
        {k:'联系电话',v:'138-2024-0712'}
      ],
      settings:[
        {key:'remind',label:'学习提醒',desc:'每天 20:00 提醒今日待办',on:true},
        {key:'message',label:'消息通知',desc:'接收搭子与班级消息',on:true},
        {key:'weekly',label:'周报邮件',desc:'每周日发送学习周报',on:false},
        {key:'friend',label:'好友动态',desc:'显示搭子的学习进度',on:true}
      ],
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
      ]
    };
  },
  computed:{
    weekLabel(){
      const n=10+this.weekOffset;
      return n===10?'第 10 周 · 本航次':('第 '+n+' 周');
    }
  },
  methods:{
    lessonAt(day,slot){
      return this.lessons.find(function(l){return l.day===day&&l.slot===slot;})||null;
    },
    shiftWeek(d){
      if(this.weekOffset+d<-4||this.weekOffset+d>8)return;
      this.weekOffset+=d;
      this.toast(d>0?'已切换到下一周（演示）':'已切换到上一周（演示）');
    },
    toggleSetting(s){
      s.on=!s.on;
      this.toast((s.on?'已开启「':'已关闭「')+s.label+'」');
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
