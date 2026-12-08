import { SEMESTERS } from "../../data/dungeon/semesters";
import { ISLAND_ART } from "../../data/dungeon/islandArt";

export function buildCourses(semester, savedTasks = {}, extras = {}) {
  return semester.courses.map((course) => {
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
      art: ISLAND_ART[course.artIndex] || ISLAND_ART[0],
      tasks: base.concat(extra),
    };
  });
}

export function buildCatalog(savedTasks = {}, extras = {}) {
  return SEMESTERS.map((semester) => ({
    ...semester,
    courses: buildCourses(semester, savedTasks, extras),
  }));
}

// 默认开放到「大二上」（索引 2），之后仍按上一学期完成度解锁。
const OPEN_THROUGH = 2;

export function computeUnlocked(catalog) {
  return catalog.map((semester, index) => {
    if (index <= OPEN_THROUGH) return true;
    const previous = catalog[index - 1];
    return previous.courses.every(
      (course) =>
        course.tasks.length > 0 && course.tasks.every((task) => task.done),
    );
  });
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
