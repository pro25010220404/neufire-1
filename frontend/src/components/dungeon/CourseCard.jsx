import { Fragment } from "react";
import {
  courseDone,
  courseEarned,
  progressOf,
} from "../../lib/dungeon/catalog";

export default function CourseCard({
  course,
  rewarded,
  taskFilter,
  taskFilters,
  taskGroups,
  taskFilterCount,
  onFilter,
  onClose,
  onToggle,
  onOpenTask,
}) {
  const done = courseDone(course);
  const earned = courseEarned(course, rewarded);
  const progress = progressOf(course);
  const isEmpty = taskGroups.every((group) => group.tasks.length === 0);

  return (
    <section className="d-card">
      <button
        className="dc-close"
        type="button"
        onClick={onClose}
        aria-label="关闭"
      >
        ×
      </button>
      <div className="dc-kicker-row">
        <span className="dc-dot" style={{ background: course.color }} />
        <span className="dc-kicker">COURSE INSTANCE · 副本</span>
        <span className="dc-count">
          {done}/{course.tasks.length}
        </span>
      </div>
      <h2 className="dc-title">{course.name}</h2>
      <div className="dc-meta">
        {course.schedule} · {course.teacher}
      </div>
      <div className="dc-bar">
        <i style={{ width: `${progress}%`, background: course.color }} />
      </div>

      <div className="dc-sec">
        <h3>任务清单</h3>
        <b>
          {done} / {course.tasks.length}
        </b>
      </div>
      <div className="dc-filters">
        {taskFilters.map((filter) => (
          <button
            key={filter.id}
            className={`dc-filter${taskFilter === filter.id ? " on" : ""}`}
            type="button"
            onClick={() => onFilter(filter.id)}
          >
            {filter.label}
            <span>{taskFilterCount(filter.id)}</span>
          </button>
        ))}
      </div>

      {taskGroups.map((group) => (
        <Fragment key={`${group.label}-${group.tasks.length}`}>
          {group.tasks.length > 0 && (
            <div className="dc-group-head">
              <span>{group.label}</span>
              <i />
              <small>{group.note}</small>
            </div>
          )}
          {group.tasks.map((task) => (
            <div
              className="dc-task"
              key={task.id}
              role="button"
              tabIndex={0}
              onClick={() => onOpenTask(course.id, task.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter") onOpenTask(course.id, task.id);
              }}
            >
              <button
                className={`dc-check${task.done ? " on" : ""}`}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onToggle(course, task);
                }}
                aria-label={task.done ? "标记未完成" : "标记完成"}
              >
                <svg viewBox="0 0 24 24">
                  <use href="#i-check" />
                </svg>
              </button>
              <div className={`dc-task-main${task.done ? " done" : ""}`}>
                <b>{task.title}</b>
                <small>
                  截止 {task.due} · 预计 {task.est}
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
        </Fragment>
      ))}

      {isEmpty && <div className="dc-empty">这个分类里暂时没有任务</div>}
      {progress === 100 && (
        <div className="dc-pass">🎉 副本通关 · 这门课圆满了</div>
      )}
      <div className="dc-foot">
        {done} 项已完成 · 已获得 {earned} 学识 · 还剩{" "}
        {course.tasks.length - done} 项可拿奖励
      </div>
    </section>
  );
}
