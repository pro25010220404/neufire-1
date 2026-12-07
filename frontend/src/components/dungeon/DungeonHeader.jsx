import { Link } from "react-router-dom";

const NAV = [
  { to: "/map", label: "放学地图" },
  { to: "/dungeon", label: "学习副本" },
  { to: "/buddy", label: "我的搭子" },
  { to: "/learning-profile", label: "学习画像" },
  { to: "/messages", label: "消息中心" },
  { to: "/assistant", label: "AI助手" },
  { to: "/account", label: "个人中心" },
];

export default function DungeonHeader() {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="logo">N</div>
        <b>NeuMeta</b>
        <span className="tag">WITH LUCKY</span>
      </div>
      <nav className="app-nav">
        {NAV.map((item) => (
          <Link
            key={item.to}
            className={item.to === "/dungeon" ? "active" : ""}
            to={item.to}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="header-right">
        <span className="week-chip">第 10 周 · 周四</span>
        <button className="round-btn" type="button" title="搜索">
          <svg className="ico">
            <use href="#i-search" />
          </svg>
        </button>
        <Link className="round-btn" to="/messages" title="消息中心">
          <svg className="ico">
            <use href="#i-bell" />
          </svg>
        </Link>
        <div className="user-chip">
          <div className="user-avatar">王</div>
          <div className="user-meta">
            <b>王小雨</b>
            <small>数据结构 2401 班</small>
          </div>
        </div>
      </div>
    </header>
  );
}
