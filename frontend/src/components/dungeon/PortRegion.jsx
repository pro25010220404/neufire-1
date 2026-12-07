import { Link } from "react-router-dom";
import { courseDone } from "../../lib/dungeon/catalog";
import { ISLAND_ART } from "../../data/dungeon/islandArt";
import CourseIsle from "./CourseIsle";

const ARC_X = [-330, -190, -60, 60, 190, 330];
const ARC_Y = [-100, -180, -230, -230, -180, -100];

export default function PortRegion({
  semester,
  index,
  x,
  y,
  previous,
  unlocked,
  selectedCourseId,
  onOpenCourse,
}) {
  const totalTasks = semester.courses.reduce(
    (sum, course) => sum + course.tasks.length,
    0,
  );
  const totalDone = semester.courses.reduce(
    (sum, course) => sum + courseDone(course),
    0,
  );
  const isAbove = index % 2 === 0;
  const spots = ARC_X.map((spotX, spotIndex) => [
    spotX,
    isAbove ? ARC_Y[spotIndex] : -ARC_Y[spotIndex],
  ]);

  return (
    <section
      className={`chart-port${unlocked ? "" : " is-locked"}`}
      style={{ left: `${x}px`, top: `${y}px` }}
    >
      <Link
        className="port-sign"
        to="/account"
        title="进入个人中心"
        aria-label={`进入个人中心 · ${semester.term} ${semester.title}`}
      >
        <span className="port-seal">{String(index + 1).padStart(2, "0")}</span>
        <div className="port-copy">
          <span className="port-kicker">
            PORT {String(index + 1).padStart(2, "0")} · {semester.term}
          </span>
          <h2>{semester.title}</h2>
        </div>
        <span className="port-stat">
          {totalDone}/{totalTasks}
        </span>
      </Link>

      <Link
        className="port-isle"
        to="/account"
        title="进入个人中心"
        aria-label={`进入个人中心 · ${semester.term} ${semester.title}`}
      >
        <img src={ISLAND_ART[index % ISLAND_ART.length].src} alt="" />
      </Link>

      <svg
        className="port-harbor"
        viewBox="-450 -400 900 800"
        aria-hidden="true"
      >
        {spots.map(([spotX, spotY], spotIndex) => (
          <path
            key={spotIndex}
            d={`M0,0 C${Math.round(spotX * 0.32)},${Math.round(spotY * 0.18)} ${Math.round(spotX * 0.68)},${Math.round(spotY * 0.68)} ${spotX},${spotY}`}
          />
        ))}
      </svg>

      {semester.courses.map((course, courseIndex) => {
        const spot = spots[courseIndex % spots.length];
        const art = course.art;

        return (
          <CourseIsle
            key={course.id}
            course={course}
            index={courseIndex}
            art={art}
            active={selectedCourseId === course.id}
            locked={!unlocked}
            x={spot[0]}
            y={spot[1]}
            onOpen={onOpenCourse}
          />
        );
      })}

      {!unlocked && (
        <div className="port-fog">
          <span className="fog-badge">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="10" width="14" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 018 0v3" />
            </svg>
            <b>迷雾未散</b>
            <small>完成「{previous?.term}」全部任务后解锁</small>
          </span>
        </div>
      )}
    </section>
  );
}
