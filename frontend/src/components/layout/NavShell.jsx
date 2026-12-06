import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../../assets/nav-shell.css";

const PAGES = [
  { href: "/map", label: "放学地图" },
  { href: "/dungeon", label: "学习副本" },
  { href: "/buddy", label: "我的搭子" },
  { href: "/learning-profile", label: "学习画像" },
  { href: "/messages", label: "消息中心" },
  { href: "/assistant", label: "AI 助手" },
];

export default function NavShell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        className={`hn-house${open ? " hn-on" : ""}`}
        aria-label="打开导航"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M4.5 15.5L16 5.5l11.5 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 14v12h17V14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 26v-7h6v7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
        <span>导航</span>
      </button>

      <div
        className={`hn-mask${open ? " hn-show" : ""}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`hn-drawer${open ? " hn-show" : ""}`}>
        <div className="hn-head">
          <div className="hn-logo">N</div>
          <div className="hn-brand">
            <b>NeuMeta</b>
            <small>WITH LUCKY · 手账地图</small>
          </div>
          <button
            className="hn-close"
            type="button"
            aria-label="关闭"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>
        <div className="hn-sec">页面导航</div>
        <nav className="hn-links">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              className={`hn-link${location.pathname === page.href ? " hn-current" : ""}`}
              to={page.href}
              onClick={() => setOpen(false)}
            >
              <i />
              {page.label}
            </Link>
          ))}
        </nav>
        <div className="hn-foot">LUCKY'S MAP · 隐藏页眉 · 手账导航</div>
      </aside>
    </>
  );
}
