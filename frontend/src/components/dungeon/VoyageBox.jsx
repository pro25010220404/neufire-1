import { ISLAND_ART } from "../../data/dungeon/islandArt";
import { courseDone } from "../../lib/dungeon/catalog";
import CourseIsle from "./CourseIsle";

const SPOTS = [
  [13.9, 70],
  [32, 56.1],
  [50, 68.1],
  [68, 51.9],
  [86.1, 33.9],
  [62, 26.1],
];

const ROUTE_D =
  "M78,252 C113,227 145,205 179,202 C212,227 246,241 280,245 C325,227 349,202 381,187 C414,165 455,144 482,122 C437,108 380,97 347,94";

export default function VoyageBox({
  semester,
  semesterIndex,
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

  return (
    <section className="voyage-box" id={`semester-${semester.id}`}>
      <span className="vb-tape" aria-hidden="true" />

      <header className="vb-head">
        <span className="vb-seal">{String(semester.id).padStart(2, "0")}</span>
        <div className="vb-titles">
          <span className="vb-kicker">
            {semester.chapter} · {semester.term}
          </span>
          <h2>{semester.title}</h2>
        </div>
        <span className="vb-stat">
          <b>{totalDone}</b>
          <small>/ {totalTasks} 任务</small>
        </span>
      </header>

      <div className="vb-map">
        <svg className="vb-compass" viewBox="0 0 64 64" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke="#2b2a4a"
            strokeWidth="1.2"
          />
          <circle
            cx="32"
            cy="32"
            r="20"
            fill="none"
            stroke="#2b2a4a"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          <path d="M32 5 L36 30 32 32 28 30 Z" fill="#b23a33" />
          <path d="M32 59 L28 34 32 32 36 34 Z" fill="#2b2a4a" opacity=".55" />
          <path d="M5 32 L30 28 32 32 30 36 Z" fill="#2b2a4a" opacity=".55" />
          <path d="M59 32 L34 36 32 32 34 28 Z" fill="#2b2a4a" opacity=".55" />
          <text
            x="32"
            y="12"
            textAnchor="middle"
            fontFamily="Segoe UI"
            fontSize="7"
            fontWeight="800"
            fill="#2b2a4a"
          >
            N
          </text>
        </svg>

        <svg className="vb-route" viewBox="0 0 560 360" aria-hidden="true">
          <path className="vb-route-edge" d={ROUTE_D} />
          <path className="vb-route-line" d={ROUTE_D} />
          <path className="vb-route-dash" d={ROUTE_D} />
        </svg>

        {semester.courses.map((course, index) => {
          const spot = SPOTS[index % SPOTS.length];
          const art =
            ISLAND_ART[(semesterIndex * 2 + index) % ISLAND_ART.length];

          return (
            <CourseIsle
              key={course.id}
              course={course}
              index={index}
              art={art}
              active={selectedCourseId === course.id}
              x={spot[0]}
              y={spot[1]}
              onOpen={onOpenCourse}
            />
          );
        })}
      </div>
    </section>
  );
}
