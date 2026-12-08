export default `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>NeuMeta · AI 助手台</title>

<script src="_vendor/tailwindcss.js"></script>
<script src="_vendor/react.production.min.js"></script>
<script src="_vendor/react-dom.production.min.js"></script>
<script>window.react = window.React;</script>
<script src="_vendor/lucide-react.min.js"></script>
<script src="_vendor/babel.min.js"></script>

<style>
  /* ===== 与其他页面一致的设计变量 ===== */
  :root{
    --paper:#f4e8d2; --paper-2:#ead9bc; --paper-3:#fdf7e9;
    --ink:#2b2a4a; --ink-2:#45436b; --muted:#7c7460; --faint:#a79c86;
    --coral:#b23a33; --coral-2:#8f2c27; --mustard:#dfa63e; --olive:#6f8f5f;
    --latin:'Segoe UI','Inter',sans-serif; --kai:'KaiTi','STKaiti','Songti SC','SimSun',serif;
  }

  html, body { height: 100%; }

  body {
    font-family: 'Microsoft YaHei', 'PingFang SC', 'Segoe UI', sans-serif;
    color: var(--ink);
    background: radial-gradient(900px 560px at 80% -8%, #fbf3e2 0%, rgba(251, 243, 226, 0) 60%), #f4e8d2;
    -webkit-font-smoothing: antialiased;
  }

  .font-game { font-family: var(--kai); letter-spacing: .04em; }
  .font-hud { font-family: var(--latin); letter-spacing: .08em; }

  /* ===== 纸面面板（对齐其他页面 .panel 风格） ===== */
  .gcard {
    position: relative;
    border-radius: 14px;
    background: linear-gradient(175deg, #fdf8ec, #f2e4c9);
    border: 1.6px solid var(--ink);
    box-shadow: 6px 7px 0 rgba(43, 42, 74, .14), 0 18px 34px rgba(58, 40, 20, .16);
  }
  .gcard::before {
    content: "";
    position: absolute;
    top: -7px; left: 50%;
    width: 76px; height: 15px;
    transform: translateX(-50%) rotate(-2deg);
    background: rgba(223, 166, 62, .42);
    border: 1px solid rgba(43, 42, 74, .18);
    border-radius: 2px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .4);
    pointer-events: none;
    z-index: 1;
  }

  /* ===== 墨线按钮 ===== */
  .orb-btn {
    background: var(--paper-3);
    border: 1.5px solid var(--ink);
    color: var(--ink);
    box-shadow: 2px 2px 0 rgba(43, 42, 74, .14);
    transition: all .18s ease;
  }
  .orb-btn:hover {
    transform: translateY(-2px);
    background: #fbe8bf;
    box-shadow: 3px 4px 0 rgba(43, 42, 74, .16);
  }

  .tag-chip {
    font-family: var(--latin);
    font-weight: 700;
    letter-spacing: .05em;
    border: 1px solid rgba(43, 42, 74, .35);
    border-radius: 4px;
    background: var(--paper-3);
  }

  .star { position: absolute; color: var(--mustard); animation: twinkle 2.8s ease-in-out infinite; text-shadow: 0 0 6px rgba(223, 166, 62, .55); }
  @keyframes twinkle {
    0%, 100% { opacity: .25; transform: scale(.8); }
    50%      { opacity: 1;  transform: scale(1.18); }
  }

  .pt-dot { position: absolute; border-radius: 999px; opacity: .5; animation: drift 6s ease-in-out infinite; }
  @keyframes drift {
    0%, 100% { transform: translate(0, 0); opacity: .2; }
    50%      { transform: translate(8px, -16px); opacity: .85; }
  }

  .cursor-blink { animation: blink 1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }

  .orbit { animation: spinOrbit 16s linear infinite; }
  @keyframes spinOrbit { to { transform: rotate(360deg); } }

  /* ===== 对话气泡（对齐其他页面手绘气泡） ===== */
  .bubble-ai {
    background: var(--paper-3);
    border: 1.5px solid var(--ink);
    border-radius: 12px;
    box-shadow: 3px 4px 0 rgba(43, 42, 74, .13);
  }
  .bubble-me {
    background: linear-gradient(135deg, #c7514a, #b23a33);
    color: #fff8e9;
    border: 1.5px solid var(--ink);
    border-radius: 12px;
    box-shadow: 3px 4px 0 rgba(43, 42, 74, .13);
  }
  .typing-dot { animation: blink 1s steps(1) infinite; }

  @keyframes floaty {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes floatBall {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-8px); }
  }
  @keyframes breathe {
    0%, 100% { opacity: .45; transform: scale(1); }
    50%      { opacity: .85; transform: scale(1.08); }
  }
  @keyframes pop {
    from { opacity: 0; transform: translateY(14px) scale(.96); }
    to   { opacity: 1; transform: none; }
  }
  .floaty { animation: floaty 5.5s ease-in-out infinite; }
  .float-ball { animation: floatBall 3.6s ease-in-out infinite; }
  .glow-ring { animation: breathe 3.4s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .floaty, .float-ball, .glow-ring, .star, .pt-dot, .cursor-blink, .orbit, .typing-dot { animation: none !important; }
    *, *::before, *::after { transition-duration: .01ms !important; }
  }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-thumb { background: rgba(43, 42, 74, .2); border-radius: 999px; }
</style>
<link rel="stylesheet" href="assets/nav-shell.css">
</head>
<body>
<div id="root"></div>

<script type="text/babel" data-presets="react">
const { useState, useEffect, useRef } = React;
const { Sparkles, ChevronLeft, ArrowUp, X, Flame, Activity, Trophy, Utensils } = LucideReact;

/* ================= 共享数据（与大厅共用 localStorage） ================= */

const SKINS = {
  tangtang: {
    id: "tangtang",
    name: "糖糖", en: "Tangtang", img: "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/mascot-cut.png", avatar: "🧸",
    desc: "一只会打瞌睡的软糖小龙",
    hello: "呼啊……糖糖睡醒啦！有什么吩咐嘛？",
    short: "软糖小龙 · 传说 SR",
    rarity: "⭐ 传说 · SR",
    rarityCls: "bg-[#fdf7e9] text-[#b23a33]"
  },
  yanyan: {
    id: "yanyan",
    name: "焰焰", en: "YanYan", img: "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/mascot-fire.png", avatar: "🧡",
    desc: "一颗精力满满的暖焰小毛球",
    hello: "嘿咻！焰焰火力全开，今天也要加油呀！",
    short: "暖焰小毛球 · 稀有 R",
    rarity: "⭐ 稀有 · R",
    rarityCls: "bg-[#fdf7e9] text-[#45436b]"
  },
  yuyuan: {
    id: "yuyuan",
    name: "芋圆", en: "Yuyuan", img: "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/mascot-fire-pinkflame.png", avatar: "💜",
    desc: "戴着毛线帽的芋泥色小火焰，软乎又香甜",
    hello: "呼哇～芋圆戴着小帽帽，来暖暖地陪你啦！",
    short: "芋泥火焰 · 传说 SR",
    rarity: "⭐ 传说 · SR",
    rarityCls: "bg-[#fdf7e9] text-[#b23a33]"
  },
  lucky: {
    id: "lucky",
    name: "Lucky", en: "Lucky", img: "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/lucky-sticker.png", avatar: "🔥",
    desc: "从贴纸堆里蹦出来的幸运小火人",
    hello: "哔咔！Lucky 待命中～尽管说！",
    short: "幸运小火人 · 至臻 SSR",
    rarity: "🌟 至臻 · SSR",
    rarityCls: "bg-[#fdf7e9] text-[#8f2c27]"
  }
};

const GAME_KEY = "neumeta-game-v1";
const SKIN_KEY = "neumeta-skin-v1";
const CHATS_KEY = "neumeta-chats-v1";

function loadChats() {
  try { return JSON.parse(localStorage.getItem(CHATS_KEY)) || []; } catch (e) { return []; }
}

const DEFAULT_GAME = {
  exp: 1200, expMax: 2000,
  mood: 80, satiety: 60,
  petLv: 7, petExp: 40,
  streak: 1, spark: 120,
  done: []
};

function loadGame() {
  try {
    const raw = localStorage.getItem(GAME_KEY);
    return raw ? { ...DEFAULT_GAME, ...JSON.parse(raw) } : { ...DEFAULT_GAME };
  } catch (e) { return { ...DEFAULT_GAME }; }
}

function loadSkin() {
  try { return localStorage.getItem(SKIN_KEY) || "lucky"; } catch (e) { return "lucky"; }
}

/* ================= 装饰 ================= */

function Backdrop() {
  const stars = [
    { left: "10%", top: "14%", size: 10 }, { left: "55%", top: "10%", size: 8 },
    { left: "86%", top: "24%", size: 9 },  { left: "8%",  top: "58%", size: 8 },
    { left: "26%", top: "80%", size: 9 },  { left: "70%", top: "86%", size: 7 }
  ];
  const dots = Array.from({ length: 8 }, (_, i) => ({
    left: \`\${(i * 79 + 13) % 94}%\`, top: \`\${(i * 41 + 17) % 86}%\`,
    size: 3 + (i % 3) * 2, delay: \`\${(i % 5) * 0.6}s\`, dur: \`\${5 + (i % 4)}s\`,
    color: i % 3 === 0 ? "#dfa63e" : i % 3 === 1 ? "#c97b5a" : "#e2d3b8"
  }));
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 top-6 w-[420px] h-44 rounded-full bg-[#dfa63e]/20 blur-3xl" />
      <div className="absolute right-0 top-1/4 w-[360px] h-36 rounded-full bg-[#c97b5a]/15 blur-3xl" />
      <div className="absolute left-1/3 bottom-0 w-[420px] h-40 rounded-full bg-[#8fa47a]/15 blur-3xl" />
      {stars.map((s, i) => (
        <span key={i} className="star" style={{ left: s.left, top: s.top, fontSize: s.size, animationDelay: \`\${i * 0.45}s\` }}>✦</span>
      ))}
      {dots.map((p, i) => (
        <span key={i} className="pt-dot" style={{
          left: p.left, top: p.top, width: p.size, height: p.size,
          background: p.color, boxShadow: \`0 0 \${p.size * 2.5}px \${p.color}\`,
          animationDelay: p.delay, animationDuration: p.dur
        }} />
      ))}
    </div>
  );
}

function HudCode({ children, className = "" }) {
  return (
    <span className={\`pointer-events-none absolute font-hud text-[10px] tracking-[0.16em] text-[#a79c86]/90 \${className}\`}>{children}</span>
  );
}

function SectionDivider({ label, className = "" }) {
  return (
    <div className={\`flex items-center gap-2 \${className}\`}>
      <span className="w-1 h-3.5 rounded-full bg-[#dfa63e] shadow-[0_0_6px_rgba(223,166,62,.5)]" />
      <span className="font-hud text-[10.5px] font-bold tracking-[0.22em] text-[#8f2c27]">{label}</span>
      <span className="flex-1 h-px bg-[rgba(43,42,74,0.18)]" />
    </div>
  );
}

function StatusBar({ emoji, label, value, gradient }) {
  return (
    <div className="mt-3 first:mt-0">
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1.5 font-semibold text-[#45436b]">
          <span>{emoji}</span> {label}
        </span>
        <span className="font-hud font-black text-[#8f2c27]">{value}%</span>
      </div>
      <div className="mt-1.5 h-2.5 rounded-full bg-[#e9d9bf] overflow-hidden border border-[#d8c4a4]">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: \`\${value}%\`, background: gradient }}
        />
      </div>
    </div>
  );
}

/* ================= 宠物舞台 ================= */

function PetStage({ skin, pickerOpen, onTogglePicker, onPick, onTouch }) {
  return (
    <div className="relative w-full">
      {/* 形象切换按钮 · 右上方，与卡片内边距边缘对齐 */}
      <button
        onClick={onTogglePicker}
        title="切换形象"
        className="orb-btn absolute top-0 right-0 z-30 w-9 h-9 rounded-full grid place-items-center cursor-pointer text-[15px]"
      >👕</button>
      {pickerOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={onTogglePicker} />
          <div className="absolute top-11 right-0 z-50 gcard p-3 w-[268px] animate-[pop_.2s_ease-out]">
            <SkinSwitch skinKey={skin.id} onPick={onPick} />
          </div>
        </>
      )}

      <div className="relative grid place-items-center w-[300px] h-[300px] mx-auto">
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-[rgba(43,42,74,0.22)]" />
      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(223,166,62,0.28)_0%,rgba(253,247,233,0.55)_65%,rgba(253,247,233,0)_100%)]" />
      <span className="absolute left-2 top-10 w-2 h-2 rounded-full bg-[#dfa63e] shadow-[0_0_8px_rgba(223,166,62,0.6)]" />
      <span className="absolute right-4 bottom-14 w-1.5 h-1.5 rounded-full bg-[#b23a33]/70" />
      <span className="absolute right-10 top-6 w-1 h-1 rounded-full bg-[#a79c86]" />

      <span className="orbit absolute inset-1 rounded-full border border-dashed border-[#2b2a4a]/25" />

      <span className="absolute bottom-5 w-[180px] h-[32px] rounded-[50%] bg-[#3b3440]/15 blur-xl" />
      <span className="absolute bottom-6 w-[150px] h-[22px] rounded-[50%] border border-[#3b3440]/40 shadow-[0_0_12px_rgba(59,52,64,.15)]" />

      <button
        onClick={onTouch}
        title="摸摸头（火花 -5 · 心情 +3）"
        aria-label="摸摸头"
        className="bg-transparent border-none p-0 cursor-pointer"
      >
        <img
          src={skin.img}
          alt={skin.name}
          className="floaty relative w-[220px] h-[220px] object-contain drop-shadow-[0_24px_26px_rgba(59,52,64,0.28)] transition-transform duration-200 hover:scale-[1.03]"
        />
      </button>
      </div>
    </div>
  );
}

/* ================= 形象切换 ================= */

function SkinSwitch({ skinKey, onPick }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {Object.values(SKINS).map(s => {
        const active = s.id === skinKey;
        return (
          <button
            key={s.id}
            onClick={() => onPick(s.id)}
            className={\`flex flex-col items-center gap-1 rounded-xl p-2.5 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 border \${
              active
                ? "bg-[linear-gradient(135deg,#f8e9c8,#f4dfb7)] border-[#2b2a4a] shadow-[2px_2px_0_rgba(43,42,74,.15)]"
                : "bg-[rgba(253,247,233,.55)] border-[#e2d3b8] hover:shadow-[2px_3px_0_rgba(43,42,74,.12)]"
            }\`}
          >
            <span className="w-full h-[70px] flex items-center justify-center rounded-lg bg-[#fdf7e9] border border-[#d9c6a8] p-1.5 overflow-hidden">
              <img src={s.img} alt={s.name} className="h-full w-full object-contain" />
            </span>
            <span className="text-[11.5px] font-extrabold text-[#45436b]">
              {s.name}{active && <span className="text-[#8f2c27]"> ✓</span>}
            </span>
            <span className={\`px-1.5 py-[2px] rounded-sm font-hud text-[9.5px] font-bold tag-chip \${s.rarityCls}\`}>{s.rarity}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ================= 对话控制台 ================= */

const GENERIC_REPLIES = [
  "嗯嗯，我在听～",
  "这个问题让我想想…要不先去领一个悬赏？",
  "今天很适合推进困难悬赏哦，趁现在！",
  "休息也是任务的一部分，别太拼啦。"
];

function aiReply(q, game, skin) {
  const rules = [
    { k: ["任务", "悬赏"], r: () => {
        const left = 3 - game.done.length;
        return left > 0
          ? \`还有 \${left} 个悬赏没领取哦。完成一单，我就有零食吃啦～\`
          : "今日悬赏全部清空！你就是传说中的任务收割机 🏆";
      } },
    { k: ["状态", "心情", "饱腹", "饿"], r: () =>
        \`当前心情 \${game.mood}%、饱腹 \${game.satiety}%。\` +
        (game.satiety < 50 ? "肚子有点饿…食盒里的元气便当不错哦。" : "状态不错，继续保持！") },
    { k: ["加油", "鼓励"], r: () => "你可以的！星星都为你亮起来了 ✦" },
    { k: ["夸", "厉害", "喜欢", "爱你"], r: () => "(害羞捂脸) 突、突然这样夸我……我会不好意思的啦 (*/ω＼*)" },
    { k: ["你是谁", "名字", "介绍"], r: () =>
        \`我是 \${skin.name} · \${skin.en}，\${skin.rarity.replace("⭐ ", "")} 陪伴助手，已经陪你 12 天啦。\` },
    { k: ["形象", "皮肤", "糖糖"], r: () => "左侧就能切换形象哦，想看看糖糖（传说 SR）吗？" },
    { k: ["喂", "吃", "食盒"], r: () => game.satiety < 60 ? "好耶！打开食盒，我想吃元气便当 🍱" : "现在还很饱，等饿了再投喂吧～" },
    { k: ["签到"], r: () => "今天已经签过啦，明天的 +1 我先帮你存着～" },
    { k: ["时间", "几点"], r: () => \`现在是 \${new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}，按课表看，别走神哦。\` }
  ];
  const hit = rules.find(r => r.k.some(k => q.includes(k)));
  return hit ? hit.r() : GENERIC_REPLIES[Math.floor(Math.random() * GENERIC_REPLIES.length)];
}

/* ================= 加号面板数据（知识库 & 快捷能力） ================= */

const KNOWLEDGE_BASES = [
  { id: "kb1", icon: "📚", name: "课程笔记库", desc: "12 份文档" },
  { id: "kb2", icon: "📅", name: "课表知识库", desc: "3 份文档" },
  { id: "kb3", icon: "✏️", name: "错题本", desc: "27 份文档" },
  { id: "kb4", icon: "🏫", name: "校园活动库", desc: "8 份文档" }
];

const QUICK_KEY = "neumeta-quick-v1";
const DEFAULT_QUICK = [
  { icon: "📋", label: "今日任务" },
  { icon: "📊", label: "我的状态" },
  { icon: "💪", label: "鼓励我一下" },
  { icon: "🙋", label: "你是谁" }
];
function loadQuick() {
  try {
    const q = JSON.parse(localStorage.getItem(QUICK_KEY));
    return Array.isArray(q) && q.length ? q : null;
  } catch (e) { return null; }
}

/* ================= 历史对话（左侧 · 会话列表） ================= */

function fmtChatTime(t) {
  const d = new Date(t);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  }
  return \`\${d.getMonth() + 1}月\${d.getDate()}日\`;
}

function ChatSessions({ chats, activeId, onOpen, onDelete }) {
  return (
    <div className="flex-1 min-h-[140px] overflow-y-auto flex flex-col gap-1.5 pr-1">
      {chats.length === 0 && (
        <p className="text-[11px] font-bold text-[#a79c86] text-center py-8 leading-relaxed">
          还没有历史对话<br />开始新对话吧～
        </p>
      )}
      {chats.map(c => (
        <div key={c.id} className="group flex items-center gap-1">
          <button
            onClick={() => onOpen(c.id)}
            className={\`flex-1 min-w-0 text-left px-2.5 py-2 rounded-xl border transition-all duration-200 cursor-pointer \${
              c.id === activeId
                ? "bg-[linear-gradient(135deg,#f8e9c8,#f4dfb7)] border-[#2b2a4a] shadow-[2px_2px_0_rgba(43,42,74,.15)]"
                : "bg-[rgba(253,247,233,.55)] border-transparent hover:bg-[rgba(255,250,240,.85)]"
            }\`}
          >
            <p className="text-[11.5px] font-black text-[#45436b] truncate">{c.title}</p>
            <p className="text-[11px] text-[#7c7460] font-bold mt-0.5">{fmtChatTime(c.time)} · {c.msgs.length} 条</p>
          </button>
          <button
            onClick={() => onDelete(c.id)}
            title="删除"
            className="w-6 h-6 rounded-lg grid place-items-center text-[10.5px] text-[#a79c86] hover:bg-[#b23a33]/10 hover:text-[#b23a33] shrink-0 transition-all duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
          >✕</button>
        </div>
      ))}
    </div>
  );
}

/* ================= 对话控制台（右侧 · 欢迎语 + 输入台） ================= */

function ChatConsole({ game, skin, msgs, typing, onSend, onToast, onRegenerate }) {
  const [input, setInput] = useState("");
  const [plusOpen, setPlusOpen] = useState(false);
  const [kbSel, setKbSel] = useState([]);
  const [kbSearch, setKbSearch] = useState("");
  const [webOn, setWebOn] = useState(false);
  const [quick, setQuick] = useState(loadQuick() || DEFAULT_QUICK);
  const boxRef = useRef(null);

  const toggleKb = id => setKbSel(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]));

  /* 快捷指令自定义：右键编辑，留空恢复默认 */
  const editQuick = (idx, cur) => {
    const v = prompt("编辑快捷指令文案（留空恢复默认）：", cur);
    if (v === null) return;
    const t = v.trim();
    const next = t === "" ? DEFAULT_QUICK : quick.map((q, i) => (i === idx ? { ...q, label: t.slice(0, 12) } : q));
    setQuick(next);
  };
  useEffect(() => {
    try { localStorage.setItem(QUICK_KEY, JSON.stringify(quick)); } catch (e) {}
  }, [quick]);

  const copyText = t => {
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => onToast("📋 已复制到剪贴板")).catch(() => {});
    else onToast("📋 复制失败");
  };
  const speakText = t => {
    try {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "zh-CN";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { onToast("🔊 当前浏览器不支持朗读"); }
  };
  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { onToast("😢 当前浏览器不支持语音识别"); return; }
    try {
      const rec = new SR();
      rec.lang = "zh-CN";
      rec.onresult = e => {
        const t = e.results[0][0].transcript;
        setInput(s => (s ? s + t : t));
        onToast("🎤 语音识别完成");
      };
      rec.onerror = () => onToast("🎤 语音识别失败，请重试");
      rec.start();
      onToast("🎤 正在聆听，请说话…");
    } catch (e) { onToast("🎤 语音识别启动失败"); }
  };
  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [msgs, typing]);
  const send = raw => { onSend(raw); setInput(""); };

  /* 输入卡：占位文字上移（顶部对齐 + 10px 内边距），下方加号功能行 */
  const inputCard = () => (
    <div className="relative w-full bg-[#fdf7e9] border-[1.5px] border-[#2b2a4a] rounded-[14px] px-4 py-2 shadow-[3px_4px_0_rgba(43,42,74,.13)] transition-all duration-300 focus-within:bg-[#fffdf6] focus-within:shadow-[3px_5px_0_rgba(43,42,74,.18)]">
      <div className="flex items-start gap-2.5">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send(input)}
          placeholder={\`给 \${skin.name} 发送消息\`}
          className="flex-1 h-14 pt-1 pr-12 bg-transparent outline-none text-[13px] font-semibold text-[#2b2a4a] placeholder:text-[#a79c86]"
        />
      </div>
      <button
        onClick={() => send(input)}
        aria-label="发送"
        className="absolute right-4 bottom-[10px] w-9 h-9 rounded-full border-[1.5px] border-[#2b2a4a] bg-[linear-gradient(135deg,#f6d58a,#dfa63e)] grid place-items-center cursor-pointer shrink-0 shadow-[2px_2px_0_rgba(43,42,74,.15)] transition-all duration-200 hover:bg-[linear-gradient(135deg,#f0c97e,#d3983a)] hover:shadow-[3px_3px_0_rgba(43,42,74,.18)]"
      >
        <ArrowUp className="w-4 h-4 text-[#2b2a4a]" strokeWidth={2.5} />
      </button>

      {/* 加号功能行 + 已选回显 */}
      <div className="flex items-center gap-1.5 flex-wrap pt-1 pb-0.5 min-h-[36px]">
        <button
          onClick={() => setPlusOpen(o => !o)}
          title="添加能力"
          aria-label="添加能力"
          className={\`w-7 h-7 rounded-full grid place-items-center text-[15px] font-black cursor-pointer shrink-0 transition-all duration-200 border text-[#45436b] \${
            plusOpen
              ? "bg-[#f6d58a] border-[#2b2a4a] rotate-45"
              : "bg-[#fdf7e9] border-[#2b2a4a] hover:bg-[#f6d58a]"
          }\`}
        >＋</button>
        <button
          onClick={startVoice}
          title="语音输入"
          aria-label="语音输入"
          className="w-7 h-7 rounded-full grid place-items-center text-[12px] cursor-pointer shrink-0 bg-[#fdf7e9] border border-[#2b2a4a] text-[#45436b] transition-all duration-200 hover:bg-[#f6d58a]"
        >🎤</button>
        {kbSel.map(id => {
          const k = KNOWLEDGE_BASES.find(x => x.id === id);
          return (
            <span key={id} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f8e9c8] border border-[#2b2a4a] text-[9.5px] font-bold text-[#45436b]">
              {k.icon} {k.name}
              <button onClick={() => toggleKb(id)} className="ml-0.5 text-[#b23a33] hover:text-[#8f2c27]" aria-label={\`移除 \${k.name}\`}>✕</button>
            </span>
          );
        })}
        {webOn && (
          <span className="px-2 py-0.5 rounded-full bg-[#f8e9c8] border border-[#2b2a4a] text-[9.5px] font-bold text-[#45436b]">🌐 联网搜索</span>
        )}
      </div>

      {/* 加号弹出面板：向上展开 */}
      {plusOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setPlusOpen(false)} />
          <div className="absolute bottom-full left-0 mb-2 z-50 w-[320px] gcard p-3.5 animate-[pop_.2s_ease-out]">
            <div className="flex items-center gap-2 pb-2 mb-2 border-b-[1.4px] border-dashed border-[rgba(43,42,74,.18)]">
              <b className="text-[12.5px] text-[#2b2a4a]">添加能力</b>
              <span className="ml-auto font-hud text-[9px] text-[#a79c86]">点击外部关闭</span>
            </div>

            <p className="text-[10px] font-extrabold text-[#8f2c27] mb-1.5">快捷能力</p>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => onToast("📎 文件上传：演示入口，可接入真实文件选择")}
                className="flex items-center gap-2.5 w-full px-2 py-2 rounded-xl bg-[rgba(255,250,240,.55)] border border-transparent hover:bg-[#f8e9c8] hover:border-[#2b2a4a] text-left transition-all duration-200 cursor-pointer"
              >
                <span className="w-7 h-7 rounded-lg bg-[#f6e9c8] border border-[#d9bf88] grid place-items-center text-[13px] shrink-0">📎</span>
                <span className="min-w-0">
                  <p className="text-[11.5px] font-extrabold text-[#45436b] leading-tight">上传文件</p>
                  <p className="text-[9.5px] text-[#7c7460] font-bold">支持文档、图片等资料</p>
                </span>
                <span className="ml-auto text-[11px] text-[#a79c86] pr-1">›</span>
              </button>
              <button
                onClick={() => onToast("✂️ 截图：演示入口，可接入截屏能力")}
                className="flex items-center gap-2.5 w-full px-2 py-2 rounded-xl bg-[rgba(255,250,240,.55)] border border-transparent hover:bg-[#f8e9c8] hover:border-[#2b2a4a] text-left transition-all duration-200 cursor-pointer"
              >
                <span className="w-7 h-7 rounded-lg bg-[#f6e9c8] border border-[#d9bf88] grid place-items-center text-[13px] shrink-0">✂️</span>
                <span className="min-w-0">
                  <p className="text-[11.5px] font-extrabold text-[#45436b] leading-tight">截图提问</p>
                  <p className="text-[9.5px] text-[#7c7460] font-bold">框选屏幕内容进行提问</p>
                </span>
                <span className="ml-auto text-[11px] text-[#a79c86] pr-1">›</span>
              </button>
              <div
                onClick={() => setWebOn(v => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={e => (e.key === "Enter" || e.key === " ") && setWebOn(v => !v)}
                className="flex items-center gap-2.5 w-full px-2 py-2 rounded-xl bg-[rgba(255,250,240,.55)] border border-transparent hover:bg-[#f8e9c8] hover:border-[#2b2a4a] text-left cursor-pointer transition-all duration-200"
              >
                <span className="w-7 h-7 rounded-lg bg-[#f6e9c8] border border-[#d9bf88] grid place-items-center text-[13px] shrink-0">🌐</span>
                <span className="min-w-0">
                  <p className="text-[11.5px] font-extrabold text-[#45436b] leading-tight">联网搜索</p>
                  <p className="text-[9.5px] text-[#7c7460] font-bold">回答时参考最新网络信息</p>
                </span>
                <span className={\`ml-auto w-8 h-[18px] rounded-full relative shrink-0 transition-all duration-200 border \${webOn ? "bg-[#dfa63e] border-[#2b2a4a]" : "bg-[#e2d3b8] border-[#d9bf88]"}\`}>
                  <span className={\`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white shadow transition-all duration-200 \${webOn ? "left-[16px]" : "left-[2px]"}\`} />
                </span>
              </div>
            </div>

            <p className="text-[10px] font-extrabold text-[#8f2c27] mt-3 mb-1.5">知识库 · 已选 {kbSel.length} 个</p>
            <input
              value={kbSearch}
              onChange={e => setKbSearch(e.target.value)}
              placeholder="搜索知识库…"
              className="w-full h-8 px-2.5 mb-1.5 rounded-lg bg-[rgba(255,250,240,.7)] border border-[#d9c6a8] text-[11px] font-semibold text-[#2b2a4a] placeholder:text-[#a79c86] outline-none focus:border-[#b23a33]"
            />
            <div className="max-h-[150px] overflow-y-auto flex flex-col gap-1 pr-0.5">
              {KNOWLEDGE_BASES.filter(k => k.name.includes(kbSearch.trim())).map(k => (
                <button
                  key={k.id}
                  onClick={() => toggleKb(k.id)}
                  className={\`flex items-center gap-2.5 w-full px-2 py-1.5 rounded-xl text-left transition-all duration-200 cursor-pointer border \${
                    kbSel.includes(k.id)
                      ? "bg-[#f8e9c8] border-[#2b2a4a]"
                      : "bg-transparent border-transparent hover:bg-[rgba(255,250,240,.7)]"
                  }\`}
                >
                  <span className="w-7 h-7 rounded-lg bg-[#f6e9c8] border border-[#d9bf88] grid place-items-center text-[13px] shrink-0">{k.icon}</span>
                  <span className="min-w-0">
                    <p className="text-[11.5px] font-extrabold text-[#45436b] leading-tight truncate">{k.name}</p>
                    <p className="text-[9.5px] text-[#7c7460] font-bold">{k.desc}</p>
                  </span>
                  <span className={\`ml-auto w-5 h-5 rounded-full border grid place-items-center text-[10px] font-black shrink-0 \${
                    kbSel.includes(k.id)
                      ? "bg-[#dfa63e] border-[#2b2a4a] text-[#2b2a4a]"
                      : "border-[#d9c6a8] text-transparent"
                  }\`}>✓</span>
                </button>
              ))}
              {KNOWLEDGE_BASES.filter(k => k.name.includes(kbSearch.trim())).length === 0 && (
                <p className="text-[10.5px] text-[#a79c86] font-bold text-center py-3">没有匹配的知识库</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );

  /* 快捷指令：外置于输入框下方，右键可自定义文案 */
  const quickRow = () => (
    <div className="w-full flex items-center justify-start gap-2 flex-wrap pt-3">
      {quick.map((q, idx) => (
        <button
          key={idx}
          onClick={() => send(q.label)}
          onContextMenu={e => { e.preventDefault(); editQuick(idx, q.label); }}
          title="点击发送 · 右键编辑文案"
          className="px-3 py-1.5 rounded-full bg-[#fdf7e9] border-[1.5px] border-[#2b2a4a] text-[10.5px] font-bold text-[#45436b] cursor-pointer whitespace-nowrap shadow-[2px_2px_0_rgba(43,42,74,.12)] transition-all duration-300 hover:bg-[#f8e9c8] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_rgba(43,42,74,.16)]"
        >
          <span className="mr-1">{q.icon}</span>{q.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="gcard p-5 flex flex-col h-full min-h-[420px]">
      <HudCode className="right-5 bottom-3">CH.LOG · 0xAF32</HudCode>

      <div className="flex items-center gap-2.5 pb-3 border-b-[1.4px] border-dashed border-[rgba(43,42,74,.18)]">
        <span className="w-9 h-9 rounded-full bg-[linear-gradient(145deg,#f2a17a,#d45a55)] border-[1.5px] border-[#2b2a4a] grid place-items-center text-[15px] shadow-[2px_2px_0_rgba(43,42,74,.14)]">{skin.avatar}</span>
        <div>
          <p className="text-[13px] font-extrabold text-[#2b2a4a] leading-tight">{skin.name} · AI 助手</p>
          <p className="font-hud text-[9.5px] text-[#7c7460] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6f8f5f] shadow-[0_0_6px_rgba(111,143,95,.6)]" />
            ONLINE · COMPANION CONSOLE
          </p>
        </div>
        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-[#f6e9c8] border border-[#d9bf88] font-hud text-[10.5px] font-bold text-[#8f2c27]" title="连续陪伴天数，聊天获得的经验会加成">🔥 连击 {game.streak} 天</span>
      </div>

      {msgs.length === 0 && !typing ? (
        <div className="flex-1 flex flex-col items-center justify-center pt-14 pb-6 gap-5 px-2">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-full bg-[linear-gradient(145deg,#f2a17a,#d45a55)] border-[1.5px] border-[#2b2a4a] grid place-items-center text-[21px] shadow-[2px_2px_0_rgba(43,42,74,.14)] shrink-0">{skin.avatar}</span>
            <h2 className="font-game text-[23px] text-[#2b2a4a] leading-snug max-w-[380px]">{skin.hello}</h2>
          </div>
          <div className="w-full max-w-[760px]">{inputCard()}{quickRow()}</div>
        </div>
      ) : (
        <>
          {/* 对话态：消息流 + 底部停靠输入卡 */}
          <div ref={boxRef} className="flex-1 overflow-y-auto flex flex-col gap-2.5 py-4 pr-1 min-h-0">
            {msgs.map((m, i) => {
              const prev = msgs[i - 1];
              const showTime = i > 0 && m.time && prev && prev.time && m.time - prev.time > 300000;
              return (
                <div key={i}>
                  {showTime && (
                    <div className="flex items-center gap-2 my-2 px-3">
                      <span className="flex-1 h-px bg-[rgba(43,42,74,.18)]" />
                      <span className="font-hud text-[9px] font-bold text-[#a79c86]">{new Date(m.time).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}</span>
                      <span className="flex-1 h-px bg-[rgba(43,42,74,.18)]" />
                    </div>
                  )}
                  <div className={\`group flex items-start gap-1.5 \${m.from === "me" ? "justify-end" : "justify-start"}\`}>
                    <div className="flex flex-col max-w-[80%]">
                      <div className={\`px-3 py-2 text-[12px] font-semibold leading-relaxed \${m.from === "me" ? "bubble-me" : "bubble-ai text-[#2b2a4a]"}\`}>
                        {m.from === "ai" && <span className="font-hud text-[9px] text-[#8f2c27] block mb-0.5 tracking-[0.14em]">{skin.name} ▸</span>}
                        {m.text}
                      </div>
                      {m.from === "ai" && (
                        <div className="flex items-center gap-1 mt-1 pl-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button onClick={() => onRegenerate(i)} title="重新生成" className="w-6 h-6 rounded-lg grid place-items-center text-[10px] text-[#7c7460] hover:bg-[#f8e9c8] cursor-pointer">🔄</button>
                          <button onClick={() => copyText(m.text)} title="复制" className="w-6 h-6 rounded-lg grid place-items-center text-[10px] text-[#7c7460] hover:bg-[#f8e9c8] cursor-pointer">📋</button>
                          <button onClick={() => speakText(m.text)} title="朗读" className="w-6 h-6 rounded-lg grid place-items-center text-[10px] text-[#7c7460] hover:bg-[#f8e9c8] cursor-pointer">🔊</button>
                        </div>
                      )}
                    </div>
                    {m.from === "me" && (
                      <span className="w-7 h-7 rounded-full bg-[linear-gradient(145deg,#f2a17a,#d45a55)] border border-[#2b2a4a] grid place-items-center text-[10px] font-black text-white shrink-0">王</span>
                    )}
                  </div>
                </div>
              );
            })}
            {typing && (
              <div className="flex justify-start">
                <div className="bubble-ai px-3 py-2 flex items-center gap-1">
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#dfa63e]" />
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#dfa63e]" style={{ animationDelay: ".2s" }} />
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#dfa63e]" style={{ animationDelay: ".4s" }} />
                </div>
              </div>
            )}
          </div>
          <div className="pt-1 flex-none">{inputCard()}{quickRow()}</div>
        </>
      )}
    </div>
  );
}

/* ================= 页面 ================= */

function App() {
  const [game, setGame] = useState(loadGame);
  const [skinKey, setSkinKey] = useState(loadSkin);
  const [skinPickerOpen, setSkinPickerOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const [chats, setChats] = useState(loadChats);
  const [activeId, setActiveId] = useState(null);
  const chatTimer = useRef(null);
  const idleNudged = useRef(false);
  const skin = SKINS[skinKey];
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const showToast = msg => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    try { localStorage.setItem(GAME_KEY, JSON.stringify(game)); } catch (e) {}
  }, [game]);
  useEffect(() => {
    try { localStorage.setItem(SKIN_KEY, skinKey); } catch (e) {}
  }, [skinKey]);

  const pickSkin = k => {
    setSkinKey(k);
    setSkinPickerOpen(false);
    showToast(\`✨ 形象已切换为「\${SKINS[k].name}」\`);
  };

  const sendChat = raw => {
    const text = (raw || "").trim();
    if (!text || typing) return;
    if (!activeId) {
      const id = Date.now();
      setActiveId(id);
      setChats(cs => [{ id, title: text.slice(0, 16), time: Date.now(), msgs: [] }, ...cs]);
    }
    idleNudged.current = false;
    setMsgs(m => [...m, { from: "me", text, time: Date.now() }]);
    setTyping(true);
    if (chatTimer.current) clearTimeout(chatTimer.current);
    chatTimer.current = setTimeout(() => {
      setTyping(false);
      setMsgs(m => [...m, { from: "ai", text: aiReply(text, game, skin), time: Date.now() }]);
    }, 700);
  };

  const regenerateAt = i => {
    setMsgs(m => {
      let q = "";
      for (let j = i - 1; j >= 0; j--) {
        if (m[j].from === "me") { q = m[j].text; break; }
      }
      if (!q) return m;
      const next = [...m];
      next[i] = { from: "ai", text: aiReply(q, game, skin), time: Date.now() };
      return next;
    });
  };

  /* 摸摸头：火花 -5 · 心情 +3 */
  const petTouch = () => {
    if (game.spark < 5) { showToast("✨ 火花不够啦，先去完成任务攒火花吧"); return; }
    const purrs = ["呼噜呼噜～最喜欢你啦", "嘿嘿，头头被摸得好舒服", "陪着你的时候，时间过得好快呀"];
    setGame(g => ({ ...g, spark: Math.max(0, g.spark - 5), mood: Math.min(100, g.mood + 3) }));
    showToast("🤚 " + purrs[Math.floor(Math.random() * purrs.length)] + "（火花 -5 · 心情 +3）");
  };

  /* 闲置陪伴提醒：超过 3 分钟无对话时轻声问候一次 */
  useEffect(() => {
    const t = setInterval(() => {
      const last = msgs[msgs.length - 1];
      if (!typing && last && last.time && Date.now() - last.time > 180000 && !idleNudged.current) {
        idleNudged.current = true;
        setMsgs(m => [...m, { from: "ai", text: "还在吗…我会一直在这里陪着你哦 🐾", time: Date.now() }]);
      }
    }, 30000);
    return () => clearInterval(t);
  }, [msgs, typing]);

  const startNewChat = () => {
    setActiveId(null);
    setMsgs([]);
    setTyping(false);
    if (chatTimer.current) clearTimeout(chatTimer.current);
  };

  const openChat = id => {
    const c = chats.find(x => x.id === id);
    if (!c) return;
    setActiveId(id);
    setMsgs(c.msgs || []);
    setTyping(false);
    if (chatTimer.current) clearTimeout(chatTimer.current);
  };

  const deleteChat = id => {
    setChats(cs => cs.filter(c => c.id !== id));
    if (activeId === id) { setActiveId(null); setMsgs([]); setTyping(false); }
  };

  useEffect(() => {
    try { localStorage.setItem(CHATS_KEY, JSON.stringify(chats)); } catch (e) {}
  }, [chats]);

  useEffect(() => {
    if (!activeId) return;
    setChats(cs => cs.map(c => (c.id === activeId ? { ...c, msgs, time: Date.now() } : c)));
  }, [msgs, activeId]);

  useEffect(() => () => { if (chatTimer.current) clearTimeout(chatTimer.current); }, []);

  return (
    <div className="relative min-h-screen text-[#2b2a4a] flex flex-col">
      <Backdrop />

      {/* 顶部条：与项目其他页面一致的深色页眉 */}
      <header className="relative z-50 flex items-center gap-5 h-[54px] px-5 bg-[#2b2a4a] text-[#fff8e9] shadow-[0_1px_0_rgba(0,0,0,.18)]">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-[8px] grid place-items-center bg-[linear-gradient(145deg,#f2a17a,#e27448)] border-[1.5px] border-[rgba(255,255,255,.75)] text-white font-hud font-extrabold text-[15px] -rotate-3">N</div>
          <b className="font-hud text-[16px] font-extrabold tracking-[-.3px] text-[#fff8e9]">NeuMeta</b>
          <span className="font-hud text-[6px] font-bold tracking-[.8px] text-[#ffebc7] bg-[rgba(255,250,240,.13)] border border-[rgba(255,250,240,.28)] rounded-full px-1.5 py-0.5">WITH LUCKY</span>
        </div>
        <nav className="hidden md:flex items-center justify-center gap-[26px] flex-1">
          <a href="neufire-lucky-infinite-route.html" className="relative text-[11.5px] text-[rgba(255,248,233,.7)] py-1.5 hover:text-white no-underline whitespace-nowrap">旅行地图</a>
          <a href="neufire-learning-dungeon.html" className="relative text-[11.5px] text-[rgba(255,248,233,.7)] py-1.5 hover:text-white no-underline whitespace-nowrap">学习副本</a>
          <a href="neufire-buddy-space.html" className="relative text-[11.5px] text-[rgba(255,248,233,.7)] py-1.5 hover:text-white no-underline whitespace-nowrap">同航伙伴</a>
          <a href="neufire-learning-profile.html" className="relative text-[11.5px] text-[rgba(255,248,233,.7)] py-1.5 hover:text-white no-underline whitespace-nowrap">学习画像</a>
          <a href="neufire-message-center.html" className="relative text-[11.5px] text-[rgba(255,248,233,.7)] py-1.5 hover:text-white no-underline whitespace-nowrap">消息中心</a>
          <a href="#" className="relative text-[11.5px] text-white font-bold py-1.5 no-underline whitespace-nowrap">AI助手<span className="absolute left-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-[#dfa63e] -translate-x-1/2" /></a>
          <a href="neufire-profile-center.html" className="relative text-[11.5px] text-[rgba(255,248,233,.7)] py-1.5 hover:text-white no-underline whitespace-nowrap">个人中心</a>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 shrink-0">
          <span className="px-3 py-1 rounded-full bg-[rgba(253,247,233,.95)] border border-[rgba(255,255,255,.4)] font-hud text-[10.5px] font-extrabold text-[#8f2c27] shadow-[2px_2px_0_rgba(43,42,74,.3)]">
            EXP {game.exp}/{game.expMax}
          </span>
          <span className="px-3 py-1 rounded-full bg-[rgba(253,247,233,.95)] border border-[rgba(255,255,255,.4)] font-hud text-[10.5px] font-extrabold text-[#b23a33] shadow-[2px_2px_0_rgba(43,42,74,.3)]">
            火花 {game.spark}/200
          </span>
          <span className="w-9 h-9 rounded-full bg-[linear-gradient(145deg,#f2a17a,#d45a55)] border-[1.5px] border-[rgba(255,255,255,.75)] grid place-items-center text-[12px] font-bold text-white">王</span>
        </div>
      </header>

      <div className="w-full px-5 py-5 flex flex-col gap-5 flex-1">
        {/* 主区：左舞台 / 右对话 */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(330px,390px)_1fr] gap-5 items-stretch flex-1">
          {/* 左列 */}
          <div className="gcard pt-5 px-5 pb-8 flex flex-col min-h-0">
            <HudCode className="left-5 bottom-3">PET.CORE · v1.0</HudCode>

            <div className="flex items-center gap-2 mb-2 flex-none">
              <span className="w-1 h-3.5 rounded-full bg-[#dfa63e] shadow-[0_0_6px_rgba(223,166,62,.5)]" />
              <span className="font-hud text-[10.5px] font-bold tracking-[0.22em] text-[#8f2c27]">历史对话 · HISTORY</span>
            </div>
            <button
              onClick={startNewChat}
              className="w-full mb-3.5 py-2 rounded-full bg-[#fdf7e9] border-[1.5px] border-[#2b2a4a] text-[12px] font-extrabold text-[#45436b] cursor-pointer shadow-[2px_2px_0_rgba(43,42,74,.13)] transition-all duration-200 hover:bg-[#fbe8bf] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_rgba(43,42,74,.16)] active:translate-y-0"
            >⊕ 开启新对话</button>
            <ChatSessions chats={chats} activeId={activeId} onOpen={openChat} onDelete={deleteChat} />

            <SectionDivider label="伙伴状态 · PET.STATUS" className="mt-4 mb-4" />
            <div className="flex-none">
              <PetStage
                skin={skin}
                pickerOpen={skinPickerOpen}
                onTogglePicker={() => setSkinPickerOpen(o => !o)}
                onPick={k => { pickSkin(k); setSkinPickerOpen(false); }}
                onTouch={petTouch}
              />
            </div>

            <div className="mt-4 w-full gcard p-4 flex-none">
              <StatusBar emoji="🌟" label="成长进度" value={Math.round(game.exp / game.expMax * 100)} gradient="linear-gradient(90deg,#e8bf6a,#c07b5a)" />
            </div>

            <div className="mt-4 w-full gcard flex items-center gap-3 px-4 py-3 flex-none">
              <div className="w-10 h-10 rounded-full bg-[#f6e9c8] border border-[#d9bf88] grid place-items-center text-[18px]">{skin.avatar}</div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#2b2a4a]">{skin.name} · {skin.en}</p>
                <p className="text-[10.5px] text-[#7c7460]">{skin.desc}</p>
              </div>
              <span className="ml-auto px-2.5 py-0.5 rounded-full bg-[#f6e9c8] border border-[#d9bf88] font-hud text-[10.5px] font-bold text-[#8f2c27] shrink-0">Lv.{game.petLv} · {game.petExp}/100</span>
            </div>
          </div>

          {/* 右列：对话控制台 */}
          <ChatConsole game={game} skin={skin} msgs={msgs} typing={typing} onSend={sendChat} onToast={showToast} onRegenerate={regenerateAt} />
        </div>

        <div className="h-1" />
      </div>

      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[90] px-4 py-2 rounded-[12px] bg-[rgba(43,42,74,.94)] border border-[#2b2a4a] font-hud text-[11px] font-bold text-[#fff8e9] shadow-[0_18px_36px_rgba(20,50,80,.3)] animate-[pop_.25s_ease-out]">
          {toast}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
</script>
<script src="assets/nav-shell.js" defer></script>
</body>
</html>
`;
