import { hashStr, mulberry32 } from "./prng";

export const KINDS = [
  { type: "随堂", name: "随堂测", est: "课堂 15 分钟" },
  { type: "作业", name: "课后习题", est: "约 40 分钟" },
  { type: "实验", name: "实验报告", est: "约 1 小时" },
  { type: "测试", name: "阶段小测", est: "约 45 分钟" },
];

export const DAYS = ["周一", "周三", "周五", "周日"];
export const CURRENT_WEEK = 10;

export const PHASES = [
  { short: "待布置", label: "老师布置 · 第一批" },
  { short: "待布置", label: "老师布置 · 第二批" },
  { short: "待布置", label: "老师布置 · 第三批" },
  { short: "待布置", label: "老师布置 · 第四批" },
];

export const TASK_FILTERS = [
  { id: "all", label: "全部" },
  { id: "todo", label: "未完成" },
  { id: "done", label: "已完成" },
];

export function phaseOfWeek(week) {
  if (!Number.isFinite(week))
    return Math.min(3, Math.floor((CURRENT_WEEK - 1) / 4));
  return Math.max(0, Math.min(3, Math.floor((week - 1) / 4)));
}

export function phaseIndex(key) {
  return Number(String(key).slice(1));
}

export function phaseTasks(course, key) {
  const index = phaseIndex(key);
  return course.tasks.filter((task) => phaseOfWeek(task.week) === index);
}

export function phaseTotal(course, key) {
  return phaseTasks(course, key).length;
}

export function phaseDone(course, key) {
  return phaseTasks(course, key).filter((task) => task.done).length;
}

export function phaseLabel(course, index) {
  const task = course.tasks.find((item) => phaseOfWeek(item.week) === index);
  return task ? task.stage : "待布置";
}

export function phaseShort(course, index) {
  const task = course.tasks.find((item) => phaseOfWeek(item.week) === index);
  if (!task) return "待布置";
  const short = task.stage
    .replace(/^第[一二三四五六七八九十0-9]+章\s*/, "")
    .trim();
  return short || task.stage;
}

/* 一学期 16 周，每 4 周一个节点，每个节点 2 个任务 */
export function genTasks(prefix, chapters) {
  const rnd = mulberry32(hashStr(`${prefix}-plan`));
  const offset = Math.floor(rnd() * KINDS.length);
  const out = [];
  const list =
    chapters.length >= 4
      ? chapters.slice(0, 4)
      : [...chapters, "综合实践与考核"];

  list.forEach((chapter, chapterIndex) => {
    for (let j = 0; j < 2; j += 1) {
      const index = out.length;
      const kind = KINDS[(index + offset) % KINDS.length];
      const week = chapterIndex * 4 + 2 + j;
      out.push({
        id: `${prefix}-${index + 1}`,
        title: `${chapter} · ${kind.name}`,
        stage: chapter,
        type: kind.type,
        est: kind.est,
        week,
        due: `${DAYS[(index + offset) % 4]} 23:59 前`,
        desc: `完成「${chapter}」的${kind.name}，按老师要求提交。`,
      });
    }
  });

  return out;
}
