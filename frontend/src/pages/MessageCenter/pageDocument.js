export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NeuMeta · 消息中心</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;600;700;800&family=ZCOOL+KuaiLe&display=swap');

:root{
  --ink:#3B2E2A;
  --ink-2:#5C4A3F;
  --ink-soft:#8B7462;
  --paper:#F4E8D2;
  --paper-2:#FBF3E2;
  --card:#FFFCF5;
  --line:#E6D5BC;
  --orange:#F2844E;
  --orange-deep:#D4602F;
  --orange-soft:#FFE7D1;
  --yellow:#FFD36E;
  --yellow-deep:#A97614;
  --mint:#A8DDB5;
  --mint-deep:#4E9A68;
  --sky:#A9D9EA;
  --sky-deep:#3E8AA4;
  --pink:#F7B2BC;
  --pink-deep:#C4667A;
  --lilac:#CBB9EA;
  --plum:#332A3F;
  --plum-deep:#241E2D;
  --font-display:'Baloo 2','ZCOOL KuaiLe','YouYuan','幼圆','Microsoft YaHei',sans-serif;
  --font-body:'Nunito','PingFang SC','Microsoft YaHei',sans-serif;
}

*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  font-family:var(--font-body);
  color:var(--ink);
  background-color:var(--paper);
  background-image:radial-gradient(rgba(59,46,42,.055) 1.1px, transparent 1.1px);
  background-size:16px 16px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";position:fixed;width:560px;height:560px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(255,211,110,.34),rgba(255,211,110,0) 66%);
  top:-200px;right:-140px;
}
body::after{
  content:"";position:fixed;width:520px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(168,221,181,.3),rgba(168,221,181,0) 68%);
  bottom:-240px;left:120px;
}
button{font-family:inherit}
:focus-visible{outline:3px solid #7FB4C9;outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* ---------- 与项目其他页面一致的深色页眉 ---------- */
.app-header{position:relative;z-index:60;height:54px;display:flex;align-items:center;gap:20px;padding:0 20px;background:#2b2a4a;color:#fff8e9;box-shadow:0 1px 0 rgba(0,0,0,.18)}
.app-header .brand{display:flex;align-items:center;gap:8px;flex-shrink:0}
.app-header .logo{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#f2a17a,#e27448);border:1.5px solid rgba(255,255,255,.75);color:#fff;font-family:var(--font-display);font-weight:800;font-size:15px;transform:rotate(-3deg)}
.app-header .brand b{font-family:var(--font-display);font-size:16px;font-weight:800;letter-spacing:-.3px;color:#fff8e9}
.app-header .brand .tag{font-family:var(--font-display);font-size:6px;font-weight:700;letter-spacing:.8px;color:#ffebc7;background:rgba(255,250,240,.13);border:1px solid rgba(255,250,240,.28);border-radius:999px;padding:2px 6px}
.app-header .app-nav{display:flex;align-items:center;justify-content:center;gap:26px;flex:1}
.app-header .app-nav a{position:relative;font-size:11.5px;color:rgba(255,248,233,.7);padding:6px 1px;text-decoration:none;white-space:nowrap}
.app-header .app-nav a:hover{color:#fff}
.app-header .app-nav a.active{color:#fff;font-weight:700}
.app-header .app-nav a.active::after{content:"";position:absolute;left:50%;bottom:-2px;width:4px;height:4px;border-radius:50%;background:#dfa63e;transform:translateX(-50%)}
.app-header .header-right{display:flex;align-items:center;gap:7px;flex-shrink:0}
.app-header .week-chip{font-family:var(--font-display);font-size:7px;font-weight:700;letter-spacing:.5px;color:#ffebc7;background:rgba(255,250,240,.12);border:1px solid rgba(255,250,240,.25);border-radius:999px;padding:4px 8px;white-space:nowrap}
.app-header .round-btn{width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:rgba(255,248,233,.92);color:#2b2a4a;border:1px solid rgba(255,255,255,.4);position:relative;box-shadow:0 3px 9px rgba(10,10,40,.18);cursor:pointer}
.app-header .ico{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.app-header .round-btn .dot{position:absolute;top:6px;right:6px;width:5px;height:5px;border-radius:50%;background:#b23a33;border:1px solid #f4e8d2}
.app-header .user-chip{display:flex;align-items:center;gap:6px;background:rgba(255,248,233,.95);color:#2b2a4a;border-radius:999px;padding:3px 9px 3px 3px}
.app-header .user-avatar{width:24px;height:24px;border-radius:50%;background:linear-gradient(145deg,#f2a17a,#d45a55);display:grid;place-items:center;color:#fff;font-size:10px;font-weight:800}
.app-header .user-meta b{display:block;font-size:9px;font-weight:800;line-height:1.2}
.app-header .user-meta small{display:block;font-size:6px;color:#7c7460;line-height:1.2;white-space:nowrap}
@media (max-width:840px){.app-header .app-nav{display:none}}

/* ---------- app frame ---------- */
.app{position:relative;z-index:1;min-height:calc(100vh - 54px);display:flex;flex-direction:column}

/* ---------- main ---------- */
.main{flex:1;width:100%;max-width:1320px;margin:0 auto;min-width:0;padding:0 30px 46px;position:relative;scroll-behavior:smooth}
.main::-webkit-scrollbar,.detail-panel::-webkit-scrollbar{width:8px}
.main::-webkit-scrollbar-thumb,.detail-panel::-webkit-scrollbar-thumb{background:#E2CFB4;border-radius:999px}
.main::-webkit-scrollbar-track,.detail-panel::-webkit-scrollbar-track{background:transparent}

.page-head{position:relative;padding:36px 0 20px;display:flex;align-items:flex-end;justify-content:space-between;gap:22px}
.bunting{position:absolute;top:8px;left:0;display:flex;gap:13px;pointer-events:none;z-index:1}
.bunting::before{content:"";position:absolute;top:-5px;left:-8px;right:-8px;border-top:2px solid #CBB292}
.bunting i{
  width:25px;height:18px;background:var(--c);clip-path:polygon(0 0,100% 0,50% 100%);
  transform-origin:top center;animation:sway 4.4s ease-in-out infinite;
  filter:drop-shadow(0 2px 0 rgba(59,46,42,.14));
}
.bunting i:nth-child(2n){animation-delay:-1.3s}
.bunting i:nth-child(3n){animation-delay:-2.4s}
.hero-left{position:relative;z-index:2;min-width:0}
.kicker{
  display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:.16em;
  color:#BE5A2A;background:#FFE9CC;border:1.5px solid #F0BF8C;border-radius:999px;padding:4px 10px;
  transform:rotate(-1.1deg);
}
.kicker svg{width:13px;height:13px}
h1{
  font-family:var(--font-display);font-size:37px;line-height:1.12;margin:9px 0 7px;
  display:flex;align-items:center;gap:12px;letter-spacing:.5px;font-weight:700;
}
.hl{background:linear-gradient(180deg,transparent 56%,rgba(255,211,110,.8) 56%,rgba(255,211,110,.8) 92%,transparent 92%);padding:0 2px}
.hero-cat{
  width:42px;height:42px;border-radius:14px 15px 13px 16px;background:#FFE2C7;border:2px solid var(--ink);
  display:grid;place-items:center;transform:rotate(6deg);box-shadow:2px 3px 0 rgba(59,46,42,.18);
  animation:wiggle 5.5s ease-in-out infinite;flex:none;
}
.hero-cat svg{width:25px;height:25px;color:#C9662F}
.sub{font-size:13.5px;color:var(--ink-soft);margin:0}
.sub b{color:var(--orange-deep)}
.head-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-bottom:3px}

.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;border:2px solid var(--ink);
  border-radius:999px;padding:9px 16px;font-size:12.5px;font-weight:800;cursor:pointer;
  background:#FFFBF2;color:var(--ink);box-shadow:0 3px 0 rgba(59,46,42,.85);transition:.14s;white-space:nowrap;
}
.btn svg{width:15px;height:15px}
.btn:hover{transform:translateY(-1px);box-shadow:0 4px 0 rgba(59,46,42,.85)}
.btn:active{transform:translateY(2px);box-shadow:0 1px 0 rgba(59,46,42,.85)}
.btn.primary{background:var(--orange);color:#FFF9EF;border-color:#B9542A;box-shadow:0 3px 0 #B9542A}
.btn.primary:hover{box-shadow:0 4px 0 #B9542A}
.btn.primary:active{box-shadow:0 1px 0 #B9542A}
.btn.small{padding:7px 12px;font-size:11.5px;box-shadow:0 2px 0 rgba(59,46,42,.85)}
.btn.small.primary{box-shadow:0 2px 0 #B9542A}

/* ---------- toolbar ---------- */
.toolbar{
  position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:12px;flex-wrap:wrap;
  padding:8px 0 14px;background:linear-gradient(var(--paper) 82%,rgba(251,243,226,.94) 92%,rgba(251,243,226,0));
  backdrop-filter:blur(5px);
}
.tabs{display:flex;gap:7px;flex-wrap:wrap}
.tab{
  display:inline-flex;align-items:center;gap:6px;border:2px solid #E0CEB5;background:#FFFBF2;
  border-radius:999px;padding:7px 12px;font-size:12px;font-weight:800;color:#826B58;
  cursor:pointer;transition:.15s;
}
.tab:hover{transform:translateY(-1px);border-color:#CBB08F;color:var(--ink)}
.tab .n{font-family:var(--font-display);font-size:10.5px;line-height:1;background:#F2E4D0;color:#9A7E64;border-radius:999px;padding:3px 6px 2px}
.tab.active{background:var(--ink);color:#FFF6E3;border-color:var(--ink);box-shadow:0 3px 0 rgba(59,46,42,.22)}
.tab.active .n{background:var(--orange);color:#fff}
.search{
  margin-left:auto;display:flex;align-items:center;gap:8px;min-width:228px;
  background:#FFFBF2;border:2px solid #E3D2BA;border-radius:999px;padding:6px 13px;transition:.16s;
}
.search:focus-within{border-color:var(--orange);box-shadow:0 0 0 3px rgba(242,132,78,.14)}
.search svg{width:16px;height:16px;color:#AE9781;flex:none}
.search input{border:0;background:transparent;outline:none;font:inherit;font-size:12.5px;color:var(--ink);width:100%;padding:2px 0}
.search input::placeholder{color:#B49E89}

/* ---------- content ---------- */
.content{display:grid;grid-template-columns:minmax(0,1fr) 352px;gap:20px;align-items:start}
.msg-list-wrap{min-width:0}
.msg-group{margin-bottom:20px}
.group-head{display:flex;align-items:center;gap:10px;margin:4px 3px 10px;font-size:11.5px;font-weight:800;color:#9C826A;letter-spacing:.1em}
.group-head i{flex:1;border-top:2px dashed #E3D2B9}
.group-head small{font-family:var(--font-display);font-size:10.5px;font-weight:700;color:#B29A83;letter-spacing:0}
.msg-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.msg-item{list-style:none}
.msg-btn{
  width:100%;display:grid;grid-template-columns:46px minmax(0,1fr) 12px;gap:12px;align-items:start;
  text-align:left;border:2px solid #E9D9C3;background:#FFFBF3;border-radius:18px 20px 17px 21px / 20px 18px 21px 17px;
  padding:13px 15px 12px;cursor:pointer;color:inherit;font:inherit;transition:transform .16s,box-shadow .16s,border-color .16s,background .16s;
  position:relative;
}
.msg-btn:hover{transform:translateY(-2px) rotate(-.25deg);border-color:#D9BFA0;box-shadow:0 5px 0 rgba(59,46,42,.08)}
.msg-item.is-active .msg-btn{border-color:var(--orange-deep);background:#FFF7E6;box-shadow:4px 4px 0 rgba(242,132,78,.2)}
.msg-item.is-read .msg-btn{background:#FFFCF6}
.msg-item.is-read .msg-title{color:#6E5A4C;font-weight:700}
.msg-avatar{
  width:46px;height:46px;border-radius:14px 15px 13px 16px;border:2px solid var(--ink);
  display:grid;place-items:center;transform:rotate(-3deg);box-shadow:0 2px 0 rgba(59,46,42,.16);
}
.msg-item.is-read .msg-avatar{filter:saturate(.5);opacity:.8}
.msg-avatar svg{width:22px;height:22px}
.av-sys{background:#D8EEF7;color:#337C96}
.av-course{background:#DDF2E3;color:#3E8659}
.av-reward{background:#FFF0C7;color:#A97614}
.msg-main{min-width:0}
.msg-top{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:#A28B76;line-height:1.4}
.msg-from{color:#7E6753;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.msg-time{margin-left:auto;font-family:var(--font-display);font-weight:600;font-size:10.5px;color:#B09882;white-space:nowrap}
.msg-title{display:block;font-size:14.5px;font-weight:800;line-height:1.4;margin:2px 0 2px;color:var(--ink)}
.msg-preview{
  display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;
  font-size:12px;color:#937C68;line-height:1.55;
}
.msg-meta{display:flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap}
.pill{
  display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:800;letter-spacing:.02em;
  padding:2px 8px;border-radius:999px;border:1.5px solid;line-height:1.5;
}
.pill.sys{background:#E9F5FA;border-color:#B9DDEC;color:#3E8AA4}
.pill.course{background:#E8F6EC;border-color:#B9E0C4;color:#4E9A68}
.pill.reward{background:#FFF3CE;border-color:#EACD85;color:#A97614}
.reward-chip{
  display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:800;color:#9C6B0F;
  background:#FFF1C9;border:1.5px dashed #E2BF6D;border-radius:999px;padding:2px 8px;line-height:1.5;
}
.reward-chip svg{width:11px;height:11px}
.msg-hint{font-size:10px;color:#B7A28E;font-weight:700;margin-left:auto}
.unread-dot{
  width:9px;height:9px;border-radius:50%;background:var(--orange);margin-top:17px;justify-self:center;
  box-shadow:0 0 0 4px rgba(242,132,78,.15);animation:ping 2.4s ease-out infinite;
}
.msg-item.is-read .unread-dot{background:transparent;box-shadow:none;animation:none}

.empty-list{
  border:2px dashed #DECCB3;border-radius:22px;background:rgba(255,251,243,.7);
  padding:46px 20px;text-align:center;color:var(--ink-soft);
}
.empty-list .empty-cat{
  width:64px;height:64px;border-radius:50%;background:#FFF0D6;border:2px dashed #D9BE97;
  display:grid;place-items:center;margin:0 auto 12px;color:#C08B55;position:relative;
}
.empty-list .empty-cat svg{width:32px;height:32px}
.empty-list b{display:block;font-size:14.5px;color:var(--ink);margin-bottom:3px}
.empty-list span{font-size:12px}

/* ---------- detail ---------- */
.detail-panel{
  position:sticky;top:80px;align-self:start;background:#FFFBF2;border:2px solid #E6D5BC;
  border-radius:24px 22px 25px 21px / 22px 24px 21px 25px;padding:17px;
  box-shadow:6px 6px 0 rgba(59,46,42,.055);max-height:calc(100vh - 98px);overflow-y:auto;
  display:flex;flex-direction:column;gap:13px;
}
.detail-panel.pop{animation:popIn .3s ease}
.detail-top{display:flex;align-items:center;gap:8px}
.detail-time{margin-left:auto;font-family:var(--font-display);font-size:11px;font-weight:600;color:#AA927C}
.detail-art{
  position:relative;height:176px;border-radius:18px;border:2px solid #E3D1B7;overflow:hidden;
  display:grid;place-items:center;flex:none;
}
.detail-art::after{content:"";position:absolute;inset:7px;border:2px dashed rgba(59,46,42,.16);border-radius:12px;pointer-events:none}
.bg-reward{background:linear-gradient(158deg,#FFF1C9,#FFDFB2)}
.bg-sys{background:linear-gradient(158deg,#E7F6FC,#CFEAF6)}
.bg-course{background:linear-gradient(158deg,#EAF8EE,#D8F0DE)}
.detail-art .art{width:88%;height:auto;max-height:158px;display:block;animation:bob 5s ease-in-out infinite}
.tape{
  position:absolute;top:-2px;left:50%;transform:translateX(-50%) rotate(-3deg);width:92px;height:20px;
  background:rgba(168,221,181,.8);border:1.5px dashed rgba(59,46,42,.22);z-index:2;
}
.post-stamp{
  position:absolute;right:11px;bottom:10px;width:50px;height:58px;background:#FFF9E8;border:2px dashed #C9AE8C;
  transform:rotate(7deg);display:flex;flex-direction:column;align-items:center;justify-content:center;
  font-family:var(--font-display);line-height:1;z-index:2;box-shadow:0 2px 0 rgba(59,46,42,.1);
}
.post-stamp span{font-size:6.5px;letter-spacing:.12em;color:#A08A76;font-weight:700}
.post-stamp b{font-size:19px;color:var(--orange-deep);margin:1px 0}
.detail-title{font-family:var(--font-display);font-size:20px;line-height:1.35;margin:0;letter-spacing:.2px}
.sender{display:flex;align-items:center;gap:9px}
.sender-avatar{
  width:34px;height:34px;border-radius:50%;border:2px solid var(--ink);display:grid;place-items:center;
  font-size:13px;font-weight:800;flex:none;transform:rotate(-2deg);
}
.sender-copy{min-width:0}
.sender-copy b{display:block;font-size:12px;line-height:1.3}
.sender-copy small{display:block;font-size:10px;color:#A38A72;margin-top:1px}
.detail-body{display:flex;flex-direction:column;gap:7px}
.detail-body p{margin:0;font-size:12.5px;line-height:1.78;color:#6F5A4C}
.reward-box{
  display:flex;align-items:center;gap:10px;border:2px dashed #E0B95A;background:#FFF7DF;
  border-radius:16px;padding:10px 11px;
}
.reward-box.is-claimed{background:#F6F0E2;border-color:#D8C6A8}
.reward-icon{
  width:34px;height:34px;border-radius:11px;background:var(--yellow);border:2px solid var(--ink);
  display:grid;place-items:center;color:#8C5F11;flex:none;transform:rotate(-4deg);
}
.reward-icon svg{width:18px;height:18px}
.reward-copy{min-width:0;flex:1}
.reward-copy small{display:block;font-size:9.5px;color:#A98B58;font-weight:700;letter-spacing:.04em}
.reward-copy b{display:block;font-size:12px;margin-top:2px;line-height:1.4}
.claimed-tag{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:800;color:#7E936F}
.claimed-tag svg{width:14px;height:14px}
.detail-actions{display:flex;gap:8px;margin-top:1px}
.detail-actions .btn{flex:1;padding-left:10px;padding-right:10px}
.detail-actions .btn.primary{flex:1.35}

.detail-empty{text-align:center;padding:70px 10px;color:var(--ink-soft)}
.detail-empty .empty-art{
  width:76px;height:76px;margin:0 auto 14px;border-radius:50%;background:#FFF0D6;
  border:2px dashed #D9BE97;display:grid;place-items:center;color:#C08B55;position:relative;
}
.detail-empty .empty-art svg{width:36px;height:36px}
.detail-empty .zzz{position:absolute;top:-6px;right:-12px;font-family:var(--font-display);font-size:11px;color:#B49A7C;font-weight:700;transform:rotate(8deg)}
.detail-empty b{font-size:14px;color:var(--ink);display:block;margin-bottom:4px}
.detail-empty p{font-size:11.5px;line-height:1.7;margin:0}

/* ---------- toast / confetti ---------- */
.toast{
  position:fixed;left:50%;bottom:30px;transform:translate(-50%,16px);z-index:200;
  display:flex;align-items:center;gap:8px;background:var(--plum);color:#FFF6E3;
  border:2px solid var(--plum-deep);border-radius:999px;padding:10px 18px;
  font-size:12.5px;font-weight:700;box-shadow:0 6px 0 rgba(36,30,45,.18);
  opacity:0;pointer-events:none;transition:.24s;max-width:88vw;text-align:left;
}
.toast.show{opacity:1;transform:translate(-50%,0)}
.toast svg{width:16px;height:16px;color:var(--yellow);flex:none}
.confetti{position:fixed;width:9px;height:9px;z-index:300;pointer-events:none;animation:confetti .95s cubic-bezier(.2,.7,.3,1) forwards}

/* ---------- animations ---------- */
@keyframes sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes wiggle{0%,100%{transform:rotate(6deg)}50%{transform:rotate(-3deg) translateY(-2px)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes ping{0%{box-shadow:0 0 0 0 rgba(242,132,78,.32)}70%{box-shadow:0 0 0 7px rgba(242,132,78,0)}100%{box-shadow:0 0 0 0 rgba(242,132,78,0)}}
@keyframes popIn{0%{opacity:.4;transform:translateY(6px) scale(.985)}100%{opacity:1;transform:none}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
@keyframes confetti{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}}

@media (prefers-reduced-motion:reduce){
  *{animation-duration:.001s !important;animation-iteration-count:1 !important;transition-duration:.001s !important;scroll-behavior:auto !important}
}

/* ---------- responsive ---------- */
@media (max-width:1240px){
  .content{grid-template-columns:minmax(0,1fr) 330px}
  h1{font-size:34px}
}
@media (max-width:1120px){
  .content{grid-template-columns:1fr}
  .detail-panel{position:relative;top:0;max-height:none;order:-1;margin-bottom:2px}
  .detail-art{height:190px}
}
@media (max-width:980px){
  .main{padding:0 20px 30px}
}
@media (max-width:820px){
  .page-head{flex-direction:column;align-items:flex-start;gap:16px;padding-top:40px}
  .head-actions{width:100%}
  h1{font-size:31px}
  .search{margin-left:0;width:100%;order:3}
  .toolbar{gap:8px}
  .tabs{flex-wrap:nowrap;overflow-x:auto;width:100%;padding-bottom:2px;scrollbar-width:none}
  .tabs::-webkit-scrollbar{display:none}
  .tab{flex:none}
}
@media (max-width:620px){
  .main{padding:0 14px 26px}
  .msg-btn{grid-template-columns:42px minmax(0,1fr) 10px;gap:10px;padding:12px}
  .msg-avatar{width:42px;height:42px}
  .msg-preview{-webkit-line-clamp:2}
  .detail-art{height:160px}
  .btn{padding:8px 13px}
}
</style>
<link rel="stylesheet" href="assets/nav-shell.css">
</head>
<body>

<header class="app-header">
  <div class="brand"><div class="logo">N</div><b>NeuMeta</b><span class="tag">WITH LUCKY</span></div>
  <nav class="app-nav">
    <a href="neufire-lucky-infinite-route.html">旅行地图</a>
    <a href="neufire-learning-dungeon.html">学习副本</a>
    <a href="neufire-buddy-space.html">同航伙伴</a>
    <a href="neufire-learning-profile.html">学习画像</a>
    <a class="active" href="#">消息中心</a>
    <a href="neufire-assistant.html">AI助手</a>
    <a href="neufire-profile-center.html">个人中心</a>
  </nav>
  <div class="header-right">
    <span class="week-chip">第 10 周 · 周三</span>
    <button class="round-btn" title="搜索" type="button"><svg class="ico"><use href="#ic-search"/></svg></button>
    <button class="round-btn" title="消息中心" type="button"><svg class="ico"><use href="#ic-bell"/></svg><span class="dot"></span></button>
    <div class="user-chip"><div class="user-avatar">王</div><div class="user-meta"><b>王小雨</b><small>数据结构 2401 班</small></div></div>
  </div>
</header>

<!-- ============ SVG sprite ============ -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- small line icons -->
    <symbol id="ic-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2.5" y="5" width="19" height="14" rx="3.2"/>
      <path d="M3.8 7.6 12 13.4l8.2-5.8"/>
    </symbol>
    <symbol id="ic-megaphone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.5 10.2v3.4a1.6 1.6 0 0 0 1.6 1.6h2.7l7.7 4.3V5.9L7.8 10.2H5.1a1.6 1.6 0 0 0-1.6 1.6Z"/>
      <path d="M18.3 9.2a4.2 4.2 0 0 1 0 5.8"/>
      <path d="M7.8 15.2v3.6"/>
    </symbol>
    <symbol id="ic-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12.5" r="8.6"/>
      <path d="M12 7.6v5.2l3.6 2.1"/>
      <path d="M9.2 2.6h5.6"/>
    </symbol>
    <symbol id="ic-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 7.2A3.2 3.2 0 0 1 7.2 4h9.6A3.2 3.2 0 0 1 20 7.2v6.6a3.2 3.2 0 0 1-3.2 3.2H9.7L5 20.3v-3.5A3.2 3.2 0 0 1 4 13.8Z"/>
      <path d="M8.3 10.5h.01M12 10.5h.01M15.7 10.5h.01"/>
    </symbol>
    <symbol id="ic-gift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 11.2h16v7.9a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19.1Z"/>
      <path d="M3 7.4h18v3.8H3Z"/>
      <path d="M12 7.4v13.1"/>
      <path d="M12 7.4C10 3.9 6.9 3.4 6.4 5.2c-.4 1.6 2.2 2.4 5.6 2.2Zm0 0c2-3.5 5.1-4 5.6-2.2.4 1.6-2.2 2.4-5.6 2.2Z"/>
    </symbol>
    <symbol id="ic-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 10.6 12 3.2l8 7.4"/>
      <path d="M6.2 9.5V20h11.6V9.5"/>
      <path d="M10 20v-4.7h4V20"/>
    </symbol>
    <symbol id="ic-map" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 6.6 8.5 4l7 2.6L21 4v13.4L15.5 20l-7-2.6L3 20Z"/>
      <path d="M8.5 4v13.4M15.5 6.6V20"/>
    </symbol>
    <symbol id="ic-compass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2Z"/>
    </symbol>
    <symbol id="ic-paw" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <ellipse cx="7" cy="8.1" rx="1.9" ry="2.4"/>
      <ellipse cx="12" cy="6.4" rx="1.9" ry="2.5"/>
      <ellipse cx="17" cy="8.1" rx="1.9" ry="2.4"/>
      <path d="M12 10.6c3.2 0 5.2 2.2 5.2 4.3 0 1.7-1.2 2.7-2.8 2.7-1 0-1.6-.5-2.4-.5s-1.4.5-2.4.5c-1.6 0-2.8-1-2.8-2.7 0-2.1 2-4.3 5.2-4.3Z"/>
    </symbol>
    <symbol id="ic-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="3.1"/>
      <path d="M12 3.2v2.9M12 17.9v2.9M3.2 12h2.9M17.9 12h2.9M5.8 5.8l2 2M16.2 16.2l2 2M18.2 5.8l-2 2M7.8 16.2l-2 2"/>
    </symbol>
    <symbol id="ic-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="10.8" cy="10.8" r="6.8"/>
      <path d="m20 20-3.6-3.6"/>
    </symbol>
    <symbol id="ic-acorn" viewBox="0 0 24 24" fill="none" stroke="none">
      <path d="M12 4.2V2.4" stroke="#3B2E2A" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M5.6 9.6C6.6 6.2 8.9 4.7 12 4.7s5.4 1.5 6.4 4.9c.2.7-.2 1.2-.9 1.2H6.5c-.7 0-1.1-.5-.9-1.2Z" fill="#C98A4B"/>
      <path d="M6.7 11.5h10.6c.4 0 .7.3.6.7-.5 4.2-2.9 7.1-5.9 7.1s-5.4-2.9-5.9-7.1c-.1-.4.2-.7.6-.7Z" fill="#F0C58C"/>
    </symbol>
    <symbol id="ic-star" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="m12 2.8 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1-5.4-3-5.4 3 1.1-6.1L3.2 9.2l6.1-.8Z"/>
    </symbol>
    <symbol id="ic-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6.2 9.2a5.8 5.8 0 0 1 11.6 0c0 4 1.5 5.4 1.5 5.4H4.7s1.5-1.4 1.5-5.4Z"/>
      <path d="M10 18.2a2.2 2.2 0 0 0 4 0"/>
    </symbol>
    <symbol id="ic-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="m4.5 12.6 5 5 10-11.2"/>
    </symbol>
    <symbol id="ic-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <path d="m6 6 12 12M18 6 6 18"/>
    </symbol>
    <symbol id="ic-send" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 3 10.6 13.4"/>
      <path d="m21 3-6.4 18-4-8.6L2 8.4Z"/>
    </symbol>
    <symbol id="ic-sparkle" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2.5c.5 4.6 1.9 6 6.5 6.5-4.6.5-6 1.9-6.5 6.5-.5-4.6-1.9-6-6.5-6.5 4.6-.5 6-1.9 6.5-6.5Z"/>
      <path d="M19 15c.3 2.2.9 2.8 3 3-2.1.3-2.7.9-3 3-.3-2.1-.9-2.7-3-3 2.1-.2 2.7-.8 3-3Z" opacity=".7"/>
    </symbol>
    <symbol id="ic-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m9 5 7 7-7 7"/>
    </symbol>
    <symbol id="ic-more" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/>
    </symbol>
    <symbol id="ic-cat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.6 9.4 4.1 4l4.3 2.7M19.4 9.4 19.9 4l-4.3 2.7"/>
      <path d="M12 5.6c4.1 0 7 2.8 7 6.6 0 4-2.9 6.6-7 6.6S5 16.2 5 12.2c0-3.8 2.9-6.6 7-6.6Z"/>
      <circle cx="9.3" cy="11.6" r="1" fill="currentColor" stroke="none"/>
      <circle cx="14.7" cy="11.6" r="1" fill="currentColor" stroke="none"/>
      <path d="M10.5 14.6c.5.8 1 1.1 1.5 1.1s1-.3 1.5-1.1"/>
    </symbol>

    <!-- big illustrations -->
    <symbol id="art-gift" viewBox="0 0 220 150">
      <ellipse cx="110" cy="132" rx="62" ry="9" fill="#EBD6B6"/>
      <rect x="62" y="72" width="96" height="52" rx="10" fill="#FFD36E" stroke="#3B2E2A" stroke-width="3.5"/>
      <rect x="54" y="49" width="112" height="27" rx="8" fill="#F2844E" stroke="#3B2E2A" stroke-width="3.5"/>
      <rect x="103" y="49" width="14" height="75" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="3"/>
      <path d="M110 48c-14-2-22-8-20-15 2-6 10-4 13 0 3 4 6 9 7 15Z" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M110 48c14-2 22-8 20-15-2-6-10-4-13 0-3 4-6 9-7 15Z" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="110" cy="47" r="6" fill="#F2844E" stroke="#3B2E2A" stroke-width="3"/>
      <circle cx="88" cy="99" r="2.7" fill="#3B2E2A"/><circle cx="132" cy="99" r="2.7" fill="#3B2E2A"/>
      <path d="M101 109c3 4 6 4 9 0" fill="none" stroke="#3B2E2A" stroke-width="3" stroke-linecap="round"/>
      <circle cx="79" cy="107" r="4.6" fill="#F7B2BC"/>
      <circle cx="141" cy="107" r="4.6" fill="#F7B2BC"/>
      <path d="m40 42 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="m181 35 2.4 5 5 2.4-5 2.4-2.4 5-2.4-5-5-2.4 5-2.4Z" fill="#A9D9EA" stroke="#3B2E2A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M177 82v10M172 87h10" stroke="#3B2E2A" stroke-width="2.6" stroke-linecap="round"/>
    </symbol>

    <symbol id="art-island" viewBox="0 0 220 150">
      <ellipse cx="110" cy="128" rx="76" ry="12" fill="#BFE4F0"/>
      <path d="M44 116c-7-16 1-34 18-42 8-15 29-23 46-17 17-8 40-2 49 13 16 7 21 28 10 40-6 10-22 14-37 12-14 9-37 10-49 4-16 4-31 0-37-10Z" fill="#FFF9EE" stroke="#3B2E2A" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M62 102c-4-10 2-21 12-25 6-9 17-13 27-9" fill="none" stroke="#A9D9EA" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 7"/>
      <path d="M86 96V74l25 8-25 8Z" fill="#F2844E" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M86 74v40" stroke="#3B2E2A" stroke-width="3" stroke-linecap="round"/>
      <path d="M145 94 156 68l11 26Z" fill="#6FBF86" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M145 94h22l-4 14h-14Z" fill="#4E9A68" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M148 74c2-4 5-6 8-6M155 70c2-4 5-5 7-5" fill="none" stroke="#FFF9EE" stroke-width="3" stroke-linecap="round"/>
      <path d="M64 100 75 76l11 24Z" fill="#6FBF86" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M64 100h22l-4 13H68Z" fill="#4E9A68" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <g>
        <ellipse cx="132" cy="112" rx="11" ry="14" fill="#3B2E2A"/>
        <circle cx="132" cy="96" r="8" fill="#3B2E2A"/>
        <circle cx="129.5" cy="95" r="1.4" fill="#FFF9EE"/>
        <circle cx="134.5" cy="95" r="1.4" fill="#FFF9EE"/>
        <path d="m130 100 2 2 2-2" fill="none" stroke="#F0B96F" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="132" cy="114" rx="6" ry="9" fill="#FFF9EE"/>
        <path d="M124 120c-3 1-6 0-7-2M140 120c3 1 6 0 7-2" fill="none" stroke="#F0B96F" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <path d="M172 46v10M167 51h10M50 58v8M46 62h8" stroke="#8FC9DF" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="188" cy="72" r="2.2" fill="#8FC9DF"/>
      <circle cx="38" cy="86" r="2" fill="#8FC9DF"/>
    </symbol>

    <symbol id="art-chat" viewBox="0 0 220 150">
      <ellipse cx="110" cy="130" rx="58" ry="9" fill="#EBD6B6"/>
      <path d="M150 30h18a16 16 0 0 1 16 16v14a16 16 0 0 1-16 16h-6l-9 10V76h-3a16 16 0 0 1-16-16V46a16 16 0 0 1 16-16Z" fill="#F7B2BC" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M162 48c1 4 2 5 6 6-4 1-5 2-6 6-1-4-2-5-6-6 4-1 5-2 6-6Z" fill="#FFF6E2"/>
      <path d="M56 36h96c10 0 18 8 18 18v30c0 10-8 18-18 18h-38l-20 16V102H56c-10 0-18-8-18-18V54c0-10 8-18 18-18Z" fill="#A8DDB5" stroke="#3B2E2A" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M55 37c-9 0-16 7-16 16v30c0 9 7 16 16 16" fill="none" stroke="#8FCB9E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="88" cy="70" r="3.1" fill="#3B2E2A"/><circle cx="132" cy="70" r="3.1" fill="#3B2E2A"/>
      <path d="M99 81c4 5 8 5 12 0" fill="none" stroke="#3B2E2A" stroke-width="3" stroke-linecap="round"/>
      <circle cx="76" cy="79" r="5" fill="#F7B2BC"/><circle cx="144" cy="79" r="5" fill="#F7B2BC"/>
      <circle cx="110" cy="90" r="2.4" fill="#4E9A68"/>
      <path d="M148 26c2 5 3 6 8 8-5 2-6 3-8 8-2-5-3-6-8-8 5-2 6-3 8-8Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="2"/>
    </symbol>

    <symbol id="art-clock" viewBox="0 0 220 150">
      <ellipse cx="110" cy="133" rx="54" ry="8" fill="#EBD6B6"/>
      <path d="M84 42c-6-8-4-17 5-19 4 6 4 13-5 19Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M136 42c6-8 4-17-5-19-4 6-4 13 5 19Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="110" cy="80" r="43" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="3.5"/>
      <circle cx="110" cy="80" r="33" fill="none" stroke="#E7D4B8" stroke-width="2.4" stroke-dasharray="2 7"/>
      <path d="M110 52v29l20 12" fill="none" stroke="#3B2E2A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="110" cy="81" r="5.4" fill="#F2844E" stroke="#3B2E2A" stroke-width="3"/>
      <path d="M97 122l-6 11M123 122l6 11" stroke="#3B2E2A" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M152 56l9-7M156 76h11" stroke="#3B2E2A" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>
      <path d="M60 56l-9-7M64 76H53" stroke="#3B2E2A" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>
      <path d="M163 104c1.6 3.6 2.4 4.4 6 6-3.6 1.6-4.4 2.4-6 6-1.6-3.6-2.4-4.4-6-6 3.6-1.6 4.4-2.4 6-6Z" fill="#A8DDB5" stroke="#3B2E2A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M42 90c1.2 2.8 1.9 3.5 4.7 4.7-2.8 1.2-3.5 1.9-4.7 4.7-1.2-2.8-1.9-3.5-4.7-4.7 2.8-1.2 3.5-1.9 4.7-4.7Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="2"/>
    </symbol>

    <symbol id="art-house" viewBox="0 0 220 150">
      <ellipse cx="110" cy="132" rx="64" ry="9" fill="#EBD6B6"/>
      <path d="M146 62V39h16v32" fill="#D9A06A" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M66 76v48a6 6 0 0 0 6 6h76a6 6 0 0 0 6-6V76" fill="#FFF3DF" stroke="#3B2E2A" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M46 78 110 31l64 47-8 10-56-40-56 40Z" fill="#F2844E" stroke="#3B2E2A" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="96" y="96" width="28" height="34" rx="7" fill="#FFD36E" stroke="#3B2E2A" stroke-width="3"/>
      <path d="M110 96v34" stroke="#3B2E2A" stroke-width="2.4" opacity=".5"/>
      <circle cx="104" cy="112" r="1.8" fill="#3B2E2A"/>
      <path d="M68 94h20v18H68Z" fill="#A9D9EA" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M78 94v18M68 103h20" stroke="#3B2E2A" stroke-width="2.2"/>
      <path d="M126 50c2-6 8-8 12-4M140 40c2-5 7-6 11-3" fill="none" stroke="#C9B8A4" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(56 56) rotate(-8)">
        <rect width="44" height="24" rx="8" fill="#FFE7D1" stroke="#3B2E2A" stroke-width="2.6"/>
        <circle cx="14" cy="10" r="1.7" fill="#C9662F"/>
        <circle cx="22" cy="7.5" r="1.7" fill="#C9662F"/>
        <circle cx="30" cy="10" r="1.7" fill="#C9662F"/>
        <path d="M15 17c3 3 5 3 8 0" fill="none" stroke="#C9662F" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M166 102c1.4 3 2 3.7 5 5-3 1.4-3.6 2-5 5-1.4-3-2-3.6-5-5 3-1.3 3.6-2 5-5Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="2" stroke-linejoin="round"/>
    </symbol>

    <symbol id="art-report" viewBox="0 0 220 150">
      <ellipse cx="110" cy="132" rx="58" ry="9" fill="#EBD6B6"/>
      <g transform="rotate(-3 110 80)">
        <rect x="58" y="29" width="104" height="88" rx="10" fill="#FFFCF4" stroke="#3B2E2A" stroke-width="3.5"/>
        <path d="M74 51h52M74 63h32" stroke="#DCCBB2" stroke-width="5" stroke-linecap="round"/>
        <rect x="74" y="82" width="16" height="22" rx="4" fill="#A9D9EA" stroke="#3B2E2A" stroke-width="2.4"/>
        <rect x="96" y="74" width="16" height="30" rx="4" fill="#A8DDB5" stroke="#3B2E2A" stroke-width="2.4"/>
        <rect x="118" y="62" width="16" height="42" rx="4" fill="#FFD36E" stroke="#3B2E2A" stroke-width="2.4"/>
        <circle cx="150" cy="42" r="17" fill="#F7B2BC" stroke="#3B2E2A" stroke-width="3"/>
        <path d="m150 32.5 2.6 5.3 5.9.8-4.3 4 1 5.8-5.2-2.9-5.2 2.9 1-5.8-4.3-4 5.9-.8Z" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
      <path d="M38 48c1.5 3.3 2.3 4.1 5.6 5.6-3.3 1.5-4.1 2.3-5.6 5.6-1.5-3.3-2.3-4.1-5.6-5.6 3.3-1.5 4.1-2.3 5.6-5.6Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="2" stroke-linejoin="round"/>
      <path d="M182 96v10M177 101h10" stroke="#3B2E2A" stroke-width="2.6" stroke-linecap="round"/>
    </symbol>

    <symbol id="art-mailbox" viewBox="0 0 220 150">
      <ellipse cx="110" cy="133" rx="52" ry="8" fill="#EBD6B6"/>
      <rect x="104" y="94" width="11" height="39" fill="#D9A06A" stroke="#3B2E2A" stroke-width="3"/>
      <path d="M56 60h92c8 0 14 6 14 14v20c0 8-6 14-14 14H56c-8 0-14-6-14-14V74c0-8 6-14 14-14Z" fill="#A9D9EA" stroke="#3B2E2A" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M56 60c8 0 14 6 14 14v20c0 8-6 14-14 14h-1c-7 0-13-6-13-14V74c0-8 6-14 13-14Z" fill="#8FC9DF" stroke="#3B2E2A" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M88 60v34" stroke="#3B2E2A" stroke-width="3"/>
      <path d="m113 57 15-11 24 4-15 11Z" fill="#FFF6E2" stroke="#3B2E2A" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="m137 50 15 4 1 12-15-5Z" fill="#FFE7D1" stroke="#3B2E2A" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M154 60v-18h15v18" fill="#F2844E" stroke="#3B2E2A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M56 92c8 4 15 4 23 0" fill="none" stroke="#3B2E2A" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
      <path d="M34 116c4-10 8-13 13-14M188 114c-2-8-6-12-11-13" fill="none" stroke="#6FBF86" stroke-width="3" stroke-linecap="round"/>
      <circle cx="176" cy="40" r="2.2" fill="#F7B2BC"/>
      <path d="M40 34c1.4 3 2 3.6 5 5-3 1.3-3.6 2-5 5-1.4-3-2-3.7-5-5 3-1.4 3.6-2 5-5Z" fill="#FFD36E" stroke="#3B2E2A" stroke-width="2" stroke-linejoin="round"/>
    </symbol>
  </defs>
</svg>

<div class="app">
  <main class="main">
      <section class="page-head">
        <div class="bunting" aria-hidden="true">
          <i style="--c:var(--orange)"></i><i style="--c:var(--yellow)"></i><i style="--c:var(--mint)"></i>
          <i style="--c:var(--pink)"></i><i style="--c:var(--sky)"></i><i style="--c:var(--lilac)"></i>
          <i style="--c:var(--yellow)"></i><i style="--c:var(--orange)"></i><i style="--c:var(--mint)"></i>
          <i style="--c:var(--sky)"></i><i style="--c:var(--pink)"></i>
        </div>
        <div class="hero-left">
          <span class="kicker"><svg><use href="#ic-sparkle"/></svg>MOCHI POST OFFICE</span>
          <h1><span class="hl">消息小邮局</span><span class="hero-cat" aria-hidden="true"><svg><use href="#ic-cat"/></svg></span></h1>
          <p class="sub" id="heroSub">4 封未读信正躺在门口，别让它们等太久呀 ～</p>
        </div>
        <div class="head-actions">
          <button class="btn ghost" id="markAllBtn" type="button">
            <svg><use href="#ic-check"/></svg>全部已读
          </button>
        </div>
      </section>

      <div class="toolbar">
        <div class="tabs" id="tabs" role="tablist" aria-label="消息分类"></div>
        <label class="search">
          <svg><use href="#ic-search"/></svg>
          <input id="searchInput" type="search" placeholder="搜搜看哪封信藏了松果" aria-label="搜索消息">
        </label>
      </div>

      <div class="content">
        <section class="msg-list-wrap" aria-label="消息列表">
          <div id="msgList"></div>
        </section>

        <aside class="detail-panel" id="detailPanel" aria-label="信件详情"></aside>
      </div>
  </main>
</div>

<!-- ================= COMPOSE MODAL ================= -->

<div class="toast" id="toast" role="status" aria-live="polite">
  <svg><use href="#ic-sparkle"/></svg><span id="toastText"></span>
</div>

<script>
/* ---------------- data ---------------- */
const MESSAGES = [
  {
    id:'m1', cat:'reward', from:'松果小管家', time:'今天 09:41', group:'今天', read:false,
    title:'连续打卡 7 天，松果奖励到账！',
    preview:'你的坚持被看见啦，快拆开这份小礼物～',
    art:'art-gift',
    body:[
      '叮咚！「连续学习 7 天」成就达成，一天都没有偷懒，连小猫都为你鼓掌啦。',
      '这份松果礼包请收好：120 颗松果，外加一枚雪橇贴纸。贴纸可以贴在宠物小屋的门牌上。',
      '明天也要来哦，第八天有一点点神秘的小惊喜。'
    ],
    reward:{label:'120 松果 + 雪橇贴纸', coins:120},
    cta:'去背包看看',
    roleLine:'松果邮局 · 官方'
  },
  {
    id:'m2', cat:'sys', from:'学园管理处', time:'今天 08:15', group:'今天', read:false,
    title:'Day 5 雪境岛屿解冻啦！',
    preview:'带上毛茸茸的围巾，去雪山找企鹅邮差玩吧～',
    art:'art-island',
    body:[
      '叮——雪境岛屿的大门打开啦！',
      '新的 Day 5 地图里藏着 3 枚雪花徽章，还有 1 位迷路的企鹅邮差。它手里抱着一封没写地址的信，正等着你帮忙。',
      '记得穿暖和一点，雪地里打滚虽然好玩，但会打喷嚏。'
    ],
    cta:'去雪境岛屿',
    roleLine:'Mochi 学园 · 官方'
  },
  {
    id:'m4', cat:'course', from:'桃子老师', time:'昨天 20:30', group:'昨天', read:false,
    title:'「分数小铺」公开课还有 15 分钟开课',
    preview:'记得带上小算盘，今天要做草莓蛋糕～',
    art:'art-clock',
    body:[
      '晚上好呀，小小烘焙师。',
      '今晚 20:45 的「分数小铺」公开课就要开始啦，我们会用草莓蛋糕练习分数加减法，还会评选出最会分蛋糕的小组。',
      '迟到也没关系，小猫会给你留一块最大的。'
    ],
    cta:'进入教室',
    roleLine:'任课老师 · 数学'
  },
  {
    id:'m5', cat:'sys', from:'学园管理处', time:'昨天 16:20', group:'昨天', read:false,
    title:'宠物小屋升级完成，猫爬架已就位',
    preview:'你的小猫已经在新爬架上睡成一团啦。',
    art:'art-house',
    body:[
      '叮叮当当——装修小队收工啦！',
      '宠物小屋多了一组三层猫爬架、一个晒太阳的飘窗，还有一个会自动冒热气的小鱼汤锅。',
      '你的小猫已经占领最高层，怎么叫都不肯下来。'
    ],
    cta:'参观小屋',
    roleLine:'Mochi 学园 · 官方'
  },
  {
    id:'m6', cat:'reward', from:'松果小管家', time:'昨天 12:05', group:'昨天', read:true,
    title:'作业全对，收到一条金色小鱼干！',
    preview:'连最后一题的小陷阱都被你发现啦。',
    art:'art-gift',
    body:[
      '今天的作业全对，连最后一题的小陷阱都被你发现啦。',
      '松果小管家悄悄塞来一条金色小鱼干，据说小猫闻到味道会立刻跑过来。',
      '继续保持，明天还有新的挑战等着你。'
    ],
    reward:{label:'金色小鱼干 ×1', coins:30, claimed:true},
    cta:'去喂小鱼干',
    roleLine:'松果邮局 · 官方'
  },
  {
    id:'m8', cat:'course', from:'学习小助手', time:'11月30日', group:'更早', read:true,
    title:'本周学习报告新鲜出炉',
    preview:'18 个任务、92% 正确率，你在星尘班排第 3 名。',
    art:'art-report',
    body:[
      '这周的冒险小结来啦。',
      '你完成了 18 个学习任务，正确率 92%，在星尘班排第 3 名。最擅长的部分是「分数的加减」，最需要加油的是「图形周长」。',
      '下周会有新的岛屿和新的伙伴，继续加油呀。'
    ],
    cta:'查看学习报告',
    roleLine:'学习小助手 · 每周一报'
  },
  {
    id:'m9', cat:'sys', from:'学园管理处', time:'11月28日', group:'更早', read:true,
    title:'你的小猫偷偷换了新头像',
    preview:'据说是它自己挑的，一顶飞行帽。',
    art:'art-mailbox',
    body:[
      '系统检测到你的小猫在凌晨 3 点偷偷换了头像。',
      '新头像是一张戴着飞行帽的照片，据说是它自己挑的，还对着镜子照了很久。',
      '如果这不是你操作的，请摸摸它的头，然后重新设置一下。'
    ],
    cta:'看看新头像',
    roleLine:'Mochi 学园 · 官方'
  }
];

const CATS = {
  sys:{ label:'系统公告', icon:'ic-megaphone', avatar:'av-sys' },
  course:{ label:'课程提醒', icon:'ic-clock', avatar:'av-course' },
  reward:{ label:'奖励通知', icon:'ic-gift', avatar:'av-reward' }
};

const TABS = [
  {id:'all', label:'全部'},
  {id:'unread', label:'未读'},
  {id:'sys', label:'系统公告'},
  {id:'course', label:'课程提醒'},
  {id:'reward', label:'奖励通知'}
];

const state = { tab:'all', query:'', selected:'m1', claimed:new Set() };
const $ = (s, r=document) => r.querySelector(s);

/* ---------------- helpers ---------------- */
function isClaimed(m){
  return !!(m.reward && (m.reward.claimed || state.claimed.has(m.id)));
}
function visibleMessages(){
  const q = state.query.trim().toLowerCase();
  return MESSAGES.filter(m => {
    if(state.tab === 'unread' && m.read) return false;
    if(['sys','course','reward'].includes(state.tab) && m.cat !== state.tab) return false;
    if(q && !(m.title + m.preview + m.from + m.body.join('')).toLowerCase().includes(q)) return false;
    return true;
  });
}
function unreadCount(){
  return MESSAGES.filter(m => !m.read).length;
}
function countFor(id){
  if(id === 'all') return MESSAGES.length;
  if(id === 'unread') return unreadCount();
  return MESSAGES.filter(m => m.cat === id).length;
}

/* ---------------- render ---------------- */
function renderTabs(){
  $('#tabs').innerHTML = TABS.map(t => \`
    <button class="tab \${state.tab === t.id ? 'active' : ''}" type="button" role="tab"
      aria-selected="\${state.tab === t.id}" data-tab="\${t.id}">
      \${t.label}<span class="n">\${countFor(t.id)}</span>
    </button>\`).join('');
}

function msgHTML(m){
  const c = CATS[m.cat];
  const unread = !m.read;
  const chip = m.reward
    ? \`<span class="reward-chip"><svg><use href="#ic-gift"/></svg>\${isClaimed(m) ? '奖励已领取' : '含小礼物'}</span>\`
    : '';
  return \`
    <li class="msg-item \${unread ? 'is-unread' : 'is-read'} \${state.selected === m.id ? 'is-active' : ''}">
      <button class="msg-btn" type="button" data-id="\${m.id}" aria-label="\${m.title}">
        <span class="msg-avatar \${c.avatar}"><svg><use href="#\${c.icon}"/></svg></span>
        <span class="msg-main">
          <span class="msg-top">
            <span class="msg-from">\${m.from}</span>
            <span class="msg-time">\${m.time}</span>
          </span>
          <span class="msg-title">\${m.title}</span>
          <span class="msg-preview">\${m.preview}</span>
          <span class="msg-meta">
            <span class="pill \${m.cat}">\${c.label}</span>
            \${chip}
          </span>
        </span>
        <span class="unread-dot" aria-hidden="true"></span>
      </button>
    </li>\`;
}

function renderList(){
  const visible = visibleMessages();
  const box = $('#msgList');
  if(!visible.length){
    const title = state.query ? '没有捞到相关的信' : (state.tab === 'unread' ? '未读信都读完啦' : '这个分类暂时没有信');
    const tip = state.query ? '换个关键词试试，或者把信箱翻个底朝天～' : '小猫已经蜷成一团睡着了，去岛上玩一会儿吧。';
    box.innerHTML = \`
      <div class="empty-list">
        <div class="empty-cat"><svg><use href="#ic-cat"/></svg></div>
        <b>\${title}</b>
        <span>\${tip}</span>
      </div>\`;
    return;
  }
  const groups = ['今天','昨天','更早'];
  box.innerHTML = groups.map(g => {
    const arr = visible.filter(m => m.group === g);
    if(!arr.length) return '';
    return \`
      <div class="msg-group">
        <div class="group-head"><span>\${g}</span><i></i><small>\${arr.length} 封</small></div>
        <ul class="msg-list">\${arr.map(msgHTML).join('')}</ul>
      </div>\`;
  }).join('');
}

function detailHTML(m){
  const c = CATS[m.cat];
  const claimed = isClaimed(m);
  const rewardBox = m.reward ? \`
    <div class="reward-box \${claimed ? 'is-claimed' : ''}">
      <div class="reward-icon"><svg><use href="#ic-gift"/></svg></div>
      <div class="reward-copy">
        <small>随信附赠</small>
        <b>\${m.reward.label}</b>
      </div>
      \${claimed
        ? \`<span class="claimed-tag"><svg><use href="#ic-check"/></svg>已领取</span>\`
        : \`<button class="btn primary small" id="claimBtn" type="button">拆开</button>\`}
    </div>\` : '';

  return \`
    <div class="detail-top">
      <span class="pill \${m.cat}">\${c.label}</span>
      <span class="detail-time">\${m.time}</span>
    </div>
    <div class="detail-art bg-\${m.cat}">
      <span class="tape" aria-hidden="true"></span>
      <svg class="art" viewBox="0 0 220 150" aria-hidden="true"><use href="#\${m.art}"/></svg>
      <div class="post-stamp" aria-hidden="true"><span>MOCHI</span><b>8</b><span>POST</span></div>
    </div>
    <h2 class="detail-title">\${m.title}</h2>
    <div class="sender">
      <span class="sender-avatar \${c.avatar}">\${m.from.slice(0,1)}</span>
      <div class="sender-copy">
        <b>\${m.from}</b>
        <small>\${m.roleLine}</small>
      </div>
    </div>
    <div class="detail-body">\${m.body.map(p => \`<p>\${p}</p>\`).join('')}</div>
    \${rewardBox}
    <div class="detail-actions">
      <button class="btn primary" type="button" data-act="cta">\${m.cta}</button>
      <button class="btn ghost" type="button" data-act="unread">标记未读</button>
    </div>\`;
}

function renderDetail(){
  const panel = $('#detailPanel');
  const m = MESSAGES.find(x => x.id === state.selected);
  if(!m){
    panel.innerHTML = \`
      <div class="detail-empty">
        <div class="empty-art"><svg><use href="#ic-cat"/></svg><span class="zzz">z z z</span></div>
        <b>还没有选中信件</b>
        <p>从左边挑一封，小心别把小猫吵醒～</p>
      </div>\`;
    return;
  }
  panel.innerHTML = detailHTML(m);
  panel.classList.remove('pop');
  void panel.offsetWidth;
  panel.classList.add('pop');
}

function updateChrome(){
  const n = unreadCount();
  $('#heroSub').innerHTML = n > 0
    ? \`<b>\${n}</b> 封未读信正躺在门口，别让它们等太久呀 ～\`
    : '信箱空空的，今天也辛苦啦，去岛上玩一会儿吧 ～';
}

function renderAll(){
  renderTabs();
  renderList();
  renderDetail();
  updateChrome();
}

/* ---------------- interactions ---------------- */
function toast(text){
  const t = $('#toast');
  $('#toastText').textContent = text;
  t.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

function burst(x, y){
  const colors = ['#F2844E','#FFD36E','#A8DDB5','#A9D9EA','#F7B2BC','#CBB9EA'];
  for(let i = 0; i < 28; i++){
    const el = document.createElement('span');
    el.className = 'confetti';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.background = colors[i % colors.length];
    const angle = Math.random() * Math.PI * 2;
    const dist = 55 + Math.random() * 120;
    el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    el.style.setProperty('--rot', (Math.random() * 700 - 350) + 'deg');
    if(Math.random() > .55) el.style.borderRadius = '50%';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

function openMessage(id){
  const m = MESSAGES.find(x => x.id === id);
  if(!m) return;
  state.selected = id;
  m.read = true;
  renderAll();
  const panel = $('#detailPanel');
  if(panel) panel.scrollTop = 0;
}

function claimReward(){
  const m = MESSAGES.find(x => x.id === state.selected);
  if(!m || !m.reward || isClaimed(m)) return;
  const btn = $('#claimBtn');
  const rect = btn.getBoundingClientRect();
  state.claimed.add(m.id);
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  renderTabs();
  renderList();
  renderDetail();
  toast(\`收到 \${m.reward.coins} 颗松果，奖励已经塞进背包啦！\`);
}

function markAllRead(){
  const unread = MESSAGES.filter(m => !m.read);
  if(!unread.length){ toast('信箱早就空空的啦，小猫都睡着咯'); return; }
  unread.forEach(m => m.read = true);
  renderAll();
  toast(\`读完 \${unread.length} 封信，信箱清爽多啦！\`);
}

document.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if(tab){
    state.tab = tab.dataset.tab;
    renderTabs();
    renderList();
    return;
  }
  const item = e.target.closest('.msg-btn');
  if(item){ openMessage(item.dataset.id); return; }

  if(e.target.closest('#claimBtn')){ claimReward(); return; }

  const act = e.target.closest('[data-act]');
  if(act){
    const m = MESSAGES.find(x => x.id === state.selected);
    if(!m) return;
    if(act.dataset.act === 'unread'){
      m.read = false;
      renderAll();
      toast('已把信重新塞回信封，稍后再看～');
    } else {
      toast(\`小猫邮差正在带路：\${m.cta}\`);
    }
    return;
  }
});

$('#markAllBtn').addEventListener('click', markAllRead);

$('#searchInput').addEventListener('input', (e) => {
  state.query = e.target.value;
  renderList();
});

/* ---------------- init ---------------- */
MESSAGES.find(m => m.id === state.selected).read = true;
renderAll();
</script>
<script src="assets/nav-shell.js" defer></script>
</body>
</html>
`;
