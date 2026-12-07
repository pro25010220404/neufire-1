export default function ChapterPopover({
  chapter,
  onClose,
  onToggle,
  onOpenTask,
  onAddDemo,
  onGoChapter,
}) {
  if (!chapter) return null;

  const { course, group, index, total, tasks } = chapter;

  return (
    <section className="task-pop chapter-pop">
      <button
        className="dc-close"
        type="button"
        onClick={onClose}
        aria-label="关闭"
      >
        ×
      </button>
      <div className="tp-kicker">
        {course.name} · CHAPTER {index + 1}/{total}
      </div>
      <h2 className="tp-title">{group.label}</h2>
      <div className="dc-meta">
        {course.teacher} 布置
        {group.total
          ? ` · ${group.done}/${group.total} 已完成`
          : " · 老师还没布置任务"}
      </div>
      <div className="dc-bar">
        <i
          style={{
            width: `${group.total ? (group.done / group.total) * 100 : 0}%`,
            background: group.color,
          }}
        />
      </div>

      <div className="dc-sec">
        <h3>本章任务</h3>
        <b>
          {group.done} / {group.total}
        </b>
      </div>
      {tasks.map((task) => (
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

      {tasks.length === 0 && (
        <div className="phase-empty">
          <b>
            {group.current ? "这一章暂时没有任务" : "老师还没布置这一章的任务"}
          </b>
          <small>任务会随着老师布置自动出现在这里</small>
        </div>
      )}

      <button className="add-task-btn" type="button" onClick={onAddDemo}>
        ＋ 模拟老师刚布置一个任务
      </button>

      <div className="tp-nav">
        <button
          type="button"
          disabled={index <= 0}
          onClick={() => onGoChapter(-1)}
        >
          ← 上一章
        </button>
        <span>
          CHAPTER {index + 1} / {total}
        </span>
        <button
          type="button"
          disabled={index >= total - 1}
          onClick={() => onGoChapter(1)}
        >
          下一章 →
        </button>
      </div>
    </section>
  );
}
