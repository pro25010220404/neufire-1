import { cosAsset } from "../../config/assets";
import { courseDone } from "../../lib/dungeon/layout";

export default function Island({
  island,
  index = 0,
  isHome = false,
  selected = false,
  focused = false,
  focusId = "",
  homeChecked = false,
  activeChapterName = "",
}) {
  const islandId = isHome ? "home" : island.course.id;
  const art = !isHome && focusId === islandId ? island.art.route : island.art;
  const classes = ["island"];

  if (isHome) classes.push("home");
  if (selected) classes.push("selected");
  if (focused) classes.push("focused");
  if (!isHome) {
    if (island.course.tasks.length > 4) classes.push("many");
    if (island.course.tasks.length > 8) classes.push("dense");
  }

  return (
    <div
      className={classes.join(" ")}
      data-island={islandId}
      style={{
        left: `${island.x}px`,
        top: `${island.y}px`,
        width: `${island.r * 2}px`,
        height: `${(island.r * 2 * art.h) / art.w}px`,
      }}
    >
      <div
        className="island-float"
        style={{
          animationDelay: isHome ? "-1.2s" : `${(-(index * 1.37)).toFixed(2)}s`,
        }}
      >
        <img className="island-img" src={art.src} alt="" />
        {isHome && (
          <img
            className="home-cat"
            src={cosAsset("pages/shared/pet/lucky-sticker.webp")}
            alt="Lucky"
          />
        )}

        <div
          className="island-tag"
          style={{
            background: isHome
              ? homeChecked
                ? "#6f8f5f"
                : "#b23a33"
              : island.course.color,
          }}
        >
          {isHome
            ? homeChecked
              ? "✓ 今日已打卡"
              : "✦ 今日待打卡"
            : `${courseDone(island.course)}/${island.course.tasks.length} 任务`}
        </div>

        {!isHome &&
          focused &&
          island.chapterNodes.map((node, nodeIndex) => (
            <button
              key={node.stage}
              type="button"
              className={[
                "chapter-node",
                node.side === "left" ? "side-l" : "side-r",
                activeChapterName === node.stage ? "active" : "",
                node.current ? "current" : "",
                node.total === 0 ? "empty" : "",
                node.total > 0 && node.done === node.total ? "done" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                left: `${node.left}%`,
                top: `${node.top}%`,
                "--c": node.color,
              }}
              data-course={island.course.id}
              data-stage={node.stage}
              title={node.short}
            >
              {node.total > 0 && node.done === node.total ? (
                <svg viewBox="0 0 24 24">
                  <use href="#i-check" />
                </svg>
              ) : (
                nodeIndex + 1
              )}
              <span className="cn-tag">
                <b>{node.short}</b>
                {node.total > 0 && (
                  <small>
                    {node.done}/{node.total}
                  </small>
                )}
                {node.current && <i className="cn-now">当前</i>}
              </span>
            </button>
          ))}

        <div className="island-sign">
          {isHome ? (
            <>
              <span>MY BASE · 本岛</span>
              <b>Lucky 的小岛</b>
              <small>主线 · 每日打卡</small>
            </>
          ) : (
            <>
              <span>COURSE · 副本</span>
              <b>{island.course.name}</b>
              <small>{island.course.tasks.length} 个任务 · 点击进入</small>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
