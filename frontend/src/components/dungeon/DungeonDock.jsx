export default function DungeonDock({
  focusId,
  focusCourse,
  focusChapters,
  courses,
  selected,
  semester,
  totalDone,
  totalTasks,
  courseDone,
  onSelectChip,
  onSetSemester,
  onApplyFit,
  onExitFocus,
  onOpenCourseCard,
}) {
  return (
    <section className="island-dock">
      {!focusId ? (
        <>
          <div className="dock-info">
            <span className="k">SEMESTER SEA</span>
            <b>{courses.length} 座课程岛</b>
            <small>
              已完成 {totalDone}/{totalTasks}
            </small>
          </div>
          <div className="dock-chips">
            <button
              className={`chip${selected === "home" ? " active" : ""}`}
              type="button"
              onClick={() => onSelectChip("home")}
            >
              <span className="cdot" style={{ background: "#dfa63e" }} />
              本岛
            </button>
            {courses.map((course) => (
              <button
                key={course.id}
                className={`chip${selected === course.id ? " active" : ""}`}
                type="button"
                onClick={() => onSelectChip(course.id)}
              >
                <span className="cdot" style={{ background: course.color }} />
                {course.name}
                <em>
                  {courseDone(course)}/{course.tasks.length}
                </em>
              </button>
            ))}
          </div>
          <div className="dock-tools">
            <span className="demo-label">学期</span>
            <button
              className={`demo-btn${semester === 1 ? " active" : ""}`}
              type="button"
              onClick={() => onSetSemester(1)}
            >
              大一上
            </button>
            <button
              className={`demo-btn${semester === 2 ? " active" : ""}`}
              type="button"
              onClick={() => onSetSemester(2)}
            >
              大一下
            </button>
            <button className="fit-btn" type="button" onClick={onApplyFit}>
              全图
            </button>
          </div>
        </>
      ) : focusCourse ? (
        <>
          <button className="dock-back" type="button" onClick={onExitFocus}>
            ← 返回群岛
          </button>
          <div className="dock-focus-info">
            <span className="cdot" style={{ background: focusCourse.color }} />
            <b>{focusCourse.name}</b>
            <small>
              {focusChapters.length} 个章节 · {focusCourse.tasks.length} 个任务
              · 点章节看任务
            </small>
          </div>
          <div className="dock-flex" />
          <span className="dock-progress">
            {courseDone(focusCourse)}/{focusCourse.tasks.length} 任务
          </span>
          <button className="fit-btn" type="button" onClick={onOpenCourseCard}>
            任务清单
          </button>
        </>
      ) : null}
    </section>
  );
}
