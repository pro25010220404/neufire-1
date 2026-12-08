import { courseDone } from "../../lib/dungeon/catalog";

export default function CourseIsle({
  course,
  index,
  art,
  active,
  locked = false,
  x,
  y,
  onOpen,
}) {
  const done = courseDone(course);
  const percent = course.tasks.length
    ? Math.round((done / course.tasks.length) * 100)
    : 0;

  return (
    <button
      type="button"
      id={`isle-${course.id}`}
      className={`course-isle${active ? " is-active" : ""}`}
      style={{ left: `${x}px`, top: `${y}px` }}
      onClick={() => onOpen(course)}
      disabled={locked}
      aria-label={`${course.name}，已完成 ${done}/${course.tasks.length}`}
    >
      <span
        className="isle-art"
        style={{ animationDelay: `${(-(index * 1.17)).toFixed(2)}s` }}
      >
        <img src={art.src} alt="" />
        <i className="isle-num">{String(index + 1).padStart(2, "0")}</i>
      </span>
      <span className="isle-plaque">
        <span className="isle-kicker" style={{ color: course.color }}>
          COURSE · 副本
        </span>
        <b>{course.name}</b>
        <small>
          {done}/{course.tasks.length} 任务 · {percent}% · {course.teacher}
        </small>
        <span className="isle-progress" aria-hidden="true">
          <i style={{ width: `${percent}%` }} />
        </span>
      </span>
    </button>
  );
}
