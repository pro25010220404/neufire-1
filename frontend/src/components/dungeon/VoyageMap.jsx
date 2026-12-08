import PortRegion from "./PortRegion";

const PORT_START = 470;
const PORT_STEP = 900;
const PORT_Y = 340;
const CHART_W = PORT_START * 2 + PORT_STEP * 5;
const CHART_H = 790;

function buildRoute(points) {
  let path = `M${points[0].x},${points[0].y}`;
  for (let index = 0; index < points.length - 1; index += 1) {
    const from = points[index];
    const to = points[index + 1];
    const lift = index % 2 === 0 ? -72 : 72;
    path += ` C${from.x + 190},${from.y + lift} ${to.x - 190},${to.y - lift} ${to.x},${to.y}`;
  }
  return path;
}

function Compass({ className }) {
  return (
    <svg
      className={`chart-compass ${className}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <circle
        cx="100"
        cy="100"
        r="92"
        fill="none"
        stroke="#2b2a4a"
        strokeWidth="1.4"
      />
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="none"
        stroke="#2b2a4a"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <circle
        cx="100"
        cy="100"
        r="52"
        fill="none"
        stroke="#2b2a4a"
        strokeWidth="1"
        opacity=".6"
      />
      <path d="M100 18 L110 94 100 100 90 94 Z" fill="#b23a33" />
      <path
        d="M100 182 L90 106 100 100 110 106 Z"
        fill="#2b2a4a"
        opacity=".5"
      />
      <path d="M18 100 L94 90 100 100 94 110 Z" fill="#2b2a4a" opacity=".5" />
      <path
        d="M182 100 L106 110 100 100 106 90 Z"
        fill="#2b2a4a"
        opacity=".5"
      />
      <text
        x="100"
        y="42"
        textAnchor="middle"
        fontFamily="Segoe UI"
        fontSize="12"
        fontWeight="800"
        fill="#2b2a4a"
      >
        N
      </text>
    </svg>
  );
}

function Boat({ style }) {
  return (
    <svg
      className="chart-boat"
      style={style}
      viewBox="0 0 64 44"
      aria-hidden="true"
    >
      <path
        d="M10 28 H54 L46 37 H18 Z"
        fill="#f1e2c2"
        stroke="#2b2a4a"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 6 V28"
        stroke="#2b2a4a"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M32 7 L47 24 L32 28 Z"
        fill="#fffdf4"
        stroke="#2b2a4a"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M5 40 q27 5 54 0"
        fill="none"
        stroke="#4f7d8c"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".55"
      />
    </svg>
  );
}

export default function VoyageMap({
  catalog,
  unlocked,
  selectedCourseId,
  onOpenCourse,
}) {
  const ports = catalog.map((semester, index) => ({
    x: PORT_START + index * PORT_STEP,
    y: PORT_Y,
  }));
  const routePath = buildRoute(ports);

  return (
    <div className="voyage-canvas">
      <svg
        className="chart-route"
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        aria-hidden="true"
      >
        <path className="route-halo" d={routePath} />
        <path className="route-cream" d={routePath} />
        <path className="route-dash" d={routePath} />
      </svg>

      <Compass className="chart-compass-a" />
      <Compass className="chart-compass-b" />
      <Boat style={{ left: "900px", top: "150px" }} />
      <Boat style={{ left: "3600px", top: "520px" }} />

      <div className="chart-caption">CAPTAIN'S CHART · 大一上 → 大三下</div>

      {catalog.map((semester, index) => (
        <PortRegion
          key={semester.id}
          semester={semester}
          index={index}
          x={ports[index].x}
          y={ports[index].y}
          previous={catalog[index - 1]}
          unlocked={unlocked[index]}
          selectedCourseId={selectedCourseId}
          onOpenCourse={onOpenCourse}
        />
      ))}
    </div>
  );
}
