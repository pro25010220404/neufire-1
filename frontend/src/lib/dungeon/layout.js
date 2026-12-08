import { CHAPTER_COLORS, SEMESTERS } from "../../data/dungeon/semesters";
import { HOME_ART, ISLAND_ART } from "../../data/dungeon/islandArt";
import { hash01 } from "./prng";
import { PHASES, phaseLabel, phaseOfWeek, phaseShort } from "./plan";
import { WORLD_H, WORLD_W } from "./world";

export function buildCourses(semester, savedTasks = {}, extras = {}) {
  const raw = SEMESTERS[semester - 1].courses;

  return raw.map((course) => {
    const base = course.tasks.map((task) => ({
      ...task,
      done: !!savedTasks[task.id],
    }));
    const extra = (extras[course.id] || []).map((task) => ({
      ...task,
      done: !!savedTasks[task.id],
    }));

    return {
      id: course.id,
      name: course.name,
      color: course.color,
      schedule: course.schedule,
      teacher: course.teacher,
      biome: course.biome,
      tasks: base.concat(extra),
    };
  });
}

export function layoutIslands(courses) {
  const centerX = WORLD_W / 2;
  const centerY = WORLD_H / 2;
  const home = { id: "home", x: centerX, y: centerY, r: 230, art: HOME_ART };

  const count = courses.length;
  const innerCount = count <= 6 ? count : Math.ceil(count / 2);
  const outerCount = count <= 6 ? 0 : count - innerCount;
  const islands = [];

  courses.forEach((course, index) => {
    let angle;
    let radius;

    if (count <= 6) {
      angle = -Math.PI / 2 + (index / count) * Math.PI * 2;
      radius = count <= 3 ? 410 : 480;
    } else {
      const isInner = index < innerCount;
      const slotCount = isInner ? innerCount : outerCount;
      const slotIndex = isInner ? index : index - innerCount;
      angle =
        -Math.PI / 2 +
        ((slotIndex + (isInner ? 0 : 0.5)) / slotCount) * Math.PI * 2;
      radius = isInner ? 490 : 800;
    }

    angle += (hash01(course.id) - 0.5) * 0.1;
    radius += (hash01(`${course.id}r`) - 0.5) * 40;

    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    const r = 182 + Math.min(course.tasks.length, 6) * 5;
    const undone = course.tasks.filter((task) => !task.done);
    const currentPhase = undone.length
      ? Math.min(...undone.map((task) => phaseOfWeek(task.week)))
      : PHASES.length - 1;

    const art = ISLAND_ART[index % ISLAND_ART.length];
    const points = art.route.pts;

    const chapterNodes = PHASES.map((phase, phaseIdx) => {
      const point = points[phaseIdx % points.length];
      const total = course.tasks.filter(
        (task) => phaseOfWeek(task.week) === phaseIdx,
      ).length;
      const done = course.tasks.filter(
        (task) => phaseOfWeek(task.week) === phaseIdx && task.done,
      ).length;

      return {
        left: point[0],
        top: point[1],
        side: point[0] > 54 ? "left" : "right",
        stage: `p${phaseIdx}`,
        short: phaseShort(course, phaseIdx),
        label: phaseLabel(course, phaseIdx),
        color: CHAPTER_COLORS[phaseIdx % CHAPTER_COLORS.length],
        current: phaseIdx === currentPhase,
        total,
        done,
      };
    });

    islands.push({ course, x, y, r, art, chapterNodes });
  });

  const routes = islands.map((island) => {
    const dx = island.x - centerX;
    const dy = island.y - centerY;
    const length = Math.max(1, Math.hypot(dx, dy));
    const ux = dx / length;
    const uy = dy / length;
    const startX = centerX + ux * home.r * 0.78;
    const startY = centerY + uy * home.r * 0.78;
    const endX = island.x - ux * island.r * 0.62;
    const endY = island.y - uy * island.r * 0.62;
    const curve = (hash01(`${island.course.id}c`) - 0.5) * 90;
    const midX = (startX + endX) / 2 + -uy * curve;
    const midY = (startY + endY) / 2 + ux * curve;

    return {
      id: island.course.id,
      color: island.course.color,
      d: `M${startX.toFixed(1)},${startY.toFixed(1)} Q${midX.toFixed(1)},${midY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`,
    };
  });

  return { home, islands, routes };
}

export function courseDone(course) {
  return course.tasks.filter((task) => task.done).length;
}

export function courseEarned(course, rewarded) {
  return (
    course.tasks.filter((task) => task.done && rewarded[task.id]).length * 10
  );
}

export function progressOf(course) {
  return course.tasks.length
    ? Math.round((courseDone(course) / course.tasks.length) * 100)
    : 0;
}

export function petMoodText(mood) {
  if (mood >= 80) return "今天心情超好";
  if (mood >= 50) return "暖乎乎地跟着你";
  return "有点饿了，想吃饭团";
}
