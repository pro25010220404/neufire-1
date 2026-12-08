import { useEffect, useMemo, useState } from "react";
import { courseDone } from "../../lib/dungeon/catalog";
import { phaseOfWeek } from "../../lib/dungeon/plan";
import { ISLAND_ART } from "../../data/dungeon/islandArt";

const NODE_RANGES = ["第 1-4 周", "第 5-8 周", "第 9-12 周", "第 13-16 周"];
const CHAPTER_COLORS = ["#b23a33", "#c98a2e", "#4f7d8c", "#7b6a8f"];
const NODE_ISLANDS = ISLAND_ART.map((art) => art.src);

function shortStage(label) {
  const text = String(label || "")
    .replace(/^第[一二三四五六七八九十0-9]+章\s*/, "")
    .trim();
  return text || label || "待布置";
}

export default function IslandRouteView({
  course,
  onClose,
  onToggle,
  onOpenTask,
}) {
  const route = course.art?.route;
  const stages = useMemo(
    () =>
      NODE_RANGES.map((range, index) => {
        const tasks = course.tasks
          .filter((task) => phaseOfWeek(task.week) === index)
          .sort((a, b) => (a.week || 0) - (b.week || 0));

        return {
          index,
          range,
          tasks,
          total: tasks.length,
          done: tasks.filter((task) => task.done).length,
          label: tasks[0]?.stage || "待布置",
        };
      }),
    [course],
  );

  const [stageIndex, setStageIndex] = useState(-1);
  const activeChapter = stageIndex >= 0 ? stages[stageIndex] : null;
  const currentIndex =
    stages.find((stage) => stage.total > 0 && stage.done < stage.total)
      ?.index ?? -1;

  const done = courseDone(course);
  const total = course.tasks.length;

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!route) return null;

  const points = route.pts || [];

  const openTaskList = () => {
    const target =
      stages.find((stage) => stage.total > 0 && stage.done < stage.total) ||
      stages.find((stage) => stage.total > 0) ||
      stages[0];
    setStageIndex(target.index);
  };

  return (
    <div
      className="focus-scene"
      role="dialog"
      aria-modal="true"
      aria-label={`${course.name} 岛屿路线`}
    >
      <div className="focus-pattern" aria-hidden="true" />

      <div className="focus-stage">
        <div className="focus-map">
          <img className="focus-map-art" src={route.src} alt="" />

          <div
            className="island-tag focus-tag"
            style={{ background: course.color }}
          >
            {done}/{total} 任务
          </div>

          {stages.map((stage) => {
            const point = points[stage.index] || [20 + stage.index * 20, 50];
            const complete = stage.total > 0 && stage.done === stage.total;
            const isCurrent = stage.index === currentIndex;
            const isActive = stage.index === stageIndex;

            return (
              <button
                key={stage.index}
                type="button"
                className={[
                  "chapter-node",
                  point[0] > 55 ? "side-l" : "side-r",
                  isActive ? "active" : "",
                  isCurrent ? "current" : "",
                  stage.total === 0 ? "empty" : "",
                  complete ? "done" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  left: `${point[0]}%`,
                  top: `${point[1]}%`,
                  "--c": CHAPTER_COLORS[stage.index % CHAPTER_COLORS.length],
                }}
                onClick={() => setStageIndex(stage.index)}
                title={shortStage(stage.label)}
              >
                <span className="node-isle">
                  <img
                    src={NODE_ISLANDS[stage.index % NODE_ISLANDS.length]}
                    alt=""
                  />
                  <i className={`node-badge${complete ? " is-done" : ""}`}>
                    {complete ? "✓" : stage.index + 1}
                  </i>
                </span>
                <span className="cn-tag">
                  <b>{stage.range}</b>
                  {stage.total > 0 ? (
                    <small>
                      {shortStage(stage.label)} · {stage.done}/{stage.total}
                    </small>
                  ) : (
                    <small className="pending">
                      {shortStage(stage.label)} · 待布置
                    </small>
                  )}
                  {isCurrent && <i className="cn-now">当前</i>}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeChapter && (
        <section
          className="task-pop chapter-pop focus-chapter-pop"
          key={activeChapter.index}
        >
          <button
            className="dc-close"
            onClick={() => setStageIndex(-1)}
            aria-label="关闭节点任务"
          >
            ×
          </button>
          <div className="tp-kicker">
            {course.name} · CHAPTER {activeChapter.index + 1}/4 ·{" "}
            {activeChapter.range}
          </div>
          <h2 className="tp-title">{activeChapter.label}</h2>
          <div className="dc-meta">
            {course.teacher} 布置 · {activeChapter.range}
            {activeChapter.total > 0
              ? ` · ${activeChapter.done}/${activeChapter.total} 已完成`
              : " · 老师还没布置任务"}
          </div>
          <div className="dc-bar">
            <i
              style={{
                width: `${activeChapter.total ? (activeChapter.done / activeChapter.total) * 100 : 0}%`,
                background:
                  CHAPTER_COLORS[activeChapter.index % CHAPTER_COLORS.length],
              }}
            />
          </div>

          <div className="dc-sec">
            <h3>本章任务</h3>
            <b>
              {activeChapter.done} / {activeChapter.total}
            </b>
          </div>

          {activeChapter.tasks.map((task) => (
            <div
              key={task.id}
              className="dc-task"
              role="button"
              tabIndex={0}
              onClick={() => onOpenTask(course.id, task.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter") onOpenTask(course.id, task.id);
              }}
            >
              <button
                type="button"
                className={`dc-check${task.done ? " on" : ""}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggle(course, task);
                }}
                aria-label={
                  task.done
                    ? `标记「${task.title}」为未完成`
                    : `标记「${task.title}」为已完成`
                }
              >
                <svg viewBox="0 0 24 24">
                  <path d="M4 12l5 5L20 6" />
                </svg>
              </button>
              <div className={`dc-task-main${task.done ? " done" : ""}`}>
                <b>{task.title}</b>
                <small>
                  {task.type} · 截止 {task.due} · 预计 {task.est}
                </small>
                <span className={`dc-reward${task.done ? " got" : ""}`}>
                  {task.done ? "✓ 已获得 +10 学识" : "完成可得 +10 学识"}
                </span>
              </div>
              <span className="dc-task-go" aria-hidden="true">
                详情 ›
              </span>
            </div>
          ))}

          {activeChapter.tasks.length === 0 && (
            <div className="phase-empty">
              <b>这一站暂时没有任务</b>
              <small>任务会随着老师布置自动出现在这里</small>
            </div>
          )}

          <div className="tp-nav">
            <button
              type="button"
              disabled={activeChapter.index <= 0}
              onClick={() => setStageIndex(activeChapter.index - 1)}
            >
              ← 上一站
            </button>
            <span>CHAPTER {activeChapter.index + 1} / 4</span>
            <button
              type="button"
              disabled={activeChapter.index >= stages.length - 1}
              onClick={() => setStageIndex(activeChapter.index + 1)}
            >
              下一站 →
            </button>
          </div>
        </section>
      )}

      <section className="island-dock focus-dock">
        <button type="button" className="dock-back" onClick={onClose}>
          ← 返回群岛
        </button>
        <div className="dock-focus-info">
          <span className="cdot" style={{ background: course.color }} />
          <b>{course.name}</b>
          <small>每 4 周一个节点 · 共 4 站 · {total} 个任务</small>
        </div>
        <div className="dock-flex" />
        <span className="dock-progress">
          {done}/{total} 任务
        </span>
        <button type="button" className="fit-btn" onClick={openTaskList}>
          任务清单
        </button>
      </section>
    </div>
  );
}
