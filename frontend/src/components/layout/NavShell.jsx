import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../../assets/nav-dock.css";

const PAGES = [
  { href: "/map", label: "放学地图", icon: "map" },
  { href: "/dungeon", label: "学习副本", icon: "dungeon" },
  { href: "/buddy", label: "我的搭子", icon: "buddy" },
  { href: "/learning-profile", label: "学习画像", icon: "chart" },
  { href: "/messages", label: "消息中心", icon: "bell" },
  { href: "/assistant", label: "AI 助手", icon: "spark" },
  { href: "/account", label: "个人中心", icon: "user" },
];

const ICONS = {
  map: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  dungeon: (
    <>
      <path d="M5 20V9l3 2V6h3v5h2V6h3v5l3-2v11H5z" />
      <path d="M10 20v-4h4v4" />
    </>
  ),
  buddy: (
    <path d="M12 20s-7-4.6-7-9.2A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7 2.8C19 15.4 12 20 12 20z" />
  ),
  chart: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16l3-4 3 2 4-6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 10a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
  spark: (
    <path d="M12 3.5 13.6 9l5.4 1.6-5.4 1.6L12 17.7l-1.6-5.5L5 10.6 10.4 9 12 3.5z" />
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
};

function isActive(pathname, page) {
  if (page.href === "/dungeon") {
    return pathname === "/dungeon" || pathname === "/task";
  }
  return pathname === page.href;
}

export default function NavShell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const dockRef = useRef(null);
  const zoneRef = useRef(null);
  const closeTimer = useRef(0);
  const idleTimer = useRef(0);
  const openRef = useRef(open);
  openRef.current = open;

  // 展开后若一段时间无操作，自动收起；指针停留在导航面板上时保持展开
  function bumpIdle() {
    window.clearTimeout(idleTimer.current);
    if (!openRef.current) return;
    const dock = dockRef.current;
    if (dock && dock.matches(":hover")) return;
    idleTimer.current = window.setTimeout(() => setOpen(false), 1200);
  }

  // 展开后的“保持展开”范围：面板左侧留 80px、上下留 40px
  function insideExpandedRange(x, y) {
    const dock = dockRef.current;
    if (!dock || !openRef.current) return false;
    const rect = dock.getBoundingClientRect();
    return (
      x >= rect.left - 80 &&
      x <= window.innerWidth &&
      y >= rect.top - 40 &&
      y <= rect.bottom + 40
    );
  }

  useEffect(() => {
    if (open) bumpIdle();
    else window.clearTimeout(idleTimer.current);
  }, [open]);

  useEffect(() => {
    const onPointerMove = (event) => {
      window.clearTimeout(closeTimer.current);
      bumpIdle();
      if (insideExpandedRange(event.clientX, event.clientY)) return;
      const near = window.innerWidth - event.clientX < 150;
      if (near) {
        setOpen(true);
        return;
      }
      closeTimer.current = window.setTimeout(() => {
        const dock = dockRef.current;
        const hovering = dock?.matches(":hover");
        const focused = dock?.contains(document.activeElement);
        if (!hovering && !focused) setOpen(false);
      }, 260);
    };
    const onPointerDown = (event) => {
      bumpIdle();
      if (insideExpandedRange(event.clientX, event.clientY)) return;
      const dock = dockRef.current;
      const zone = zoneRef.current;
      if (dock?.contains(event.target) || zone?.contains(event.target)) return;
      setOpen((value) => (value ? false : value));
    };
    const onKey = (event) => {
      bumpIdle();
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(idleTimer.current);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function handleMove(event) {
    const dock = dockRef.current;
    if (!dock) return;
    const rect = dock.getBoundingClientRect();
    dock.style.setProperty(
      "--mx",
      `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`,
    );
    dock.style.setProperty(
      "--my",
      `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`,
    );

    dock.querySelectorAll(".ndk-item").forEach((item) => {
      const box = item.getBoundingClientRect();
      const distance = Math.hypot(
        event.clientX - (box.left + box.width / 2),
        event.clientY - (box.top + box.height / 2),
      );
      const near = Math.max(0, 1 - distance / 120);
      item.style.setProperty("--sc", (1 + near * 0.14).toFixed(3));
    });
  }

  function handleLeave() {
    const dock = dockRef.current;
    if (!dock) return;
    dock.style.setProperty("--mx", "50%");
    dock.style.setProperty("--my", "26%");
    dock
      .querySelectorAll(".ndk-item")
      .forEach((item) => item.style.setProperty("--sc", "1"));
    bumpIdle();
  }

  return (
    <>
      <div ref={zoneRef} className="ndk-zone" aria-hidden="true" />

      <div
        ref={dockRef}
        className={`ndk${open ? " is-open" : ""}`}
        onPointerEnter={() => {
          setOpen(true);
          bumpIdle();
        }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <svg className="ndk-defs" aria-hidden="true" focusable="false">
          <filter id="ndk-warp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.01 0.02"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="20"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <span className="ndk-lens" aria-hidden="true" />

        <button
          type="button"
          className="ndk-peek"
          aria-label={open ? "收起导航" : "展开导航"}
          aria-expanded={open}
          aria-controls="ndk-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="ndk-line" aria-hidden="true" />
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M6.4 1.6 2.8 5l3.6 3.4" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>

        <nav id="ndk-nav" className="ndk-nav" aria-label="页面导航">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              className={`ndk-item${isActive(location.pathname, page) ? " is-active" : ""}`}
              to={page.href}
              tabIndex={open ? undefined : -1}
              title={page.label}
            >
              <svg
                className="ndk-ico"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {ICONS[page.icon]}
              </svg>
              <span className="ndk-label">{page.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
